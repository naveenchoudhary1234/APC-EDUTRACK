package com.edutrack.controller;

import com.edutrack.model.User;
import com.edutrack.service.UserService;
import com.edutrack.util.JwtUtil;
import io.jsonwebtoken.Claims;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        if (userService.findByEmail(user.getEmail()) != null) {
            return ResponseEntity.status(400).body(Map.of("message", "Email already exists"));
        }
        User saved = userService.saveUser(user);
        // Return without password
        User responseUser = new User(saved.getName(), saved.getEmail(), null, saved.getRole());
        responseUser.setId(saved.getId());
        return ResponseEntity.status(201).body(responseUser);
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");
        
        User user = userService.findByEmailAndPassword(email, password);
        if (user != null) {
            String token = jwtUtil.generateToken(user);
            // Return without password
            User responseUser = new User(user.getName(), user.getEmail(), null, user.getRole());
            responseUser.setId(user.getId());
            return ResponseEntity.ok(Map.of("user", responseUser, "token", token));
        }
        return ResponseEntity.status(401).body(Map.of("message", "Invalid credentials"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getUserById(@PathVariable("id") Long id, @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        }
        User user = userService.findById(id);
        if (user == null) return ResponseEntity.status(404).body(Map.of("message", "User not found"));
        // Return without password
        User responseUser = new User(user.getName(), user.getEmail(), null, user.getRole());
        responseUser.setId(user.getId());
        return ResponseEntity.ok(responseUser);
    }

    @GetMapping
    public ResponseEntity<?> getAllUsers(@RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        }
        List<User> users = userService.findAllUsers();
        // Return without passwords
        List<User> responseUsers = users.stream().map(u -> {
            User ru = new User(u.getName(), u.getEmail(), null, u.getRole());
            ru.setId(u.getId());
            return ru;
        }).toList();
        return ResponseEntity.ok(responseUsers);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(@PathVariable("id") Long id, @RequestBody User user, @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        }
        User updated = userService.updateUser(id, user);
        if (updated == null) return ResponseEntity.status(404).body(Map.of("message", "User not found"));
        // Return without password
        User responseUser = new User(updated.getName(), updated.getEmail(), null, updated.getRole());
        responseUser.setId(updated.getId());
        return ResponseEntity.ok(responseUser);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable("id") Long id, @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (!isAuthorized(authHeader)) {
            return ResponseEntity.status(401).body(Map.of("message", "Unauthorized"));
        }
        userService.deleteUser(id);
        return ResponseEntity.ok(Map.of("message", "User deleted"));
    }

    private boolean isAuthorized(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return false;
        }
        String token = authHeader.substring(7);
        try {
            Claims claims = jwtUtil.validateToken(token).getBody();
            // Optionally check role
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}

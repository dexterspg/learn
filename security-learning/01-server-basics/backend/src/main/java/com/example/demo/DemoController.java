package com.example.demo;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@CrossOrigin(origins = "*")
public class DemoController {

    @GetMapping("/hello")
    public ResponseEntity<Map<String, String>> hello() {
        Map<String, String> response = new HashMap<>();
        response.put("message", "Hello from Spring Boot!");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/user-data")
    public ResponseEntity<Map<String, Object>> userData() {
        Map<String, Object> response = new HashMap<>();
        response.put("id", 1);
        response.put("name", "John Doe");
        response.put("email", "john.doe@example.com");
        response.put("role", "user");
        return ResponseEntity.ok(response);
    }
}

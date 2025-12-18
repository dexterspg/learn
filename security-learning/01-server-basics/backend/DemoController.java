package com.example.demo;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestController
public class DemoController {

    @GetMapping("/hello")
    public String hello() {
        System.out.println("Server received GET request at: " + LocalDateTime.now());
        return "Hello from Server!";
    }

    @GetMapping("/user-data")
    public ResponseEntity<Map<String, Object>> getUserData() {
        Map<String, Object> data = new HashMap<>();
        data.put("name", "John Doe");
        data.put("email", "john@example.com");
        data.put("timestamp", System.currentTimeMillis());

        return ResponseEntity.ok()
                .header("X-Custom-Header", "MyValue")
                .header("Cache-Control", "no-cache")
                .body(data);
    }
}

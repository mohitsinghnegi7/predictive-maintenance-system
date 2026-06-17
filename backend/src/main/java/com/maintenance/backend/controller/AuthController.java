package com.maintenance.backend.controller;

import com.maintenance.backend.config.JwtUtil;
import com.maintenance.backend.dto.authDto.LoginRequest;
import com.maintenance.backend.dto.authDto.LoginResponse;
import com.maintenance.backend.dto.authDto.SignupRequest;
import com.maintenance.backend.entity.Role;
import com.maintenance.backend.entity.User;
import com.maintenance.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
@RequiredArgsConstructor
public class AuthController {

    private final UserRepository userRepository;
   private final PasswordEncoder passwordEncoder;
   private final JwtUtil jwtUtil;

    @PostMapping("/signup")
    public String signup(@RequestBody SignupRequest request){

        if(userRepository.existsByEmail(request.getEmail()))
            return "Email Already Exists";

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.valueOf(request.getRole().toUpperCase()));

        userRepository.save(user);

        return "User Registered Successfully";
    }

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request){

        Optional<User> userOpt = userRepository.findByEmail(request.getEmail());

        if (userOpt.isEmpty()) {
            return new LoginResponse("User not found", null);
        }

        User user = userOpt.get();

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            return new LoginResponse("Invalid password", null);
        }

        String token = jwtUtil.generateToken(user.getEmail());

        return new LoginResponse("Login successful", token);
    }
}

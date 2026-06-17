package com.maintenance.backend.controller;

import com.maintenance.backend.dto.machineDto.MachineRequest;
import com.maintenance.backend.entity.Machine;
import com.maintenance.backend.entity.User;
import com.maintenance.backend.repository.UserRepository;
import com.maintenance.backend.service.MachineService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/machine")
@RequiredArgsConstructor
@CrossOrigin("*")
public class MachineController {

    private final MachineService machineService;
    private final UserRepository userRepository;

    @PostMapping
    public Machine addMachine(@RequestBody MachineRequest request, Authentication authentication){

        return machineService.addMachine(request, authentication);
    }

    @GetMapping("/user")
    public List<Machine> getUserMachine(Authentication authentication){
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(()->new RuntimeException("User not found"));
        return machineService.getUserMachines(user.getId());
    }

    @GetMapping("/{machineId}")
    public Machine getMachineById(@PathVariable Long machineId){
        return machineService.getMachineById(machineId);
    }
}

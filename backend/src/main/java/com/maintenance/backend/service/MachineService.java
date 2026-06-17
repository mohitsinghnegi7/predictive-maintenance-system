package com.maintenance.backend.service;

import com.maintenance.backend.dto.machineDto.MachineRequest;
import com.maintenance.backend.entity.Machine;
import com.maintenance.backend.entity.User;
import com.maintenance.backend.repository.MachineRepository;
import com.maintenance.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MachineService {

    private final MachineRepository machineRepository;
    private final UserRepository userRepository;

    public Machine addMachine(MachineRequest request, Authentication authentication){

        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Machine machine = new Machine();
        machine.setMachineName(request.getMachineName());
        machine.setLocation(request.getLocation());
        machine.setMachineType(request.getMachineType());
        machine.setUser(user);

        return machineRepository.save(machine);
    }

    public List<Machine> getUserMachines(Long userId){
        return machineRepository.findByUserId(userId);
    }

    public Machine getMachineById(Long machineId) {
        return machineRepository.findById(machineId).
                orElseThrow(()->new RuntimeException("Machine NOt Found : "+machineId));
    }
}

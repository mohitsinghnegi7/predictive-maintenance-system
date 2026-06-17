package com.maintenance.backend.controller;


import com.maintenance.backend.dto.sensorDto.SensorRequest;
import com.maintenance.backend.dto.sensorDto.SensorResponse;
import com.maintenance.backend.service.SensorDataService;
import lombok.RequiredArgsConstructor;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sensor-data")
@RequiredArgsConstructor
@CrossOrigin("*")
public class SensorDataController {

    private final SensorDataService sensorDataService;

    @PostMapping
    public SensorResponse addSensorData(@RequestBody SensorRequest request, Authentication authentication){
        return sensorDataService.addSensorData(request, authentication);
    }

    @GetMapping("/machine/{machineId}")
    public List<SensorResponse> getSensorDataById(@PathVariable Long machineId){
        return sensorDataService.getByMachine(machineId);
    }

}

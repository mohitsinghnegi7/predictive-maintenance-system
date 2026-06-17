package com.maintenance.backend.dto.sensorDto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class SensorRequest {
    private double airTemperature;
    private double processTemperature;
    private double rotationalSpeed;
    private double torque;
    private double toolWear;

    private int typeL;
    private int typeM;

    private Long machineId;
}

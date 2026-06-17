package com.maintenance.backend.dto.sensorDto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class SensorResponse {
    private Long id;

    private double airTemperature;
    private double processTemperature;
    private double rotationalSpeed;
    private double torque;
    private double toolWear;

    private int predictionResult;
    private double confidence;
    private double failureProbability;

    private LocalDateTime timestamp;
}

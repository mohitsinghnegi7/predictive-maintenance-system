package com.maintenance.backend.dto.sensorDto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class PredictionResponse {
    private int prediction;
    private double confidence;
    private double failureProbability;
   }

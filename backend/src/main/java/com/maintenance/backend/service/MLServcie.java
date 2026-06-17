package com.maintenance.backend.service;

import com.maintenance.backend.dto.sensorDto.PredictionResponse;
import com.maintenance.backend.dto.sensorDto.SensorRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;


import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class MLServcie {
    private final String FLASK_URL = "http://localhost:5000/predict";

        private final RestTemplate restTemplate;
    public PredictionResponse getPrediction(SensorRequest request) {

        // Convert camelCase → snake_case (VERY IMPORTANT)
        Map<String, Object> body = new HashMap<>();
        body.put("air_temperature", request.getAirTemperature());
        body.put("process_temperature", request.getProcessTemperature());
        body.put("rotational_speed", request.getRotationalSpeed());
        body.put("torque", request.getTorque());
        body.put("tool_wear", request.getToolWear());
        body.put("type_L", request.getTypeL());
        body.put("type_M", request.getTypeM());

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(body, headers);

        ResponseEntity<PredictionResponse> response =
                restTemplate.postForEntity(FLASK_URL, entity, PredictionResponse.class);

        return response.getBody();
    }
}

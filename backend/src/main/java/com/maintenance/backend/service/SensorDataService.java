package com.maintenance.backend.service;

import com.maintenance.backend.dto.sensorDto.PredictionResponse;
import com.maintenance.backend.dto.sensorDto.SensorRequest;
import com.maintenance.backend.dto.sensorDto.SensorResponse;
import com.maintenance.backend.entity.Machine;
import com.maintenance.backend.entity.SensorData;
import com.maintenance.backend.entity.User;
import com.maintenance.backend.repository.MachineRepository;
import com.maintenance.backend.repository.SensorDataRepository;
import com.maintenance.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SensorDataService {

    private final SensorDataRepository sensorDataRepository;
    private final MachineRepository machineRepository;
    private final MLServcie mlServcie;
    private final UserRepository userRepository;

    public SensorResponse addSensorData(SensorRequest sensorRequest, Authentication authentication){

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Machine machine  = machineRepository.findById(sensorRequest.getMachineId())
                .orElseThrow(()->new RuntimeException("Machine not found"));

        if (!machine.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Unauthorized access");
        }


        PredictionResponse predictionResponse = mlServcie.getPrediction(sensorRequest);

        SensorData data = new SensorData();
        data.setAirTemperature(sensorRequest.getAirTemperature());
        data.setProcessTemperature(sensorRequest.getProcessTemperature());
        data.setRotationalSpeed(sensorRequest.getRotationalSpeed());
        data.setTorque(sensorRequest.getTorque());
        data.setToolWear(sensorRequest.getToolWear());
        data.setTypeL(sensorRequest.getTypeL());
        data.setTypeM(sensorRequest.getTypeM());

        data.setPredictionResult(predictionResponse.getPrediction());
        data.setConfidence(predictionResponse.getConfidence());
        data.setFailureProbability(predictionResponse.getFailureProbability());

        data.setMachine(machine);

        SensorData saved = sensorDataRepository.save(data);

        return new SensorResponse(
                saved.getId(),
                saved.getAirTemperature(),
                saved.getProcessTemperature(),
                saved.getRotationalSpeed(),
                saved.getTorque(),
                saved.getToolWear(),
                saved.getPredictionResult(),
                saved.getConfidence(),
                saved.getFailureProbability(),
                saved.getTimestamp()
        );
    }

    public List<SensorResponse> getByMachine(Long machineId){
        return sensorDataRepository.findByMachineId(machineId)
                .stream()
                .map(data ->
                        new SensorResponse(
                        data.getId(),
                        data.getAirTemperature(),
                        data.getProcessTemperature(),
                        data.getRotationalSpeed(),
                        data.getTorque(),
                        data.getToolWear(),
                        data.getPredictionResult(),
                        data.getConfidence(),
                        data.getFailureProbability(),
                        data.getTimestamp()

                ))
                .collect(Collectors.toList());
    }

}

package com.maintenance.backend.repository;

import com.maintenance.backend.entity.SensorData;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SensorDataRepository extends JpaRepository<SensorData, Long> {
    List<SensorData> findByMachineId(Long machineId);
    List<SensorData> findTop10ByMachineIdOrderByTimestampDesc(Long machineId);
}

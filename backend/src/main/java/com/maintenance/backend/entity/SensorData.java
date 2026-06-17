package com.maintenance.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Data
public class SensorData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private double airTemperature;
    private double processTemperature;
    private double rotationalSpeed;
    private double torque;
    private double toolWear;

    private int typeL;
    private int typeM;

    private int predictionResult;   // 0 = healthy, 1 = failure
    private double confidence;
    private double failureProbability;// ML confidence

    @CreationTimestamp
    private LocalDateTime timestamp;


    @ManyToOne
    @JoinColumn(name = "machine_id")
    private Machine machine;
}

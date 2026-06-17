package com.maintenance.backend.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;

import java.util.List;

@Entity
@Data
public class Machine {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String machineName;
    private String machineType;
    private String location;


    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @JsonIgnore 
    @OneToMany(mappedBy = "machine", cascade = CascadeType.ALL)
    private List<SensorData> sensorDataList;

}

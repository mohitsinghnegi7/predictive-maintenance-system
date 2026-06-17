package com.maintenance.backend.dto.machineDto;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class MachineResponse {
    private Long id;
    private String machineName;
    private String location;
    private String machineType;
}

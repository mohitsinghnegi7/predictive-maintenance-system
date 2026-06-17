package com.maintenance.backend.dto.machineDto;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class MachineRequest {
    private String machineName;
    private String location;
    private String machineType;
    private Long userId;
}

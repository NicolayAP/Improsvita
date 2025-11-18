package com.improsvita.sales_service.dto;

import java.time.LocalDate;

import lombok.Data;

@Data
public class SowingRemoteDTO {
    private Long id;
private Long seedId;
private String seedName;
private Integer quantity;
private LocalDate startDate;
private LocalDate harvestDate;
private String observations;
private Integer fumigationFrequency;
private String status;
private Long contactId;
private String contactName;
private String availabilityStatus;


}

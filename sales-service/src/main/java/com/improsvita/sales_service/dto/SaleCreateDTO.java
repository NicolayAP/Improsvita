package com.improsvita.sales_service.dto;

import lombok.Data;

@Data
public class SaleCreateDTO {
    private Long sowingId;
    private Integer quantitySold;
    private Double unitPrice;
}

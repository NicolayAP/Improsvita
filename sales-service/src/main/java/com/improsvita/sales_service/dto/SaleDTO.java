package com.improsvita.sales_service.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class SaleDTO {
    private Long id;
    private Long sowingId;
    private String seedName;
    private Integer quantitySold;
    private Double unitPrice;
    private Double totalPrice;
    private LocalDateTime saleDate;
    
    // ✅ AGREGADO: para mostrar el cliente en el frontend
    private String contactName;
}
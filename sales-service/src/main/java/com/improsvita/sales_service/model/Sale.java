package com.improsvita.sales_service.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "sales")
public class Sale {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private Long sowingId;
    
    @Column(nullable = false)
    private String seedName;
    
    @Column(nullable = false)
    private Integer quantitySold;
    
    @Column(nullable = false)
    private Double unitPrice;
    
    @Column(nullable = false)
    private Double totalPrice;
    
    @Column(nullable = false)
    private LocalDateTime saleDate;
    
    // ✅ AGREGADO: almacenar nombre del contacto asociado a la siembra
    private String contactName;
}
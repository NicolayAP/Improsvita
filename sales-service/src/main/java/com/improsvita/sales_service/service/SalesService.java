package com.improsvita.sales_service.service;

import com.improsvita.sales_service.client.SowingClient;
import com.improsvita.sales_service.dto.SaleCreateDTO;
import com.improsvita.sales_service.dto.SaleDTO;
import com.improsvita.sales_service.dto.SowingRemoteDTO;
import com.improsvita.sales_service.model.Sale;
import com.improsvita.sales_service.repository.SaleRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class SalesService {

    private final SaleRepository repository;
    private final SowingClient sowingClient;

    public SalesService(SaleRepository repository, SowingClient sowingClient) {
        this.repository = repository;
        this.sowingClient = sowingClient;
    }

    private SaleDTO toDTO(Sale s) {
        SaleDTO dto = new SaleDTO();
        dto.setId(s.getId());
        dto.setSowingId(s.getSowingId());
        dto.setSeedName(s.getSeedName());
        dto.setQuantitySold(s.getQuantitySold());
        dto.setUnitPrice(s.getUnitPrice());
        dto.setTotalPrice(s.getTotalPrice());
        dto.setSaleDate(s.getSaleDate());
        dto.setContactName(s.getContactName()); // ✅ AGREGADO
        return dto;
    }

    public List<SaleDTO> getAll() {
        return repository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    public SaleDTO getById(Long id) {
        return repository.findById(id).map(this::toDTO).orElse(null);
    }

    /**
     * Crea una venta:
     * - valida la siembra remota existe
     * - valida que esté "Lista para cosecha"
     * - valida cantidad disponible
     * - llama a sowing-service para descontar
     * - guarda la venta con el contactName de la siembra
     */
    @Transactional
    public SaleDTO create(SaleCreateDTO dto) {
        if (dto.getSowingId() == null) 
            throw new IllegalArgumentException("Debe indicar sowingId");
        if (dto.getQuantitySold() == null || dto.getQuantitySold() <= 0)
            throw new IllegalArgumentException("Cantidad a vender inválida");
        if (dto.getUnitPrice() == null || dto.getUnitPrice() < 0)
            throw new IllegalArgumentException("Precio unitario inválido");

        // 1) obtener siembra remota
        SowingRemoteDTO sowing = sowingClient.getSowingById(dto.getSowingId());
        if (sowing == null) 
            throw new RuntimeException("Siembra no encontrada");

        // 2) validar estado
        if (!"Lista para cosecha".equalsIgnoreCase(sowing.getStatus()))
            throw new RuntimeException("La siembra no está lista para cosecha");

        // 3) validar cantidad
        Integer available = sowing.getQuantity() == null ? 0 : sowing.getQuantity();
        if (available < dto.getQuantitySold())
            throw new RuntimeException("Cantidad insuficiente para la venta. Disponible: " + available);

        // 4) descontar en sowing-service
        sowingClient.reduceQuantity(dto.getSowingId(), dto.getQuantitySold());

        // 5) persistir la venta
        Sale sale = new Sale();
        sale.setSowingId(sowing.getId());
        sale.setSeedName(sowing.getSeedName());
        sale.setQuantitySold(dto.getQuantitySold());
        sale.setUnitPrice(dto.getUnitPrice());
        sale.setTotalPrice(dto.getUnitPrice() * dto.getQuantitySold());
        sale.setSaleDate(LocalDateTime.now());
        sale.setContactName(sowing.getContactName()); // ✅ AGREGADO

        Sale saved = repository.save(sale);

        return toDTO(saved);
    }
    
    /**
     * ✅ CORREGIDO: Obtener siembras listas para cosecha
     */
    public List<SowingRemoteDTO> getAvailableHarvest() {
        return sowingClient.getReadyForHarvest();
    }
}
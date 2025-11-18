package com.improsvita.sales_service.controller;

import com.improsvita.sales_service.client.SowingClient;
import com.improsvita.sales_service.dto.SaleCreateDTO;
import com.improsvita.sales_service.dto.SaleDTO;
import com.improsvita.sales_service.dto.SowingRemoteDTO;
import com.improsvita.sales_service.service.SalesService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/sales")
@CrossOrigin(origins = "*")
public class SalesController {

    private final SalesService service;


    public SalesController(SalesService service) {
        this.service = service;
      
    }
    

    // Obtener todas las ventas
    @GetMapping
    public ResponseEntity<List<SaleDTO>> getAll() {
        return ResponseEntity.ok(service.getAll());
    }

    // Obtener una venta por ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable Long id) {
        try {
            SaleDTO dto = service.getById(id);
            if (dto == null)
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("message", "No encontrado"));

            return ResponseEntity.ok(dto);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", e.getMessage()));
        }
    }

    // Crear venta
    @PostMapping
    public ResponseEntity<?> create(@RequestBody SaleCreateDTO dto) {
        try {
            return ResponseEntity.ok(service.create(dto));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", e.getMessage()));
        }
    }

    // ✔️ NUEVO: listar siembras listas para cosecha
    @GetMapping("/available-harvest")
    public ResponseEntity<?> getAvailableHarvest() {
        try {
            List<SowingRemoteDTO> sowings = service.getAvailableHarvest();
            return ResponseEntity.ok(sowings);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", e.getMessage()));
        }
    }

}

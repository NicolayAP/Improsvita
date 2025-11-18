package com.improsvita.sales_service.client;

import com.improsvita.sales_service.dto.SowingRemoteDTO;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.util.Arrays;
import java.util.List;

@Component
public class SowingClient {

    private final RestTemplate rest;
    private final String baseUrl;

    public SowingClient(RestTemplate rest,
                        @Value("${sowing.service.url:http://sowing-service:8082}") String baseUrl) {
        this.rest = rest;
        this.baseUrl = baseUrl;
    }

    public SowingRemoteDTO getSowingById(Long id) {
        try {
            String url = baseUrl + "/sowings/" + id;

            ResponseEntity<SowingRemoteDTO> resp =
                    rest.getForEntity(url, SowingRemoteDTO.class);

            return resp.getBody();

        } catch (RestClientException e) {
            throw new RuntimeException(
                    "Error obteniendo siembra " + id + ": " + e.getMessage()
            );
        }
    }

    public void reduceQuantity(Long id, Integer amount) {
        try {
            String url = UriComponentsBuilder.fromHttpUrl(baseUrl)
                    .path("/sowings/{id}/reduce")
                    .queryParam("amount", amount)
                    .build(id)
                    .toString();

            HttpEntity<Void> request = new HttpEntity<>(null);

            rest.exchange(url, HttpMethod.PUT, request, Void.class);

        } catch (RestClientException e) {
            throw new RuntimeException(
                    "Error reduciendo cantidad de siembra " + id + ": " + e.getMessage()
            );
        }
    }

    public List<SowingRemoteDTO> getReadyForHarvest() {
        try {
            String url = baseUrl + "/sowings/ready";

            ResponseEntity<SowingRemoteDTO[]> resp =
                    rest.getForEntity(url, SowingRemoteDTO[].class);

            if (resp.getBody() == null) return List.of();

            return Arrays.asList(resp.getBody());

        } catch (RestClientException e) {
            throw new RuntimeException(
                    "Error obteniendo siembras listas para cosecha: " + e.getMessage()
            );
        }
    }
}

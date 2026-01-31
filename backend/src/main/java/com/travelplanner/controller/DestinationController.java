package com.travelplanner.controller;

import com.travelplanner.dto.ApiResponse;
import com.travelplanner.dto.DestinationDTO;
import com.travelplanner.service.DestinationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/destinations")
@RequiredArgsConstructor
@SecurityRequirement(name = "Bearer Authentication")
@Tag(name = "Destinations", description = "Destination browsing endpoints")
public class DestinationController {
    
    private final DestinationService destinationService;
    
    @GetMapping
    @Operation(summary = "Get all destinations with pagination")
    public ResponseEntity<ApiResponse<Page<DestinationDTO>>> getAllDestinations(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<DestinationDTO> destinations = destinationService.getAllDestinations(pageable);
        return ResponseEntity.ok(ApiResponse.success(destinations));
    }
    
    @GetMapping("/search")
    @Operation(summary = "Search destinations")
    public ResponseEntity<ApiResponse<Page<DestinationDTO>>> searchDestinations(
            @RequestParam String query,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<DestinationDTO> destinations = destinationService.searchDestinations(query, pageable);
        return ResponseEntity.ok(ApiResponse.success(destinations));
    }
}

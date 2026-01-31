package com.travelplanner.controller;

import com.travelplanner.dto.ApiResponse;
import com.travelplanner.dto.DestinationDTO;
import com.travelplanner.service.DestinationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@SecurityRequirement(name = "Bearer Authentication")
@Tag(name = "Admin", description = "Admin management endpoints")
public class AdminController {
    
    private final DestinationService destinationService;
    
    @GetMapping("/destinations/fetch")
    @Operation(summary = "Fetch destinations from external API")
    public ResponseEntity<ApiResponse<List<DestinationDTO>>> fetchDestinations() {
        List<DestinationDTO> destinations = destinationService.fetchFromExternalApi();
        return ResponseEntity.ok(ApiResponse.success("Fetched " + destinations.size() + " destinations", destinations));
    }
    
    @PostMapping("/destinations")
    @Operation(summary = "Add destination to database")
    public ResponseEntity<ApiResponse<DestinationDTO>> addDestination(@RequestBody DestinationDTO dto) {
        DestinationDTO added = destinationService.addDestination(dto);
        return ResponseEntity.ok(ApiResponse.success("Destination added successfully", added));
    }
    
    @PostMapping("/destinations/bulk")
    @Operation(summary = "Bulk add destinations")
    public ResponseEntity<ApiResponse<List<DestinationDTO>>> bulkAddDestinations(@RequestBody List<DestinationDTO> dtos) {
        List<DestinationDTO> added = destinationService.bulkAddDestinations(dtos);
        return ResponseEntity.ok(ApiResponse.success("Added " + added.size() + " destinations", added));
    }
    
    @DeleteMapping("/destinations/{id}")
    @Operation(summary = "Delete destination")
    public ResponseEntity<ApiResponse<Void>> deleteDestination(@PathVariable Long id) {
        destinationService.deleteDestination(id);
        return ResponseEntity.ok(ApiResponse.success("Destination deleted successfully", null));
    }
    
    @DeleteMapping("/destinations/all")
    @Operation(summary = "Delete all destinations")
    public ResponseEntity<ApiResponse<Void>> deleteAllDestinations() {
        destinationService.deleteAllDestinations();
        return ResponseEntity.ok(ApiResponse.success("All destinations deleted successfully", null));
    }
}

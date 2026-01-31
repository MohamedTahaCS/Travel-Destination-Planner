package com.travelplanner.controller;

import com.travelplanner.dto.ApiResponse;
import com.travelplanner.dto.DestinationDTO;
import com.travelplanner.service.WishlistService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
@RequiredArgsConstructor
@SecurityRequirement(name = "Bearer Authentication")
@Tag(name = "Wishlist", description = "User wishlist management")
public class WishlistController {
    
    private final WishlistService wishlistService;
    
    @GetMapping
    @Operation(summary = "Get user's wishlist")
    public ResponseEntity<ApiResponse<List<DestinationDTO>>> getWishlist() {
        List<DestinationDTO> wishlist = wishlistService.getWishlist();
        return ResponseEntity.ok(ApiResponse.success(wishlist));
    }
    
    @PostMapping("/{destinationId}")
    @Operation(summary = "Add destination to wishlist")
    public ResponseEntity<ApiResponse<Void>> addToWishlist(@PathVariable Long destinationId) {
        wishlistService.addToWishlist(destinationId);
        return ResponseEntity.ok(ApiResponse.success("Added to wishlist", null));
    }
    
    @DeleteMapping("/{destinationId}")
    @Operation(summary = "Remove destination from wishlist")
    public ResponseEntity<ApiResponse<Void>> removeFromWishlist(@PathVariable Long destinationId) {
        wishlistService.removeFromWishlist(destinationId);
        return ResponseEntity.ok(ApiResponse.success("Removed from wishlist", null));
    }
    
    @DeleteMapping("/clear")
    @Operation(summary = "Clear all wishlist")
    public ResponseEntity<ApiResponse<Void>> clearWishlist() {
        wishlistService.clearWishlist();
        return ResponseEntity.ok(ApiResponse.success("Wishlist cleared successfully", null));
    }
}

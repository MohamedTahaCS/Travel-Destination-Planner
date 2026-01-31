package com.travelplanner.service;

import com.travelplanner.dto.DestinationDTO;
import com.travelplanner.entity.Destination;
import com.travelplanner.entity.User;
import com.travelplanner.repository.DestinationRepository;
import com.travelplanner.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WishlistService {
    
    private final UserRepository userRepository;
    private final DestinationRepository destinationRepository;
    
    @Transactional
    public void addToWishlist(Long destinationId) {
        User user = getCurrentUser();
        Destination destination = destinationRepository.findById(destinationId)
                .orElseThrow(() -> new RuntimeException("Destination not found"));
        
        if (user.getWishlist().contains(destination)) {
            throw new RuntimeException("Destination already in wishlist");
        }
        
        user.getWishlist().add(destination);
        destination.getUsers().add(user);
        
        userRepository.save(user);
        destinationRepository.save(destination);
    }
    
    @Transactional
    public void removeFromWishlist(Long destinationId) {
        User user = getCurrentUser();
        Destination destination = destinationRepository.findById(destinationId)
                .orElseThrow(() -> new RuntimeException("Destination not found"));
        
        if (!user.getWishlist().contains(destination)) {
            throw new RuntimeException("Destination not in wishlist");
        }
        
        user.getWishlist().remove(destination);
        destination.getUsers().remove(user);
        
        userRepository.save(user);
        destinationRepository.save(destination);
    }
    
    @Transactional
    public void clearWishlist() {
        User user = getCurrentUser();
        
        user.getWishlist().forEach(destination -> {
            destination.getUsers().remove(user);
            destinationRepository.save(destination);
        });
        
        user.getWishlist().clear();
        userRepository.save(user);
    }
    
    public List<DestinationDTO> getWishlist() {
        User user = getCurrentUser();
        return user.getWishlist().stream()
                .map(dest -> DestinationDTO.builder()
                        .id(dest.getId())
                        .country(dest.getCountry())
                        .capital(dest.getCapital())
                        .region(dest.getRegion())
                        .population(dest.getPopulation())
                        .currency(dest.getCurrency())
                        .flagUrl(dest.getFlagUrl())
                        .countryCode(dest.getCountryCode())
                        .inWishlist(true)
                        .build())
                .collect(Collectors.toList());
    }
    
    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}

package com.travelplanner.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.travelplanner.dto.DestinationDTO;
import com.travelplanner.entity.Destination;
import com.travelplanner.entity.User;
import com.travelplanner.repository.DestinationRepository;
import com.travelplanner.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class DestinationService {
    
    private final DestinationRepository destinationRepository;
    private final UserRepository userRepository;
    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();
    
    @Value("${external.api.countries}")
    private String countriesApiBaseUrl;
    
    private static final String API_FIELDS = "?fields=name,capital,region,population,currencies,flags,cca2";
    
    public List<DestinationDTO> fetchFromExternalApi() {
        try {
            String fullApiUrl = countriesApiBaseUrl + API_FIELDS;
            String response = restTemplate.getForObject(fullApiUrl, String.class);
            JsonNode countries = objectMapper.readTree(response);
            
            List<DestinationDTO> destinations = new ArrayList<>();
            
            for (JsonNode country : countries) {
                DestinationDTO dto = mapApiResponseToDTO(country);
                if (dto != null) {
                    destinations.add(dto);
                }
            }
            
            return destinations;
        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch destinations from external API: " + e.getMessage());
        }
    }
    
    private DestinationDTO mapApiResponseToDTO(JsonNode country) {
        try {
            String countryName = country.path("name").path("common").asText();
            String capital = country.path("capital").isArray() && !country.path("capital").isEmpty()
                    ? country.path("capital").get(0).asText() : "N/A";
            String region = country.path("region").asText();
            Long population = country.path("population").asLong();
            String countryCode = country.path("cca2").asText();
            String flagUrl = country.path("flags").path("png").asText();
            
            String currency = "N/A";
            JsonNode currencies = country.path("currencies");
            if (currencies.isObject() && !currencies.isEmpty()) {
                String currencyCode = currencies.fieldNames().next();
                currency = currencies.path(currencyCode).path("name").asText();
            }
            
            return DestinationDTO.builder()
                    .country(countryName)
                    .capital(capital)
                    .region(region)
                    .population(population)
                    .currency(currency)
                    .flagUrl(flagUrl)
                    .countryCode(countryCode)
                    .build();
        } catch (Exception e) {
            return null;
        }
    }
    
    @Transactional
    public DestinationDTO addDestination(DestinationDTO dto) {
        if (destinationRepository.findByCountryCode(dto.getCountryCode()).isPresent()) {
            throw new RuntimeException("Destination already exists");
        }
        
        Destination destination = Destination.builder()
                .country(dto.getCountry())
                .capital(dto.getCapital())
                .region(dto.getRegion())
                .population(dto.getPopulation())
                .currency(dto.getCurrency())
                .flagUrl(dto.getFlagUrl())
                .countryCode(dto.getCountryCode())
                .build();
        
        destination = destinationRepository.save(destination);
        return mapToDTO(destination, false);
    }
    
    @Transactional
    public List<DestinationDTO> bulkAddDestinations(List<DestinationDTO> dtos) {
        List<DestinationDTO> added = new ArrayList<>();
        
        for (DestinationDTO dto : dtos) {
            if (destinationRepository.findByCountryCode(dto.getCountryCode()).isEmpty()) {
                Destination destination = Destination.builder()
                        .country(dto.getCountry())
                        .capital(dto.getCapital())
                        .region(dto.getRegion())
                        .population(dto.getPopulation())
                        .currency(dto.getCurrency())
                        .flagUrl(dto.getFlagUrl())
                        .countryCode(dto.getCountryCode())
                        .build();
                
                destination = destinationRepository.save(destination);
                added.add(mapToDTO(destination, false));
            }
        }
        
        return added;
    }
    
    @Transactional
    public void deleteDestination(Long id) {
        Destination destination = destinationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Destination not found"));

        Set<User> users = destination.getUsers();
        for (User user : users) {
            user.getWishlist().remove(destination);
        }
        userRepository.saveAll(users);

        destinationRepository.delete(destination);
    }
    
    @Transactional
    public void deleteAllDestinations() {
        List<User> users = userRepository.findAll();
        for (User user : users) {
            user.getWishlist().clear();
        }
        userRepository.saveAll(users);
        
        destinationRepository.deleteAll();
    }
    
    public Page<DestinationDTO> getAllDestinations(Pageable pageable) {
        User currentUser = getCurrentUser();
        return destinationRepository.findAll(pageable)
                .map(dest -> mapToDTO(dest, currentUser.getWishlist().contains(dest)));
    }
    
    public Page<DestinationDTO> searchDestinations(String query, Pageable pageable) {
        User currentUser = getCurrentUser();
        return destinationRepository.searchDestinations(query, pageable)
                .map(dest -> mapToDTO(dest, currentUser.getWishlist().contains(dest)));
    }
    
    private DestinationDTO mapToDTO(Destination destination, boolean inWishlist) {
        return DestinationDTO.builder()
                .id(destination.getId())
                .country(destination.getCountry())
                .capital(destination.getCapital())
                .region(destination.getRegion())
                .population(destination.getPopulation())
                .currency(destination.getCurrency())
                .flagUrl(destination.getFlagUrl())
                .countryCode(destination.getCountryCode())
                .inWishlist(inWishlist)
                .build();
    }
    
    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}

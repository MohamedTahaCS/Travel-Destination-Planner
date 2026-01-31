package com.travelplanner.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DestinationDTO {
    private Long id;
    private String country;
    private String capital;
    private String region;
    private Long population;
    private String currency;
    private String flagUrl;
    private String countryCode;
    private Boolean inWishlist;
}

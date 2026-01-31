package com.travelplanner.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "destinations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Destination {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String country;
    
    private String capital;
    
    private String region;
    
    private Long population;
    
    private String currency;
    
    @Column(length = 500)
    private String flagUrl;
    
    @Column(unique = true)
    private String countryCode;
    
    @ManyToMany(mappedBy = "wishlist", fetch = FetchType.LAZY)
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    @Builder.Default
    private Set<User> users = new HashSet<>();
}

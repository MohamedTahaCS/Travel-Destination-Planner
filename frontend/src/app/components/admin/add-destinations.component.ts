import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { DestinationService } from '../../services/destination.service';
import { Destination } from '../../models/destination.model';

@Component({
  selector: 'app-add-destinations',
  templateUrl: './add-destinations.component.html',
  styleUrls: ['./add-destinations.component.css']
})
export class AddDestinationsComponent implements OnInit {
  apiDestinations: Destination[] = [];
  filteredDestinations: Destination[] = [];
  selectedDestinations: Destination[] = [];
  loading = false;
  errorMessage = '';
  successMessage = '';
  
  // Region filter
  selectedRegion = 'All';
  regions: string[] = ['All'];
  searchQuery = '';

  constructor(
    public authService: AuthService,
    private destinationService: DestinationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Don't fetch automatically - wait for user to click button
  }

  fetchFromApi(): void {
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';
    console.log('Fetching destinations from API...');
    
    this.destinationService.fetchFromApi().subscribe({
      next: (response) => {
        console.log('API Response:', response);
        if (response.success && response.data) {
          this.apiDestinations = response.data;
          this.filteredDestinations = response.data;
          this.extractRegions();
          this.checkAlreadyApproved(); // Check which ones are already in database
          this.successMessage = `Fetched ${response.data.length} destinations from API!`;
          setTimeout(() => this.successMessage = '', 5000);
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching from API:', error);
        this.errorMessage = error.error?.message || 'Failed to fetch destinations. Check backend logs.';
        this.loading = false;
      }
    });
  }

  checkAlreadyApproved(): void {
    // Get all destinations from database to check which are already approved
    this.destinationService.getAllDestinations(0, 1000).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          const approvedCodes = new Set(response.data.content.map((d: any) => d.countryCode));
          
          // Mark API destinations as approved if they exist in database
          this.apiDestinations.forEach(dest => {
            (dest as any).isApproved = approvedCodes.has(dest.countryCode);
          });
          this.filteredDestinations = [...this.apiDestinations];
        }
      },
      error: (error) => {
        console.error('Error checking approved destinations:', error);
      }
    });
  }

  extractRegions(): void {
    const regionSet = new Set<string>();
    this.apiDestinations.forEach(dest => {
      if (dest.region) {
        regionSet.add(dest.region);
      }
    });
    this.regions = ['All', ...Array.from(regionSet).sort()];
  }

  filterByRegion(): void {
    this.applyFilters();
  }

  searchDestinations(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = this.apiDestinations;

    // Filter by region
    if (this.selectedRegion !== 'All') {
      filtered = filtered.filter(dest => dest.region === this.selectedRegion);
    }

    // Filter by search query
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(dest =>
        dest.country.toLowerCase().includes(query) ||
        (dest.capital && dest.capital.toLowerCase().includes(query)) ||
        dest.region.toLowerCase().includes(query)
      );
    }

    this.filteredDestinations = filtered;
    // Clear selections when filtering
    this.selectedDestinations = [];
  }

  toggleSelection(destination: Destination): void {
    // Don't allow selection of already approved destinations
    if ((destination as any).isApproved) {
      return;
    }
    
    const index = this.selectedDestinations.findIndex(d => d.countryCode === destination.countryCode);
    if (index > -1) {
      this.selectedDestinations.splice(index, 1);
    } else {
      this.selectedDestinations.push(destination);
    }
  }

  isSelected(destination: Destination): boolean {
    return this.selectedDestinations.some(d => d.countryCode === destination.countryCode);
  }

  isApproved(destination: Destination): boolean {
    return (destination as any).isApproved || false;
  }

  selectAll(): void {
    this.selectedDestinations = [...this.filteredDestinations];
  }

  clearSelection(): void {
    this.selectedDestinations = [];
  }

  bulkAdd(): void {
    if (this.selectedDestinations.length === 0) return;
    
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';
    
    this.destinationService.bulkAddDestinations(this.selectedDestinations).subscribe({
      next: (response) => {
        this.successMessage = `Successfully added ${this.selectedDestinations.length} destinations!`;
        // Remove added destinations from the list
        this.selectedDestinations.forEach(selected => {
          const index = this.apiDestinations.findIndex(d => d.countryCode === selected.countryCode);
          if (index > -1) {
            this.apiDestinations.splice(index, 1);
          }
        });
        this.selectedDestinations = [];
        this.applyFilters();
        this.loading = false;
        setTimeout(() => this.successMessage = '', 5000);
      },
      error: (error) => {
        console.error('Error adding destinations:', error);
        this.errorMessage = 'Failed to add destinations. Some may already exist.';
        this.loading = false;
      }
    });
  }

  navigateToApproved(): void {
    this.router.navigate(['/admin/approved']);
  }
}

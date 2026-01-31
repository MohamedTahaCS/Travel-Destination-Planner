import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { DestinationService } from '../../services/destination.service';
import { Destination } from '../../models/destination.model';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent implements OnInit {
  destinations: Destination[] = [];
  wishlist: Destination[] = [];
  searchQuery = '';
  loading = false;
  showWishlist = false;
  page = 0;
  size = 12;
  totalElements = 0;
  errorMessage = '';
  successMessage = '';

  constructor(
    public authService: AuthService,
    private destinationService: DestinationService
  ) {}

  get username(): string {
    return this.authService.getCurrentUser()?.username || 'User';
  }

  ngOnInit(): void {
    this.loadDestinations();
    this.loadWishlist();
  }

  loadDestinations(): void {
    this.loading = true;
    this.destinationService.getAllDestinations(this.page, this.size).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.destinations = response.data.content;
          this.totalElements = response.data.totalElements;
        }
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  loadWishlist(): void {
    this.destinationService.getWishlist().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.wishlist = response.data;
        }
      }
    });
  }

  toggleWishlist(destination: Destination): void {
    if (destination.inWishlist) {
      this.destinationService.removeFromWishlist(destination.id!).subscribe({
        next: () => {
          destination.inWishlist = false;
          this.successMessage = `Removed ${destination.country} from wishlist`;
          this.loadWishlist();
          // Update the destination in the main destinations array as well
          this.updateDestinationInList(destination.id!, false);
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => {
          this.errorMessage = 'Failed to remove from wishlist';
          setTimeout(() => this.errorMessage = '', 3000);
        }
      });
    } else {
      this.destinationService.addToWishlist(destination.id!).subscribe({
        next: () => {
          destination.inWishlist = true;
          this.successMessage = `Added ${destination.country} to wishlist!`;
          this.loadWishlist();
          // Update the destination in the main destinations array as well
          this.updateDestinationInList(destination.id!, true);
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => {
          this.errorMessage = 'Failed to add to wishlist';
          setTimeout(() => this.errorMessage = '', 3000);
        }
      });
    }
  }

  // Helper method to update destination status in the main destinations array
  private updateDestinationInList(destinationId: number, inWishlist: boolean): void {
    const destinationIndex = this.destinations.findIndex(dest => dest.id === destinationId);
    if (destinationIndex !== -1) {
      this.destinations[destinationIndex].inWishlist = inWishlist;
    }
  }

  search(): void {
    if (this.searchQuery.trim()) {
      this.destinationService.searchDestinations(this.searchQuery, this.page, this.size).subscribe({
        next: (response) => {
          if (response.success && response.data) {
            this.destinations = response.data.content;
            this.totalElements = response.data.totalElements;
          }
        }
      });
    } else {
      this.loadDestinations();
    }
  }

  nextPage(): void {
    if ((this.page + 1) * this.size < this.totalElements) {
      this.page++;
      this.loadDestinations();
    }
  }

  previousPage(): void {
    if (this.page > 0) {
      this.page--;
      this.loadDestinations();
    }
  }

  toggleView(): void {
    this.showWishlist = !this.showWishlist;
    // When switching back to browse view, ensure destinations have correct wishlist status
    if (!this.showWishlist) {
      this.syncDestinationsWithWishlist();
    }
  }

  // Helper method to sync destinations array with current wishlist
  private syncDestinationsWithWishlist(): void {
    const wishlistIds = new Set(this.wishlist.map(dest => dest.id));
    this.destinations.forEach(dest => {
      dest.inWishlist = wishlistIds.has(dest.id);
    });
  }

  clearAllWishlist(): void {
    if (confirm(`Are you sure you want to remove all ${this.wishlist.length} destinations from your wishlist?`)) {
      this.destinationService.clearWishlist().subscribe({
        next: () => {
          this.successMessage = 'All destinations removed from wishlist!';
          this.wishlist = [];
          // Update all destinations in the main array to show "Want to Visit"
          this.destinations.forEach(dest => dest.inWishlist = false);
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => {
          this.errorMessage = 'Failed to clear wishlist';
          setTimeout(() => this.errorMessage = '', 3000);
        }
      });
    }
  }
}

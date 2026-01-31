import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { DestinationService } from '../../services/destination.service';
import { Destination } from '../../models/destination.model';

@Component({
  selector: 'app-approved-destinations',
  templateUrl: './approved-destinations.component.html',
  styleUrls: ['./approved-destinations.component.css']
})
export class ApprovedDestinationsComponent implements OnInit {
  destinations: Destination[] = [];
  searchQuery = '';
  loading = false;
  errorMessage = '';
  successMessage = '';
  page = 0;
  size = 12;
  totalElements = 0;
  Math = Math; // Make Math available in template

  constructor(
    public authService: AuthService,
    private destinationService: DestinationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDestinations();
  }

  loadDestinations(): void {
    this.loading = true;
    this.errorMessage = '';
    this.destinationService.getAllDestinations(this.page, this.size).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.destinations = response.data.content;
          this.totalElements = response.data.totalElements;
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading destinations:', error);
        this.errorMessage = 'Failed to load destinations. Please check if backend is running.';
        this.loading = false;
      }
    });
  }

  search(): void {
    if (this.searchQuery.trim()) {
      this.loading = true;
      this.destinationService.searchDestinations(this.searchQuery, this.page, this.size).subscribe({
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
    } else {
      this.loadDestinations();
    }
  }

  deleteDestination(destination: Destination): void {
    if (confirm(`Are you sure you want to delete ${destination.country}?`)) {
      this.destinationService.deleteDestination(destination.id!).subscribe({
        next: () => {
          this.successMessage = `${destination.country} deleted successfully`;
          this.loadDestinations();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => {
          this.errorMessage = 'Failed to delete destination';
          setTimeout(() => this.errorMessage = '', 3000);
        }
      });
    }
  }

  deleteAll(): void {
    if (this.destinations.length === 0) {
      return;
    }

    const confirmMessage = `Are you sure you want to delete ALL ${this.totalElements} destinations? This action cannot be undone!`;
    if (confirm(confirmMessage)) {
      this.loading = true;
      this.errorMessage = '';
      
      this.destinationService.deleteAllDestinations().subscribe({
        next: () => {
          this.successMessage = `Successfully deleted all destinations!`;
          this.loadDestinations();
          setTimeout(() => this.successMessage = '', 5000);
        },
        error: (error) => {
          this.errorMessage = 'Failed to delete all destinations';
          this.loading = false;
          setTimeout(() => this.errorMessage = '', 3000);
        },
        complete: () => {
          this.loading = false;
        }
      });
    }
  }

  private finishDeletion(deletedCount: number, errorCount: number): void {
    this.loading = false;
    if (errorCount === 0) {
      this.successMessage = `Successfully deleted all ${deletedCount} destinations!`;
    } else {
      this.successMessage = `Deleted ${deletedCount} destinations. ${errorCount} failed.`;
    }
    this.loadDestinations();
    setTimeout(() => this.successMessage = '', 5000);
  }

  nextPage(): void {
    if ((this.page + 1) * this.size < this.totalElements) {
      this.page++;
      if (this.searchQuery.trim()) {
        this.search();
      } else {
        this.loadDestinations();
      }
    }
  }

  previousPage(): void {
    if (this.page > 0) {
      this.page--;
      if (this.searchQuery.trim()) {
        this.search();
      } else {
        this.loadDestinations();
      }
    }
  }

  navigateToAdd(): void {
    this.router.navigate(['/admin/add']);
  }
}

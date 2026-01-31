import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, Destination, PageResponse } from '../models/destination.model';

@Injectable({
  providedIn: 'root'
})
export class DestinationService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // Admin endpoints
  fetchFromApi(): Observable<ApiResponse<Destination[]>> {
    return this.http.get<ApiResponse<Destination[]>>(`${this.apiUrl}/admin/destinations/fetch`);
  }

  addDestination(destination: Destination): Observable<ApiResponse<Destination>> {
    return this.http.post<ApiResponse<Destination>>(`${this.apiUrl}/admin/destinations`, destination);
  }

  bulkAddDestinations(destinations: Destination[]): Observable<ApiResponse<Destination[]>> {
    return this.http.post<ApiResponse<Destination[]>>(`${this.apiUrl}/admin/destinations/bulk`, destinations);
  }

  deleteDestination(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/admin/destinations/${id}`);
  }

  deleteAllDestinations(): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/admin/destinations/all`);
  }

  // User endpoints
  getAllDestinations(page: number = 0, size: number = 10): Observable<ApiResponse<PageResponse<Destination>>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<ApiResponse<PageResponse<Destination>>>(`${this.apiUrl}/destinations`, { params });
  }

  searchDestinations(query: string, page: number = 0, size: number = 10): Observable<ApiResponse<PageResponse<Destination>>> {
    const params = new HttpParams()
      .set('query', query)
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<ApiResponse<PageResponse<Destination>>>(`${this.apiUrl}/destinations/search`, { params });
  }

  // Wishlist endpoints
  getWishlist(): Observable<ApiResponse<Destination[]>> {
    return this.http.get<ApiResponse<Destination[]>>(`${this.apiUrl}/wishlist`);
  }

  addToWishlist(destinationId: number): Observable<ApiResponse<void>> {
    return this.http.post<ApiResponse<void>>(`${this.apiUrl}/wishlist/${destinationId}`, {});
  }

  removeFromWishlist(destinationId: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/wishlist/${destinationId}`);
  }

  clearWishlist(): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/wishlist/clear`);
  }
}

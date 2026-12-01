import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {Vehicle, VehicleCreate, VehicleUpdate} from '../../model/vehicle.model';
import { VehicleDetailsDto } from '../../model/vehicle-details.model';
import { VehicleImage } from '../../model/vehicle-image.model';


@Injectable({ providedIn: 'root' })
export class VehicleService {
  private baseUrl = `${environment.urlAddress}/Vehicles`;

  constructor(private http: HttpClient) {}

  getAll(userId?: string): Observable<Vehicle[]> {
    const url = userId ? `${this.baseUrl}?userId=${userId}` : this.baseUrl;
    return this.http.get<Vehicle[]>(url);
  }

  create(dto: VehicleCreate): Observable<Vehicle> {
    return this.http.post<Vehicle>(this.baseUrl, dto);
  }

  update(
    id: string,
    dto: VehicleUpdate,
    currentUserId: string
  ): Observable<Vehicle> {
    return this.http.put<Vehicle>(
      `${this.baseUrl}/${id}?currentUserId=${encodeURIComponent(currentUserId)}`,
      dto
    );
  }

  delete(id: string, currentUserId: string) {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  getById(id: string) {
    return this.http.get<Vehicle>(`${this.baseUrl}/${id}`);
  }

  getDetails(id: string): Observable<VehicleDetailsDto> {
    return this.http.get<VehicleDetailsDto>(
      `${environment.urlAddress}/vehicles/${id}/details`
    );
  }
  getImages(vehicleId: string): Observable<VehicleImage[]> {
    return this.http.get<VehicleImage[]>(
      `${this.baseUrl}/${vehicleId}/images`
    );
  }

  addImage(
    vehicleId: string,
    imageUrl: string,
    currentUserId: string
  ): Observable<VehicleImage> {
    return this.http.post<VehicleImage>(
      `${this.baseUrl}/${vehicleId}/images?currentUserId=${encodeURIComponent(currentUserId)}`,
      {
        imageUrl
      }
    );
  }

  setPrimaryImage(
    vehicleId: string,
    imageId: string,
    currentUserId: string
  ): Observable<void> {
    return this.http.put<void>(
      `${this.baseUrl}/${vehicleId}/images/${imageId}/primary?currentUserId=${encodeURIComponent(currentUserId)}`,
      {}
    );
  }

  deleteImage(
    vehicleId: string,
    imageId: string,
    currentUserId: string
  ): Observable<void> {
    return this.http.delete<void>(
      `${this.baseUrl}/${vehicleId}/images/${imageId}?currentUserId=${encodeURIComponent(currentUserId)}`
    );
  }
}

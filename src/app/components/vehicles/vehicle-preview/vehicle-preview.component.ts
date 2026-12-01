import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { VehicleService } from '../../../services/vehicle/vehicle.service';
import { ImageLightboxComponent } from '../../image-lightbox/image-lightbox.component';
import { UserSessionService } from '../../../services/user-service.service';
import { categories, fuelTypes } from '../vehicle-utils/vehicle-utils';
import {
  VehicleDetailsDto,
  VehicleExpenseHistoryItemDto
} from '../../../model/vehicle-details.model';
import {EXPENSE_CATEGORIES} from '../../expenses-maintanance/expenses-utils/expenses-category';
import { VehicleImage } from '../../../model/vehicle-image.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-vehicle-preview',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    ImageLightboxComponent
  ],
  templateUrl: './vehicle-preview.component.html',
  styleUrl: './vehicle-preview.component.css'
})
export class VehiclePreviewComponent {
  vehicleId: string | null = null;
  details: VehicleDetailsDto | null = null;
  activeImageUrl: string | null = null;
  images: VehicleImage[] = [];

  protected readonly vehicleCategories = categories;
  protected readonly expenseCategories = EXPENSE_CATEGORIES;
  protected readonly fuelTypes = fuelTypes;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private vehicleService: VehicleService,
    private session: UserSessionService
  ) {}

  ngOnInit(): void {
    this.vehicleId = this.route.snapshot.paramMap.get('id');

    if (!this.vehicleId) {
      return;
    }

    this.loadDetails();
  }

  loadDetails(): void {
    const id = this.vehicleId;

    if (!id) {
      return;
    }

    this.vehicleService.getDetails(id)
      .subscribe({
        next: (details: VehicleDetailsDto) => {
          this.details = details;
          this.loadImages();
        },
        error: error => {
          console.error(
            'Nie udało się pobrać szczegółów pojazdu:',
            error
          );
        }
      });
  }
  loadImages(): void {
    const id = this.vehicleId;

    if (!id) {
      return;
    }

    this.vehicleService.getImages(id)
      .subscribe({
        next: images => {
          this.images = images;

          // Obsługa starego zdjęcia przechowywanego bezpośrednio w Vehicle.ImageUrl
          const legacyImageUrl = this.vehicle?.imageUrl;

          if (this.images.length === 0 && legacyImageUrl) {
            this.images = [
              {
                id: 'legacy-image',
                vehicleId: id,
                imageUrl: legacyImageUrl,
                isPrimary: true,
                sortOrder: 0,
                createdAt: new Date().toISOString()
              }
            ];
          }
        },
        error: error => {
          console.error(
            'Nie udało się pobrać zdjęć pojazdu:',
            error
          );
        }
      });
  }
  back(): void {
    this.router.navigate(['/vehicles/user-list']);
  }

  openImage(url: string): void {
    this.activeImageUrl = url;
  }

  openFactureImage(url?: string | null): void {
    if (url) {
      this.activeImageUrl = url;
    }
  }

  closeImage(): void {
    this.activeImageUrl = null;
  }

  get vehicle() {
    return this.details?.vehicle ?? null;
  }

  get expenses(): VehicleExpenseHistoryItemDto[] {
    return this.details?.expenses ?? [];
  }

  get isOwner(): boolean {
    return !!this.details?.isOwner;
  }

  get privateData() {
    return this.details?.privateData ?? null;
  }
  getFuelName(id: number): string {
    return this.fuelTypes.find((f) => f.id === id)?.name ?? 'Inne';
  }
  goToEdit(): void {
    if (!this.vehicleId) return;
    this.router.navigate(['/vehicles/edit', this.vehicleId]);
  }

  deleteVehicle(): void {
    if (!this.vehicleId) return;

    const currentUserId = this.session.userId;
    if (!currentUserId) return;

    const confirmed = confirm('Czy na pewno chcesz usunąć to auto?');
    if (!confirmed) return;

    this.vehicleService.delete(this.vehicleId, currentUserId).subscribe({
      next: () => {
        this.router.navigate(['/vehicles/user-list']);
      },
      error: (err) => {
        console.error('Nie udało się usunąć pojazdu:', err);
      }
    });
  }
  getVehicleCategoryName(id: number): string {
    return this.vehicleCategories.find(category => category.id === id)?.name
      ?? 'Inne';
  }

  getExpenseCategoryName(id: number): string {
    return this.expenseCategories.find(category => category.id === id)?.name
      ?? 'Inne';
  }
}

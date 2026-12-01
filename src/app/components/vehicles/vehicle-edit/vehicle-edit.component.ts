import { Component } from '@angular/core';
import {Vehicle, VehicleUpdate} from '../../../model/vehicle.model';
import {ActivatedRoute, Router} from '@angular/router';
import {VehicleService} from '../../../services/vehicle/vehicle.service';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {categories, fuelTypes} from '../vehicle-utils/vehicle-utils';
import {FilesService} from '../../../services/files.service';
import {of, switchMap} from 'rxjs';
import {UserSessionService} from '../../../services/user-service.service';
import {VehicleImage} from '../../../model/vehicle-image.model';


@Component({
  selector: 'app-vehicle-edit',
  imports: [CommonModule,FormsModule],
  templateUrl: './vehicle-edit.component.html',
  styleUrl: './vehicle-edit.component.css'
})
export class VehicleEditComponent {
  images: VehicleImage[] = [];
  selectedVehicleImage: File | null = null;
  vehicleId!: string;
  id!: string;
  form: VehicleUpdate = {
    userId: '',
    category: 1,
    mark: '',
    model: '',
    year: new Date().getFullYear(),
    horsePower: 0,
    engineCapacity: 1.0,
    fuelType: 1,
    mileage: undefined,
    vin: '',
    imageUrl: '',
    dateInspection: '',
    dateInsurance: ''
  };

  saving = false;
  uploading = false;
  image: File | null = null;
  imageUrl: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private vehicleService: VehicleService,
    private filesService: FilesService,
    private session: UserSessionService
  ) {}

  ngOnInit(): void {
      this.vehicleId = this.route.snapshot.paramMap.get('id')!;
      this.id = this.vehicleId;

      this.loadDetails();
      this.loadImages();
  }

  submit(): void {
    const currentUserId = this.session.userId;

    if (!currentUserId) {
      console.error('Brak zalogowanego użytkownika.');
      return;
    }

    this.saving = true;

    const normalizeDate = (value: string): string => {
      if (!value) {
        return value;
      }

      return value.length === 10
        ? `${value}T00:00:00`
        : value;
    };

    const upload$ = this.image
      ? this.filesService.uploadImage(this.image, 1)
      : of({
        url: this.form.imageUrl
      });

    upload$
      .pipe(
        switchMap((result: { url: string }) => {
          const dto = {
            ...this.form,
            imageUrl: result.url || this.form.imageUrl,
            dateInspection: normalizeDate(this.form.dateInspection),
            dateInsurance: normalizeDate(this.form.dateInsurance)
          };

          console.log('Dane pojazdu:', dto);

          return this.vehicleService.update(
            this.id,
            dto,
            currentUserId
          );
        })
      )
      .subscribe({
        next: () => {
          this.saving = false;
          this.router.navigate(['/vehicles/user-list']);
        },
        error: err => {
          this.saving = false;

          console.error('Nie udało się zaktualizować pojazdu:', err);
          console.error('Treść błędu:', err.error);
        }
      });
  }
  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    this.image = file;
    const reader = new FileReader();
    reader.onload = () => this.imageUrl = reader.result as string;
    reader.readAsDataURL(file);
  }
  toDateInput(value: string | null | undefined): string {
    if (!value) return '';
    return value.split('T')[0];
  }

  onVehicleImageSelected(event: Event): void {
    console.log("testt");
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    console.log(file);

    if (!file || !this.vehicleId || !this.session.userId) {
      return;
    }

    this.filesService
      .uploadImage(file, 1)
      .pipe(
        switchMap(result =>
          this.vehicleService.addImage(
            this.vehicleId!,
            result.url,
            this.session.userId!
          )
        )
      )
      .subscribe({
        next: () => {
          this.loadImages();
          input.value = '';
        },
        error: error => {
          console.error('Nie udało się dodać zdjęcia:', error);
        }
      });
  }
  setPrimaryImage(image: VehicleImage): void {
    if (!this.vehicleId || !this.session.userId) {
      return;
    }

    this.vehicleService
      .setPrimaryImage(
        this.vehicleId,
        image.id,
        this.session.userId
      )
      .subscribe({
        next: () => {
          this.loadImages();
          this.loadDetails();
        },
        error: error => {
          console.error(
            'Nie udało się ustawić zdjęcia profilowego:',
            error
          );
        }
      });
  }
  deleteVehicleImage(image: VehicleImage): void {
    if (!this.vehicleId || !this.session.userId) {
      return;
    }

    if (!confirm('Czy na pewno usunąć to zdjęcie?')) {
      return;
    }

    this.vehicleService
      .deleteImage(
        this.vehicleId,
        image.id,
        this.session.userId
      )
      .subscribe({
        next: () => {
          this.loadImages();
          this.loadDetails();
        },
        error: error => {
          console.error('Nie udało się usunąć zdjęcia:', error);
        }
      });
  }

  loadImages(): void {
    if (!this.vehicleId) {
      return;
    }

    this.vehicleService
      .getImages(this.vehicleId)
      .subscribe({
        next: images => {
          this.images = images;

          const oldImageUrl = this.form.imageUrl;
          if (
            this.images.length === 0 &&
            oldImageUrl
          ) {
            this.images = [
              {
                id: 'legacy-image',
                vehicleId: this.vehicleId!,
                imageUrl: oldImageUrl,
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
  loadDetails(): void {
    this.vehicleService.getById(this.vehicleId)
      .subscribe({
        next: (vehicle: Vehicle) => {
          this.form.imageUrl = vehicle.imageUrl;
        },
        error: error => {
          console.error(
            'Nie udało się odświeżyć danych pojazdu:',
            error
          );
        }
      });
  }
  protected readonly categories = categories;
  protected readonly fuelTypes = fuelTypes;
}

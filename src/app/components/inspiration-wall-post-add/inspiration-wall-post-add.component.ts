import {Component, ElementRef, HostListener, Input} from '@angular/core';
import {FormBuilder, FormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import {UserSessionService} from '../../services/user-service.service';
import {of, switchMap} from 'rxjs';
import {FilesService} from '../../services/files.service';
import {InspirationWallService} from '../../services/inspiration-wall/inspiration-wall.service';
import {CommonModule} from '@angular/common';
import {Vehicle} from '../../model/vehicle.model';
import {VehicleService} from '../../services/vehicle/vehicle.service';

@Component({
  selector: 'app-inspiration-wall-post-add',
  templateUrl: './inspiration-wall-post-add.component.html',
  imports: [
    FormsModule,CommonModule
  ],
  styleUrls: ['./inspiration-wall-post-add.component.css']
})
export class InspirationWallPostAddComponent {

  @Input() selectedVehicleId: string | null = null;

  isOpen = false;
  vehicles: Vehicle[] = [];
  imageFile: File | null = null;
  previewImage: string | null = null;
  description: string = "";
constructor(private router: Router,
           private session: UserSessionService, private filesService: FilesService,
            private inspirationWallService: InspirationWallService,
            private vehicleService: VehicleService,
            private el: ElementRef) {
}
ngOnInit() {
  this.loadVehicles();
}
  loadVehicles(): void {
    const userId = this.session.userId;
    if (!userId) return;

    this.vehicleService.getAll(userId).subscribe({
      next: (vehicles) => {
        this.vehicles = vehicles;

        if (!this.selectedVehicleId && vehicles.length > 0) {
          this.selectedVehicleId = vehicles[0].id;
        }
      }
    });
  }
  onVehicleChange(id: string) {
    this.selectedVehicleId = id;
  }
  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      this.imageFile = null;
      this.previewImage = null;
      return;
    }

    this.imageFile = file;
    const reader = new FileReader();
    reader.onload = () => (this.previewImage = reader.result as string);
    reader.readAsDataURL(file);
  }
  isSubmitting = false;

  submitPost(): void {
    if (this.isSubmitting) return;
    const userId = this.session.userId;

    if (!userId) {
      console.error('Brak zalogowanego użytkownika.');
      return;
    }

    if (!this.description.trim()) {
      console.error('Opis posta jest wymagany.');
      return;
    }

    const formData = new FormData();

    formData.append('UserId', userId);
    formData.append('Description', this.description.trim());
    if (this.selectedVehicleId && this.selectedVehicleId !== '') {
      formData.append('VehicleId', this.selectedVehicleId);
        // formData.append('VehicleId', this.selectedVehicleId);
        // formData.append('VehicleId', this.selectedVehicleId);
        // formData.append('VehicleId', this.selectedVehicleId);

    }

    const upload$ = this.imageFile
      ? this.filesService.uploadImage(this.imageFile, 2)
      : of({url: ''});

    this.isSubmitting = true;

    upload$
      .pipe(
        switchMap((result: { url: string }) => {
          console.log('Cloudinary URL:', result.url);

          formData.append('PhotoUrl', result.url);

          return this.inspirationWallService.post(formData);
        })
      )
      .subscribe({
        next: response => {
          console.log('Post został zapisany:', response);
          this.router.navigate(['/inspiration']);
        },
        error: err => {
          console.error('Błąd podczas zapisywania posta:', err);
          console.error('Status:', err.status);
          console.error('Adres:', err.url);
          console.error('Treść:', err.error);
        }
      });
  }
  get selectedVehicle() {
    return this.vehicles.find(v => String(v.id) === String(this.selectedVehicleId));
  }


  isSelected(v: Vehicle): boolean {
    return String(v.id) === String(this.selectedVehicleId);
  }

  toggle(): void {
    this.isOpen = !this.isOpen;
  }

  select(v: Vehicle): void {
    this.isOpen = false;
    this.onVehicleChange(v.id);
  }


// close on outside click
  @HostListener('document:click', ['$event'])
  onDocumentClick(e: MouseEvent): void {
    if (!this.el.nativeElement.contains(e.target)) this.isOpen = false;
  }

// close on Escape
  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.isOpen = false;
  }

}

import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

export interface CommunityFilters {
  searchText: string;
  carModel: string;
}

@Component({
  selector: 'app-community-filters',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './community-filters.component.html',
  styleUrl: './community-filters.component.css'
})
export class CommunityFiltersComponent {
  @Input() carModels: string[] = [];

  @Output() filtersChange = new EventEmitter<CommunityFilters>();

  searchText = '';
  selectedCarModel = '';

  applyFilters(): void {
    this.filtersChange.emit({
      searchText: this.searchText,
      carModel: this.selectedCarModel
    });
  }

  clearFilters(): void {
    this.searchText = '';
    this.selectedCarModel = '';
    this.applyFilters();
  }
}

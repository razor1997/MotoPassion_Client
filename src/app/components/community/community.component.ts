import { Component, OnInit } from '@angular/core';
import { UserCardComponent } from '../user-card/user-card.component';
import { NgFor } from '@angular/common';
import { CommunityService } from '../../services/community/community.service';
import { CommonModule } from '@angular/common';
import { CommunityUser } from '../../model/community-user';
import { CommunityFiltersComponent, CommunityFilters } from '../community-filters/community-filters.component';
import { UserSessionService } from '../../services/user-service.service';

@Component({
  selector: 'app-community',
  imports: [
    UserCardComponent, NgFor, CommonModule, CommunityFiltersComponent
  ],
  standalone: true,
  templateUrl: './community.component.html',
  styleUrl: './community.component.css'
})
export class CommunityComponent implements OnInit {
  users: CommunityUser[] = [];
  filteredUsers: CommunityUser[] = [];
  loading = true;

  carModels: string[] = [];

  private currentFilters: CommunityFilters = {
    searchText: '',
    carModel: ''
  };

  currentUserId: string | null = null;

  constructor(
    private communityService: CommunityService,
    private session: UserSessionService
  )
  {
    this.currentUserId = this.session.userId;
  }

  ngOnInit(): void {
    this.communityService.getUsers().subscribe({
      next: users => {
        this.users = users;
        this.filteredUsers = users;

        this.carModels = [
          ...new Set(
            users
              .map(user => user.carModel)
              .filter(model => !!model)
          )
        ].sort();

        this.loading = false;
      },
      error: err => {
        console.error('Error loading community', err);
        this.loading = false;
      }
    });
  }

  onFiltersApplied(filters: CommunityFilters): void {
    this.currentFilters = filters;
    this.applyFilters();
  }

  private applyFilters(): void {
    const { searchText, carModel } = this.currentFilters;
    const search = searchText.trim().toLowerCase();
    const selectedModel = carModel.trim().toLowerCase();

    this.filteredUsers = this.users.filter(user => {
      const searchableText = [
        user.name,
        user.surname,
        user.userName,
        user.carModel,
        user.bio,
        user.baseLocation
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      const matchesSearch =
        !search || searchableText.includes(search);

      const matchesCar =
        !selectedModel ||
        user.carModel?.toLowerCase().includes(selectedModel);

      return matchesSearch && matchesCar;
    });
  }
}

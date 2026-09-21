import {
  Component,
  Input,
  OnInit
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CommunityUser } from '../../model/community-user';
import { CommunityService } from '../../services/community/community.service';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-card.component.html',
  styleUrls: ['./user-card.component.css']
})
export class UserCardComponent implements OnInit {
  @Input() user: CommunityUser | undefined;
  @Input() currentUserId: string | null = null;

  isFollowing = false;
  followLoading = false;

  constructor(
    private communityService: CommunityService
  ) {}

  ngOnInit(): void {
    this.loadFollowingStatus();
  }

  private loadFollowingStatus(): void {
    if (!this.user || !this.currentUserId)
      return;

    if (this.user.id === this.currentUserId)
      return;

    this.communityService
      .isFollowing(this.currentUserId, this.user.id)
      .subscribe({
        next: result => {
          this.isFollowing = result;
        },
        error: error => {
          console.error('Nie udało się pobrać statusu obserwowania', error);
        }
      });
  }

  toggleFollow(event: Event): void {
    event.stopPropagation();

    if (!this.user || !this.currentUserId)
      return;

    if (this.user.id === this.currentUserId || this.followLoading)
      return;

    this.followLoading = true;

    const request = this.isFollowing
      ? this.communityService.unfollowUser(
        this.currentUserId,
        this.user.id
      )
      : this.communityService.followUser(
        this.currentUserId,
        this.user.id
      );

    request.subscribe({
      next: () => {
        this.isFollowing = !this.isFollowing;
        this.followLoading = false;
      },
      error: error => {
        console.error('Nie udało się zmienić obserwowania', error);
        this.followLoading = false;
      }
    });
  }
}

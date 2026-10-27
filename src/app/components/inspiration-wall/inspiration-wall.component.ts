import { Component } from '@angular/core';
import {NgFor, NgIf} from '@angular/common';
import {CommunityPost} from '../../model/community-post';
import {InspirationWallService} from '../../services/inspiration-wall/inspiration-wall.service';
import {InpirationWallPostComponent} from '../inpiration-wall-post/inpiration-wall-post.component';
import { UserSessionService } from '../../services/user-service.service';

type InspirationTab = 'following' | 'discover';
@Component({
  selector: 'app-inspiration-wall',
  standalone: true,
  imports: [NgFor, NgIf, InpirationWallPostComponent],
  templateUrl: './inspiration-wall.component.html',
  styleUrls: ['./inspiration-wall.component.css']
})

export class InspirationWallComponent {

  posts: CommunityPost[] = [];
  followingPosts: CommunityPost[] = [];

  activeTab: InspirationTab = 'following';

  setActiveTab(tab: InspirationTab): void {
    this.activeTab = tab;
  }
  // inspirations = [
  //   {place: 'Whenever', viewImageUrl: 'https://res.cloudinary.com/dksxe4clc/image/upload/v1686434783/kaqfzsyiwqmhfqi89dmb.jpg', mapImageUrl: 'https://res.cloudinary.com/dksxe4clc/image/upload/v1660247933/kupr90zhulz0ai2rswhv.jpg' },
  //   { place: 'Whenever',viewImageUrl: 'https://res.cloudinary.com/dksxe4clc/image/upload/v1686434783/kaqfzsyiwqmhfqi89dmb.jpg', mapImageUrl: 'https://res.cloudinary.com/dksxe4clc/image/upload/v1660247933/kupr90zhulz0ai2rswhv.jpg' },
  // ];


  constructor(private inspirationWallervice: InspirationWallService,
              private session: UserSessionService) {}
  ngOnInit(): void {
    this.inspirationWallervice.getPosts().subscribe({
      next: posts => {
        this.posts = posts;
      },
      error: error => {
        console.error('Nie udało się pobrać wszystkich postów', error);
      }
    });

    const currentUserId = this.session.userId;

    if (!currentUserId) {
      this.followingPosts = [];
      return;
    }

    this.inspirationWallervice
      .getFollowingPosts(currentUserId)
      .subscribe({
        next: posts => {
          this.followingPosts = posts;
        },
        error: error => {
          console.error(
            'Nie udało się pobrać postów obserwowanych użytkowników',
            error
          );

          this.followingPosts = [];
        }
      });
  }
}

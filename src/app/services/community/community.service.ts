import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {environment} from '../../environments/environment';
import {CommunityUser} from '../../model/community-user';
import {UserPublicProfileDto} from '../../model/user-public-profile';


@Injectable({
  providedIn: 'root'
})
export class CommunityService {

  constructor(private https: HttpClient) {}

  getUsers(): Observable<CommunityUser[]> {
    console.log('pobieranie innych użytkowników' + `${environment.urlAddress}/users`);
    return this.https.get<CommunityUser[]>(`${environment.urlAddress}/users`);
  }
  getUserById(id: string): Observable<CommunityUser> {
    return this.https.get<CommunityUser>(`${environment.urlAddress}/users/${id}`);
  }
  getPublicProfile(id: string): Observable<UserPublicProfileDto> {
    return this.https.get<UserPublicProfileDto>(
      `${environment.urlAddress}/users/user-profile/${id}`
    );
  }
    followUser(
      followerId: string,
      followedId: string
    ): Observable<void> {
      return this.https.post<void>(
        `${environment.urlAddress}/follows/${followedId}?followerId=${followerId}`,
        {}
      );
    }

    unfollowUser(
      followerId: string,
      followedId: string
    ): Observable<void> {
      return this.https.delete<void>(
        `${environment.urlAddress}/follows/${followedId}?followerId=${followerId}`
      );
    }

    isFollowing(
      followerId: string,
      followedId: string
    ): Observable<boolean> {
      return this.https.get<boolean>(
        `${environment.urlAddress}/follows/${followedId}/status?followerId=${followerId}`
      );
    }
}

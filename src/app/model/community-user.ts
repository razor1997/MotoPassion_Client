export interface CommunityUser {
  id: string;
  userName: string;
  email: string;
  avatarUrl: string;
  bio: string;
  carModel: string;
  name: string;
  surname: string;
  baseLocation: string;
  eventParticipantIds: string[] | null;
}

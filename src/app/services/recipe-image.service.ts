import { environment } from '@/environments/environment.prod';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class RecipeImageService {
  dummy_image: string = "./assets/images/dummy_food.png";

  getImage(id: string | null, youtubeUrl: string | null): string {
// `${environment.supabaseURL}/storage/v1/object/public/recipe-images/${id}/main.png`
    return this.getYoutubeThumbnail(youtubeUrl) ||
    this.dummy_image;
  }

  private getYoutubeThumbnail(youtubeUrl: string | null): string | null {
    if (!youtubeUrl) return null;

    try {
      const url = new URL(youtubeUrl);
      const host = url.hostname.toLowerCase();

      let videoId: string | null = null;

      if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(host)) {
        videoId =
          url.searchParams.get('v') ||
          url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1] ||
          null;
      } else if (['youtu.be', 'www.youtu.be'].includes(host)) {
        videoId = url.pathname.split('/')[1];
      }

      if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
        return null;
      }

      return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
    } catch {
      return null;
    }
  }
}

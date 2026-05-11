import { WebPlugin } from '@capacitor/core';

import type { YoutubePlayerPlugin } from './definitions';

export class YoutubePlayerWeb extends WebPlugin implements YoutubePlayerPlugin {

  async play(options: any): Promise<any> {

    console.log("YoutubePlayerWeb play called", options);

    console.warn("Youtube player not supported on web");

    return {
      status: "web fallback"
    };
  }
}

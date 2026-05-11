import { WebPlugin } from '@capacitor/core';
import type { YoutubePlayerPlugin } from './definitions';
export declare class YoutubePlayerWeb extends WebPlugin implements YoutubePlayerPlugin {
    play(options: any): Promise<any>;
}

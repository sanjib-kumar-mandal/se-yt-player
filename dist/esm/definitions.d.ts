export interface YoutubePlayerPlugin {
    play(options: {
        videoId: string;
    }): Promise<{
        status: string;
    }>;
}

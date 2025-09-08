import { Body, Controller, Get, Param, Put } from '@nestjs/common';

@Controller('listened-songs')
export class ListenedSongsController {
    /**
     * able to get all listened songs of a user
     * able to get listened songs of a user by songId
     */
    @Get(':userId')
    getListenedSongs(@Param('userId') userId: string) {
        // Logic to get all listened songs of a user
        return `Listened songs for user with ID: ${userId}`;
    }

    // update the listened song duration for a user body having the songId and listenedDuration
    @Put(':userId')
    updateListenedSong(@Param('userId') userId: string, @Body() body: { songId: string; listenedDuration: number }) {
        // Logic to update listened song duration for a user
        return `Update listened song for user with ID: ${userId} and song ID: ${body.songId} to duration: ${body.listenedDuration}`;
    }
}

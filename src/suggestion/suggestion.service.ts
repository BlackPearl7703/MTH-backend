import { Injectable } from '@nestjs/common';
const YoutubeMusicApi = require('youtube-music-api');

const api = new YoutubeMusicApi();

@Injectable()
export class SuggestionService {
  async getSuggestion(query: string): Promise<string[]> {
    let results: any = [];
    const stringQuery = query
    await api
      .initalize() // Retrieves Innertube Config
      .then(async (info) => {
        await api
          .getSearchSuggestions(`${stringQuery}`) // Retrieves Search Suggestions
          .then((result) => {
           
            console.log(result);
            results.push(result);
          })
          // api.search("dheere", "song").then(result => console.log(result)) // just search for songs
          .catch((err) => {
            console.error('Error fetching search suggestions:', err);
          });
      })
      .catch((err) => {
        console.error('Error initializing YouTube Music API:', err);
      });

    console.log('results', results);
    return results[0];
  }
}

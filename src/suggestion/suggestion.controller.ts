import { Body, Controller, Get, Param } from '@nestjs/common';
import { SuggestionService } from './suggestion.service';
import { IsPublic } from 'src/allow-anno';

@Controller('suggestion')
export class SuggestionController {
  // accepts a song name as input and shows suggestion
  constructor(private readonly suggestionService: SuggestionService) {}
  @IsPublic()
  @Get(':query')
  async getSuggestion(@Param('query') query: string): Promise<string[]> {
    console.log('Received param:', query);
    return await this.suggestionService.getSuggestion(query);
  }
}

import { Test, TestingModule } from '@nestjs/testing';
import { ListenedSongsService } from './listened-songs.service';

describe('ListenedSongsService', () => {
  let service: ListenedSongsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ListenedSongsService],
    }).compile();

    service = module.get<ListenedSongsService>(ListenedSongsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

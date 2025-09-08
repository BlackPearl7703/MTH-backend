import { Test, TestingModule } from '@nestjs/testing';
import { ListenedSongsController } from './listened-songs.controller';

describe('ListenedSongsController', () => {
  let controller: ListenedSongsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ListenedSongsController],
    }).compile();

    controller = module.get<ListenedSongsController>(ListenedSongsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});

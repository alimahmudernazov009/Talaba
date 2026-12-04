import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { NewsService } from './news.service';

@ApiTags('news')
@Controller('news')
export class NewsController {
  constructor(private readonly news: NewsService) {}

  @Get()
  @ApiOperation({ summary: 'Ommaviy nashr qilingan yangiliklar' })
  list() {
    return this.news.listPublished();
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Yangilik sahifasi' })
  get(@Param('slug') slug: string) {
    return this.news.getPublished(slug);
  }
}

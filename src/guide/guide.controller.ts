import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common';
import { GuideService } from './guide.service.js';
import { CreateGuideDto } from './dto/create-guide.dto.js';
import { UpdateGuideDto } from './dto/update-guide.dto.js';
import { SessionAuthGuard } from '../auth/auth.guard.js';
import { AdminGuard } from '../common/guards/admin.guard.js';
import { findGuidesQueryDto } from './dto/find-guides-query.dto.js';

@Controller('guide')
export class GuideController {
  constructor(private readonly guideService: GuideService) {}
  @UseGuards(SessionAuthGuard, AdminGuard)
  @Post()
  create(@Request() req, @Body() createGuideDto: CreateGuideDto) {
    return this.guideService.createGuide(req.user.id, createGuideDto);
  }

  @Get()
  findAll(@Query() query: findGuidesQueryDto) {
    return this.guideService.findAll(query);
  }

  @Get(':id')
  findGuideById(@Param('id') id: string) {
    return this.guideService.findGuideById(id);
  }

  @UseGuards(SessionAuthGuard, AdminGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateGuideDto: UpdateGuideDto) {
    return this.guideService.update(+id, updateGuideDto);
  }

  @UseGuards(SessionAuthGuard, AdminGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.guideService.remove(+id);
  }
}

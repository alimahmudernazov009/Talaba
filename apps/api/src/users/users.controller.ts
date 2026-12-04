import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get(':username')
  @ApiOperation({ summary: 'Ommaviy foydalanuvchi profilini ko‘rish' })
  profile(@Param('username') username: string) {
    return this.users.profile(username);
  }

  @Get(':username/activity')
  @ApiOperation({ summary: 'Foydalanuvchi faolligini ko‘rish' })
  activity(@Param('username') username: string) {
    return this.users.activity(username);
  }

  @Get(':username/certificates')
  @ApiOperation({ summary: 'Foydalanuvchi sertifikatlarini ko‘rish' })
  certificates(@Param('username') username: string) {
    return this.users.certificates(username);
  }

  @Get(':username/badges')
  @ApiOperation({ summary: 'Foydalanuvchi nishonlarini ko‘rish' })
  badges(@Param('username') username: string) {
    return this.users.badges(username);
  }
}

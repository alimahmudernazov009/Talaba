import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthenticatedUser } from '../auth/jwt.strategy';
import { CurrentUser } from '../auth/user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UsersService } from './users.service';

@ApiTags('profile')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('me/profile')
export class ProfileController {
  constructor(private readonly users: UsersService) {}

  @Get()
  @ApiOperation({ summary: 'Joriy foydalanuvchi profilini ko‘rish' })
  profile(@CurrentUser() user: AuthenticatedUser) {
    return this.users.myProfile(user.id);
  }

  @Patch()
  @ApiOperation({ summary: 'Joriy foydalanuvchi profilini yangilash' })
  update(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: UpdateProfileDto,
  ) {
    return this.users.updateMyProfile(user.id, dto);
  }
}

import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean } from 'class-validator';

export class UpdateProgressDto {
  @ApiProperty({ example: true })
  @IsBoolean()
  completed!: boolean;
}

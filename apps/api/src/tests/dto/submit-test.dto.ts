import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsObject, IsOptional, Max, Min } from 'class-validator';

export class SubmitTestDto {
  @ApiProperty({ example: { 'question-uuid': 'option-uuid' } })
  @IsObject()
  answers!: Record<string, string>;

  @ApiPropertyOptional({ minimum: 0, maximum: 1000, default: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1000)
  tabSwitchCount?: number;
}

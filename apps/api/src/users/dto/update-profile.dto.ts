import { Transform } from 'class-transformer';
import { IsBoolean, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  @MaxLength(120)
  fullName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  bio?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  university?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  faculty?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  city?: string | null;

  @Transform(({ value }) => (value === '' ? null : value))
  @IsOptional()
  @IsUrl({ require_protocol: true })
  @MaxLength(2048)
  githubUrl?: string | null;

  @Transform(({ value }) => (value === '' ? null : value))
  @IsOptional()
  @IsUrl({ require_protocol: true })
  @MaxLength(2048)
  telegramUrl?: string | null;

  @IsOptional()
  @IsBoolean()
  isPublic?: boolean;
}

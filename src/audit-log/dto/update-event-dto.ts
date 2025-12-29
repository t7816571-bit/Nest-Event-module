import { IsOptional, IsString, IsBoolean, IsInt } from 'class-validator';

export class UpdateEventDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  startDateTime?: string;

  @IsOptional()
  @IsString()
  endDateTime?: string;

  @IsOptional()
  @IsString()
  repeatFrequency?: string;

  @IsOptional()
  @IsString()
  meetingUrl?: string;

  @IsOptional()
  @IsInt()
  capacity?: number;

  @IsOptional()
  @IsBoolean()
  sendNotification?: boolean;

  @IsOptional()
  @IsBoolean()
  showParticipantList?: boolean;

  @IsOptional()
  @IsString()
  documentUrl?: string;
}

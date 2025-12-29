import { ApiProperty } from '@nestjs/swagger';
import { IsDateString } from 'class-validator';

export class CalendarQueryDto {
  @ApiProperty({
    example:"2025-12-01",
    description:'start date(ISO format)'
  })
  @IsDateString()
  from: string;
  @ApiProperty({
    example:"2025-12-31",
    description:'start date(ISO format)'
  })
  @IsDateString()
  to: string;
}
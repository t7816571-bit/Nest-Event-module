import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsInt, IsOptional, IsString } from "class-validator";

export class createEventDto{
      @ApiProperty({
        description:'title'
      })
    @IsString()
    title:string;
    @ApiProperty({
        description:'description'
      })
    @IsString()
    description: string;
     @ApiProperty({
        description:'image'
      })
    @IsOptional()
    image?: string;
     @ApiProperty({
    example:"2025-12-01",
    description:'start date(ISO format)'
  })
    @IsString()
    startDateTime: string;
 @ApiProperty({
    example:"2025-12-31",
    description:'to date(ISO format)'
  })
    @IsString()
    endDateTime: string;
 @ApiProperty({
    description:''
  })
    @IsString()
    repeatFrequency: string;
 @ApiProperty({
    description:'meeting url'
  })
   @IsOptional()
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
}
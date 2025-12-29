// // import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateAuditLogDto {
  // @IsString()
  // @IsNotEmpty()
  action: string;

  // @IsString()
  // @IsNotEmpty()
  details: string;

  // @IsOptional()
  userId?: number;
}

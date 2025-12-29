import { BadRequestException, Injectable } from '@nestjs/common';
import { CalendarQueryDto } from 'src/audit-log/dto/calendar-query-dto';
import { createEventDto } from 'src/audit-log/dto/create-event.dto';
import { UpdateEventDto } from 'src/audit-log/dto/update-event-dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class EventsService {
   constructor(private prisma:PrismaService){}
   createEvent(data:createEventDto){
    return this.prisma.event.create({
        data:{
            ...data,
            startDateTime:new Date(data.startDateTime),
            endDateTime:new Date(data.endDateTime)
        },
    });
   }
// get all event api
   getAllEvents(){
    return this.prisma.event.findMany({
        orderBy:{createdAt:'desc'}
    });
   }

// get calendar api
   async getCalendarEvents(query:CalendarQueryDto){
    const{from, to}=query;
    const fromDate = new Date(from);
    const toDate = new Date(to);
    if(!from || !to){
        throw new BadRequestException('from and to query params are required')
    }
    if (isNaN(fromDate.getTime()) || isNaN(toDate.getTime())) {
    throw new BadRequestException(
      'Invalid date format. Use ISO format (YYYY-MM-DD or ISO string)'
    );
  }
    return this.prisma.event.findMany({
        where:{
            startDateTime:{
                gte:fromDate,
                lte:toDate,
            },
        },
        select:{
            id:true,
            title:true,
            startDateTime:true,
            endDateTime:true,
        },
        orderBy:{
            startDateTime:"asc",
        },
    });
   }
   // update event 
   async updateEvent(id:string,data:UpdateEventDto){
    return this.prisma.event.update({
        where:{id},
        data:{
            ...data,
            startDateTime:data.startDateTime? new Date(data.startDateTime):undefined,
            endDateTime:data.endDateTime? new Date(data.endDateTime):undefined,
        },
    });
   }
   //delete event
   async deletEvent(id:string){
    return this.prisma.event.delete({
        where:{id},
    });
   }

   // Attach document to event
   async attachDocument(id: string, documentUrl: string) {
    return this.prisma.event.update({
        where: { id },
        data: { documentUrl },
    });
   }
}

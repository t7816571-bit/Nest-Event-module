import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { EventsService } from './events.service';
import { get } from 'http';
import { createEventDto } from 'src/audit-log/dto/create-event.dto';
import { CalendarQueryDto } from 'src/audit-log/dto/calendar-query-dto';
import { UpdateEventDto } from 'src/audit-log/dto/update-event-dto';

@Controller('events')
export class EventsController {
    constructor(private readonly eventsService:EventsService){}

    @Post()
    createEvent(@Body() body:createEventDto){
        return this.eventsService.createEvent(body);
    }
    @Get()
    getEvents(){
        return this.eventsService.getAllEvents();
    }
    @Get('calendar')
    getCalendarEvents(@Query() query: CalendarQueryDto){
        return this.eventsService.getCalendarEvents(query);
    }

    // Attach document to event - MUST come before :id routes
    @Post(':id/document')
    attachDocument(
        @Param('id') id: string,
        @Body() body: { documentUrl: string }
    ) {
        return this.eventsService.attachDocument(id, body.documentUrl);
    }

    @Put(':id')
    updateEvent(
        @Param('id') id:string,
        @Body() body:UpdateEventDto,
    ){
        return this.eventsService.updateEvent(id,body);
    }
    //delete event
    @Delete(":id")
    deleteEvent(@Param('id')id:string){
        return this.eventsService.deletEvent(id);
    }
}

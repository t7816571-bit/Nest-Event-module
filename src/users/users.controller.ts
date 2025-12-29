import { Body, Controller, Delete, Get, Param, Patch, Query } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  // GET /users?role=Student&status=Active&subscription=Monthly
  @Get()
  getUsers(@Query() filter: any) {
    return this.usersService.getUsers(filter);
  }

  @Get(':id')
  getUser(@Param('id') id: string) {
    return this.usersService.getUser(+id);
  }

  @Patch(':id/role')
  updateRole(@Param('id') id: string, @Body() body: { role: string }) {
    return this.usersService.updateRole(+id, body.role);
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() body: { status: string }) {
    return this.usersService.updateStatus(+id, body.status);
  }

  @Delete(':id')
  removeUser(@Param('id') id: string) {
    return this.usersService.removeUser(+id);
  }

  @Get('suspended/all')
  suspendedUsers() {
    return this.usersService.getSuspended();
  }

  @Get('banned/all')
  bannedUsers() {
    return this.usersService.getBanned();
  }

  @Patch(':id/lift')
  liftSuspension(@Param('id') id: string) {
    return this.usersService.liftSuspension(+id);
  }

  @Patch(':id/reinstate')
  reinstate(@Param('id') id: string) {
    return this.usersService.reinstate(+id);
  }
}

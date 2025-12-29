import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  getUsers(filter: any) {
    const { role, status, subscription } = filter;

    return this.prisma.user.findMany({
      where: {
        role: role && role !== 'All' ? role : undefined,
        status: status && status !== 'All' ? status : undefined,
        subscription: subscription && subscription !== 'All' ? subscription : undefined,
      },
    });
  }

  getUser(id: number) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async updateRole(id: number, role: string) {
    const user = await this.prisma.user.update({
      where: { id },
      data: { role },
    });

    await this.prisma.auditLog.create({
      data: {
        action: 'Role Updated',
        details: `User ${id} changed role to ${role}`,
        userId: id,
      },
    });

    return user;
  }

  async updateStatus(id: number, status: string) {
    const user = await this.prisma.user.update({
      where: { id },
      data: { status },
    });

    await this.prisma.auditLog.create({
      data: {
        action: 'Status Updated',
        details: `User ${id} changed status to ${status}`,
        userId: id,
      },
    });

    return user;
  }

  removeUser(id: number) {
    return this.prisma.user.delete({ where: { id } });
  }

  getSuspended() {
    return this.prisma.user.findMany({ where: { status: 'Suspended' } });
  }

  getBanned() {
    return this.prisma.user.findMany({ where: { status: 'Banned' } });
  }

  liftSuspension(id: number) {
    return this.updateStatus(id, 'Active');
  }

  reinstate(id: number) {
    return this.updateStatus(id, 'Active');
  }
}

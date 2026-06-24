import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';
import { CreateClassroomDto } from './dto/create-classroom.dto';
import { UpdateClassroomDto } from './dto/update-classroom.dto';

@Injectable()
export class ClassroomsService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateClassroomDto) {
    const { type, ...data } = dto;
    return this.prisma.classroom.create({
      data: { ...data, type: type ?? 'CLASSROOM' },
    });
  }

  findAll() {
    return this.prisma.classroom.findMany({ where: { isActive: true } });
  }

  async findOne(id: number) {
    const classroom = await this.prisma.classroom.findUnique({ where: { id } });
    if (!classroom) throw new NotFoundException('Classroom not found');
    return classroom;
  }

  update(id: number, dto: UpdateClassroomDto) {
    return this.prisma.classroom.update({ where: { id }, data: dto });
  }

  remove(id: number) {
    return this.prisma.classroom.update({ where: { id }, data: { isActive: false } });
  }
}

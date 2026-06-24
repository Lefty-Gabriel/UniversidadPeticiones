import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Injectable()
export class StudentsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateStudentDto) {
    const code = `S${String(dto.userId).padStart(4, '0')}`;
    return this.prisma.student.create({
      data: { ...dto, code },
      include: { user: true, degree: true },
    });
  }

  findAll() {
    return this.prisma.student.findMany({
      where: { isActive: true },
      include: { user: true, degree: true },
    });
  }

  async findOne(id: number) {
    const student = await this.prisma.student.findUnique({
      where: { id },
      include: { user: true, degree: true, enrollments: { include: { subject: true, period: true } } },
    });
    if (!student) throw new NotFoundException('Student not found');
    return student;
  }

  update(id: number, dto: UpdateStudentDto) {
    return this.prisma.student.update({ where: { id }, data: dto });
  }

  remove(id: number) {
    return this.prisma.student.update({ where: { id }, data: { isActive: false } });
  }
}

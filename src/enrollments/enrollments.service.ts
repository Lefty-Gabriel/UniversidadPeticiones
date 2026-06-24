import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';
import { CreateEnrollmentDto } from './dto/create-enrollment.dto';

@Injectable()
export class EnrollmentsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateEnrollmentDto) {
    const existing = await this.prisma.enrollment.findUnique({
      where: {
        studentId_subjectId_periodId: dto,
      },
    });
    if (existing) throw new ConflictException('Student already enrolled in this subject for this period');

    return this.prisma.enrollment.create({
      data: dto,
      include: { student: { include: { user: true } }, subject: true, period: true },
    });
  }

  findAll() {
    return this.prisma.enrollment.findMany({
      include: { student: { include: { user: true } }, subject: true, period: true, grade: true },
    });
  }

  async findOne(id: number) {
    const enrollment = await this.prisma.enrollment.findUnique({
      where: { id },
      include: { student: { include: { user: true } }, subject: true, period: true, grade: true },
    });
    if (!enrollment) throw new NotFoundException('Enrollment not found');
    return enrollment;
  }

  async remove(id: number) {
    await this.prisma.grade.deleteMany({ where: { enrollmentId: id } });
    return this.prisma.enrollment.delete({ where: { id } });
  }
}

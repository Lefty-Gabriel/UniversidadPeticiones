import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';
import { UpdateGradeDto } from './dto/update-grade.dto';

@Injectable()
export class GradesService {
  constructor(private prisma: PrismaService) {}

  async findByEnrollment(enrollmentId: number) {
    const grade = await this.prisma.grade.findUnique({ where: { enrollmentId } });
    if (!grade) throw new NotFoundException('Grade not found for this enrollment');
    return grade;
  }

  async upsert(enrollmentId: number, dto: UpdateGradeDto) {
    const enrollment = await this.prisma.enrollment.findUnique({
      where: { id: enrollmentId },
      include: { grade: true },
    });
    if (!enrollment) throw new NotFoundException('Enrollment not found');

    const data: any = {};
    if (dto.partial1 !== undefined) data.partial1 = dto.partial1;
    if (dto.partial2 !== undefined) data.partial2 = dto.partial2;
    if (dto.finalExam !== undefined) data.finalExam = dto.finalExam;

    const p1 = data.partial1 ?? enrollment.grade?.partial1 ?? 0;
    const p2 = data.partial2 ?? enrollment.grade?.partial2 ?? 0;
    const fe = data.finalExam ?? enrollment.grade?.finalExam ?? 0;

    if (data.partial1 !== undefined || data.partial2 !== undefined || data.finalExam !== undefined) {
      if (fe !== undefined && fe > 0) {
        data.finalGrade = fe;
      } else {
        data.finalGrade = (p1 + p2) / 2;
      }
    }

    return this.prisma.grade.upsert({
      where: { enrollmentId },
      create: { enrollmentId, ...data, finalGrade: data.finalGrade ?? 0 },
      update: data,
    });
  }
}

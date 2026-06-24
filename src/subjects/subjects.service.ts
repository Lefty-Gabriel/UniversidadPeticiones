import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';
import { CreateSubjectDto } from './dto/create-subject.dto';
import { UpdateSubjectDto } from './dto/update-subject.dto';

@Injectable()
export class SubjectsService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateSubjectDto) {
    return this.prisma.subject.create({ data: dto });
  }

  findAll() {
    return this.prisma.subject.findMany({
      where: { isActive: true },
      include: { degree: true, classroom: true },
    });
  }

  async findOne(id: number) {
    const subject = await this.prisma.subject.findUnique({
      where: { id },
      include: { degree: true, classroom: true, professors: { include: { user: true } } },
    });
    if (!subject) throw new NotFoundException('Subject not found');
    return subject;
  }

  async update(id: number, dto: UpdateSubjectDto) {
    const { classroomId, ...data } = dto;

    if (classroomId !== undefined) {
      const activePeriod = await this.prisma.academicPeriod.findFirst({ where: { isActive: true } });
      if (!activePeriod) {
        throw new BadRequestException('An active academic period is required to assign a classroom');
      }

      const activeEnrollment = await this.prisma.enrollment.findFirst({
        where: { subjectId: id, isActive: true },
      });
      if (!activeEnrollment) {
        throw new BadRequestException('At least one active enrollment for this subject is required to assign a classroom');
      }

      return this.prisma.subject.update({
        where: { id },
        data: { ...data, classroomId },
      });
    }

    return this.prisma.subject.update({ where: { id }, data });
  }

  remove(id: number) {
    return this.prisma.subject.update({ where: { id }, data: { isActive: false } });
  }
}

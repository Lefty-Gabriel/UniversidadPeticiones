import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';
import { CreateAcademicPeriodDto } from './dto/create-academic-period.dto';
import { UpdateAcademicPeriodDto } from './dto/update-academic-period.dto';

@Injectable()
export class AcademicPeriodsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateAcademicPeriodDto) {
    const degrees = await this.prisma.degree.count({ where: { isActive: true } });
    if (degrees === 0) {
      throw new BadRequestException('At least one active degree is required to create an academic period');
    }

    const students = await this.prisma.student.count({ where: { isActive: true } });
    if (students === 0) {
      throw new BadRequestException('At least one active student is required to create an academic period');
    }

    const enrollments = await this.prisma.enrollment.count({ where: { isActive: true } });
    if (enrollments === 0) {
      throw new BadRequestException('At least one active enrollment is required to create an academic period');
    }

    const { startDate, endDate, ...data } = dto;
    return this.prisma.academicPeriod.create({
      data: {
        ...data,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
      },
    });
  }

  findAll() {
    return this.prisma.academicPeriod.findMany();
  }

  async findOne(id: number) {
    const period = await this.prisma.academicPeriod.findUnique({ where: { id } });
    if (!period) throw new NotFoundException('Academic period not found');
    return period;
  }

  update(id: number, dto: UpdateAcademicPeriodDto) {
    const { startDate, endDate, ...data } = dto;
    return this.prisma.academicPeriod.update({
      where: { id },
      data: {
        ...data,
        ...(startDate && { startDate: new Date(startDate) }),
        ...(endDate && { endDate: new Date(endDate) }),
      },
    });
  }

  remove(id: number) {
    return this.prisma.academicPeriod.delete({ where: { id } });
  }
}

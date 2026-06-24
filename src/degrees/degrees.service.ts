import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';
import { CreateDegreeDto } from './dto/create-degree.dto';
import { UpdateDegreeDto } from './dto/update-degree.dto';

@Injectable()
export class DegreesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateDegreeDto) {
    if (!dto.subjects || dto.subjects.length === 0) {
      throw new BadRequestException('Degree must have at least one subject');
    }

    return this.prisma.$transaction(async (tx) => {
      const degree = await tx.degree.create({
        data: {
          name: dto.name,
          code: dto.code,
          subjects: {
            create: dto.subjects.map((s) => ({
              name: s.name,
              code: s.code,
            })),
          },
        },
        include: { subjects: true },
      });
      return degree;
    });
  }

  findAll() {
    return this.prisma.degree.findMany({ where: { isActive: true } });
  }

  async findOne(id: number) {
    const degree = await this.prisma.degree.findUnique({
      where: { id },
      include: { subjects: true },
    });
    if (!degree) throw new NotFoundException('Degree not found');
    return degree;
  }

  update(id: number, dto: UpdateDegreeDto) {
    return this.prisma.degree.update({ where: { id }, data: dto });
  }

  remove(id: number) {
    return this.prisma.degree.update({ where: { id }, data: { isActive: false } });
  }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'nestjs-prisma';
import { CreateProfessorDto } from './dto/create-professor.dto';
import { UpdateProfessorDto } from './dto/update-professor.dto';

@Injectable()
export class ProfessorsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateProfessorDto) {
    const code = `P${String(dto.userId).padStart(4, '0')}`;
    return this.prisma.professor.create({
      data: { ...dto, code },
      include: { user: true },
    });
  }

  findAll() {
    return this.prisma.professor.findMany({
      where: { isActive: true },
      include: { user: true, subjects: true },
    });
  }

  async findOne(id: number) {
    const professor = await this.prisma.professor.findUnique({
      where: { id },
      include: { user: true, subjects: { include: { degree: true } } },
    });
    if (!professor) throw new NotFoundException('Professor not found');
    return professor;
  }

  update(id: number, dto: UpdateProfessorDto) {
    return this.prisma.professor.update({ where: { id }, data: dto });
  }

  remove(id: number) {
    return this.prisma.professor.update({ where: { id }, data: { isActive: false } });
  }

  async assignSubject(professorId: number, subjectId: number) {
    const professor = await this.prisma.professor.findUnique({ where: { id: professorId } });
    if (!professor) throw new NotFoundException('Professor not found');

    return this.prisma.professor.update({
      where: { id: professorId },
      data: { subjects: { connect: { id: subjectId } } },
      include: { subjects: true },
    });
  }

  async removeSubject(professorId: number, subjectId: number) {
    return this.prisma.professor.update({
      where: { id: professorId },
      data: { subjects: { disconnect: { id: subjectId } } },
      include: { subjects: true },
    });
  }
}

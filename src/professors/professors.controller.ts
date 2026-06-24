import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { ProfessorsService } from './professors.service';
import { CreateProfessorDto } from './dto/create-professor.dto';
import { UpdateProfessorDto } from './dto/update-professor.dto';

@Controller('professors')
export class ProfessorsController {
  constructor(private professors: ProfessorsService) {}

  @Post()
  create(@Body() dto: CreateProfessorDto) {
    return this.professors.create(dto);
  }

  @Get()
  findAll() {
    return this.professors.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.professors.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateProfessorDto) {
    return this.professors.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.professors.remove(id);
  }

  @Post(':id/subjects/:subjectId')
  assignSubject(
    @Param('id', ParseIntPipe) id: number,
    @Param('subjectId', ParseIntPipe) subjectId: number,
  ) {
    return this.professors.assignSubject(id, subjectId);
  }

  @Delete(':id/subjects/:subjectId')
  removeSubject(
    @Param('id', ParseIntPipe) id: number,
    @Param('subjectId', ParseIntPipe) subjectId: number,
  ) {
    return this.professors.removeSubject(id, subjectId);
  }
}

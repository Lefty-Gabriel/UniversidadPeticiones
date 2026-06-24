import { Controller, Get, Param, Patch, Body, ParseIntPipe } from '@nestjs/common';
import { GradesService } from './grades.service';
import { UpdateGradeDto } from './dto/update-grade.dto';

@Controller('grades')
export class GradesController {
  constructor(private grades: GradesService) {}

  @Get('enrollment/:enrollmentId')
  findByEnrollment(@Param('enrollmentId', ParseIntPipe) enrollmentId: number) {
    return this.grades.findByEnrollment(enrollmentId);
  }

  @Patch('enrollment/:enrollmentId')
  upsert(
    @Param('enrollmentId', ParseIntPipe) enrollmentId: number,
    @Body() dto: UpdateGradeDto,
  ) {
    return this.grades.upsert(enrollmentId, dto);
  }
}

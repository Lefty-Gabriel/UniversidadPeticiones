import { Module } from '@nestjs/common';
import { PrismaModule } from 'nestjs-prisma';
import { PrismaPg } from '@prisma/adapter-pg';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { DegreesModule } from './degrees/degrees.module';
import { ClassroomsModule } from './classrooms/classrooms.module';
import { SubjectsModule } from './subjects/subjects.module';
import { AcademicPeriodsModule } from './academic-periods/academic-periods.module';
import { ProfessorsModule } from './professors/professors.module';
import { StudentsModule } from './students/students.module';
import { EnrollmentsModule } from './enrollments/enrollments.module';
import { GradesModule } from './grades/grades.module';

@Module({
  imports: [
    PrismaModule.forRoot({
      isGlobal: true,
      prismaServiceOptions: {
        prismaOptions: {
          adapter: new PrismaPg(process.env.DATABASE_URL!),
        },
      },
    }),
    AuthModule,
    UsersModule,
    DegreesModule,
    ClassroomsModule,
    SubjectsModule,
    AcademicPeriodsModule,
    ProfessorsModule,
    StudentsModule,
    EnrollmentsModule,
    GradesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

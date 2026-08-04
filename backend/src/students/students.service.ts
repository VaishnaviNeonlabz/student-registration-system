import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student, StudentDocument } from './schemas/student.schema';

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

@Injectable()
export class StudentsService {
  constructor(@InjectModel(Student.name) private readonly studentModel: Model<StudentDocument>) {}

  async findAll(search?: string) {
    const filter = search?.trim()
      ? {
          $or: [
            { firstName: { $regex: escapeRegExp(search.trim()), $options: 'i' } },
            { lastName: { $regex: escapeRegExp(search.trim()), $options: 'i' } },
            { email: { $regex: escapeRegExp(search.trim()), $options: 'i' } },
            { studentId: { $regex: escapeRegExp(search.trim()), $options: 'i' } }
          ]
        }
      : {};

    return this.studentModel.find(filter).sort({ createdAt: -1 }).lean();
  }

  async findOne(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid student id.');
    }

    const student = await this.studentModel.findById(id).lean();
    if (!student) {
      throw new NotFoundException('Student not found.');
    }

    return student;
  }

  async create(createStudentDto: CreateStudentDto) {
    await this.ensureNoDuplicate(createStudentDto.email, createStudentDto.studentId);

    try {
      const createdStudent = await this.studentModel.create({
        ...createStudentDto,
        email: createStudentDto.email.toLowerCase(),
        dateOfBirth: new Date(createStudentDto.dateOfBirth)
      });

      return createdStudent.toObject();
    } catch (error) {
      this.handleMongoError(error);
    }
  }

  async update(id: string, updateStudentDto: UpdateStudentDto) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid student id.');
    }

    const existingStudent = await this.studentModel.findById(id);
    if (!existingStudent) {
      throw new NotFoundException('Student not found.');
    }

    const nextEmail = updateStudentDto.email ?? existingStudent.email;
    const nextStudentId = updateStudentDto.studentId ?? existingStudent.studentId;

    await this.ensureNoDuplicate(nextEmail, nextStudentId, id);

    const updatePayload = {
      ...updateStudentDto,
      ...(updateStudentDto.email ? { email: updateStudentDto.email.toLowerCase() } : {}),
      ...(updateStudentDto.dateOfBirth ? { dateOfBirth: new Date(updateStudentDto.dateOfBirth) } : {})
    };

    try {
      const updatedStudent = await this.studentModel
        .findByIdAndUpdate(
          id,
          updatePayload,
          { new: true, runValidators: true }
        )
        .lean();

      if (!updatedStudent) {
        throw new NotFoundException('Student not found.');
      }

      return updatedStudent;
    } catch (error) {
      this.handleMongoError(error);
    }
  }

  async remove(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid student id.');
    }

    const deletedStudent = await this.studentModel.findByIdAndDelete(id).lean();
    if (!deletedStudent) {
      throw new NotFoundException('Student not found.');
    }

    return { message: 'Student deleted successfully.' };
  }

  private async ensureNoDuplicate(email: string, studentId: string, excludedId?: string) {
    const normalizedEmail = email.toLowerCase();
    const duplicate = await this.studentModel.findOne({
      _id: excludedId ? { $ne: excludedId } : { $exists: true },
      $or: [{ email: normalizedEmail }, { studentId }]
    });

    if (!duplicate) {
      return;
    }

    if (duplicate.email === normalizedEmail) {
      throw new ConflictException('Duplicate email.');
    }

    if (duplicate.studentId === studentId) {
      throw new ConflictException('Duplicate Student ID.');
    }
  }

  private handleMongoError(error: unknown): never {
    if (typeof error === 'object' && error !== null && 'code' in error && (error as { code?: number }).code === 11000) {
      const keys = Object.keys(((error as { keyValue?: Record<string, unknown> }).keyValue || {}));
      if (keys.includes('email')) {
        throw new ConflictException('Duplicate email.');
      }
      if (keys.includes('studentId')) {
        throw new ConflictException('Duplicate Student ID.');
      }
      throw new ConflictException('Unable to complete the request.');
    }

    if (error instanceof ConflictException || error instanceof BadRequestException || error instanceof NotFoundException) {
      throw error;
    }

    throw new BadRequestException('Unable to complete the request.');
  }
}

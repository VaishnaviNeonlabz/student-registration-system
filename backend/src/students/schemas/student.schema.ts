import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type StudentDocument = HydratedDocument<Student>;

@Schema({ timestamps: true })
export class Student {
  @Prop({ required: true, trim: true })
  firstName!: string;

  @Prop({ required: true, trim: true })
  lastName!: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email!: string;

  @Prop({ required: true, unique: true, trim: true })
  studentId!: string;

  @Prop({ required: true })
  dateOfBirth!: Date;

  @Prop({ required: true, trim: true })
  department!: string;

  @Prop({ required: true })
  year!: number;

  @Prop({ required: true, trim: true })
  status!: string;
}

export const StudentSchema = SchemaFactory.createForClass(Student);

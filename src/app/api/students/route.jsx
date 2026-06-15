import { NextResponse } from 'next/server';
import { studentSchema } from '@/lib/studentSchema';

// In-memory database (replace with real database later)
let students = [];
let nextId = 1;

// GET - Fetch all students
export async function GET() {
  return NextResponse.json(students);
}

// POST - Add new student
export async function POST(request) {
  try {
    const body = await request.json();
    
    // Validate with Zod
    const result = studentSchema.safeParse(body);
    
    if (!result.success) {
      // Return validation errors
      const errors = {};
      result.error.errors.forEach(err => {
        errors[err.path[0]] = err.message;
      });
      return NextResponse.json({ errors }, { status: 400 });
    }
    
    // Create new student
    const newStudent = {
      id: (nextId++).toString(),
      ...result.data,
    };
    
    students.push(newStudent);
    return NextResponse.json(newStudent, { status: 201 });
    
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

// PUT - Update student
export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;
    
    // Validate with Zod
    const result = studentSchema.safeParse(updateData);
    
    if (!result.success) {
      const errors = {};
      result.error.errors.forEach(err => {
        errors[err.path[0]] = err.message;
      });
      return NextResponse.json({ errors }, { status: 400 });
    }
    
    // Find and update student
    const index = students.findIndex(s => s.id === id);
    
    if (index === -1) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 });
    }
    
    students[index] = { ...students[index], ...result.data };
    return NextResponse.json(students[index]);
    
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

// DELETE - Remove student
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    const index = students.findIndex(s => s.id === id);
    
    if (index === -1) {
      return NextResponse.json({ error: 'Student not found' }, { status: 404 });
    }
    
    students.splice(index, 1);
    return NextResponse.json({ message: 'Student deleted successfully' });
    
  } catch (error) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
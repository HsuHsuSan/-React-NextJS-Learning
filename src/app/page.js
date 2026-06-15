'use client';
import { useState, useEffect } from 'react';
import StudentForm from '@/components/StudentForm';
import StudentList from '@/components/StudentList';

export default function Home() {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/students');
      const data = await response.json();
      setStudents(data);
      setError('');
    } catch (err) {
      setError('Failed to load students');
    } finally {
      setLoading(false);
    }
  };
  const addStudent = async (studentData) => {
    try {
      const response = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        if (data.errors) {
          throw new Error(JSON.stringify(data.errors));
        }
        throw new Error(data.error || 'Failed to add student');
      }
      
      setStudents([...students, data]);
      setError('');
      
    } catch (err) {
      setError(err.message);
    }
  };
  const updateStudent = async (updatedData) => {
    try {
      const response = await fetch('/api/students', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: editStudent.id, ...updatedData }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        if (data.errors) {
          throw new Error(JSON.stringify(data.errors));
        }
        throw new Error(data.error || 'Failed to update student');
      }
      
      setStudents(students.map(s => s.id === data.id ? data : s));
      setEditStudent(null);
      setError('');
      
    } catch (err) {
      setError(err.message);
    }
  };
  const deleteStudent = async (id) => {
    if (!confirm('Are you sure you want to delete this student?')) return;
    
    try {
      const response = await fetch(`/api/students?id=${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to delete student');
      }
      
      setStudents(students.filter(s => s.id !== id));
      setError('');
      
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-500">Loading students...</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-8">
        Student Management System
      </h1>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      
      <StudentForm 
        onSubmit={editStudent ? updateStudent : addStudent}
        editStudent={editStudent}
        onCancel={() => setEditStudent(null)}
      />
      
      <StudentList 
        students={students}
        onEdit={setEditStudent}
        onDelete={deleteStudent}
      />
    </div>
  );
}
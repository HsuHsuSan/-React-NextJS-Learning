'use client';
import { useState, useEffect } from 'react';
import { studentSchema } from '@/lib/studentSchema';

export default function StudentForm({ onSubmit, editStudent, onCancel }) {
  const [form, setForm] = useState({ name: '', email: '', grade: '', age: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (editStudent) {
      setForm({
        name: editStudent.name,
        email: editStudent.email,
        grade: editStudent.grade,
        age: editStudent.age,
      });
    } else {
      setForm({ name: '', email: '', grade: '', age: '' });
    }
    setErrors({});
    setTouched({});
  }, [editStudent]);

  // Validate a single field - FIXED VERSION
  const validateField = (name, value) => {
    try {
      const partialSchema = studentSchema.pick({ [name]: true });
      let validatedValue = value;
      if (name === 'age') {
        validatedValue = value === '' ? undefined : Number(value);
      }
      partialSchema.parse({ [name]: validatedValue });
      return null;
    } catch (error) {
      // SAFE ERROR HANDLING - check if error and errors array exist
      if (error && error.errors && error.errors.length > 0 && error.errors[0]) {
        return error.errors[0].message;
      }
      return 'Invalid field';
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };
  const validateForm = () => {
    try {
      const validatedData = studentSchema.parse({
        name: form.name,
        email: form.email,
        grade: form.grade,
        age: form.age === '' ? undefined : Number(form.age),
      });
      return { success: true, data: validatedData };
    } catch (error) {
      const newErrors = {};
      // SAFE ERROR HANDLING
      if (error && error.errors && Array.isArray(error.errors)) {
        error.errors.forEach(err => {
          if (err && err.path && err.path[0]) {
            newErrors[err.path[0]] = err.message;
          }
        });
      }
      return { success: false, errors: newErrors };
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, grade: true, age: true };
    setTouched(allTouched);
    
    const validation = validateForm();
    
    if (!validation.success) {
      setErrors(validation.errors);
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit(validation.data);
      if (!editStudent) {
        setForm({ name: '', email: '', grade: '', age: '' });
      }
      setErrors({});
      setTouched({});
      
    } catch (err) {
      try {
        const apiErrors = JSON.parse(err.message);
        setErrors(apiErrors);
      } catch {
        setErrors({ submit: err.message });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-100 p-6 rounded-lg mb-8">
      <h2 className="text-2xl font-bold mb-4">
        {editStudent ? 'Edit Student' : 'Add New Student'}
      </h2>
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">
          {/* Name Field */}
          <div>
            <label className="block text-sm font-medium mb-1">Name *</label>
            <input
              type="text"
              name="name"
              placeholder="Enter student name"
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full p-2 border rounded ${errors.name && touched.name ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.name && touched.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email *</label>
            <input
              type="email"
              name="email"
              placeholder="student@example.com"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full p-2 border rounded ${errors.email && touched.email ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.email && touched.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Grade *</label>
            <select
              name="grade"
              value={form.grade}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full p-2 border rounded ${errors.grade && touched.grade ? 'border-red-500' : 'border-gray-300'}`}
            >
              <option value="">Select Grade</option>
              <option value="A">A Grade (Excellent)</option>
              <option value="B">B Grade (Good)</option>
              <option value="C">C Grade (Average)</option>
              <option value="D">D Grade (Below Average)</option>
              <option value="F">F Grade (Fail)</option>
            </select>
            {errors.grade && touched.grade && (
              <p className="text-red-500 text-sm mt-1">{errors.grade}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Age *</label>
            <input
              type="number"
              name="age"
              placeholder="Enter age (5-100)"
              value={form.age}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full p-2 border rounded ${errors.age && touched.age ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.age && touched.age && (
              <p className="text-red-500 text-sm mt-1">{errors.age}</p>
            )}
          </div>
        </div>
        
        {errors.submit && (
          <div className="mt-2 text-red-500 text-sm">{errors.submit}</div>
        )}
        
        <div className="mt-4">
          <button 
            type="submit" 
            disabled={submitting}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-gray-400"
          >
            {submitting ? 'Processing...' : (editStudent ? 'Update Student' : 'Add Student')}
          </button>
          
          {editStudent && (
            <button 
              type="button" 
              onClick={onCancel}
              className="bg-gray-500 text-white px-4 py-2 rounded ml-2 hover:bg-gray-600"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
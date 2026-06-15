export default function StudentList({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="bg-gray-50 p-8 text-center rounded-lg">
        <p className="text-gray-500">No students added yet</p>
        <p className="text-gray-400 text-sm mt-2">Use the form above to add your first student</p>
      </div>
    );
  }

  return (
    <div className="bg-white border rounded-lg overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Grade</th>
            <th className="p-3 text-left">Age</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id} className="border-t hover:bg-gray-50">
              <td className="p-3">{student.name}</td>
              <td className="p-3">{student.email}</td>
              <td className="p-3">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">
                  {student.grade}
                </span>
              </td>
              <td className="p-3">{student.age}</td>
              <td className="p-3">
                <button 
                  onClick={() => onEdit(student)}
                  className="text-blue-500 mr-3 hover:text-blue-700"
                >
                  Edit
                </button>
                <button 
                  onClick={() => onDelete(student.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
import EmployeeCard from "./components/EmployeeCard";

// Data dengan 5 departemen berbeda
const employees = [
  { id: 1, name: "Budi Santoso", role: "Frontend Developer", department: "IT", isActive: true },
  { id: 2, name: "Siti Aminah", role: "UI/UX Designer", department: "HR", isActive: true },
  { id: 3, name: "Agus Pratama", role: "Backend Developer", department: "Finance", isActive: false },
  { id: 4, name: "Aulia Putri", role: "Backend Engineer", department: "Operations", isActive: true },
  { id: 5, name: "Salsabila", role: "Marketing", department: "Marketing", isActive: false },
];

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Daftar Pegawai PKL</h1>
      {/* Grid Layout dengan Tailwind */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Mapping Data Array ke Komponen */}
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            name={employee.name}
            role={employee.role}
            department={employee.department}
            isActive={employee.isActive}
          />
        ))}
      </div>
    </div>
  );
}
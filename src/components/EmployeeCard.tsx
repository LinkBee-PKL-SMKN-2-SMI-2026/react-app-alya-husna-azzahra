// Mapping warna border penuh sesuai rekomendasi Tailwind
const departmentColors: Record<string, string> = {
  IT: "border-blue-500",
  HR: "border-pink-500",
  Finance: "border-green-500",
  Marketing: "border-purple-500",
  Operations: "border-amber-500",
};

// 1. Mendefinisikan Tipe Data dengan TypeScript (Interface)
interface EmployeeProps {
  name: string;
  role: string;
  department: string;
  isActive: boolean;
}

// 2. Membuat Komponen yang menerima Props
export default function EmployeeCard({ name, role, department, isActive }: EmployeeProps) {
  // Jika departemen tidak ditemukan di mapping, gunakan border-gray-300 sebagai fallback
  const borderColor = departmentColors[department] || "border-gray-300";

  return (
    <div className={`border-2 p-4 rounded-lg shadow-md bg-white ${borderColor}`}>
      <div className="flex justify-between items-start">
        <h2 className="text-xl font-bold text-gray-800">{name}</h2>
        {/* Menampilkan nama departemen */}
        <span className="text-xs font-medium px-2 py-0.5 rounded bg-gray-100 text-gray-600">
          {department}
        </span>
      </div>
      
      <p className="text-gray-600 mt-1">{role}</p>

      {/* Rendering kondisional (If-Else ala React) */}
      <span className={`inline-block mt-3 px-3 py-1 text-sm font-semibold rounded-full ${
        isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
      }`}>
        {isActive ? 'Aktif' : 'Non-Aktif'}
      </span>
    </div>
  );
}
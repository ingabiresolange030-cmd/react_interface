import { useState } from "react";

function Table() {
  const [students] = useState([
    { id: 1, name: "Elissa Ndayishimiye", class: "L5 SOD" },
    { id: 2, name: "Rukundo Ettien", class: "L4 SOD" },
    { id: 3, name: "Abijuru prince", class: "S4" },
    { id: 4, name: "uwikunda aderin", class: "L3" },
    { id: 5, name: "ingabire aline", class: "L5" },
    { id: 6, name: "tuyikunde lydia", class: "S4" },
    { id: 7, name: "tuyambaze annette", class: "S5" },
    { id: 8, name: "tumukunde Aline", class: "L5" },
  ]);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-3xl">
        
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-4">
          Student List
        </h1>

        <table className="w-full border border-gray-300">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-2 border">Id</th>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Class</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr
                key={student.id}
                className="text-center hover:bg-gray-100"
              >
                <td className="p-2 border">{student.id}</td>
                <td className="p-2 border">{student.name}</td>
                <td className="p-2 border">{student.class}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default Table;
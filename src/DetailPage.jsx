import React from 'react';

export default function DetailPage() {
  return (
    <div className="max-w-6xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Saved User Records</h2>
        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
          Horizontal Layout
        </span>
      </div>

      {/* Responsive Table Wrapper */}
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 font-semibold text-sm">
              <th className="p-4 whitespace-nowrap">Name</th>
              <th className="p-4 whitespace-nowrap">Email Address</th>
              <th className="p-4 whitespace-nowrap">Physical Address</th>
              <th className="p-4 whitespace-nowrap">Phone Number</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
            {/* Example Row 1 */}
            <tr className="hover:bg-gray-50 transition">
              <td className="p-4 font-medium text-gray-900 whitespace-nowrap">John Doe</td>
              <td className="p-4 text-blue-600 whitespace-nowrap">john@example.com</td>
              <td className="p-4 text-gray-500 min-w-[200px]">123 Main St, New York, NY</td>
              <td className="p-4 text-gray-600 font-mono whitespace-nowrap">555-0199</td>
            </tr>

            {/* Example Row 2 */}
            <tr className="hover:bg-gray-50 transition">
              <td className="p-4 font-medium text-gray-900 whitespace-nowrap">Jane Smith</td>
              <td className="p-4 text-blue-600 whitespace-nowrap">jane@example.com</td>
              <td className="p-4 text-gray-500 min-w-[200px]">456 Oak Ave, Los Angeles, CA</td>
              <td className="p-4 text-gray-600 font-mono whitespace-nowrap">555-0144</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

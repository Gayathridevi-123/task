import React from "react";
import StatusBadge from "./StatusBadge";
import { useNavigate } from "react-router-dom";

export default function TaskTable({ tasks = [], deleteTask }) {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto mt-6 p-2 sm:p-4 bg-gradient-to-br from-emerald-900 via-teal-950 to-emerald-900 rounded-2xl shadow-2xl">
      <table className="w-full table-auto divide-y divide-teal-700">
        <thead className="bg-gradient-to-r from-emerald-800 via-teal-900 to-emerald-800 text-white sticky top-0 z-10 uppercase text-sm tracking-wider shadow-lg">
          <tr>
            <th className="p-4 text-left hover:text-yellow-400 transition-colors duration-300">Task</th>
            <th className="p-4 text-center hover:text-yellow-400 transition-colors duration-300">Status</th>
            <th className="p-4 text-center hover:text-yellow-400 transition-colors duration-300">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length === 0 ? (
            <tr>
              <td colSpan="3" className="text-center text-yellow-300 py-6 italic">
                No tasks found.
              </td>
            </tr>
          ) : (
            tasks.map((t) => (
              <tr
                key={t.id}
                className="transition-transform duration-300 hover:scale-105 hover:bg-gradient-to-r hover:from-emerald-800 hover:via-teal-950 hover:to-emerald-800 cursor-pointer"
              >
                <td className="p-4 text-white font-medium break-words">{t.title}</td>
                <td className="p-4 text-center">
                  <StatusBadge status={t.status} />
                </td>
                <td className="p-4 text-center">
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => navigate(`/edit/${t.id}`)}
                      className="px-4 py-1 bg-emerald-500 hover:bg-emerald-400 text-black rounded-xl transition-transform duration-300 transform hover:scale-105"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => deleteTask(t.id)}
                      className="px-4 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded-xl transition-transform duration-300 transform hover:scale-105"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

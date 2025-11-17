import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTasks } from "../hooks/useTasks";

export default function CreateTask() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask({ id: Date.now(), title, status: "pending" });
    navigate("/");
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-black rounded-xl shadow-xl border border-teal-700">
      <h1 className="text-xl text-yellow-400 mb-4">➕ Create New Task</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Task name"
          className="p-2 rounded bg-teal-950 text-yellow-300 border border-teal-700"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="bg-emerald-500 hover:bg-emerald-400 text-black py-2 rounded font-bold">
          💾 Save Task
        </button>
      </form>
    </div>
  );
}

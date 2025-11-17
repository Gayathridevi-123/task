import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useTasks } from "../hooks/useTasks";

export default function EditTask() {
  const { id } = useParams();
  const { getTaskById, editTask } = useTasks();
  const navigate = useNavigate();
  
  const task = getTaskById(Number(id)); // Convert id to number
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("pending");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setStatus(task.status);
    }
  }, [task]);

  const handleSubmit = (e) => {
    e.preventDefault();
    editTask(Number(id), { id: Number(id), title, status });
    navigate("/");
  };

  if (!task) {
    return <div className="text-center mt-10 text-yellow-400">Task not found 😢</div>;
  }

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-black rounded-xl shadow-xl border border-teal-700">
      <h1 className="text-xl text-yellow-400 mb-4">✏️ Edit Task</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Task name"
          className="p-2 rounded bg-teal-950 text-yellow-300 border border-teal-700"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          className="p-2 rounded bg-teal-950 text-yellow-300 border border-teal-700"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="pending">Pending</option>
          <option value="finished">Finished</option>
        </select>

        <button className="bg-emerald-500 hover:bg-emerald-400 text-black py-2 rounded font-bold">
          💾 Update Task
        </button>
      </form>
    </div>
  );
}

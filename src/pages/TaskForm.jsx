import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useTasks from "../hooks/useTasks";

export default function TaskForm() {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("pending");
  const { addTask, updateTask, tasks } = useTasks();
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      const task = tasks.find((t) => t.id === parseInt(id));
      if (task) {
        setTitle(task.title);
        setStatus(task.status);
      }
    }
  }, [id, tasks]);

  const handleSubmit = (e) => {
    e.preventDefault();
    id ? updateTask(parseInt(id), { title, status }) : addTask({ title, status });
    navigate("/");
  };

  return (
    <form
      className="animate-fadeIn bg-gradient-to-br from-emerald-900 via-teal-950 to-emerald-900 shadow-2xl p-8 rounded-2xl max-w-lg mx-auto transform hover:scale-[1.02]"
      onSubmit={handleSubmit}
    >
      <h2 className="text-3xl font-bold text-yellow-400 mb-6 text-center">
        {id ? "✏️ Edit Task" : "📝 Create Task"}
      </h2>

      <label className="block mb-2 text-white font-semibold">Task Title</label>
      <input className="w-full p-2 rounded bg-teal-900 text-white" value={title} onChange={(e) => setTitle(e.target.value)} required />

      <label className="block mt-4 mb-2 text-white font-semibold">Status</label>
      <select className="w-full p-2 rounded bg-teal-900 text-white" value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="pending">Pending</option>
        <option value="finished">Finished</option>
      </select>

      <button className="w-full mt-6 bg-yellow-400 text-black font-bold py-3 rounded-xl hover:bg-yellow-300 transition-transform hover:scale-105">
        {id ? "Update Task" : "Add Task"}
      </button>
    </form>
  );
}

import { useState } from "react";
import { useTasks } from "../hooks/useTasks";
import TaskTable from "../components/TaskTable";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const { tasks, deleteTask } = useTasks();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <TaskTable tasks={filteredTasks} deleteTask={deleteTask} />
    </div>
  );
}

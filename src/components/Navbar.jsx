import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-gradient-to-r from-emerald-800 via-teal-900 to-black text-yellow-400 shadow-2xl py-4 px-6 flex justify-between items-center">
      <h1 className="text-2xl font-bold tracking-wide animate-pulse">⚡ Task Legend</h1>
      <div className="flex gap-6 text-lg">
        <Link className="hover:text-amber-400 transition-all" to="/">Home</Link>
        <Link className="hover:text-amber-400 transition-all" to="/create">Create</Link>
      </div>
    </nav>
  );
}

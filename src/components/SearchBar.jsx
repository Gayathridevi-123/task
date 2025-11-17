export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="w-full max-w-md mx-auto mt-4">
      <input
        type="text"
        placeholder="🔎 Search tasks..."
        className="w-full p-3 rounded-xl bg-teal-950 text-yellow-300 placeholder-yellow-400 border border-teal-600 
        focus:ring-2 focus:ring-yellow-400 outline-none transition-all"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}

export default function StatusBadge({ status }) {
  const statusStyles = {
    pending: "bg-amber-500 text-black animate-pulse shadow-lg shadow-amber-400",
    finished: "bg-emerald-500 text-white shadow-lg shadow-emerald-400",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 
        ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}

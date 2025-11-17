import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center mt-20 text-yellow-400">
      <h1 className="text-4xl">404 😢</h1>
      <p className="mt-4 text-lg">Page Not Found</p>
      <Link to="/" className="text-emerald-400 underline">Go Home</Link>
    </div>
  );
}

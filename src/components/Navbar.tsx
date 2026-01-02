import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full px-6 py-4 flex justify-between items-center border-b border-gray-800">
      <h1 className="text-xl font-bold text-white">
        AI Resume Analyzer
      </h1>

      <div className="space-x-6 text-gray-300">
        <Link href="/">Home</Link>
        <Link href="/dashboard">Dashboard</Link>
      </div>
    </nav>
  );
}
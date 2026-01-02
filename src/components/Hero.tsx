import Link from "next/link";

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-32 px-6">
      <h2 className="text-5xl font-extrabold text-white leading-tight max-w-3xl">
        Optimize Your Resume with AI.
        <br />
        Land Interviews Faster 🚀
      </h2>

      <p className="text-gray-400 mt-6 max-w-xl">
        Upload your resume, compare it with job descriptions, 
        and get instant AI-powered insights to improve your chances.
      </p>

      <Link
        href="/dashboard"
        className="mt-10 inline-block bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition"
      >
        Get Started
      </Link>
    </section>
  );
}

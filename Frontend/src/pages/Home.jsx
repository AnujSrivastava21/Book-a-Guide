export default function Home({ setMode }) {
  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden">

      {/* 🌈 Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#1e293b]"></div>

      {/* ✨ Glow Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>

      {/* ✈️ Floating Travel Image */}
      <img
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
        className="absolute w-[500px] opacity-20 top-10 right-10 rounded-3xl rotate-6 hidden md:block"
      />

      {/* 💎 Glass Card */}
      <div className="relative backdrop-blur-2xl bg-white/10 border border-white/20 p-10 rounded-3xl shadow-2xl text-center w-[90%] max-w-md text-white">

        {/* Title */}
<h1 className="text-4xl font-bold mb-3 leading-tight">
  Explore with Locals 
</h1>

<p className="text-gray-300 mb-6 text-sm">
  Affordable. Authentic. Easy.
</p>
        {/* Explore Button */}
        <button
          onClick={() => setMode("explore")}
          className="w-full mb-4 py-2 rounded-xl bg-blue-400/20 border border-blue-300/30 text-blue-100 hover:bg-blue-400/30 transition backdrop-blur-lg"
        >
          Explore Guides
        </button>

        {/* Become Guide */}
        <button
          onClick={() => setMode("auth")}
          className="w-full py-2 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 transition"
        >
          Become a Guide
        </button>

      </div>
    </div>
  );
}
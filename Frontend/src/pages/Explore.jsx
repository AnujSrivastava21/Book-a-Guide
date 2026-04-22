import { useEffect, useState } from "react";

export default function Explore() {
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [showEmailPopup, setShowEmailPopup] = useState(false);
  const [email, setEmail] = useState("");

  const fetchGuides = async () => {
    try {
      const res = await fetch("http://localhost:8000/api/users");
      const data = await res.json();

      if (Array.isArray(data)) setGuides(data);
      else if (Array.isArray(data.users)) setGuides(data.users);
      else if (Array.isArray(data.data)) setGuides(data.data);
      else setGuides([]);
    } catch (err) {
      setGuides([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGuides();
  }, []);

  return (
    <div className="min-h-screen relative p-8">

      {/* 🌈 Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#1e293b]"></div>

      {/* ✨ Glow Effects */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full"></div>

      <div className="relative z-10">
        <h1 className="text-3xl text-white mb-10 text-center font-semibold tracking-wide">
          Explore Guides ✈️
        </h1>

        {loading ? (
          <p className="text-center text-gray-300">Loading...</p>
        ) : guides.length === 0 ? (
          <p className="text-center text-gray-400">No guides found</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {guides.map((g, i) => (
              <div
                key={i}
                className="group backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 text-white shadow-xl hover:scale-[1.03] transition duration-300"
              >
                <div className="flex justify-center mb-4">
                  <img
                    src={`https://ui-avatars.com/api/?name=${g.name || "User"}&background=5C0A2E&color=fff`}
                    className="w-20 h-20 rounded-full border-4 border-white/30 shadow-md group-hover:scale-105 transition"
                  />
                </div>

                <div className="text-center">
                  <h2 className="font-semibold text-lg">{g.name}</h2>
                  <p className="text-sm text-gray-300 mb-4">{g.email}</p>

                  <button
                    onClick={() => setSelectedGuide(g)}
                    className="w-full bg-white/10 border border-white/20 py-2 rounded-xl hover:bg-white/20 transition"
                  >
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ✅ PROFILE MODAL */}
      {selectedGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={() => setSelectedGuide(null)}
          ></div>

          <div className="relative z-10 w-[90%] max-w-lg bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 text-white shadow-2xl">

            <button
              onClick={() => setSelectedGuide(null)}
              className="absolute top-3 right-3 text-xl hover:text-red-400"
            >
              ✕
            </button>

            <div className="flex justify-center mb-4">
              <img
                src={`https://ui-avatars.com/api/?name=${selectedGuide.name}`}
                className="w-24 h-24 rounded-full border-4 border-white/30 shadow-lg"
              />
            </div>

            <div className="text-center space-y-2">
              <h2 className="text-xl font-semibold">{selectedGuide.name}</h2>
              <p className="text-gray-300">{selectedGuide.email}</p>
              <p>🧑‍💼 {selectedGuide.experience || "2+ years experience"}</p>
              <p>💰 ₹{selectedGuide.price || 1500}/day</p>
            </div>

            <button
              onClick={() => setShowEmailPopup(true)}
              className="mt-6 w-full bg-green-500/20 border border-green-400/30 text-green-200 py-2 rounded-xl hover:bg-green-500/30 transition"
            >
              Book Guide
            </button>
          </div>
        </div>
      )}

      {/* ✅ EMAIL POPUP */}
      {showEmailPopup && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={() => setShowEmailPopup(false)}
          ></div>

          <div className="relative z-10 w-[90%] max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 text-white">

            <button
              onClick={() => setShowEmailPopup(false)}
              className="absolute top-3 right-3"
            >
              ✕
            </button>

            <h2 className="text-center mb-4 font-semibold">Enter Email</h2>

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mb-4 p-2 bg-white/10 border border-white/20 rounded outline-none"
            />

            <button
              onClick={() => {
                if (!email) return alert("Enter email");
                setShowEmailPopup(false);
                setShowBooking(true);
              }}
              className="w-full bg-blue-400/20 border border-blue-300/30 text-blue-100 py-2 rounded-lg hover:bg-blue-400/30 transition"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* ✅ BOOKING MODAL */}
      {showBooking && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={() => setShowBooking(false)}
          ></div>

          <div className="relative z-10 w-[90%] max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 text-white">

            <button
              onClick={() => setShowBooking(false)}
              className="absolute top-3 right-3"
            >
              ✕
            </button>

            <h2 className="text-center mb-4 font-semibold">
              Book {selectedGuide?.name}
            </h2>

            <input type="date" className="w-full mb-3 p-2 bg-white/10 border border-white/20 rounded" />
            <input type="date" className="w-full mb-3 p-2 bg-white/10 border border-white/20 rounded" />
            <input type="number" placeholder="₹ Amount" className="w-full mb-3 p-2 bg-white/10 border border-white/20 rounded" />
            <input type="text" placeholder="Phone" className="w-full mb-4 p-2 bg-white/10 border border-white/20 rounded" />

            <button className="w-full bg-green-500/20 border border-green-400/30 text-green-200 py-2 rounded-lg hover:bg-green-500/30 transition">
              Confirm Booking
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
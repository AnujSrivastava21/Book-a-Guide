export default function Navbar({ logout }) {
  return (
    <div className="flex justify-between p-4 bg-[#5C0A2E] text-white">
      <h1>Travel Dashboard</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
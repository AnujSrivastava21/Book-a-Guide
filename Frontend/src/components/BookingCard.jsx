export default function BookingCard({ booking }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h3>{booking.title}</h3>
      <p>{booking.duration}</p>
      <p>₹{booking.price}</p>
    </div>
  );
}
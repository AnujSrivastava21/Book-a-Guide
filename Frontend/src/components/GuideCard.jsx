export default function GuideCard({ guide }) {
  return (
    <div className="bg-white p-3 shadow rounded">
      <img src={guide.image} className="h-32 w-full object-cover" />
      <h2>{guide.name}</h2>
      <p>{guide.location}</p>
      <p>₹{guide.price}</p>
    </div>
  );
}
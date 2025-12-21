import { Link } from "react-router-dom";

export default function RideCard({ ride }) {
  return (
    <div className="p-4 bg-white shadow rounded mb-4">
      <h2 className="text-xl font-semibold">{ride.from} → {ride.to}</h2>
      <p>Date: {ride.date.split("T")[0]}</p>
      <p>Seats: {ride.seats}</p>

      <Link
        to={`/ride/${ride._id}`}
        className="mt-2 inline-block px-4 py-1 bg-blue-600 text-white rounded"
      >
        View
      </Link>
    </div>
  );
}

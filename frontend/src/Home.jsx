import { useState, useEffect } from "react";
import { fetchRides } from "../api/api";
import RideCard from "../components/RideCard";
import Loader from "../components/Loader";

export default function Home() {
  const [rides, setRides] = useState(null);

  useEffect(() => {
    const load = async () => {
      const data = await fetchRides();
      setRides(data);
    };
    load();
  }, []);

  if (!rides) return <Loader />;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Available Rides</h1>

      {rides.length === 0 ? (
        <p>No rides found</p>
      ) : (
        rides.map((r) => <RideCard key={r._id} ride={r} />)
      )}
    </div>
  );
}

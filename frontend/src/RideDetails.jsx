import { useParams } from "react-router-dom";
import { fetchRide } from "../api/api";
import { useEffect, useState } from "react";

export default function RideDetails() {
  const { id } = useParams();
  const [ride, setRide] = useState(null);

  useEffect(() => {
    async function loadRide() {
      const res = await fetchRide(id);
      setRide(res.data);
    }
    loadRide();
  }, [id]);

  if (!ride) return <p>Loading...</p>;

  return (
    <div>
      <h1>{ride.from} → {ride.to}</h1>
      <p>Driver: {ride.driverName}</p>
      <p>Seats: {ride.seats}</p>
    </div>
  );
}

import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { createRide } from "../api/api";

export default function CreateRide() {
  const { user } = useContext(AuthContext);
  const [form, setForm] = useState({
    from: "",
    to: "",
    date: "",
    seats: 1
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await createRide(form, user.token);
    alert(data.message || "Ride created");
  };

  return (
    <div className="p-6 max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Create Ride</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          placeholder="From"
          className="w-full p-2 border rounded"
          onChange={(e) => setForm({ ...form, from: e.target.value })}
        />

        <input
          type="text"
          placeholder="To"
          className="w-full p-2 border rounded"
          onChange={(e) => setForm({ ...form, to: e.target.value })}
        />

        <input
          type="datetime-local"
          className="w-full p-2 border rounded"
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <input
          type="number"
          min="1"
          placeholder="Seats"
          className="w-full p-2 border rounded"
          onChange={(e) => setForm({ ...form, seats: e.target.value })}
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Create Ride
        </button>
      </form>
    </div>
  );
}

import mongoose from "mongoose";

const foodGroupSchema = new mongoose.Schema({
  creatorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  restaurant: { type: String, required: true },
  items: [
    {
      name: { type: String, required: true },
      price: { type: Number, required: true },
      addedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
    }
  ],
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  totalAmount: { type: Number, default: 0 },
  status: { type: String, default: "pending" } // pending, ordered, delivered
});

export default mongoose.model("FoodGroup", foodGroupSchema);
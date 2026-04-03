import mongoose from "mongoose";

const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // e.g. "employeeId"
  seq: { type: Number, default: 1000 }   // starting ID
});

const Counter = mongoose.model("Counter", counterSchema);
export default Counter;
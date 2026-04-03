import mongoose from "mongoose";

const counterGiftSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 100000 }
});

const CounterGift = mongoose.model("CounterGift", counterGiftSchema);
export default CounterGift;
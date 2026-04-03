import mongoose from "mongoose";
import CounterGift from "./models/CounterGiftDeclaration.js"; // adjust path

const mongoURI = "mongodb://localhost:27017/yourDB"; // replace with your DB

const resetCounter = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log("DB connected");

    // Delete the old counter
    await CounterGift.deleteMany({});
    console.log("CounterGift reset");

    // Optional: create new counter starting at 10000
    await CounterGift.create({ _id: "declarationId", seq: 10000 });
    console.log("CounterGift initialized at 10000");

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

resetCounter();
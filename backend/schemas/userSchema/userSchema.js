import mongoose from "mongoose";
import Counter from "./counterSchema.js";

const userSchema = new mongoose.Schema({

  employeeId: {
    type: Number,
    unique: true
  },

  name: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, "Invalid email format"]
  },

  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false
  },

  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department",
    required: true
  },

  designation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Designation",
    required: true
  },

  role: {
    type: String,
    enum: ["Employee", "HR", "HOD", "Compliance Officer"],
    default: "Employee"
  },

  natureOfEmployment: {
    type: String,
    enum: ["Permanent", "Contract", "Intern"],
    required: true
  },

  location: {
    type: String,
    required: true,
    trim: true
  },
  
  isActive: {
    type: Boolean,
    default: true
  }

}, { timestamps: true });

// Auto-increment employeeId
userSchema.pre("save", async function () {
  if (this.isNew) {
    const counter = await Counter.findByIdAndUpdate(
      "employeeId",          // id of counter document
      { $inc: { seq: 1 } },  // increment by 1
      { returnDocument: "after", upsert: true, setDefaultsOnInsert: true } // apply default seq=1000
    );

    this.employeeId = counter.seq; // assign auto-generated employeeId
  }
});

export default userSchema;
import mongoose from "mongoose";

const designationSchema = new mongoose.Schema({
  designationName: {
    type: String,
    required: true,
    trim: true
  },

  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Department",
    required: true
  }
});

export default designationSchema;
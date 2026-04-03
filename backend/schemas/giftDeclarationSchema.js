import mongoose from "mongoose";
import CounterGift from "./CounterGiftDeclaration.js";


const giftDeclarationSchema = new mongoose.Schema({

  declarationId: {
    type: Number,
    unique: true
  },

  employee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  giftName: {
    type: String,
    required: true,
    trim: true
  },

  giftValue: {
    type: Number,
    required: true,
    min: [1, "Gift value must be greater than 0"]
  },

  occasion: {
    type: String,
    required: true,
    enum: [
      "Birthday",
      "Wedding",
      "Festival",
      "Anniversary",
      "Corporate Event",
      "Other"
    ]
  },

  description: {
    type: String,
    trim: true,
    maxlength: 500
  },

  hrApproval: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending"
  },

  hodApproval: {
    type: String,
    enum: ["Pending", "Approved", "Rejected", "N/A"],
    default: "Pending"
  },

  complianceApproval: {
    type: String,
    enum: ["Pending", "Approved", "Rejected", "N/A"],
    default: "Pending"
  },

  hrComment: {
    type: String,
    trim: true,
    maxlength: 300
  },

  hodComment: {
    type: String,
    trim: true,
    maxlength: 300
  },

  complianceComment: {
    type: String,
    trim: true,
    maxlength: 300
  },

  // Overall status for the declaration
  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending"
  },

  date: {
    type: Date,
    required: true,
    validate: {
      validator: function (value) {
        return value <= new Date();
      },
      message: "Future date is not allowed"
    }
  }

}, { timestamps: true });

giftDeclarationSchema.pre("save", async function () {
  if (this.isNew) {
    const counter = await CounterGift.findByIdAndUpdate(
      "declarationId",
      { $inc: { seq: 1 } },
      { returnDocument: "after", upsert: true, setDefaultsOnInsert: true } // new: true instead of returnDocument
    );
    this.declarationId = counter.seq;
  }
});

export default giftDeclarationSchema;
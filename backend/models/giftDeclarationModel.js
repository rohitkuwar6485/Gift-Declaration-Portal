import mongoose from "mongoose";
import giftDeclarationSchema from "../schemas/giftDeclarationSchema.js";

const GiftDeclaration = mongoose.model("GiftDeclaration", giftDeclarationSchema);

export default GiftDeclaration;
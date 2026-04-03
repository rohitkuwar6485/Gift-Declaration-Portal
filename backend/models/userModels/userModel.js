import mongoose from "mongoose";
import userSchema from "../../schemas/userSchema/userSchema.js";

const User = mongoose.model("User", userSchema);
export default User;
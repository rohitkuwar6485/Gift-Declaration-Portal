import mongoose from "mongoose";
import designationSchema from "../../schemas/userSchema/designationSchema.js";

const Designation =  mongoose.model("Designation", designationSchema);
export default Designation;
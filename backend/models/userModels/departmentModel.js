import mongoose from "mongoose";
import departmentSchema from "../../schemas/userSchema/departmentSchema.js";

const Department = mongoose.model("Department", departmentSchema);
export default Department;
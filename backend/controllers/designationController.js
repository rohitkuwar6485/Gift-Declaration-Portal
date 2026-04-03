import Designation from "../models/userModels/designationModel.js";

export const createDesignation = async (req, res) => {
  try {
    const designation = await Designation.insertMany(req.body);
    res.status(201).json(designation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDesignationsByDepartment = async (req, res) => {
  try {
    const designations = await Designation.find({
      department: req.params.departmentId
    });

    res.json(designations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
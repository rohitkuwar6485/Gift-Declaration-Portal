import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AiOutlineArrowLeft, AiOutlinePlusCircle, AiOutlineIdcard } from "react-icons/ai";
import {
  createDepartment,
  createDesignation,
  fetchDepartments,
} from "../../services/authService";

const CreateDepartDesign = () => {
  const navigate = useNavigate();

  const [departmentName, setDepartmentName] = useState("");
  const [designationName, setDesignationName] = useState("");
  const [department, setDepartment] = useState("");
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    const loadDepartments = async () => {
      try {
        const data = await fetchDepartments();
        setDepartments(data);
      } catch (error) {
        console.error("Error fetching departments:", error);
      }
    };
    loadDepartments();
  }, []);

  const handleDepartmentSubmit = async (e) => {
    e.preventDefault();
    try {
      await createDepartment({ departmentName });
      toast.success("Department created successfully");
      setDepartmentName("");
      const updatedDepartments = await fetchDepartments();
      setDepartments(updatedDepartments);
    } catch (error) {
      toast.error("Failed to create department");
    }
  };

  const handleDesignationSubmit = async (e) => {
    e.preventDefault();
    try {
      await createDesignation({ designationName, department });
      toast.success("Designation created successfully");
      setDesignationName("");
      setDepartment("");
    } catch (error) {
      toast.error("Failed to create designation");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-6 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">
              CREATE DEPARTMENT & DESIGNATION
            </h2>
            <p className="text-indigo-600 font-bold tracking-widest text-[10px] uppercase mt-1">
              Departments & Designations Control
            </p>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="group inline-flex items-center gap-2 px-6 py-3 text-xs font-black uppercase tracking-widest text-slate-700 bg-white border-2 border-slate-200 rounded-2xl hover:bg-slate-50 transition-all shadow-sm active:scale-95"
          >
            <AiOutlineArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back
          </button>
        </div>

        {/* Forms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

          {/* Department Card */}
          <div className="bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/50">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center">
                <AiOutlinePlusCircle size={24} className="text-indigo-600" />
              </div>
              <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">Add New Department</h3>
            </div>

            <form onSubmit={handleDepartmentSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1 block mb-2">Department Title</label>
                <input
                  type="text"
                  placeholder="e.g. Human Resources"
                  value={departmentName}
                  onChange={(e) => setDepartmentName(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] hover:bg-indigo-700 shadow-lg shadow-indigo-100 active:scale-95 transition-all"
              >
                Create Department
              </button>
            </form>
          </div>

          {/* Designation Card */}
          <div className="bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/50">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-violet-50 flex items-center justify-center">
                <AiOutlineIdcard size={24} className="text-violet-600" />
              </div>
              <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">Add New Designation</h3>
            </div>

            <form onSubmit={handleDesignationSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1 block mb-2">Target Department</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:outline-none transition-all appearance-none"
                >
                  <option value="">Select Department</option>
                  {departments.map((dept) => (
                    <option key={dept._id} value={dept._id}>
                      {dept.departmentName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1 block mb-2">Designation Name</label>
                <input
                  type="text"
                  placeholder="e.g. Senior Manager"
                  value={designationName}
                  onChange={(e) => setDesignationName(e.target.value)}
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:outline-none transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-violet-600 text-white py-4 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] hover:bg-violet-700 shadow-lg shadow-violet-100 active:scale-95 transition-all"
              >
                Create Designation
              </button>
            </form>
          </div>

        </div>

        {/* Subtle Bottom Help Text */}
        <p className="mt-12 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
          Secure Administrative Tool — CMS System v3.0
        </p>
      </div>
    </div>
  );
};

export default CreateDepartDesign;
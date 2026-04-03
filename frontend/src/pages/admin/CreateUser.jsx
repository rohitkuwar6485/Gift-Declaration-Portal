import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AiOutlineArrowLeft, AiOutlineUserAdd, AiOutlineIdcard, AiOutlineMail, AiOutlineLock, AiOutlineEnvironment } from "react-icons/ai";
import { createUser, fetchDepartments, fetchDesignations } from "../../services/authService";

const CreateUser = () => {
  const navigate = useNavigate();

  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    department: "",
    designation: "",
    natureOfEmployment: "",
    location: "",
  });

  const [departments, setDepartments] = useState([]);
  const [designations, setDesignations] = useState([]);

  // Fetch Departments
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

  // Fetch Designations based on selected Department
  useEffect(() => {
    const loadDesignations = async () => {
      if (userData.department) {
        try {
          const data = await fetchDesignations(userData.department);
          setDesignations(data);
        } catch (error) {
          console.error("Error fetching designations:", error);
        }
      } else {
        setDesignations([]);
      }
    };
    loadDesignations();
  }, [userData.department]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "department") {
      setUserData((prev) => ({
        ...prev,
        department: value,
        designation: "", // Reset designation when department changes
      }));
    } else {
      setUserData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createUser(userData);
      toast.success("User created successfully!");
      setUserData({
        name: "", email: "", password: "", role: "",
        department: "", designation: "", natureOfEmployment: "", location: "",
      });
      setTimeout(() => navigate("/admin"), 1500);
    } catch (error) {
      toast.error("Error creating user");
    }
  };

  const InputLabel = ({ label }) => (
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] ml-1 block mb-2">
      {label}
    </label>
  );

  return (
    // overflow-y-auto ensures the button is accessible if the form is long
    <div className="min-h-screen w-full bg-slate-100 py-10 px-6 font-sans overflow-y-auto">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">
              CREATE USER
            </h2>
            <div className="flex items-center gap-2 mt-1">
               <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
               <p className="text-indigo-600 font-bold tracking-widest text-[10px] uppercase">
                 Internal Directory Management
               </p>
            </div>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="group inline-flex items-center gap-2 px-6 py-3 text-xs font-black uppercase tracking-widest text-slate-700 bg-white border-2 border-slate-200 rounded-2xl hover:bg-slate-50 transition-all shadow-sm active:scale-95"
          >
            <AiOutlineArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back
          </button>
        </div>

        {/* Main Form Card */}
        <div className="bg-white border border-slate-200 rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-slate-200/40 relative overflow-hidden">
          
          {/* Subtle Background Decoration */}
          <div className="absolute -top-10 -right-10 opacity-[0.03] pointer-events-none">
            <AiOutlineUserAdd size={300} />
          </div>

          <form onSubmit={handleSubmit} autoComplete="off" className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 relative z-10">
            
            {/* Name */}
            <div>
              <InputLabel label="Full Name" />
              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={userData.name}
                onChange={handleChange}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:outline-none transition-all"
              />
            </div>

            {/* Email */}
            <div>
              <InputLabel label="Corporate Email" />
              <input
                type="email"
                name="email"
                placeholder="name@company.com"
                value={userData.email}
                onChange={handleChange}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:outline-none transition-all"
              />
            </div>

            {/* Password */}
            <div>
              <InputLabel label="Initial Password" />
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                value={userData.password}
                onChange={handleChange}
                required
                autoComplete="new-password"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:outline-none transition-all"
              />
            </div>

            {/* Location */}
            <div>
              <InputLabel label="Office Location" />
              <input
                type="text"
                name="location"
                placeholder="Branch / City"
                value={userData.location}
                onChange={handleChange}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:outline-none transition-all"
              />
            </div>

            {/* Department */}
            <div>
              <InputLabel label="Department" />
              <select
                name="department"
                value={userData.department}
                onChange={handleChange}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:outline-none transition-all appearance-none cursor-pointer"
              >
                <option value="">Select Department</option>
                {departments.map((dept) => (
                  <option key={dept._id} value={dept._id}>{dept.departmentName}</option>
                ))}
              </select>
            </div>

            {/* Designation */}
            <div>
              <InputLabel label="Designation" />
              <select
                name="designation"
                value={userData.designation}
                onChange={handleChange}
                required
                disabled={!userData.department}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:outline-none transition-all appearance-none disabled:opacity-50 cursor-pointer"
              >
                <option value="">Select Designation</option>
                {designations.map((des) => (
                  <option key={des._id} value={des._id}>{des.designationName}</option>
                ))}
              </select>
            </div>

            {/* Role */}
            <div>
              <InputLabel label="System Access Role" />
              <select
                name="role"
                value={userData.role}
                onChange={handleChange}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:outline-none transition-all appearance-none cursor-pointer"
              >
                <option value="">Select Role</option>
                <option value="Employee">Employee</option>
                <option value="HR">HR</option>
                <option value="HOD">HOD</option>
                <option value="Compliance Officer">Compliance Officer</option>
              </select>
            </div>

            {/* Nature of Employment */}
            <div>
              <InputLabel label="Employment Type" />
              <select
                name="natureOfEmployment"
                value={userData.natureOfEmployment}
                onChange={handleChange}
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:outline-none transition-all appearance-none cursor-pointer"
              >
                <option value="">Select Nature</option>
                <option value="Contract">Contract</option>
                <option value="Permanent">Permanent</option>
                <option value="Intern">Intern</option>
              </select>
            </div>

            {/* Final Proper Button Section */}
            <div className="md:col-span-2 flex justify-center mt-10">
              <button
                type="submit"
                className="w-full max-w-md bg-indigo-600 text-white py-4 px-8 rounded-2xl font-black text-xs uppercase tracking-[0.25em] hover:bg-indigo-700 shadow-xl shadow-indigo-100 active:scale-[0.98] transition-all flex items-center justify-center gap-4"
              >
                <AiOutlineUserAdd size={20} />
                Finalize & Create User
              </button>
            </div>
          </form>
        </div>

        <p className="mt-10 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest opacity-60">
          CMS Administrative Portal — 2026 Secured Access
        </p>
      </div>
    </div>
  );
};

export default CreateUser;
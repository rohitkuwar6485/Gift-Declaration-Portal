import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AiOutlineArrowLeft, AiOutlineApartment, AiOutlineSolution } from "react-icons/ai";
import { fetchDepartments, fetchDesignations } from "../../services/authService";

const ViewDepartDesign = () => {
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);
  const [selectedDeptId, setSelectedDeptId] = useState("");
  const [designations, setDesignations] = useState([]);
  const [loadingDepartments, setLoadingDepartments] = useState(true);
  const [loadingDesignations, setLoadingDesignations] = useState(false);

  // Load all departments
  useEffect(() => {
    const loadDepartments = async () => {
      try {
        const data = await fetchDepartments();
        setDepartments(data);
      } catch (error) {
        toast.error("Failed to fetch departments");
      } finally {
        setLoadingDepartments(false);
      }
    };
    loadDepartments();
  }, []);

  // Load designations when department is selected
  useEffect(() => {
    if (!selectedDeptId) {
      setDesignations([]);
      return;
    }

    const loadDesignations = async () => {
      setLoadingDesignations(true);
      try {
        const data = await fetchDesignations(selectedDeptId);
        setDesignations(data);
      } catch (error) {
        toast.error("Failed to fetch designations");
        setDesignations([]);
      } finally {
        setLoadingDesignations(false);
      }
    };
    loadDesignations();
  }, [selectedDeptId]);

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4 sm:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Hierarchy Viewer</h1>
            <p className="text-slate-500 font-medium mt-1 uppercase text-[10px] tracking-widest">
               Explore organizational departments and roles
            </p>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="group inline-flex items-center gap-2 px-6 py-3 text-xs font-black uppercase tracking-widest text-slate-700 bg-white border-2 border-slate-200 rounded-2xl hover:bg-slate-50 transition-all shadow-sm active:scale-95"
          >
            <AiOutlineArrowLeft /> Back
          </button>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Department Card - Width changes dynamically */}
          <div className={`${selectedDeptId ? "md:col-span-5" : "md:col-span-12"} transition-all duration-700 ease-in-out`}>
             <div className="bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/50 h-full">
                <div className="flex items-center gap-3 mb-6">
                   <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
                      <AiOutlineApartment size={24} />
                   </div>
                   <h3 className="font-black text-slate-800 uppercase tracking-tight text-lg">Department</h3>
                </div>

                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">
                  Select Focus Area
                </label>
                
                {loadingDepartments ? (
                  <div className="animate-pulse h-14 bg-slate-100 rounded-2xl"></div>
                ) : (
                  <select
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-5 py-4 text-sm font-bold text-slate-700 focus:outline-none focus:border-indigo-500 transition-all appearance-none cursor-pointer"
                    value={selectedDeptId}
                    onChange={(e) => setSelectedDeptId(e.target.value)}
                  >
                    <option value="">-- Choose Department --</option>
                    {departments.map((dept) => (
                      <option key={dept._id} value={dept._id}>
                        {dept.departmentName}
                      </option>
                    ))}
                  </select>
                )}
                
                {!selectedDeptId && (
                   <p className="mt-8 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center animate-bounce">
                     ↓ Select to view designations
                   </p>
                )}
             </div>
          </div>

          {/* Designations Card - Only shows after selection with animation */}
          {selectedDeptId && (
            <div className="md:col-span-7 animate-in fade-in slide-in-from-right-10 duration-700 ease-out">
              <div className="bg-white border border-slate-200 rounded-[2.5rem] shadow-xl shadow-slate-200/50 overflow-hidden flex flex-col min-h-[400px]">
                
                {/* Header with Gradient */}
                <div className="bg-gradient-to-r from-indigo-600 to-violet-700 p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <AiOutlineSolution className="text-white opacity-80" size={20} />
                      <h3 className="text-white font-black uppercase tracking-[0.15em] text-sm">Associated Designations</h3>
                    </div>
                  </div>
                </div>

                <div className="p-8">
                  {loadingDesignations ? (
                    <div className="space-y-4">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-14 bg-slate-50 rounded-2xl animate-pulse"></div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {designations.length > 0 ? (
                        designations.map((des) => (
                          <div 
                            key={des._id} 
                            className="flex items-center justify-between p-5 bg-slate-50 border border-slate-100 rounded-2xl group hover:border-indigo-200 hover:bg-white transition-all cursor-default"
                          >
                            <span className="text-sm font-black text-slate-700 uppercase tracking-tight group-hover:text-indigo-600">
                              {des.designationName}
                            </span>
                            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest border border-slate-200 px-3 py-1 rounded-lg">
                              Role
                            </span>
                          </div>
                        ))
                      ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                          <p className="text-slate-400 font-black uppercase tracking-widest text-xs">No designations found in this unit.</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <p className="mt-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest opacity-60">
           Organization Structure Management — 2026
        </p>
      </div>
    </div>
  );
};

export default ViewDepartDesign;
import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import { submitGiftDeclaration } from "../../services/authService";
import Loader from "../../components/Loader";

const DeclarationForm = () => {
  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();

  // Get today's date in YYYY-MM-DD format for the 'max' attribute
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    employeeId: "", name: "", department: "", designation: "",
    employmentNature: "", location: "", giftName: "",
    giftValue: "", occasion: "", description: "", date: today // Default to today
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (auth.user) {
      setForm((prev) => ({
        ...prev,
        employeeId: auth.user.employeeId || "",
        name: auth.user.name || "",
        department: auth.user.department?.departmentName || "",
        designation: auth.user.designation?.designationName || "",
        employmentNature: auth.user.natureOfEmployment || "",
        location: auth.user.location || "",
        date: today
      }));
    }
  }, [auth.user, today]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitGiftDeclaration(form);
      toast.success("Declaration submitted successfully");
      navigate("/Empdashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Submission failed");
    } finally {
      setLoading(false); // 4. Loader band karein (Success ho ya Error)
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4 sm:px-6">
      {loading && <Loader />}
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">New Declaration</h1>
            <p className="text-slate-500 font-medium mt-1">Compliance Registry &bull; India Region</p>
          </div>
          <button
            onClick={() => navigate("/Empdashboard")}
            className="group inline-flex items-center gap-2.5 px-6 py-3 text-sm font-bold text-slate-700 bg-white border-2 border-slate-200 rounded-2xl hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm active:scale-95"
          >
            <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Cancel & Exit
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Section 1: Employee Identity */}
          <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Verified Profile</h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: "Full Name", value: form.name },
                { label: "ID Number", value: form.employeeId },
                { label: "Department", value: form.department },
                { label: "Site Location", value: form.location },
              ].map((item, idx) => (
                <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1 tracking-tighter">{item.label}</p>
                  <p className="text-slate-900 font-bold text-sm truncate">{item.value || "—"}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Gift Documentation */}
          <div className="bg-white border border-slate-200 shadow-xl shadow-slate-200/60 rounded-[2.5rem] p-8 md:p-10">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Gift Specifications</h2>
              <div className="h-[2px] flex-1 bg-slate-100"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
              {/* Gift Name */}
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Gift Name</label>
                <input
                  type="text" name="giftName" value={form.giftName} onChange={handleChange} required
                  placeholder="e.g. Traditional Watch"
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-indigo-600 focus:bg-white outline-none transition-all font-semibold text-slate-900 placeholder:text-slate-400"
                />
              </div>

              {/* Value */}
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Value (INR)</label>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 font-bold text-slate-900">₹</span>
                  <input
                    type="number" name="giftValue" value={form.giftValue} onChange={handleChange} required
                    placeholder="0.00"
                    className="w-full pl-10 pr-5 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-indigo-600 focus:bg-white outline-none transition-all font-semibold text-slate-900 placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Occasion */}
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Occasion</label>
                <div className="relative">
                  <select
                    name="occasion" value={form.occasion} onChange={handleChange} required
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-indigo-600 focus:bg-white outline-none transition-all font-semibold text-slate-900 appearance-none cursor-pointer"
                  >
                    <option value="">Select Category</option>
                    <option value="Diwali / Festival">Birthday</option>
                    <option value="Wedding / Marriage">Wedding</option>
                    <option value="Birthday">Festival</option>
                    <option value="Corporate Event">Anniversary</option>
                    <option value="Corporate Event">Corporate Event</option>
                    <option value="Other">Other</option>
                  </select>
                  <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-slate-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>

              {/* Date Received - Restricted to past/today */}
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Received Date</label>
                <input
                  type="date" 
                  name="date" 
                  value={form.date} 
                  max={today} // This prevents future date selection
                  onChange={handleChange} 
                  required
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-indigo-600 focus:bg-white outline-none transition-all font-semibold text-slate-900 cursor-pointer"
                />
              </div>

              {/* Description */}
              <div className="col-span-1 md:col-span-2 space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Declaration Details</label>
                <textarea
                  name="description" value={form.description} onChange={handleChange} required
                  rows="4"
                  placeholder="Provide details about the giver and context..."
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-indigo-600 focus:bg-white outline-none transition-all font-semibold text-slate-900 placeholder:text-slate-400 resize-none"
                />
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between p-8 bg-white border border-slate-200 rounded-[2rem] gap-6 shadow-md">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <p className="text-slate-600 text-sm font-bold tracking-tight">Policy Certified &bull; Secure Submission</p>
            </div>
            
            <div className="flex items-center gap-6 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => navigate("/Empdashboard")}
                className="flex-1 sm:flex-none text-sm font-black text-slate-700 hover:text-red-600 transition-all uppercase tracking-widest px-4 py-2"
              >
                Discard
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 sm:flex-none bg-indigo-600 text-white px-12 py-4 rounded-2xl font-black tracking-widest hover:bg-indigo-700 transition-all shadow-lg active:scale-95"
              >
                SUBMIT NOW
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DeclarationForm;
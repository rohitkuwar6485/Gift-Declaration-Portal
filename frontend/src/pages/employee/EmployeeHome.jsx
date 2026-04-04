import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../../components/Loader";

const EmployeeHome = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleCardClick = (path) => {
    setLoading(true); // Loader show karega
    
    setTimeout(() => {
      navigate(path);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      {loading && <Loader />}
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Employee Portal
          </h1>
          <p className="text-slate-500 mt-2">
            Manage your gift declarations and track compliance status in one place.
          </p>
        </div>

        {/* Action Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: Gift Declaration */}
          <div
            onClick={() => handleCardClick("/declaration")}
            className="group cursor-pointer bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-14 h-14 bg-indigo-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors duration-300">
              <svg className="w-7 h-7 text-indigo-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
              </svg>
            </div>
            
            <h2 className="text-2xl font-bold text-slate-800 mb-3">Gift Declaration</h2>
            <p className="text-slate-500 leading-relaxed mb-6">
              Received a gift? Submit a new declaration to ensure company policy compliance and transparency.
            </p>
            
            <div className="flex items-center text-indigo-600 font-semibold group-hover:gap-2 transition-all">
              Start Declaration 
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </div>
          </div>

          {/* Card 2: My Dashboard */}
          <div
            onClick={() => handleCardClick("/dashboard")}
            className="group cursor-pointer bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 transition-colors duration-300">
              <svg className="w-7 h-7 text-emerald-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
              </svg>
            </div>
            
            <h2 className="text-2xl font-bold text-slate-800 mb-3">My Dashboard</h2>
            <p className="text-slate-500 leading-relaxed mb-6">
              Track the approval status of your submitted declarations and review historical records.
            </p>
            
            <div className="flex items-center text-emerald-600 font-semibold group-hover:gap-2 transition-all">
              View History
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EmployeeHome;
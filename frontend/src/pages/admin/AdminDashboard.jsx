import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import Loader from "../../components/Loader";
import {
  AiOutlineUserAdd,
  AiOutlineTeam,
  AiOutlineApartment,
  AiOutlineFolderOpen,
  AiOutlineCheckCircle,
  AiOutlineFileSearch
} from "react-icons/ai";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { auth } = useContext(AuthContext);
  const role = auth?.user?.role;

  const [loading, setLoading] = useState(false);
  
    const handleCardClick = (path) => {
      setLoading(true); // Loader show karega
      
      setTimeout(() => {
        navigate(path);
      }, 500);
    };

  // Professional Card - No italics, clear typography
  const AdminCard = ({ title, description, icon: Icon, onClick }) => (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-white border border-slate-200 rounded-3xl p-8 flex flex-col items-center justify-center hover:shadow-2xl hover:shadow-indigo-100 hover:-translate-y-1 transition-all duration-300 min-h-[190px]"
    >
      
      <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-5 group-hover:bg-indigo-600 transition-colors duration-300 shadow-sm shrink-0">
        <Icon size={28} className="text-indigo-600 group-hover:text-white transition-colors duration-300" />
      </div>

      <h2 className="text-sm font-black text-slate-800 text-center tracking-wide uppercase mb-2">
        {title}
      </h2>
      <p className="text-slate-500 text-xs font-medium text-center leading-relaxed max-w-[220px]">
        {description}
      </p>
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-slate-100 flex flex-col font-sans overflow-hidden">

      {loading && <Loader />}
      {/* Header */}
      <div className="w-full bg-white border-b border-slate-200 py-6 px-10 shrink-0">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase">
              ADMIN CENTRAL
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <p className="text-indigo-600 font-bold tracking-widest text-[10px] uppercase">
                System Control — {role || 'HR'}
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Grid Area - Perfectly centered and non-scrolling */}
      <div className="flex-grow flex items-center justify-center p-10">
        <div className="max-w-7xl w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {role === "HR" && (
            <AdminCard
              title="Create User"
              description="Add new users and assign roles."
              icon={AiOutlineUserAdd}
              onClick={() => handleCardClick("/admin/create-user")}
            />
          )}

          {(role === "HR" || role === "HOD" || role === "Compliance Officer") && (
            <AdminCard
              title="All User"
              description="View and manage system users."
              icon={AiOutlineTeam}
              onClick={() => handleCardClick("/admin/users")}
            />
          )}

          {role === "HR" && (
            <AdminCard
              title="Create Department"
              description="Add departments and designations."
              icon={AiOutlineApartment}
              onClick={() => handleCardClick("/admin/create-department")}
            />
          )}

          {role === "HR" && (
            <AdminCard
              title="View Department"
              description="See all departments and roles."
              icon={AiOutlineFolderOpen}
              onClick={() => handleCardClick("/admin/departments")}
            />
          )}

          {(role === "HR" || role === "HOD" || role === "Compliance Officer") && (
            <AdminCard
              title="Gift Approvals"
              description="Approve or reject gift declarations."
              icon={AiOutlineCheckCircle}
              onClick={() => handleCardClick("/admin/gift-approvals")}
            />
          )}

          {(role === "HR" || role === "HOD" || role === "Compliance Officer") && (
            <AdminCard
              title="View All Gift Declarations"
              description="View all employee gift declarations pending approval."
              icon={AiOutlineFileSearch}
              onClick={() => handleCardClick("/admin/view-all-gifts")}
            />
          )}

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
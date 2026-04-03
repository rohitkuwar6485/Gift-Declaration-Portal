import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { AiOutlineArrowLeft, AiOutlineSearch } from "react-icons/ai";
import { getAllUsers } from "../../services/authService";

const Users = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  
  // CHANGED: Updated from 6 to 5
  const usersPerPage = 5; 

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getAllUsers();
        setUsers(data);
      } catch (error) {
        toast.error("Failed to load users");
      }
    };
    fetchUsers();
  }, []);

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / usersPerPage);

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4 sm:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">USER DIRECTORY</h1>
            <p className="text-slate-500 font-medium mt-1 uppercase text-[10px] tracking-widest">
               Managing {users.length} active system profiles
            </p>
          </div>

          <button
            onClick={() => navigate("/admin")}
            className="group inline-flex items-center gap-2 px-6 py-3 text-xs font-black uppercase tracking-widest text-slate-700 bg-white border-2 border-slate-200 rounded-2xl hover:bg-slate-50 transition-all shadow-sm active:scale-95"
          >
            <AiOutlineArrowLeft /> Back
          </button>
        </div>

        {/* Table Container */}
        <div className="bg-white border border-slate-200 rounded-[2.5rem] shadow-xl shadow-slate-200/50 overflow-hidden">
          {users.length === 0 ? (
            <div className="p-20 text-center">
              <AiOutlineSearch size={40} className="mx-auto text-slate-200 mb-4" />
              <p className="text-slate-500 font-black uppercase tracking-widest text-xs">No active users found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left border-collapse">
                <thead className="bg-gradient-to-r from-indigo-600 to-violet-700 text-white">
                  <tr>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">ID</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">Employee Name</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">Department</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">Designation</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">Access Role</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest text-right">Location</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {currentUsers.map((user) => (
                    <tr key={user._id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-5 px-6">
                        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                          #{user.employeeId}
                        </span>
                      </td>
                      <td className="py-5 px-6">
                        <div className="flex flex-col">
                          <span className="text-sm font-black text-slate-800 uppercase tracking-tight">
                            {user.name}
                          </span>
                          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">
                            {user.email}
                          </span>
                        </div>
                      </td>
                      <td className="py-5 px-6">
                        <span className="text-xs font-bold text-slate-600 uppercase tracking-tighter">
                          {user.department?.departmentName || "—"}
                        </span>
                      </td>
                      <td className="py-5 px-6 text-xs font-semibold text-slate-500 uppercase tracking-tighter">
                        {user.designation?.designationName || "—"}
                      </td>
                      <td className="py-5 px-6">
                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider border ${
                          user.role === 'HR' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                          user.role === 'HOD' ? 'bg-violet-50 text-violet-700 border-violet-100' :
                          user.role === 'Compliance Officer' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                          'bg-slate-50 text-slate-600 border-slate-100'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="py-5 px-6 text-right">
                        <span className="text-[10px] font-black text-slate-700 bg-slate-100 px-3 py-1 rounded-lg uppercase tracking-widest border border-slate-200">
                          {user.location}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Pagination Section - 5 Items per page logic */}
        <div className="flex items-center justify-between px-2 pb-8">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            Showing {currentUsers.length} of {users.length} Users — Page {currentPage}
          </p>
          
          <div className="flex gap-4">
            <button
              onClick={() => setCurrentPage(prev => prev - 1)}
              disabled={currentPage === 1}
              className="px-8 py-3 bg-white border-2 border-slate-200 rounded-xl text-xs font-black text-slate-700 uppercase tracking-widest hover:bg-slate-50 disabled:opacity-30 transition-all shadow-sm active:scale-95"
            >
              Prev
            </button>

            <button
              onClick={() => setCurrentPage(prev => prev + 1)}
              disabled={currentPage === totalPages || totalPages === 0}
              className="px-8 py-3 bg-indigo-600 rounded-xl text-xs font-black text-white uppercase tracking-widest hover:bg-indigo-700 disabled:opacity-30 transition-all shadow-lg shadow-indigo-100 active:scale-95"
            >
              Next
            </button>
          </div>
        </div>

        <p className="mt-4 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest opacity-60">
           CMS Corporate Registry — System Standard 2026
        </p>
      </div>
    </div>
  );
};

export default Users;
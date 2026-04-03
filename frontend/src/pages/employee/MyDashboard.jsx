import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { getMyGiftDeclarations } from "../../services/authService";
import { toast } from "react-toastify";
import { AiOutlineEye, AiOutlineArrowLeft } from "react-icons/ai";


const MyDashboard = () => {

  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();
  const [gifts, setGifts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewGift, setPreviewGift] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const giftsPerPage = 5;



  // Consistency Helper: Shared Status Styles
  const getStatusStyle = (status) => {
    switch (status) {
      case "Approved": return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "Rejected": return "bg-rose-50 text-rose-700 border-rose-100";
      default: return "bg-amber-50 text-amber-700 border-amber-100";
    }
  };

  useEffect(() => {
    const fetchGifts = async () => {
      try {
        const data = await getMyGiftDeclarations();
        setGifts(data);
      } catch (error) {
        toast.error("Failed to load your gift declarations");
      } finally {
        setLoading(false);
      }
    };
    fetchGifts();
  }, []);

  const indexOfLastGift = currentPage * giftsPerPage;
  const indexOfFirstGift = indexOfLastGift - giftsPerPage;
  const currentGifts = gifts.slice(indexOfFirstGift, indexOfLastGift);
  const totalPages = Math.ceil(gifts.length / giftsPerPage);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4 sm:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight italic">MY REGISTRY</h1>
            <p className="text-slate-500 font-medium mt-1">Track your compliance and gift declarations</p>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-slate-700 bg-white border-2 border-slate-200 rounded-2xl hover:bg-slate-50 transition-all shadow-sm active:scale-95"
          >
            <AiOutlineArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back
          </button>
        </div>

        {/* Table Container - Exact 10 Column Structure Restored */}
        <div className="bg-white border border-slate-200 rounded-[2.5rem] shadow-xl shadow-slate-200/50 overflow-hidden">
          {gifts.length === 0 ? (
            <div className="p-20 text-center">
              <p className="text-slate-500 font-bold italic">No declarations found in your history.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left border-collapse">
                <thead className="bg-gradient-to-r from-indigo-600 to-violet-700 text-white">
                  <tr>
                    <th className="py-5 px-4 text-[10px] font-black uppercase tracking-widest">ID</th>
                    <th className="py-5 px-4 text-[10px] font-black uppercase tracking-widest">Gift Name</th>
                    <th className="py-5 px-4 text-[10px] font-black uppercase tracking-widest">Value</th>
                    <th className="py-5 px-4 text-[10px] font-black uppercase tracking-widest">Occasion</th>
                    <th className="py-5 px-4 text-[10px] font-black uppercase tracking-widest">Date</th>
                    <th className="py-5 px-4 text-[10px] font-black uppercase tracking-widest">HR</th>
                    <th className="py-5 px-4 text-[10px] font-black uppercase tracking-widest">HOD</th>
                    <th className="py-5 px-4 text-[10px] font-black uppercase tracking-widest">Compliance</th>
                    <th className="py-5 px-4 text-[10px] font-black uppercase tracking-widest">Status</th>
                    <th className="py-5 px-4 text-[10px] font-black uppercase tracking-widest text-center">Preview</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {currentGifts.map((gift) => (
                    <tr key={gift.declarationId} className="hover:bg-slate-50 transition-colors group">
                      <td className="py-5 px-4 text-xs font-bold  text-indigo-600">#{gift.declarationId}</td>
                      <td className="py-5 px-4 text-sm font-black text-slate-800">{gift.giftName}</td>
                      <td className="py-5 px-4 text-sm font-black text-indigo-600">₹{gift.giftValue}</td>
                      <td className="py-5 px-4 text-sm font-semibold text-slate-600">{gift.occasion}</td>
                      <td className="py-5 px-4 text-sm font-medium text-slate-500">
                        {new Date(gift.date).toLocaleDateString()}
                      </td>

                      {/* Restored Individual Columns */}
                      <td className="py-5 px-4 text-xs font-bold text-slate-600 uppercase tracking-tighter">{gift.hrApproval}</td>                      
                      <td className="py-5 px-4 text-xs font-bold text-slate-600 uppercase tracking-tighter">{gift.hodApproval}</td>
                      <td className="py-5 px-4 text-xs font-bold text-slate-600 uppercase tracking-tighter">{gift.complianceApproval}</td>
                      <td className="py-5 px-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${getStatusStyle(gift.status)}`}>
                          {gift.status}
                        </span>
                      </td>

                      <td className="py-5 px-4 text-center">
                        <button
                          onClick={() => setPreviewGift(gift)}
                          className="p-2.5 bg-slate-100 text-slate-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all active:scale-90"
                        >
                          <AiOutlineEye size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Pagination Section */}
        <div className="flex items-center justify-between px-2 pb-8">
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
            Page {currentPage} of {totalPages}
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => setCurrentPage(prev => prev - 1)}
              disabled={currentPage === 1}
              className="px-6 py-2.5 bg-white border-2 border-slate-200 rounded-xl text-sm font-black text-slate-700 disabled:opacity-30 transition-all shadow-sm"
            >
              Prev
            </button>

            <button
              onClick={() => setCurrentPage(prev => prev + 1)}
              disabled={currentPage === totalPages}
              className="px-6 py-2.5 bg-indigo-600 rounded-xl text-sm font-black text-white disabled:opacity-30 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all"
            >
              Next
            </button>
          </div>
        </div>
      </div>



      {/* Modal remains consistent with Form Page */}
      {previewGift && (
        <div className="fixed inset-0 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm z-50 animate-in fade-in duration-300">
          <div className="bg-white rounded-[2.5rem] shadow-2xl max-w-lg w-full relative flex flex-col border border-slate-100 max-h-[90vh]">
            <div className="p-6 bg-gradient-to-r from-indigo-600 to-violet-700 border-b border-indigo-100 flex justify-between items-center shrink-0">
              <div>
                <h3 className="text-xl font-black text-white tracking-tight italic uppercase">Declaration Details</h3>
                <p className="text-[10px] font-black text-indigo-100 uppercase tracking-widest mt-0.5">Ref: #{previewGift.declarationId}</p>
              </div>

              <button
                onClick={() => setPreviewGift(null)}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white hover:text-indigo-600 transition-all"
              >
                <span className="text-2xl font-light">×</span>
              </button>
            </div>

            <div className="p-6 overflow-y-auto custom-scrollbar space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Employee ID</label>
                  <p className="text-sm font-bold text-slate-800">{auth.user.employeeId}</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Final Status</label>
                  <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-black uppercase border ${getStatusStyle(previewGift.status)}`}>
                    {previewGift.status}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-100 divide-y divide-slate-50">
                {[
                  { label: "Full Name", value: auth.user.name },
                  { label: "Gift Name", value: previewGift.giftName },
                  { label: "Occasion", value: previewGift.occasion },
                  { label: "Market Value", value: `₹${previewGift.giftValue}`, highlight: true },
                  { label: "Date Received", value: new Date(previewGift.date).toLocaleDateString() },
                  { label: "HR Approval", value: previewGift.hrApproval },
                  { label: "HOD Approval", value: previewGift.hodApproval },
                  { label: "Compliance", value: previewGift.complianceApproval },
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center p-4 bg-white">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</span>
                    <span className={`text-sm font-bold ${item.highlight ? 'text-indigo-600 font-black' : 'text-slate-700'}`}>{item.value}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Description</label>
                <p className="text-sm text-slate-600 font-medium italic leading-relaxed">
                  "{previewGift.description || "No description provided."}"
                </p>
              </div>
            </div>

            <div className="p-6 bg-white border-t border-slate-100 shrink-0">
              <button
                onClick={() => setPreviewGift(null)}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black tracking-[0.2em] text-xs hover:bg-indigo-700 transition-all shadow-lg active:scale-95 uppercase"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyDashboard;
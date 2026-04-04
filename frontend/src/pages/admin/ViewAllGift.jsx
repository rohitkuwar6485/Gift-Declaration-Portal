import React, { useEffect, useState } from "react";
import { AiOutlineEye, AiOutlineArrowLeft, AiOutlineSearch, AiOutlineCloseCircle } from "react-icons/ai";
import { getAllGifts } from "../../services/giftService";

const ViewAllGift = () => {
  const [gifts, setGifts] = useState([]);
  const [previewGift, setPreviewGift] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const giftsPerPage = 5;

  const fetchGifts = async () => {
    try {
      const res = await getAllGifts();
      // Handle array or object structure
      const data = res.data ? res.data : res;
      setGifts(data || []);
    } catch (err) {
      console.error("Failed to load gifts:", err);
    }
  };

  useEffect(() => {
    fetchGifts();
  }, []);

  // UPDATE: Filter hata diya hai taaki Pending gifts bhi dikhen
  const allGifts = gifts;

  const indexOfLastGift = currentPage * giftsPerPage;
  const indexOfFirstGift = indexOfLastGift - giftsPerPage;
  const currentGifts = allGifts.slice(indexOfFirstGift, indexOfLastGift);
  const totalPages = Math.ceil(allGifts.length / giftsPerPage);

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4 sm:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Gift History</h1>
            <p className="text-slate-500 font-medium mt-1 uppercase text-[10px] tracking-widest">
              Reviewing {allGifts.length} total declarations
            </p>
          </div>

          <button
            onClick={() => window.history.back()}
            className="group inline-flex items-center gap-2 px-6 py-3 text-xs font-black uppercase tracking-widest text-slate-700 bg-white border-2 border-slate-200 rounded-2xl hover:bg-slate-50 transition-all shadow-sm active:scale-95"
          >
            <AiOutlineArrowLeft /> Back
          </button>
        </div>

        {/* Table Container */}
        <div className="bg-white border border-slate-200 rounded-[2.5rem] shadow-xl shadow-slate-200/50 overflow-hidden">
          {allGifts.length === 0 ? (
            <div className="p-20 text-center">
              <AiOutlineSearch size={40} className="mx-auto text-slate-200 mb-4" />
              <p className="text-slate-500 font-black uppercase tracking-widest text-xs">No records found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left border-collapse">
                <thead className="bg-gradient-to-r from-indigo-600 to-violet-700 text-white">
                  <tr>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">Gift ID</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">Employee</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">Date</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">Gift Detail</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">Value</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">Status</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest text-center">Preview</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {currentGifts.map((gift) => (
                    <tr key={gift._id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-5 px-6">
                        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg uppercase">
                          #{gift.declarationId}
                        </span>
                      </td>
                      <td className="py-5 px-6">
                        <span className="text-sm font-black text-slate-800 uppercase tracking-tight">
                          {gift.employee?.name || "N/A"}
                        </span>
                      </td>
                      <td className="py-5 px-6">
                        <span className="text-xs font-bold text-slate-500 uppercase">
                          {gift.createdAt ? new Date(gift.createdAt).toLocaleDateString('en-GB') : "N/A"}
                        </span>
                      </td>
                      <td className="py-5 px-6">
                        <span className="text-xs font-bold text-slate-600 uppercase tracking-tighter">
                          {gift.giftName}
                        </span>
                      </td>
                      <td className="py-5 px-6">
                        <span className="text-xs font-black text-slate-700 bg-slate-100 px-3 py-1 rounded-lg">
                          ₹{gift.giftValue?.toLocaleString()}
                        </span>
                      </td>
                      <td className="py-5 px-6">
                        <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border-2 ${gift.status === "Approved"
                          ? "bg-emerald-50 text-emerald-600 border-emerald-100"
                          : gift.status === "Pending"
                            ? "bg-amber-50 text-amber-600 border-amber-100"
                            : "bg-rose-50 text-rose-600 border-rose-100"
                          }`}>
                          {gift.status}
                        </span>
                      </td>
                      <td className="py-5 px-6 text-center">
                        <button
                          onClick={() => setPreviewGift(gift)}
                          className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all active:scale-90"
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
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            Showing {currentGifts.length} of {allGifts.length} — Page {currentPage}
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => setCurrentPage(prev => prev - 1)}
              disabled={currentPage === 1}
              className="px-8 py-3 bg-white border-2 border-slate-200 rounded-xl text-xs font-black text-slate-700 uppercase tracking-widest hover:bg-slate-50 disabled:opacity-30 transition-all shadow-sm"
            >
              Prev
            </button>
            <button
              onClick={() => setCurrentPage(prev => prev + 1)}
              disabled={currentPage === totalPages || totalPages === 0}
              className="px-8 py-3 bg-indigo-600 rounded-xl text-xs font-black text-white uppercase tracking-widest hover:bg-indigo-700 disabled:opacity-30 transition-all shadow-lg"
            >
              Next
            </button>
          </div>
        </div>

        {/* Preview Modal */}
        {previewGift && (
          <div className="fixed inset-0 flex items-center justify-center bg-slate-900/80 backdrop-blur-md z-[9999] p-4">
            <div className="bg-white rounded-[2.5rem] max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-300">

              {/* Header - Strong Contrast */}
              <div className="bg-gradient-to-r from-indigo-600 to-violet-700 p-6 flex justify-between items-center">
                <h3 className="text-white font-black uppercase tracking-widest text-sm">Declaration History</h3>
                <button
                  onClick={() => setPreviewGift(null)}
                  className="text-white/80 hover:text-white hover:rotate-90 transition-all duration-300"
                >
                  <AiOutlineCloseCircle size={28} />
                </button>
              </div>

              <div className="p-8 space-y-8">
                {/* Top Info: Employee & Status */}
                <div className="flex justify-between items-start border-b border-slate-100 pb-6">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Employee Details</p>
                    <h4 className="text-xl font-black text-slate-900 uppercase leading-none">
                      {previewGift.employee?.name || "Unknown Employee"}
                    </h4>
                    <p className="text-xs font-bold text-indigo-500 mt-2 bg-indigo-50 inline-block px-2 py-0.5 rounded">
                      Gift Declaration Id: #{previewGift.declarationId || "N/A"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Gift Status</p>
                    <span className={`text-[11px] font-bold uppercase tracking-widest px-4 py-2 rounded-full border-2 inline-block ${previewGift.status === "Approved"
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : previewGift.status === "Pending"
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : "bg-rose-50 text-rose-700 border-rose-200"
                      }`}>
                      {previewGift.status || "Unknown"}
                    </span>
                  </div>
                </div>

                {/* Gift Details Box - Light Gray Background for Focus */}
                <div className="bg-slate-50 p-7 rounded-[2rem] border border-slate-100 shadow-inner">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      {/* Gift Name Row */}
                      <div className="flex items-center gap-3 border-b border-slate-200/50 pb-2">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest min-w-[80px]">
                          Gift:
                        </p>
                        <p className="text-sm font-black text-slate-800 uppercase tracking-tight">
                          {previewGift.giftName || "No Gift Name"}
                        </p>
                      </div>

                      {/* Occasion Row */}
                      <div className="flex items-center gap-3 border-b border-slate-200/50 pb-2">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest min-w-[80px]">
                          Occasion:
                        </p>
                        <p className="text-sm font-bold text-slate-500 uppercase">
                          {previewGift.occasion || "No Occasion Specified"}
                        </p>
                      </div>

                      {/* Date Row (Preview me bhi date dikhani ho toh) */}
                      <div className="flex items-center gap-3">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest min-w-[80px]">
                          Date:
                        </p>
                        <p className="text-sm font-bold text-slate-500 uppercase">
                          {previewGift.createdAt ? new Date(previewGift.createdAt).toLocaleDateString('en-GB') : "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="md:text-right">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Gift Value</p>
                      <p className="text-3xl font-black text-indigo-600 tracking-tighter">
                        ₹{previewGift.giftValue?.toLocaleString() || "0"}
                      </p>
                    </div>
                  </div>

                  {/* Description Section */}
                  <div className="mt-8 pt-6 border-t border-slate-200/60">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Employee's Description</p>
                    <div className="bg-white/50 p-4 rounded-xl border border-slate-100">
                      <p className="text-sm font-medium text-slate-600 italic leading-relaxed">
                        "{previewGift.description || "No additional description provided by the employee."}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer Button */}
                <button
                  onClick={() => setPreviewGift(null)}
                  className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-slate-800 transition-all shadow-xl active:scale-[0.98] hover:shadow-slate-200"
                >
                  Close History View
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewAllGift;
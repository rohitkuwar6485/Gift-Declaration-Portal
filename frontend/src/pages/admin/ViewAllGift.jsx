import React, { useEffect, useState } from "react";
import { AiOutlineEye, AiOutlineArrowLeft, AiOutlineSearch, AiOutlineCloseCircle } from "react-icons/ai";
import { getAllGifts } from "../../services/giftService";

const ViewAllGift = () => {
  const [gifts, setGifts] = useState([]);
  const [previewGift, setPreviewGift] = useState(null);
  const [loading, setLoading] = useState(false); // ✅ Fixed: Added loading state

  const [currentPage, setCurrentPage] = useState(1);
  const giftsPerPage = 5;

  const fetchGifts = async () => {
    setLoading(true);
    try {
      const res = await getAllGifts();
      // Handle Axios response structure
      const data = res.data ? res.data : res;
      setGifts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load gifts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGifts();
  }, []);

  // ✅ Fixed: Removed filter so Pending gifts are visible
  const allGiftsDisplay = gifts; 

  const indexOfLastGift = currentPage * giftsPerPage;
  const indexOfFirstGift = indexOfLastGift - giftsPerPage;
  const currentGifts = allGiftsDisplay.slice(indexOfFirstGift, indexOfLastGift);
  const totalPages = Math.ceil(allGiftsDisplay.length / giftsPerPage);

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4 sm:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Gift History</h1>
            <p className="text-slate-500 font-medium mt-1 uppercase text-[10px] tracking-widest">
              {loading ? "Syncing..." : `Reviewing ${allGiftsDisplay.length} Total declarations`}
            </p>
          </div>
          <button onClick={() => window.history.back()} className="group inline-flex items-center gap-2 px-6 py-3 text-xs font-black uppercase text-slate-700 bg-white border-2 border-slate-200 rounded-2xl">
            <AiOutlineArrowLeft /> Back
          </button>
        </div>

        {/* Table */}
        <div className="bg-white border border-slate-200 rounded-[2.5rem] shadow-xl overflow-hidden">
          {loading ? (
             <div className="p-20 text-center font-black uppercase text-xs text-indigo-600">Loading History...</div>
          ) : allGiftsDisplay.length === 0 ? (
            <div className="p-20 text-center">
              <AiOutlineSearch size={40} className="mx-auto text-slate-200 mb-4" />
              <p className="text-slate-500 font-black uppercase tracking-widest text-xs">No declarations found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left border-collapse">
                <thead className="bg-gradient-to-r from-indigo-600 to-violet-700 text-white">
                  <tr>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">Gift ID</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">Gift Detail</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">Status</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest text-center">Preview</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentGifts.map((gift) => (
                    <tr key={gift._id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-5 px-6 font-bold text-indigo-600 text-xs uppercase">#{gift.declarationId}</td>
                      <td className="py-5 px-6 text-xs font-bold text-slate-600 uppercase">{gift.giftName}</td>
                      <td className="py-5 px-6">
                        <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border-2 ${
                          gift.status === "Approved" 
                            ? "bg-emerald-50 text-emerald-600 border-emerald-100" 
                            : gift.status === "Pending"
                            ? "bg-amber-50 text-amber-600 border-amber-100" // ✅ Fixed: Yellow for Pending
                            : "bg-rose-50 text-rose-600 border-rose-100"
                        }`}>
                          {gift.status}
                        </span>
                      </td>
                      <td className="py-5 px-6 text-center">
                        <button onClick={() => setPreviewGift(gift)} className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all">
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
      </div>
    </div>
  );
};

export default ViewAllGift;
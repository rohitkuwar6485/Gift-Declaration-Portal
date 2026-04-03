import React, { useEffect, useState, useContext } from "react";
import { AiOutlineEye, AiOutlineArrowLeft, AiOutlineSearch, AiOutlineCheckCircle, AiOutlineCloseCircle } from "react-icons/ai";
import { AuthContext } from "../../context/AuthContext";
import { getPendingDeclarations, approveOrRejectDeclaration } from "../../services/giftService";
import Loader from "../../components/Loader";
import { toast } from "react-toastify";

const GiftApproval = () => {
  const { auth } = useContext(AuthContext);
  const user = auth?.user;

  const [declarations, setDeclarations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewGift, setPreviewGift] = useState(null);
  const [actions, setActions] = useState({});

  const [currentPage, setCurrentPage] = useState(1);
  const declarationsPerPage = 5; // Updated to 5 per page as per your standard

  useEffect(() => {
    if (!user?.role) return;
    const fetchDeclarations = async () => {
      setLoading(true);
      try {
        const res = await getPendingDeclarations(user.role);
        setDeclarations(res.data);
      } catch (err) {
        toast.error("Failed to fetch declarations");
      } finally {
        setLoading(false);
      }
    };
    fetchDeclarations();
  }, [user]);

  const handleChange = (id, field, value) => {
    setActions((prev) => ({
      ...prev,
      [id]: { ...prev[id], [field]: value },
    }));
  };

  const handleSubmit = async (id) => {
    const decision = actions[id]?.decision;
    const comment = actions[id]?.comment || "";
    if (!decision) {
      toast.warning("Please select a decision");
      return;
    }
    try {
      await approveOrRejectDeclaration(user.role, id, decision, comment);
      toast.success(`Declaration ${decision} successfully`);
      setDeclarations((prev) => prev.filter((d) => d._id !== id));
      setActions((prev) => ({ ...prev, [id]: {} }));
      setPreviewGift(null);
    } catch (err) {
      toast.error("Failed to submit decision");
    }
  };

  if (loading) return <Loader />;

  const indexOfLastDeclaration = currentPage * declarationsPerPage;
  const indexOfFirstDeclaration = indexOfLastDeclaration - declarationsPerPage;
  const currentDeclarations = declarations.slice(indexOfFirstDeclaration, indexOfLastDeclaration);
  const totalPages = Math.ceil(declarations.length / declarationsPerPage);

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4 sm:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">GIFT APPROVALS</h1>
            <p className="text-slate-500 font-medium mt-1 uppercase text-[10px] tracking-widest">
              Reviewing {declarations.length} Pending declarations for {user?.role}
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
          {declarations.length === 0 ? (
            <div className="p-20 text-center">
              <AiOutlineSearch size={40} className="mx-auto text-slate-200 mb-4" />
              <p className="text-slate-500 font-black uppercase tracking-widest text-xs">No pending declarations found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-left border-collapse">
                <thead className="bg-gradient-to-r from-indigo-600 to-violet-700 text-white">
                  <tr>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">ID</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">Employee</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">Gift Detail</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">Value</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest">Occasion</th>
                    <th className="py-5 px-6 text-[10px] font-black uppercase tracking-widest text-center">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {currentDeclarations.map((dec) => (
                    <tr key={dec._id} className="hover:bg-slate-50 transition-colors group">
                      <td className="py-5 px-6">
                        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                          #{dec.declarationId}
                        </span>
                      </td>
                      <td className="py-5 px-6">
                        <div className="flex flex-col">
                          <span className="text-sm font-black text-slate-800 uppercase tracking-tight">{dec.employee.name}</span>
                          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">ID: {dec.employee.employeeId}</span>
                        </div>
                      </td>
                      <td className="py-5 px-6">
                        <span className="text-xs font-bold text-slate-600 uppercase tracking-tighter">{dec.giftName}</span>
                      </td>
                      <td className="py-5 px-6">
                        <span className="text-xs font-black text-slate-700 bg-slate-100 px-3 py-1 rounded-lg uppercase">
                          ₹{dec.giftValue.toLocaleString()}
                        </span>
                      </td>
                      <td className="py-5 px-6 text-xs font-semibold text-slate-500 uppercase">{dec.occasion}</td>
                      <td className="py-5 px-6 text-center">
                        <button
                          onClick={() => setPreviewGift(dec)}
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
            Showing {currentDeclarations.length} of {declarations.length} — Page {currentPage}
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => setCurrentPage(prev => prev - 1)}
              disabled={currentPage === 1}
              className="px-8 py-3 bg-white border-2 border-slate-200 rounded-xl text-xs font-black text-slate-700 uppercase tracking-widest hover:bg-slate-50 disabled:opacity-30 transition-all active:scale-95 shadow-sm"
            >
              Prev
            </button>
            <button
              onClick={() => setCurrentPage(prev => prev + 1)}
              disabled={currentPage === totalPages || totalPages === 0}
              className="px-8 py-3 bg-indigo-600 rounded-xl text-xs font-black text-white uppercase tracking-widest hover:bg-indigo-700 disabled:opacity-30 transition-all active:scale-95 shadow-lg shadow-indigo-100"
            >
              Next
            </button>
          </div>
        </div>

        {/* Preview Modal */}
        {previewGift && (
          <div className="fixed inset-0 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm z-50 p-4">
            <div className="bg-white rounded-[2.5rem] max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-300">
              <div className="bg-gradient-to-r from-indigo-600 to-violet-700 p-6 flex justify-between items-center">
                <h3 className="text-white font-black uppercase tracking-widest text-sm">Declaration Details</h3>
                <button onClick={() => setPreviewGift(null)} className="text-white/80 hover:text-white"><AiOutlineCloseCircle size={24}/></button>
              </div>
              
              <div className="p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Employee Info</p>
                    <p className="text-sm font-black text-slate-800 uppercase">{previewGift.employee.name}</p>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-tight">ID: {previewGift.employee.employeeId}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Gift Value</p>
                    <p className="text-lg font-black text-indigo-600">₹{previewGift.giftValue.toLocaleString()}</p>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Description / Occasion</p>
                  <p className="text-xs font-bold text-slate-600 leading-relaxed uppercase">{previewGift.giftName} - {previewGift.occasion}</p>
                  <p className="text-xs text-slate-500 mt-2 font-medium">{previewGift.description || "No additional description provided."}</p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Take Decision</label>
                      <select
                        value={actions[previewGift._id]?.decision || ""}
                        onChange={(e) => handleChange(previewGift._id, "decision", e.target.value)}
                        className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl px-4 py-3 text-xs font-black uppercase tracking-tight focus:outline-none focus:border-indigo-500 transition-all"
                      >
                        <option value="">Select Option</option>
                        <option value="Approved">Approve</option>
                        <option value="Rejected">Reject</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Review Comment</label>
                    <input
                      type="text"
                      placeholder="ENTER REMARKS HERE..."
                      value={actions[previewGift._id]?.comment || ""}
                      onChange={(e) => handleChange(previewGift._id, "comment", e.target.value)}
                      className="w-full bg-slate-100 border-2 border-slate-200 rounded-xl px-4 py-3 text-xs font-black uppercase tracking-tight focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-300"
                    />
                  </div>

                  <button
                    onClick={() => handleSubmit(previewGift._id)}
                    className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 active:scale-95 flex items-center justify-center gap-2"
                  >
                    <AiOutlineCheckCircle size={18}/> Confirm Decision
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GiftApproval;
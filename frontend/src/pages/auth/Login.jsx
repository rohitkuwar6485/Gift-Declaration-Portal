import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import { getCurrentUser, loginUser } from "../../services/authService";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Loader from "../../components/Loader";

const roles = ["HR", "HOD", "Compliance Officer", "Employee"];

const Login = () => {
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { setAuth } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!role) {
      toast.error("Please select your role first");
      return;
    }

    setLoading(true);
    try {
      const data = await loginUser({ role, email, password });
      const fullUser = await getCurrentUser();
      setAuth({ user: fullUser.user });

      toast.success("Welcome back!");

      if (["HR", "HOD", "Compliance Officer"].includes(data.user.role)) {
        navigate("/admin");
      } else {
        navigate("/Empdashboard");
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Authentication failed";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    const checkUser = async () => {
      try {
        const data = await getCurrentUser();

        if (data?.user) {
          // already logged in → redirect
          if (["HR", "HOD", "Compliance Officer"].includes(data.user.role)) {
            navigate("/admin");
          } else {
            navigate("/Empdashboard");
          }
        }
      } catch (err) {
        // 401 ignore (user not logged in)
      }
    };

    checkUser();
  }, []);

  // Shared Tailwind class for inputs to keep UI consistent
  const inputStyle = `
    mt-1 block w-full px-4 py-2.5 
    bg-white border border-slate-200 
    rounded-lg text-slate-700 
    placeholder-slate-400
    transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500
    disabled:bg-slate-50 disabled:text-slate-400
  `;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-slate-50 to-white">
      {loading && <Loader />}
      <div className="relative w-full max-w-md px-4">
        {/* Decorative background element */}
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>

        <div className="relative bg-white/80 backdrop-blur-xl shadow-2xl shadow-indigo-100 rounded-2xl p-10 border border-white">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Sign In
            </h2>
            <p className="mt-2 text-sm text-slate-500 font-medium">
              Gift Declaration Portal
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Dropdown */}
            <div>
              <label className="text-sm font-semibold text-slate-700 ml-1">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className={inputStyle}
                required
              >
                <option value="">Select your role</option>
                {roles.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>

            {/* Email input */}
            <div>
              <label className="text-sm font-semibold text-slate-700 ml-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className={inputStyle}
                required
                disabled={!role}
              />
            </div>

            {/* Password input */}
            <div>
              <label className="text-sm font-semibold text-slate-700 ml-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={inputStyle}
                required
                disabled={!role}
              />
            </div>

            <button
              type="submit"
              disabled={!role || loading}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold text-sm
                hover:bg-indigo-700 transform transition-all active:scale-[0.98]
                disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-200"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Processing...
                </span>
              ) : "Sign In"}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-slate-400 uppercase tracking-widest font-semibold">
            Secure Internal Access
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
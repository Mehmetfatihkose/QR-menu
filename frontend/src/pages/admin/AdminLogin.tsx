import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { apiPost } from "@/api/client";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? "/admin";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await apiPost<{ user: { id: number; email: string; role: string }; token: string }>(
      "/auth/login",
      { email, password }
    );

    setLoading(false);

    if (!res.success) {
      setError(res.error?.message ?? "Geçersiz kullanıcı adı veya şifre.");
      return;
    }

    // JWT'yi localStorage'a kaydet
    localStorage.setItem("admin_token", res.data.token);
    localStorage.setItem("admin_user", JSON.stringify(res.data.user));
    navigate(from, { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-card p-6 border border-gray-100">
        <h1 className="text-xl font-bold text-gray-900 mb-1">Admin Girişi</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">{error}</div>
          )}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
              Kullanıcı Adı
            </label>
            <input
              id="email"
              type="text"
              name="username"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full min-h-[44px] border border-gray-200 rounded-xl px-3 py-2.5 focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition-colors"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
              Şifre
            </label>
            <input
              id="password"
              type="password"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full min-h-[44px] border border-gray-200 rounded-xl px-3 py-2.5 focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[48px] bg-accent text-white font-medium rounded-xl hover:bg-accent-hover transition-colors disabled:opacity-50"
          >
            {loading ? "Giriş yapılıyor…" : "Giriş yap"}
          </button>
        </form>
      </div>
    </div>
  );
}

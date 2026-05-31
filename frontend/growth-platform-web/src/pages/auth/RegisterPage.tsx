import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../lib/api";
import Live2DPet from "../../components/3d/Live2DPet";

export default function RegisterPage() {
  const [form, setForm] = useState({ username: "", email: "", password: "", nickname: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.post("/auth/register", form);
      navigate("/login");
    } catch (err: any) {
      setError(err.response?.data?.message || "注册失败");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex">
      <div className="w-3/5 relative overflow-hidden">
        <img src="/brand.png" alt="Growth Platform" className="w-full h-full object-cover absolute inset-0" />
        <Live2DPet />
      </div>

      <div className="w-2/5 flex items-center justify-center bg-zinc-900/50 p-8">
        <div className="w-full max-w-sm">
          <h1 className="text-3xl font-bold text-white mb-2">创建账号</h1>
          <p className="text-zinc-500 mb-8">加入 Growth Platform 开始你的成长之旅</p>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-900/30 text-red-400 text-sm px-4 py-2 rounded-lg border border-red-900/50">{error}</div>
            )}
            <div>
              <label className="text-sm text-zinc-400 mb-1 block">用户名</label>
              <input value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-600 transition-colors" placeholder="your_username" required />
            </div>
            <div>
              <label className="text-sm text-zinc-400 mb-1 block">邮箱</label>
              <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-600 transition-colors" placeholder="your@email.com" required />
            </div>
            <div>
              <label className="text-sm text-zinc-400 mb-1 block">密码</label>
              <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-600 transition-colors" placeholder="至少6位密码" required />
            </div>
            <div>
              <label className="text-sm text-zinc-400 mb-1 block">昵称（选填）</label>
              <input value={form.nickname} onChange={e => setForm({ ...form, nickname: e.target.value })} className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-600 transition-colors" placeholder="你的昵称" />
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 bg-white text-black rounded-lg font-medium hover:bg-zinc-200 transition-all disabled:opacity-50">
              {loading ? "注册中..." : "注册"}
            </button>
            <p className="text-center text-sm text-zinc-500">
              已有账号？ <Link to="/login" className="text-white hover:underline">立即登录</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

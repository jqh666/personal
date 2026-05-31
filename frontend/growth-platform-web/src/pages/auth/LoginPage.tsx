import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import api from "../../lib/api";
import Live2DPet from "../../components/3d/Live2DPet";
import { RefreshCw } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [captchaKey, setCaptchaKey] = useState("");
  const [captchaImg, setCaptchaImg] = useState("");
  const [captchaCode, setCaptchaCode] = useState("");
  const setAuth = useAuthStore((s) => s.setAuth);
  const navigate = useNavigate();

  const fetchCaptcha = async () => {
    try {
      const res = await api.get("/auth/captcha");
      setCaptchaKey(res.data.data.key);
      setCaptchaImg(res.data.data.image);
    } catch {}
  };

  useEffect(() => { fetchCaptcha(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/auth/login", { email, password, captchaKey, captchaCode });
      const { token, user } = res.data.data;
      setAuth(token, user);
      navigate("/dashboard");
    } catch (err: any) {
      fetchCaptcha();
      setCaptchaCode("");
      setError(err.response?.data?.message || "登录失败");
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
          <h1 className="text-3xl font-bold text-white mb-2">欢迎回来</h1>
          <p className="text-zinc-500 mb-8">登录你的 Growth Platform 账号</p>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-900/30 text-red-400 text-sm px-4 py-2 rounded-lg border border-red-900/50">
                {error}
              </div>
            )}
            <div>
              <label className="text-sm text-zinc-400 mb-1 block">邮箱</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-600 transition-colors"
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <label className="text-sm text-zinc-400 mb-1 block">密码</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-600 transition-colors"
                placeholder="输入密码"
                required
              />
            </div>
            <div>
              <label className="text-sm text-zinc-400 mb-1 block">验证码</label>
              <div className="flex gap-2">
                <input
                  value={captchaCode}
                  onChange={e => setCaptchaCode(e.target.value)}
                  className="flex-1 px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-600 transition-colors uppercase"
                  placeholder="输入验证码"
                  maxLength={4}
                  required
                />
                <div className="relative shrink-0">
                  <img src={captchaImg} alt="验证码" className="h-[46px] w-[120px] rounded-lg bg-zinc-900 border border-zinc-800 object-cover" />
                  <button type="button" onClick={fetchCaptcha} className="absolute -top-1.5 -right-1.5 p-1 bg-zinc-800 rounded-full hover:bg-zinc-700 transition-colors">
                    <RefreshCw size={12} className="text-zinc-400" />
                  </button>
                </div>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-white text-black rounded-lg font-medium hover:bg-zinc-200 transition-all disabled:opacity-50"
            >
              {loading ? "登录中..." : "登录"}
            </button>
            <p className="text-center text-sm text-zinc-500">
              还没有账号？{" "}
              <Link to="/register" className="text-white hover:underline">
                立即注册
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

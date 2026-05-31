import { useState, useEffect } from "react";
import { useAuthStore } from "../../store/authStore";
import api from "../../lib/api";
import { Save, User, Lock, Palette } from "lucide-react";

export default function SettingsPage() {
  const { user, setAuth } = useAuthStore();
  const [tab, setTab] = useState("profile");
  const [nickname, setNickname] = useState(user?.nickname || "");
  const [birthday, setBirthday] = useState("");
  const [saving, setSaving] = useState(false);
  const [pwForm, setPwForm] = useState({ oldPassword: "", newPassword: "", confirmPassword: "" });
  const [pwError, setPwError] = useState("");
  const [pwSuccess, setPwSuccess] = useState("");

  useEffect(() => {
    api.get("/user/me").then(r => {
      const u = r.data.data;
      setNickname(u.nickname || "");
      setBirthday(u.birthday || "");
    }).catch(() => {});
  }, []);

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      const res = await api.put("/user/me", { nickname, birthday });
      const u = res.data.data;
      setAuth(user?.token || "", u);
    } catch {}
    setSaving(false);
  };

  const handleChangePassword = async () => {
    setPwError("");
    setPwSuccess("");
    if (pwForm.newPassword !== pwForm.confirmPassword) { setPwError("两次密码不一致"); return; }
    if (pwForm.newPassword.length < 6) { setPwError("密码至少6位"); return; }
    try {
      await api.put("/user/me/password", { oldPassword: pwForm.oldPassword, newPassword: pwForm.newPassword });
      setPwSuccess("密码修改成功");
      setPwForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
    } catch (e: any) {
      setPwError(e.response?.data?.message || "修改失败");
    }
  };

  const tabs = [
    { key: "profile", label: "个人信息", icon: User },
    { key: "security", label: "安全设置", icon: Lock },
    { key: "preferences", label: "偏好设置", icon: Palette },
  ];

  return (
    <div className="p-6 max-w-2xl">
      <h1 className="text-lg font-bold text-white mb-6">设置</h1>

      <div className="flex gap-1 mb-6 bg-zinc-900 rounded-xl p-1 border border-zinc-800/50 w-fit">
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-all ${tab === t.key ? "bg-white text-black font-medium" : "text-zinc-400 hover:text-white"}`}>
            <t.icon size={16} /> {t.label}
          </button>
        ))}
      </div>

      {tab === "profile" && (
        <div className="space-y-4">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center text-2xl">
              {user?.nickname?.[0] || user?.username?.[0] || "👤"}
            </div>
            <div>
              <p className="text-white font-medium">{user?.username}</p>
              <p className="text-zinc-500 text-sm">{user?.email}</p>
            </div>
          </div>
          <div>
            <label className="text-zinc-400 text-xs mb-1 block">昵称</label>
            <input value={nickname} onChange={e => setNickname(e.target.value)} className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white outline-none focus:border-zinc-600" />
          </div>
          <div>
            <label className="text-zinc-400 text-xs mb-1 block">出生日期</label>
            <input type="date" value={birthday} onChange={e => setBirthday(e.target.value)} className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white outline-none focus:border-zinc-600" />
          </div>
          <button onClick={handleSaveProfile} disabled={saving} className="flex items-center gap-2 px-6 py-2 bg-white text-black rounded-lg text-sm font-medium hover:bg-zinc-200 transition-all disabled:opacity-50">
            <Save size={16} /> {saving ? "保存中..." : "保存修改"}
          </button>
        </div>
      )}

      {tab === "security" && (
        <div className="space-y-4 max-w-sm">
          {pwError && <div className="bg-red-900/30 text-red-400 text-sm px-4 py-2 rounded-lg border border-red-900/50">{pwError}</div>}
          {pwSuccess && <div className="bg-emerald-900/30 text-emerald-400 text-sm px-4 py-2 rounded-lg border border-emerald-900/50">{pwSuccess}</div>}
          <div>
            <label className="text-zinc-400 text-xs mb-1 block">当前密码</label>
            <input type="password" value={pwForm.oldPassword} onChange={e => setPwForm({ ...pwForm, oldPassword: e.target.value })} className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white outline-none focus:border-zinc-600" />
          </div>
          <div>
            <label className="text-zinc-400 text-xs mb-1 block">新密码</label>
            <input type="password" value={pwForm.newPassword} onChange={e => setPwForm({ ...pwForm, newPassword: e.target.value })} className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white outline-none focus:border-zinc-600" />
          </div>
          <div>
            <label className="text-zinc-400 text-xs mb-1 block">确认新密码</label>
            <input type="password" value={pwForm.confirmPassword} onChange={e => setPwForm({ ...pwForm, confirmPassword: e.target.value })} className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white outline-none focus:border-zinc-600" />
          </div>
          <button onClick={handleChangePassword} className="px-6 py-2 bg-white text-black rounded-lg text-sm font-medium hover:bg-zinc-200 transition-all">修改密码</button>
        </div>
      )}

      {tab === "preferences" && (
        <div className="space-y-4">
          <p className="text-zinc-400 text-sm">偏好设置在后续版本中提供，敬请期待 ✨</p>
        </div>
      )}
    </div>
  );
}

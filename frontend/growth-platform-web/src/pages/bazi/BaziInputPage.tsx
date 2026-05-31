import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { Sparkles, ArrowRight } from "lucide-react";

const ANIMALS = ["鼠","牛","虎","兔","龙","蛇","马","羊","猴","鸡","狗","猪"];

export default function BaziInputPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", birthYear: 2000, birthMonth: 1, birthDay: 1,
    birthHour: 12, gender: 0,
  });
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState("");

  const updateYear = (y: number) => {
    setForm(f => ({ ...f, birthYear: y }));
    const animal = ANIMALS[(y - 4) % 12];
    setPreview(animal);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await api.post("/bazi/calculate", {
        name: form.name,
        birthDate: `${form.birthYear}-${String(form.birthMonth).padStart(2,"0")}-${String(form.birthDay).padStart(2,"0")}`,
        birthHour: form.birthHour,
        gender: form.gender,
      });
      navigate(`/bazi/result/${res.data.data.id}`);
    } catch {}
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-1">☯️ 八字排盘</h1>
        <p className="text-zinc-500 text-sm">输入出生信息，生成专属命理画像（仅供娱乐）</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-zinc-400 text-xs mb-1 block">姓名/昵称</label>
          <input value={form.name} onChange={e => setForm({...form, name: e.target.value})}
            className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-600"
            placeholder="输入你的名字" />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="text-zinc-400 text-xs mb-1 block">年份</label>
            <select value={form.birthYear} onChange={e => updateYear(Number(e.target.value))}
              className="w-full px-3 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-600">
              {Array.from({length: 100}, (_, i) => 2026 - i).map(y => (
                <option key={y} value={y}>{y}年{preview && y === form.birthYear && `(${preview})`}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-zinc-400 text-xs mb-1 block">月份</label>
            <select value={form.birthMonth} onChange={e => setForm({...form, birthMonth: Number(e.target.value)})}
              className="w-full px-3 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-600">
              {Array.from({length: 12}, (_, i) => i + 1).map(m => (
                <option key={m} value={m}>{m}月</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-zinc-400 text-xs mb-1 block">日期</label>
            <select value={form.birthDay} onChange={e => setForm({...form, birthDay: Number(e.target.value)})}
              className="w-full px-3 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-600">
              {Array.from({length: 31}, (_, i) => i + 1).map(d => (
                <option key={d} value={d}>{d}日</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-zinc-400 text-xs mb-1 block">出生时辰</label>
            <select value={form.birthHour} onChange={e => setForm({...form, birthHour: Number(e.target.value)})}
              className="w-full px-3 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white focus:outline-none focus:border-zinc-600">
              {[
                [23,"子时 23:00-00:59"],[1,"丑时 01:00-02:59"],[3,"寅时 03:00-04:59"],
                [5,"卯时 05:00-06:59"],[7,"辰时 07:00-08:59"],[9,"巳时 09:00-10:59"],
                [11,"午时 11:00-12:59"],[13,"未时 13:00-14:59"],[15,"申时 15:00-16:59"],
                [17,"酉时 17:00-18:59"],[19,"戌时 19:00-20:59"],[21,"亥时 21:00-22:59"],
              ].map(([h,label]) => (
                <option key={h} value={h}>{label as string}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-zinc-400 text-xs mb-1 block">性别</label>
            <div className="flex gap-2">
              {[[0,"♀ 女"],[1,"♂ 男"]].map(([v,label]) => (
                <button key={v} onClick={() => setForm({...form, gender: v as number})}
                  className={`flex-1 py-3 rounded-lg text-sm transition-all ${
                    form.gender === v ? "bg-white text-black font-medium" : "bg-zinc-900 border border-zinc-800 text-zinc-400"
                  }`}>{label as string}</button>
              ))}
            </div>
          </div>
        </div>

        <button onClick={handleSubmit} disabled={loading || !form.name}
          className="w-full py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
          {loading ? "排盘中..." : <>开始排盘 <Sparkles size={16} /></>}
        </button>
      </div>
    </div>
  );
}

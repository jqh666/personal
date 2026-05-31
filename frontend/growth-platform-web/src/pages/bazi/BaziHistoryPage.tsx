import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { Sparkles } from "lucide-react";

export default function BaziHistoryPage() {
  const [list, setList] = useState<any[]>([]);

  useEffect(() => {
    api.get("/bazi/charts", { params: { page: 1, size: 50 } })
      .then(r => setList(r.data.data?.records || [])).catch(() => {});
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("确定删除？")) return;
    await api.delete(`/bazi/charts/${id}`);
    setList(l => l.filter(i => i.id !== id));
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-white">☯️ 排盘记录</h1>
        <Link to="/bazi" className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg text-sm font-medium hover:bg-zinc-200 transition-all">
          <Sparkles size={16} /> 新建排盘
        </Link>
      </div>
      {list.length === 0 ? (
        <div className="text-center py-16 text-zinc-500">
          <p className="text-4xl mb-3">☯️</p>
          <p>还没有排盘记录</p>
        </div>
      ) : (
        <div className="space-y-2">
          {list.map(item => (
            <div key={item.id} className="flex items-center justify-between p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/30">
              <Link to={`/bazi/result/${item.id}`} className="flex-1">
                <p className="text-white font-medium">{item.name}</p>
                <p className="text-zinc-500 text-xs">{item.birthDate} · {item.yearPillar} {item.monthPillar} {item.dayPillar} {item.hourPillar}</p>
              </Link>
              <button onClick={() => handleDelete(item.id)} className="text-zinc-600 hover:text-red-400 text-sm">删除</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

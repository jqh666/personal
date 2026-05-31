import { useEffect, useState } from "react";
import api from "../../lib/api";
import { Radar } from "react-chartjs-2";
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from "chart.js";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function FortunePage() {
  const [fortune, setFortune] = useState<any>(null);
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    api.get("/bazi/daily-fortune").then(r => setFortune(r.data.data)).catch(() => {});
  }, []);

  if (!fortune) return <div className="p-6 text-zinc-500 animate-pulse">加载中...</div>;

  const radarData = {
    labels: ["综合", "事业", "爱情", "财运", "健康"],
    datasets: [{
      label: "今日运势",
      data: [fortune.overall, fortune.career, fortune.love, fortune.wealth, fortune.health],
      backgroundColor: "rgba(139, 92, 246, 0.15)",
      borderColor: "#8b5cf6",
      borderWidth: 2,
      pointBackgroundColor: "#8b5cf6",
    }],
  };

  const daysInMonth = new Date(year, month, 0).getDate();
  const firstDay = new Date(year, month - 1, 1).getDay();

  return (
    <div className="p-6 max-w-xl space-y-6">
      <h1 className="text-xl font-bold text-white">🔮 每日运势</h1>

      <div className="rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-800/50 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-zinc-500 text-xs">今日运势 {fortune.date}</p>
            <p className="text-4xl font-bold text-white mt-1">{fortune.overall}<span className="text-lg text-zinc-500">/100</span></p>
          </div>
          <div className="w-24" style={{ backgroundColor: fortune.luckyColor, width: 40, height: 40, borderRadius: 10 }} />
        </div>
        <div className="max-w-[220px] mx-auto">
          <Radar data={radarData} options={{
            scales: { r: { min: 0, max: 100, grid: { color: "#27272a" }, ticks: { display: false, stepSize: 20 } } },
            plugins: { legend: { display: false } },
            maintainAspectRatio: true,
          }} />
        </div>
        <div className="flex justify-between mt-4 text-center text-xs">
          {["综合", "事业", "爱情", "财运", "健康"].map((label, i) => (
            <div key={label}>
              <div className="text-white font-bold">{[fortune.overall, fortune.career, fortune.love, fortune.wealth, fortune.health][i]}</div>
              <div className="text-zinc-500">{label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-zinc-900/50 border border-zinc-800/50 p-4">
          <p className="text-zinc-500 text-xs mb-1">幸运数字</p>
          <p className="text-2xl font-bold text-white">{fortune.luckyNumber}</p>
        </div>
        <div className="rounded-xl bg-zinc-900/50 border border-zinc-800/50 p-4">
          <p className="text-zinc-500 text-xs mb-1">幸运色</p>
          <div className="flex items-center gap-2">
            <div style={{ backgroundColor: fortune.luckyColor, width: 24, height: 24, borderRadius: 6 }} />
            <span className="text-white text-sm">{fortune.luckyColor}</span>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-zinc-900/50 border border-zinc-800/50 p-4">
        <p className="text-zinc-500 text-xs mb-2">💡 今日建议</p>
        <p className="text-white text-sm">{fortune.advice || "随机生成中..."}</p>
      </div>

      <div className="rounded-xl bg-zinc-900/50 border border-zinc-800/50 p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-white text-sm font-medium">运势日历</span>
          <div className="flex items-center gap-2">
            <button onClick={() => { if (month === 1) { setYear(y => y - 1); setMonth(12); } else setMonth(m => m - 1); }} className="text-zinc-400 hover:text-white"><ChevronLeft size={16} /></button>
            <span className="text-zinc-300 text-xs">{year}年{month}月</span>
            <button onClick={() => { if (month === 12) { setYear(y => y + 1); setMonth(1); } else setMonth(m => m + 1); }} className="text-zinc-400 hover:text-white"><ChevronRight size={16} /></button>
          </div>
        </div>
        <div className="grid grid-cols-7 text-center text-xs text-zinc-500 mb-1">
          {["日","一","二","三","四","五","六"].map(d => <div key={d}>{d}</div>)}
        </div>
        <div className="grid grid-cols-7 text-center text-sm">
          {Array.from({length: firstDay}).map((_, i) => <div key={`e${i}`} />)}
          {Array.from({length: daysInMonth}).map((_, i) => (
            <div key={i} className={`py-1.5 rounded-full mx-auto w-8 h-8 flex items-center justify-center ${
              i + 1 === new Date().getDate() && month === new Date().getMonth() + 1 && year === new Date().getFullYear()
                ? "bg-violet-500 text-white"
                : "text-zinc-400"
            }`}>{i + 1}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

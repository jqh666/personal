import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../lib/api";
import { Radar } from "react-chartjs-2";
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from "chart.js";
import { ArrowLeft, Sparkles } from "lucide-react";

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const STEM_BRANCH_COLORS: Record<string, string> = {
  "甲": "#4ade80", "乙": "#22c55e", "丙": "#fb923c", "丁": "#f97316",
  "戊": "#eab308", "己": "#ca8a04", "庚": "#facc15", "辛": "#eab308",
  "壬": "#38bdf8", "癸": "#0ea5e9",
  "子": "#38bdf8", "丑": "#a8a29e", "寅": "#4ade80", "卯": "#22c55e",
  "辰": "#eab308", "巳": "#fb923c", "午": "#ef4444", "未": "#a8a29e",
  "申": "#facc15", "酉": "#eab308", "戌": "#a8a29e", "亥": "#0ea5e9",
};

export default function BaziResultPage() {
  const { id } = useParams();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    api.get(`/bazi/charts/${id}`).then(r => setData(r.data.data)).catch(() => {});
  }, [id]);

  if (!data) return <div className="p-6 text-zinc-500 animate-pulse">加载中...</div>;

  const pillars = [
    { label: "年柱", value: data.yearPillar, animal: data.yearAnimal },
    { label: "月柱", value: data.monthPillar },
    { label: "日柱", value: data.dayPillar },
    { label: "时柱", value: data.hourPillar },
  ];

  const radarData = {
    labels: ["木", "火", "土", "金", "水"],
    datasets: [{
      label: "五行",
      data: ["木","火","土","金","水"].map(e => data.fiveElements?.[e] || 0),
      backgroundColor: "rgba(139, 92, 246, 0.2)",
      borderColor: "#8b5cf6",
      borderWidth: 2,
      pointBackgroundColor: "#8b5cf6",
    }],
  };

  return (
    <div className="p-6 max-w-2xl space-y-6">
      <Link to="/bazi" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white text-sm transition-colors">
        <ArrowLeft size={16} /> 重新排盘
      </Link>

      <div className="rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-800/50 p-6">
        <h1 className="text-xl font-bold text-white mb-1">{data.name} 的八字排盘</h1>
        <p className="text-zinc-500 text-xs">仅供娱乐参考</p>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {pillars.map(p => (
          <div key={p.label} className="rounded-xl bg-zinc-900/50 border border-zinc-800/50 p-4 text-center">
            <p className="text-zinc-500 text-xs mb-2">{p.label}</p>
            <p className="text-2xl font-bold text-white" style={{ color: STEM_BRANCH_COLORS[p.value[0]] || "#fff" }}>
              {p.value}
            </p>
            {p.animal && <p className="text-zinc-400 text-xs mt-1">🐭 {p.animal}</p>}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-zinc-900/50 border border-zinc-800/50 p-5">
          <h2 className="text-white text-sm font-medium mb-3">五行分布</h2>
          <div className="max-w-[200px] mx-auto">
            <Radar data={radarData} options={{ scales: { r: { min: 0, max: 4, grid: { color: "#27272a" }, ticks: { display: false } } }, plugins: { legend: { display: false } }, maintainAspectRatio: true }} />
          </div>
          <div className="flex justify-center gap-3 mt-3">
            {["木","火","土","金","水"].map(e => (
              <div key={e} className="text-center">
                <div className="text-white text-sm font-bold">{data.fiveElements?.[e] || 0}</div>
                <div className="text-zinc-500 text-xs">{e}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-zinc-900/50 border border-zinc-800/50 p-5">
          <h2 className="text-white text-sm font-medium mb-2">运势评分</h2>
          <div className="text-4xl font-bold text-violet-400 mb-2">{data.luckScore}<span className="text-lg text-zinc-500">/100</span></div>
          <p className="text-zinc-500 text-xs">缺：{data.missingElement}</p>
        </div>
      </div>

      <div className="rounded-xl bg-zinc-900/50 border border-zinc-800/50 p-5">
        <h2 className="text-white text-sm font-medium mb-3">命理解读</h2>
        <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap">{data.description}</p>
      </div>
    </div>
  );
}

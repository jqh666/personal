import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../lib/api";
import MDEditor from "@uiw/react-md-editor";
import { ArrowLeft, Save, Globe, Lock } from "lucide-react";

export default function BlogEditorPage() {
  const { id } = useParams();
  const isNew = !id;
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [summary, setSummary] = useState("");
  const [slug, setSlug] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isNew) {
      api.get(`/blogs/${id}`).then(r => {
        const d = r.data.data;
        setTitle(d.title);
        setContent(d.content || "");
        setSummary(d.summary || "");
        setSlug(d.slug || "");
        setIsPublic(!!d.isPublic);
      }).catch(() => navigate("/blogs"));
    }
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    const body = { title, content, summary, slug, isPublic: isPublic ? 1 : 0 };
    try {
      if (isNew) await api.post("/blogs", body);
      else await api.put(`/blogs/${id}`, body);
      navigate("/blogs");
    } catch {}
    setSaving(false);
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4 flex-1">
          <button onClick={() => navigate("/blogs")} className="text-zinc-400 hover:text-white">
            <ArrowLeft size={20} />
          </button>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="博客标题"
            className="bg-transparent text-white text-lg font-bold outline-none placeholder-zinc-600 flex-1"
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsPublic(!isPublic)}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs rounded-lg transition-all ${
              isPublic ? "bg-emerald-900/30 text-emerald-400 border border-emerald-700/50" : "bg-zinc-800 text-zinc-400"
            }`}
          >
            {isPublic ? <Globe size={14} /> : <Lock size={14} />}
            {isPublic ? "公开" : "私有"}
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg text-sm font-medium hover:bg-zinc-200 transition-all disabled:opacity-50"
          >
            <Save size={16} /> {saving ? "保存中..." : "保存"}
          </button>
        </div>
      </div>

      <div className="flex gap-4 mb-4">
        <div className="flex-1">
          <label className="text-zinc-500 text-xs mb-1 block">Slug（URL 标识）</label>
          <input
            value={slug}
            onChange={e => setSlug(e.target.value)}
            placeholder="自动生成"
            className="w-full bg-zinc-800 text-zinc-300 text-sm px-3 py-2 rounded-lg border border-zinc-700 outline-none"
          />
        </div>
        <div className="flex-1">
          <label className="text-zinc-500 text-xs mb-1 block">摘要</label>
          <input
            value={summary}
            onChange={e => setSummary(e.target.value)}
            placeholder="博客摘要"
            className="w-full bg-zinc-800 text-zinc-300 text-sm px-3 py-2 rounded-lg border border-zinc-700 outline-none"
          />
        </div>
      </div>

      <div className="flex-1 rounded-xl overflow-hidden border border-zinc-800/50" data-color-mode="dark">
        <MDEditor
          value={content}
          onChange={(v) => setContent(v || "")}
          height="100%"
          preview="live"
        />
      </div>
    </div>
  );
}

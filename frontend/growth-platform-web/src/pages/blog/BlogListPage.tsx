import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../lib/api";
import { motion } from "framer-motion";
import { Plus, Eye, Globe, Lock, Edit3, Trash2 } from "lucide-react";

export default function BlogListPage() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<any[]>([]);
  const [tab, setTab] = useState("all");

  const fetchBlogs = () => {
    api.get("/blogs/my", { params: { page: 1, size: 50 } })
      .then(r => setBlogs(r.data.data?.records || [])).catch(() => {});
  };

  useEffect(() => { fetchBlogs(); }, []);

  const filtered = tab === "public" ? blogs.filter(b => b.isPublic) : tab === "private" ? blogs.filter(b => !b.isPublic) : blogs;

  const handleDelete = async (id: number) => {
    if (!confirm("确定删除这篇博客？")) return;
    await api.delete(`/blogs/${id}`);
    fetchBlogs();
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-lg font-bold text-white">博客</h1>
        <button onClick={() => navigate("/blogs/new")} className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg text-sm font-medium hover:bg-zinc-200 transition-all">
          <Plus size={16} /> 写博客
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        {[
          { key: "all", label: `全部 (${blogs.length})` },
          { key: "public", label: `已发布 (${blogs.filter(b => b.isPublic).length})` },
          { key: "private", label: `草稿 (${blogs.filter(b => !b.isPublic).length})` },
        ].map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} className={`px-4 py-1.5 text-sm rounded-lg transition-all ${tab === t.key ? "bg-white text-black font-medium" : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700"}`}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="text-center py-16 text-zinc-500">
            <p className="text-4xl mb-3">📖</p>
            <p>还没有博客</p>
          </div>
        )}
        {filtered.map((blog, i) => (
          <motion.div
            key={blog.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/30 hover:border-zinc-700/50 transition-all"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {blog.isPublic ? <Globe size={12} className="text-emerald-400" /> : <Lock size={12} className="text-zinc-500" />}
                  <span className={`text-xs ${blog.isPublic ? "text-emerald-400" : "text-zinc-500"}`}>{blog.isPublic ? "公开" : "私有"}</span>
                  <span className="text-zinc-600 text-xs">{blog.viewCount || 0} 阅读</span>
                </div>
                <h3 className="text-white font-medium truncate">{blog.title}</h3>
                <p className="text-zinc-500 text-xs mt-1 truncate">{blog.summary || blog.content?.replace(/[#*`\[\]]/g, "").slice(0, 100) || "无摘要"}</p>
                <span className="text-zinc-600 text-xs mt-2 block">{blog.createTime?.slice(0, 10)}</span>
              </div>
              <div className="flex gap-2 ml-4">
                <button onClick={() => navigate(`/blogs/${blog.id}`)} className="p-2 text-zinc-400 hover:text-white transition-colors"><Edit3 size={14} /></button>
                <button onClick={() => handleDelete(blog.id)} className="p-2 text-zinc-400 hover:text-red-400 transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, BookOpen, FileText, Clock, Bot, Settings, LogOut, ChevronLeft, ChevronRight, User, Sparkles, Star,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import PetWidget from "../3d/PetWidget";

const navItems = [
  { to: "/dashboard", label: "仪表盘", icon: LayoutDashboard },
  { to: "/diaries", label: "日记", icon: BookOpen },
  { to: "/blogs", label: "博客", icon: FileText },
  { to: "/timeline", label: "时间线", icon: Clock },
  { to: "/ai", label: "AI 对话", icon: Bot },
  { to: "/bazi", label: "八字命理", icon: Sparkles },
  { to: "/fortune", label: "每日运势", icon: Star },
  { to: "/settings", label: "设置", icon: Settings },
];

export default function AppLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-zinc-950">
      <aside
        className={`relative flex flex-col bg-zinc-900/80 backdrop-blur-xl border-r border-zinc-800/50 transition-all duration-300 ${
          collapsed ? "w-16" : "w-60"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-zinc-800/50 h-14">
          {!collapsed && <h1 className="text-lg font-bold text-white tracking-tight">Growth</h1>}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-zinc-500 hover:text-white transition-colors"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        <nav className="flex-1 p-2 space-y-1 overflow-hidden">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-white/10 text-white font-medium shadow-lg shadow-white/5"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                }`
              }
            >
              <item.icon size={collapsed ? 20 : 18} className="min-w-[20px]" />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="flex-1 flex flex-col">
        <header className="relative h-14 shrink-0 bg-zinc-900/50 border-b border-zinc-800/30 flex items-center justify-end px-6 z-50">
          <div ref={menuRef} className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-zinc-800/50 transition-colors"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-xs font-medium">
                {(user?.nickname || user?.username)?.[0]?.toUpperCase() || "U"}
              </div>
              <span className="text-sm text-zinc-300">{user?.nickname || user?.username}</span>
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.95 }}
                  className="absolute right-0 top-full mt-2 w-48 bg-zinc-900 border border-zinc-800 rounded-xl shadow-xl overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-zinc-800/50">
                    <p className="text-white text-sm font-medium truncate">{user?.nickname || user?.username}</p>
                    <p className="text-zinc-500 text-xs truncate">{user?.email}</p>
                  </div>
                  <button
                    onClick={() => { navigate("/settings"); setMenuOpen(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-zinc-300 hover:bg-zinc-800 transition-colors"
                  >
                    <User size={15} /> 个人信息
                  </button>
                  <button
                    onClick={() => { navigate("/settings"); setMenuOpen(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-zinc-300 hover:bg-zinc-800 transition-colors"
                  >
                    <Settings size={15} /> 系统设置
                  </button>
                  <div className="border-t border-zinc-800/50" />
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:bg-zinc-800 transition-colors"
                  >
                    <LogOut size={15} /> 退出登录
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        <div className="flex-1 overflow-auto relative" style={{ zIndex: 1 }}>
          <div className="fixed inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-violet-500/5 blur-3xl animate-pulse" style={{ animationDuration: "8s" }} />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-blue-500/5 blur-3xl animate-pulse" style={{ animationDuration: "12s" }} />
          </div>

          <div className="relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.99 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>

          <PetWidget />
        </div>
      </main>
    </div>
  );
}

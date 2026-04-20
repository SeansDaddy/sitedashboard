/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, type ReactNode } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
} from "recharts";
import {
  LayoutDashboard,
  Zap,
  Globe,
  Settings,
  AlertTriangle,
  BarChart3,
  MapPin,
  Clock,
  ChevronDown,
} from "lucide-react";

// Mock Data
const versionMismatchedSites = [
  { id: "S-001", name: "Beijing Central Hub", version: "v2.4.1", expected: "v2.5.0", location: "Beijing", vCount: 2 },
  { id: "S-042", name: "Shanghai Pudong A-1", version: "v2.3.8", expected: "v2.5.0", location: "Shanghai", vCount: 3 },
  { id: "S-109", name: "Guangzhou Port Node", version: "v2.4.9", expected: "v2.5.0", location: "Guangzhou", vCount: 2 },
  { id: "S-215", name: "Shenzhen HighTech B4", version: "v2.1.0", expected: "v2.5.0", location: "Shenzhen", vCount: 4 },
  { id: "S-331", name: "Chengdu Cloud Base", version: "v2.4.5", expected: "v2.5.0", location: "Chengdu", vCount: 2 },
  { id: "S-456", name: "Chongqing Metro S3", version: "v2.2.1", expected: "v2.5.0", location: "Chongqing", vCount: 3 },
];

const siteStatusData = [
  { name: "Healthy", value: 1748 },
  { name: "Warning", value: 130 },
  { name: "Error", value: 118 },
];

const barRankData = [
  { name: "Beijing", value: 92 },
  { name: "Shanghai", value: 85 },
  { name: "Guangzhou", value: 78 },
  { name: "Shenzhen", value: 72 },
  { name: "Chengdu", value: 65 },
];

const versionDistData = [
  { time: "00:00", v1: 30, v2: 40, v3: 10 },
  { time: "04:00", v1: 25, v2: 35, v3: 15 },
  { time: "08:00", v1: 45, v2: 50, v3: 20 },
  { time: "12:00", v1: 60, v2: 70, v3: 30 },
  { time: "16:00", v1: 55, v2: 65, v3: 25 },
  { time: "20:00", v1: 40, v2: 55, v3: 15 },
  { time: "23:59", v1: 35, v2: 45, v3: 12 },
];

const pieStatsData = [
  { name: "Commercial", value: 320 },
  { name: "Residential", value: 244 },
  { name: "Industrial", value: 278 },
];

const COLORS = ["#00f5ff", "#f97316", "#ef4444"];
const PIE_COLORS = ["#3b82f6", "#f59e0b", "#10b981"];

// Reusable Components
const GlowCard = ({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) => (
  <div className={`dashboard-border bg-blue-950/20 rounded-sm p-4 backdrop-blur-md relative group ${className}`}>
    <span></span> {/* For corners */}
    <div className="flex items-center justify-between mb-4 border-b border-blue-500/10 pb-2">
      <h3 className="text-blue-100 font-bold text-sm flex items-center gap-2">
        <span className="w-1 h-3 bg-blue-400" />
        {title}
      </h3>
      <div className="flex gap-1">
        <div className="w-1 h-1 bg-blue-400/30" />
        <div className="w-1 h-1 bg-blue-400/50" />
        <div className="w-1 h-1 bg-blue-400" />
      </div>
    </div>
    <div className="relative">
      {children}
    </div>
  </div>
);

const MetricItem = ({ label, value, unit, trend, colorClass = "text-cyan-400" }: { label: string; value: string | number; unit?: string; trend?: string; colorClass?: string }) => (
  <div className="flex flex-col items-center">
    <span className="text-gray-400 text-[10px] uppercase font-bold tracking-widest mb-2 px-2 border-l border-blue-500/30">{label}</span>
    <div className="flex items-baseline gap-1">
      <span className={`text-3xl font-mono font-black ${colorClass} drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]`}>{value}</span>
      {unit && <span className="text-blue-400/60 font-mono text-xs font-bold">{unit}</span>}
    </div>
    {trend && (
      <div className={`flex items-center gap-1 text-[10px] mt-1 px-1.5 py-0.5 rounded bg-white/5 ${trend.startsWith("+") ? "text-emerald-400" : "text-rose-400"}`}>
        <span className="font-mono">{trend}</span>
      </div>
    )}
  </div>
);

export default function App() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-gray-100 font-sans selection:bg-blue-500/30 overflow-hidden relative">
      {/* Background Grid & Effects */}
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(13,24,63,0.3)_0%,transparent_70%)] pointer-events-none" />
      
      {/* Scanline Effect */}
      <div className="fixed inset-0 pointer-events-none z-50 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_4px,4px_100%] opacity-20" />

      {/* Header */}
      <header className="h-16 border-b border-blue-500/30 flex items-center justify-between px-8 bg-blue-950/40 backdrop-blur-xl relative z-10">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-400 blur-md opacity-20 animate-pulse" />
              <Zap className="w-8 h-8 text-cyan-400 relative z-10" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter bg-gradient-to-b from-white to-blue-400 bg-clip-text text-transparent italic skew-x-[-10deg]">
                UNIFIED OPERATIONS 平台
              </h1>
              <div className="flex items-center gap-2 -mt-1">
                <div className="w-2 h-0.5 bg-cyan-400" />
                <p className="text-[9px] text-blue-400/90 font-mono uppercase tracking-[.3em]">Smart Grid Management Interface</p>
              </div>
            </div>
          </div>

          <nav className="hidden xl:flex items-center gap-8">
             {["站点大屏", "充电网络", "区域代表处", "全部CPQ", "全部电站类型"].map((item, i) => (
               <div key={item} className={`flex items-center gap-1.5 cursor-pointer text-xs font-bold uppercase tracking-widest transition-all hover:text-cyan-400 ${i === 0 ? "text-cyan-400 border-b-2 border-cyan-400 pb-1" : "text-blue-400/60"}`}>
                 {item} {i > 1 && <ChevronDown className="w-3 h-3 opacity-50" />}
               </div>
             ))}
          </nav>
        </div>

        <div className="flex items-center gap-8 font-mono">
          <div className="flex items-center gap-3 bg-white/5 px-4 py-1.5 rounded-sm border border-white/10">
            <Clock className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 text-sm font-bold tracking-tighter">{time}</span>
          </div>
          <div className="flex gap-4">
             <div className="flex flex-col items-end">
                <span className="text-[9px] text-gray-500 uppercase font-bold">Server Load</span>
                <span className="text-xs text-emerald-400 font-bold">Optimal</span>
             </div>
             <div className="w-10 h-10 rounded-sm border-2 border-blue-500/30 bg-blue-900/20 flex items-center justify-center dashboard-border">
                <span></span>
                <Settings className="w-5 h-5 text-blue-100" />
             </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="p-6 grid grid-cols-12 gap-6 relative z-10">
        
        {/* Left Column */}
        <div className="col-span-3 flex flex-col gap-5 overflow-y-auto max-h-[calc(100vh-140px)] no-scrollbar">
          <GlowCard title="版本不一致站点列表 (Version Mismatch)">
            <div className="max-h-[320px] overflow-y-auto no-scrollbar -mx-2">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-blue-500/20">
                    <th className="px-2 py-2 text-[9px] uppercase font-bold text-blue-400 opacity-60 tracking-widest">站点名称</th>
                    <th className="px-2 py-2 text-[9px] uppercase font-bold text-blue-400 opacity-60 tracking-widest">地址</th>
                    <th className="px-2 py-2 text-[9px] uppercase font-bold text-blue-400 opacity-60 tracking-widest text-center">版本数</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {versionMismatchedSites.map((site) => (
                    <tr key={site.id} className="group hover:bg-blue-500/10 transition-colors">
                      <td className="px-2 py-2.5">
                        <div className="flex flex-col">
                          <span className="text-[10px] font-bold text-white/90 truncate max-w-[80px] leading-tight group-hover:text-cyan-400 transition-colors">
                            {site.name}
                          </span>
                          <span className="text-[8px] font-mono text-gray-500">ID: {site.id}</span>
                        </div>
                      </td>
                      <td className="px-2 py-2.5">
                        <span className="text-[9px] text-gray-400 font-medium">
                          {site.location}
                        </span>
                      </td>
                      <td className="px-2 py-2.5 text-center">
                        <span className="text-[10px] font-mono font-black text-rose-400 bg-rose-400/10 px-1.5 py-0.5 rounded-sm">
                          {site.vCount}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="mt-4 flex items-center justify-between px-1 border-t border-blue-500/10 pt-3">
               <div className="flex flex-col">
                  <span className="text-[18px] font-mono font-black text-cyan-400 leading-none">{versionMismatchedSites.length}</span>
                  <span className="text-[8px] text-blue-400/60 font-bold uppercase tracking-widest">Total Flags</span>
               </div>
               <button className="text-[9px] bg-blue-500/20 hover:bg-blue-500/40 text-blue-400 border border-blue-500/30 px-3 py-1 rounded-sm font-black uppercase tracking-widest transition-all">
                 Batch Update
               </button>
            </div>
          </GlowCard>

          <GlowCard title="数据吞吐量排行 (Throughput Rank)">
             <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barRankData} layout="vertical" margin={{ left: -30, top: 10 }}>
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    stroke="#94a3b8" 
                    fontSize={10} 
                    tickLine={false}
                    axisLine={false}
                    width={80}
                  />
                  <Tooltip 
                    cursor={{fill: "rgba(59, 130, 246, 0.1)"}} 
                    contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #3b82f6", borderRadius: "2px", fontSize: "10px" }}
                  />
                  <Bar dataKey="value" fill="url(#barGradient)" radius={[0, 2, 2, 0]} barSize={10}>
                     {barRankData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fillOpacity={1 - index * 0.15} />
                     ))}
                  </Bar>
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#00f5ff" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
             </div>
          </GlowCard>

          <GlowCard title="系统动态警告 (Real-time Alerts)">
            <div className="space-y-2 max-h-40 overflow-hidden relative">
               {[
                 { id: "A", msg: "Node-XA92 Response Timeout", area: "Chongqing Dist.", time: "10:14", lv: "high" },
                 { id: "B", msg: "Voltage Fluctuation Detected", area: "Hebei Core", time: "10:12", lv: "mid" },
                 { id: "C", msg: "Bandwidth Threshold Reached", area: "Global Rail", time: "10:10", lv: "mid" },
               ].map((alert) => (
                 <div key={alert.id} className={`flex items-start gap-3 p-2 border rounded-sm transition-all hover:translate-x-1 ${alert.lv === 'high' ? 'bg-rose-500/10 border-rose-500/20' : 'bg-orange-500/10 border-orange-500/20'}`}>
                    <div className={`mt-0.5 w-1.5 h-1.5 rounded-full animate-ping ${alert.lv === 'high' ? 'bg-rose-500' : 'bg-orange-500'}`} />
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-0.5">
                        <p className={`text-[10px] font-black uppercase ${alert.lv === 'high' ? 'text-rose-400' : 'text-orange-400'}`}>{alert.msg}</p>
                        <span className="text-[9px] font-mono text-gray-500">{alert.time}</span>
                      </div>
                      <p className="text-[9px] text-gray-500 font-medium tracking-wide">REGION: {alert.area}</p>
                    </div>
                 </div>
               ))}
               <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-blue-950/20 to-transparent pointer-events-none" />
            </div>
          </GlowCard>
        </div>

        {/* Center Column */}
        <div className="col-span-6 flex flex-col gap-6">
          {/* Top Metrics Banner */}
          <div className="bg-blue-900/20 rounded-sm border border-blue-500/20 p-6 flex justify-between items-center backdrop-blur-sm">
            <MetricItem label="Efficiency" value="95.3" unit="%" trend="+1.2%" />
            <MetricItem label="System Uptime" value="99.9" unit="%" trend="+0.01%" />
            <MetricItem label="Daily Volume" value="48.2" unit="MWh" trend="+3.4M" colorClass="text-orange-400" />
            <MetricItem label="Active Nodes" value="21,850" trend="-2" colorClass="text-blue-400" />
          </div>

          {/* Map Area */}
          <div className="flex-1 min-h-[400px] bg-blue-950/10 relative rounded-sm overflow-hidden border border-blue-500/10 group">
             {/* Abstract Map Visualization */}
             <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-60 transition-opacity">
                <Globe className="w-96 h-96 text-blue-500 animate-[spin_60s_linear_infinite]" />
             </div>
             
             {/* Active Dots on Map */}
             {[...Array(8)].map((_, i) => (
               <div 
                 key={i} 
                 className="absolute w-2 h-2 bg-cyan-400 rounded-full animate-ping"
                 style={{ 
                   top: `${20 + Math.random() * 60}%`, 
                   left: `${20 + Math.random() * 60}%`,
                   animationDelay: `${i * 0.5}s`
                 }}
               />
             ))}

             {/* Floating Info Overlays */}
             <div className="absolute top-4 left-4 p-3 bg-black/60 backdrop-blur rounded border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                   <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                   <span className="text-[10px] uppercase font-bold text-emerald-400">Real-time Traffic</span>
                </div>
                <div className="h-12 w-32 bg-blue-500/10 rounded flex items-center justify-center">
                   <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={versionDistData.slice(0, 5)}>
                        <Area type="monotone" dataKey="v1" stroke="#10b981" fill="#10b98133" />
                      </AreaChart>
                   </ResponsiveContainer>
                </div>
             </div>

             <div className="absolute bottom-4 right-4 text-right">
                <p className="text-[10px] text-blue-400 font-mono">GLOBAL COORDINATES</p>
                <p className="text-xl font-bold font-mono">39.9042° N, 116.4074° E</p>
             </div>
          </div>

          <GlowCard title="版本分布及负荷趋势 (Version Distribution & Load Trend)">
             <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={versionDistData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="time" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "none" }} />
                  <Line type="monotone" dataKey="v1" stroke="#3b82f6" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="v2" stroke="#f59e0b" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="v3" stroke="#10b981" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
             </div>
          </GlowCard>
        </div>

        {/* Right Column */}
        <div className="col-span-3 flex flex-col gap-5 overflow-y-auto max-h-[calc(100vh-140px)] no-scrollbar">
          <GlowCard title="系统算力分配 (Compute Share)">
            <div className="h-40 flex items-center justify-center">
               <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieStatsData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={55}
                    innerRadius={30}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieStatsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: "#0f172a", border: "none", fontSize: "10px" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 border-t border-white/5 pt-3">
               {pieStatsData.map((item, i) => (
                 <div key={i} className="flex items-center justify-between text-[10px]">
                    <div className="flex items-center gap-2">
                       <div className="p-1 rounded bg-white/5 border border-white/5">
                          <Zap className="w-2 h-2" style={{ color: PIE_COLORS[i] }} />
                       </div>
                       <span className="text-gray-400 font-bold uppercase tracking-wider">{item.name}</span>
                    </div>
                    <div className="text-right">
                       <span className="font-mono font-bold text-white tracking-widest">{item.value} GB</span>
                       <p className="text-[8px] text-blue-400/50 -mt-0.5">ALLOCATED</p>
                    </div>
                 </div>
               ))}
            </div>
          </GlowCard>

          <GlowCard title="高负载核心排行 (High Load Cores)">
            <div className="space-y-3">
               {[
                 { rank: "01", name: "CHONGQING-XP", val: "94.2%", color: "text-rose-400" },
                 { rank: "02", name: "HEBEI-NODE-C", val: "88.1%", color: "text-orange-400" },
                 { rank: "03", name: "JIANGSU-MAIN", val: "85.7%", color: "text-cyan-400" },
                 { rank: "04", name: "SICHUAN-AUX", val: "72.0%", color: "text-blue-400" },
                 { rank: "05", name: "YUNNAN-CLOUD", val: "68.3%", color: "text-blue-500" },
               ].map((item, i) => (
                  <div key={item.rank} className="flex items-center justify-between group p-1 hover:bg-white/5 rounded transition-all">
                    <div className="flex items-center gap-4">
                      <div className={`w-5 h-5 flex items-center justify-center rounded-sm text-[10px] font-black font-mono border ${i < 2 ? 'bg-orange-500/20 border-orange-500/30 text-orange-400' : 'bg-blue-500/10 border-blue-500/20 text-blue-400'}`}>
                        {item.rank}
                      </div>
                      <span className="text-[11px] font-bold tracking-tight text-white/90">{item.name}</span>
                    </div>
                    <div className="text-right">
                      <span className={`font-mono text-[11px] font-black ${item.color}`}>{item.val}</span>
                      <div className="w-16 h-1 bg-white/5 rounded-full mt-1 overflow-hidden">
                         <div className={`h-full bg-current ${item.color}`} style={{ width: item.val }} />
                      </div>
                    </div>
                  </div>
               ))}
            </div>
          </GlowCard>

          <GlowCard title="实时交易日志 (Transaction Logs)">
            <div className="overflow-hidden h-40 relative">
               <div className="space-y-3 animate-[scroll_25s_linear_infinite]">
                  {[...Array(15)].map((_, i) => (
                    <div key={i} className="text-[9px] flex justify-between items-center border-l-2 border-blue-500/20 pl-3 py-0.5 hover:bg-blue-500/5 transition-colors">
                       <div className="flex-1">
                         <div className="flex items-center gap-2">
                            <p className="text-cyan-400 font-black tracking-tighter">NODE-{(i + 9239).toString(16).toUpperCase()}</p>
                            <div className="w-1 h-1 bg-blue-500/30 rounded-full" />
                            <p className="text-gray-500 font-mono">10:{42 - i}:{(i * 3) % 60}</p>
                         </div>
                         <p className="text-gray-600 font-mono tracking-tighter">DATA_STR:[{(Math.random()*1000000).toFixed(0)}]</p>
                       </div>
                       <div className="text-right">
                         <p className="text-emerald-400 font-black tracking-widest">OK</p>
                         <p className="text-[8px] text-gray-700">SIGNAL_L: 98%</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </GlowCard>
        </div>
      </main>

      {/* Footer / Info Rail */}
      <footer className="h-10 border-t border-blue-500/20 bg-blue-950/40 backdrop-blur fixed bottom-0 left-0 right-0 z-10 flex items-center justify-between px-6 px-6">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
            <span className="text-[10px] text-emerald-400 font-bold tracking-widest uppercase">System Secure</span>
          </div>
          <div className="h-4 w-[1px] bg-white/10" />
          <p className="text-[10px] text-gray-500 font-mono">LATENCY: 24ms</p>
          <p className="text-[10px] text-gray-500 font-mono">BANDWIDTH: 1.2 GB/S</p>
        </div>
        <p className="text-[10px] text-gray-600 font-mono">© 2026 UNIFIED GRID SYSTEMS // AES-256 ENCRYPTED</p>
      </footer>
    </div>
  );
}

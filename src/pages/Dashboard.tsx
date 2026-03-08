import { useState, useEffect } from 'react';
import { Activity, AlertTriangle, CheckCircle2, Clock, MapPin, Package, TrendingUp, Truck, BrainCircuit, CloudLightning, Anchor, ShieldAlert, Thermometer, FileText, Route } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { motion } from 'motion/react';
import { cn } from '../components/Sidebar';

const temperatureData = [
  { time: '08:00', temp: 4.2 },
  { time: '09:00', temp: 4.5 },
  { time: '10:00', temp: 4.8 },
  { time: '11:00', temp: 5.1 },
  { time: '12:00', temp: 5.5 },
  { time: '13:00', temp: 6.2 }, // Excursion starts
  { time: '14:00', temp: 7.8 }, // Critical
  { time: '15:00', temp: 6.5 }, // Recovering
  { time: '16:00', temp: 5.2 },
  { time: '17:00', temp: 4.9 },
];

const activeShipments = [
  { 
    id: 'SHP-10492', origin: 'Basel, CH', dest: 'New York, US', status: 'In Transit', temp: '4.8°C', 
    risk: 'Low Risk', score: 82, color: 'bg-emerald-500',
    factors: { temp: 'Stable (4.8°C)', route: 'Direct Flight', carrier: '98% Reliable', weather: 'Clear', customs: 'Pre-cleared' }
  },
  { 
    id: 'SHP-10493', origin: 'Frankfurt, DE', dest: 'Tokyo, JP', status: 'Customs Delay', temp: '7.8°C', 
    risk: 'Critical', score: 18, color: 'bg-red-500',
    factors: { temp: 'Excursion (7.8°C)', route: 'Multi-modal', carrier: '92% Reliable', weather: 'Typhoon Warning', customs: 'Missing FDA Form' }
  },
  { 
    id: 'SHP-10494', origin: 'Boston, US', dest: 'London, UK', status: 'Departed', temp: '5.1°C', 
    risk: 'Medium', score: 55, color: 'bg-amber-500',
    factors: { temp: 'Stable (5.1°C)', route: 'Direct Flight', carrier: '95% Reliable', weather: 'Storm Warning', customs: 'Standard' }
  },
  { 
    id: 'SHP-10495', origin: 'Mumbai, IN', dest: 'Dubai, AE', status: 'Arrived', temp: '4.2°C', 
    risk: 'Low Risk', score: 94, color: 'bg-emerald-500',
    factors: { temp: 'Stable (4.2°C)', route: 'Direct Flight', carrier: '99% Reliable', weather: 'Clear', customs: 'Cleared' }
  },
];

const riskFactors = [
  { name: 'Port Congestion', value: 85, level: 'High', icon: Anchor, color: 'red' },
  { name: 'Customs Clearance', value: 75, level: 'High', icon: FileText, color: 'red' },
  { name: 'Weather Conditions', value: 65, level: 'Medium', icon: CloudLightning, color: 'amber' },
  { name: 'Temperature Volatility', value: 45, level: 'Medium', icon: Thermometer, color: 'amber' },
  { name: 'Route Distance', value: 30, level: 'Low', icon: Route, color: 'emerald' },
  { name: 'Carrier Reliability', value: 20, level: 'Low', icon: ShieldAlert, color: 'emerald' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

export function Dashboard() {
  const [incidents, setIncidents] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/incidents')
      .then(res => res.json())
      .then(data => setIncidents(data))
      .catch(err => console.error("Failed to fetch incidents:", err));
  }, []);

  return (
    <motion.div 
      className="space-y-6 max-w-7xl mx-auto pb-12"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Control Tower Overview</h1>
          <p className="text-sm text-slate-500 mt-1">Real-time visibility across all active logistics nodes.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
            Export Report
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200">
            New Shipment
          </button>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="Active Shipments" value="142" icon={Truck} trend="+12% this week" trendUp />
        <KpiCard title="Temp Excursions" value="3" icon={AlertTriangle} trend="2 critical, 1 warning" trendUp={false} alert />
        <KpiCard title="Customs Delays" value="8" icon={Clock} trend="-4% this week" trendUp />
        <KpiCard title="On-Time Delivery" value="98.4%" icon={CheckCircle2} trend="+0.2% this week" trendUp />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Area */}
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Live Telemetry: SHP-10493</h2>
              <p className="text-xs text-slate-500 mt-0.5">Biologics Batch #B-992 • Target: 2°C - 8°C</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="group relative flex items-center gap-3 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 cursor-help">
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Cold Chain Risk Score</span>
                  <span className="text-sm font-bold text-red-600">18 <span className="text-xs font-medium text-red-500">(Critical)</span></span>
                </div>
                <div className="w-8 h-8 relative flex items-center justify-center">
                  <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90 absolute inset-0">
                    <path className="text-slate-200" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path className="text-red-500" strokeDasharray="18, 100" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                  <span className="text-[10px] font-bold text-slate-700">18</span>
                </div>
                
                {/* Tooltip */}
                <div className="absolute top-full right-0 mt-2 w-64 p-3 bg-slate-800 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 shadow-xl">
                  <p className="font-semibold mb-2 border-b border-slate-700 pb-1">Risk Score Calculation</p>
                  <ul className="space-y-1.5 text-slate-300">
                    <li className="flex justify-between"><span>Temperature Stability:</span> <span className="text-red-400 font-medium">Excursion Detected</span></li>
                    <li className="flex justify-between"><span>Route Complexity:</span> <span className="text-amber-400 font-medium">High (Multi-modal)</span></li>
                    <li className="flex justify-between"><span>Carrier Reliability:</span> <span className="text-emerald-400 font-medium">94% (Good)</span></li>
                    <li className="flex justify-between"><span>Weather Risk:</span> <span className="text-red-400 font-medium">Typhoon Warning</span></li>
                    <li className="flex justify-between"><span>Customs Clearance:</span> <span className="text-red-400 font-medium">Missing FDA Form</span></li>
                  </ul>
                  <div className="absolute -top-1 right-6 w-2 h-2 bg-slate-800 rotate-45"></div>
                </div>
              </div>

              <div className="flex items-center gap-2 px-2.5 py-1 bg-red-50 text-red-700 rounded-md border border-red-100 text-xs font-semibold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                Excursion Detected
              </div>
            </div>
          </div>
          <div className="p-5 flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={temperatureData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dx={-10} domain={[0, 10]} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#0f172a', fontWeight: 500 }}
                />
                <ReferenceLine y={8} stroke="#ef4444" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'Max Threshold (8°C)', fill: '#ef4444', fontSize: 11 }} />
                <ReferenceLine y={2} stroke="#3b82f6" strokeDasharray="3 3" label={{ position: 'insideBottomLeft', value: 'Min Threshold (2°C)', fill: '#3b82f6', fontSize: 11 }} />
                <Line type="monotone" dataKey="temp" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6, strokeWidth: 0 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* AI Risk Alerts */}
        <motion.div variants={itemVariants} className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="p-5 border-b border-slate-100 flex items-center gap-2">
            <Activity className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg font-semibold text-slate-900">AI Risk Predictions</h2>
          </div>
          <div className="p-0 flex-1 overflow-y-auto">
            <div className="divide-y divide-slate-100">
              {incidents.length > 0 ? incidents.map((inc: any) => (
                <RiskAlert 
                  key={inc.id}
                  title={inc.issue} 
                  desc={inc.action}
                  shipment={inc.id}
                  severity={inc.severity}
                />
              )) : (
                <>
                  <RiskAlert 
                    title="High Probability of Delay" 
                    desc="Weather anomaly detected over North Atlantic flight path. Expected delay: 4-6 hours."
                    shipment="SHP-10494"
                    severity="warning"
                  />
                  <RiskAlert 
                    title="Customs Hold Predicted" 
                    desc="Missing FDA Form 2877 for API raw materials. 85% chance of hold at JFK."
                    shipment="ORD-9921"
                    severity="critical"
                  />
                  <RiskAlert 
                    title="Route Optimization Available" 
                    desc="Alternative ground route via I-95 avoids current traffic congestion. Saves 45 mins."
                    shipment="SHP-10490"
                    severity="info"
                  />
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Shipments Table */}
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-slate-900">Priority Shipments</h2>
            <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50/50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 font-medium">Shipment ID</th>
                  <th className="px-6 py-3 font-medium">Route</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">Current Temp</th>
                  <th className="px-6 py-3 font-medium">Risk Score</th>
                  <th className="px-6 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeShipments.map((shipment) => (
                  <tr key={shipment.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-2">
                      <Package className="w-4 h-4 text-slate-400" />
                      {shipment.id}
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      <div className="flex items-center gap-2">
                        <span>{shipment.origin}</span>
                        <TrendingUp className="w-3 h-3 text-slate-300" />
                        <span>{shipment.dest}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap",
                        shipment.status === 'In Transit' && "bg-blue-50 text-blue-700",
                        shipment.status === 'Customs Delay' && "bg-amber-50 text-amber-700",
                        shipment.status === 'Departed' && "bg-slate-100 text-slate-700",
                        shipment.status === 'Arrived' && "bg-emerald-50 text-emerald-700",
                      )}>
                        {shipment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-slate-700">{shipment.temp}</td>
                    <td className="px-6 py-4">
                      <div className="group relative flex items-center gap-3 w-max cursor-help">
                        <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className={cn("h-full rounded-full", shipment.color)} style={{ width: `${shipment.score}%` }} />
                        </div>
                        <span className="text-sm font-medium text-slate-700">{shipment.score} <span className="text-xs text-slate-500 font-normal">({shipment.risk})</span></span>
                        
                        {/* Tooltip */}
                        <div className="absolute bottom-full left-0 mb-2 w-64 p-3 bg-slate-800 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 shadow-xl">
                          <p className="font-semibold mb-2 border-b border-slate-700 pb-1">Risk Score Calculation</p>
                          <ul className="space-y-1.5 text-slate-300">
                            <li className="flex justify-between"><span>Temperature Stability:</span> <span className="text-white font-medium">{shipment.factors.temp}</span></li>
                            <li className="flex justify-between"><span>Route Complexity:</span> <span className="text-white font-medium">{shipment.factors.route}</span></li>
                            <li className="flex justify-between"><span>Carrier Reliability:</span> <span className="text-white font-medium">{shipment.factors.carrier}</span></li>
                            <li className="flex justify-between"><span>Weather Risk:</span> <span className="text-white font-medium">{shipment.factors.weather}</span></li>
                            <li className="flex justify-between"><span>Customs Clearance:</span> <span className="text-white font-medium">{shipment.factors.customs}</span></li>
                          </ul>
                          <div className="absolute -bottom-1 left-6 w-2 h-2 bg-slate-800 rotate-45"></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-indigo-600 hover:text-indigo-900 font-medium text-sm">Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* AI Risk Model Insights */}
        <motion.div variants={itemVariants} className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="p-5 border-b border-slate-100">
            <div className="flex items-center gap-2 mb-1">
              <BrainCircuit className="w-5 h-5 text-indigo-500" />
              <h2 className="text-lg font-semibold text-slate-900">AI Risk Model Insights</h2>
            </div>
            <p className="text-xs text-slate-500">Key factors contributing to current network risk predictions.</p>
          </div>
          <div className="p-5 flex-1 flex flex-col gap-5">
            {riskFactors.map((factor, idx) => {
              const Icon = factor.icon;
              return (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2 text-slate-700 font-medium">
                      <Icon className="w-4 h-4 text-slate-400" />
                      {factor.name}
                    </div>
                    <span className={cn(
                      "text-xs font-bold px-2 py-0.5 rounded",
                      factor.color === 'red' && "bg-red-50 text-red-700",
                      factor.color === 'amber' && "bg-amber-50 text-amber-700",
                      factor.color === 'emerald' && "bg-emerald-50 text-emerald-700"
                    )}>
                      {factor.level}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <motion.div 
                      className={cn(
                        "h-full rounded-full",
                        factor.color === 'red' && "bg-red-500",
                        factor.color === 'amber' && "bg-amber-500",
                        factor.color === 'emerald' && "bg-emerald-500"
                      )}
                      initial={{ width: 0 }}
                      animate={{ width: `${factor.value}%` }}
                      transition={{ duration: 1, delay: 0.2 + idx * 0.1 }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function KpiCard({ title, value, icon: Icon, trend, trendUp, alert }: any) {
  return (
    <div className={cn(
      "bg-white rounded-xl border shadow-sm p-5 relative overflow-hidden",
      alert ? "border-red-200" : "border-slate-200"
    )}>
      {alert && <div className="absolute top-0 left-0 w-full h-1 bg-red-500" />}
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="text-3xl font-bold text-slate-900 mt-2 tracking-tight">{value}</h3>
        </div>
        <div className={cn(
          "p-2 rounded-lg",
          alert ? "bg-red-50 text-red-600" : "bg-indigo-50 text-indigo-600"
        )}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-1.5">
        <span className={cn(
          "text-xs font-medium",
          alert ? "text-red-600" : (trendUp ? "text-emerald-600" : "text-amber-600")
        )}>
          {trend}
        </span>
      </div>
    </div>
  );
}

function RiskAlert({ title, desc, shipment, severity }: any) {
  return (
    <div className="p-4 hover:bg-slate-50 transition-colors cursor-pointer group">
      <div className="flex items-start gap-3">
        <div className={cn(
          "mt-0.5 p-1.5 rounded-md shrink-0",
          severity === 'critical' && "bg-red-100 text-red-600",
          severity === 'warning' && "bg-amber-100 text-amber-600",
          severity === 'info' && "bg-blue-100 text-blue-600",
        )}>
          <AlertTriangle className="w-4 h-4" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">{title}</h4>
            <span className="text-[10px] font-mono px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded">{shipment}</span>
          </div>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">{desc}</p>
        </div>
      </div>
    </div>
  );
}

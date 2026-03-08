import { motion } from 'motion/react';
import { Globe, Package, AlertTriangle, TrendingUp, Cpu, Activity, Clock, Factory, Plane, Ship, Warehouse, Building2 } from 'lucide-react';
import { ComposableMap, Geographies, Geography, Marker, Line as MapLine } from "react-simple-maps";
import { cn } from '../components/Sidebar';

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const twinNodes = [
  { id: 'supp-1', name: 'Basel Supplier', type: 'Supplier', coordinates: [7.5886, 47.5596], status: 'healthy' },
  { id: 'apt-fra', name: 'FRA Airport', type: 'Airport', coordinates: [8.5706, 50.0333], status: 'warning' },
  { id: 'apt-jfk', name: 'JFK Airport', type: 'Airport', coordinates: [-73.7781, 40.6413], status: 'critical' },
  { id: 'port-rot', name: 'Rotterdam Port', type: 'Sea Port', coordinates: [4.4792, 51.9225], status: 'healthy' },
  { id: 'wh-nj', name: 'NJ Warehouse', type: 'Warehouse', coordinates: [-74.1724, 40.7357], status: 'warning' },
  { id: 'del-bos', name: 'Boston Hospital', type: 'Delivery', coordinates: [-71.0589, 42.3601], status: 'healthy' },
  { id: 'apt-nrt', name: 'NRT Airport', type: 'Airport', coordinates: [140.3929, 35.7720], status: 'warning' },
  { id: 'apt-lhr', name: 'LHR Airport', type: 'Airport', coordinates: [-0.4543, 51.4700], status: 'healthy' },
  { id: 'wh-tyo', name: 'Tokyo Dist.', type: 'Warehouse', coordinates: [139.6917, 35.6895], status: 'healthy' },
];

const twinRoutes = [
  { id: 'r1', from: 'supp-1', to: 'apt-fra', count: 12, status: 'healthy' },
  { id: 'r2', from: 'apt-fra', to: 'apt-jfk', count: 45, status: 'critical' },
  { id: 'r3', from: 'apt-jfk', to: 'wh-nj', count: 28, status: 'warning' },
  { id: 'r4', from: 'wh-nj', to: 'del-bos', count: 15, status: 'healthy' },
  { id: 'r5', from: 'supp-1', to: 'port-rot', count: 8, status: 'healthy' },
  { id: 'r6', from: 'apt-fra', to: 'apt-nrt', count: 22, status: 'warning' },
  { id: 'r7', from: 'apt-lhr', to: 'apt-jfk', count: 34, status: 'healthy' },
  { id: 'r8', from: 'apt-nrt', to: 'wh-tyo', count: 18, status: 'healthy' },
];

const getNodeColor = (status: string) => {
  if (status === 'critical') return '#ef4444'; // red-500
  if (status === 'warning') return '#f59e0b'; // amber-500
  return '#10b981'; // emerald-500
};

export function OperationsTower() {
  const simulateIncident = async () => {
    const newIncident = {
      id: `SHP-${Math.floor(Math.random() * 9000) + 1000}`,
      severity: 'critical',
      issue: 'Sudden Temperature Spike Detected',
      action: 'Immediate rerouting to cold storage requested.'
    };

    try {
      const res = await fetch('/api/incidents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newIncident)
      });
      if (res.ok) {
        alert("Incident simulated and broadcast to all control towers.");
      }
    } catch (err) {
      console.error("Failed to simulate incident:", err);
    }
  };

  return (
    <motion.div 
      className="max-w-[1600px] mx-auto pb-12 space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Global Operations Control Tower</h1>
          <p className="text-sm text-slate-500 mt-1">Internal logistics team dashboard for cross-tenant monitoring.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={simulateIncident}
            className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors shadow-sm shadow-red-200 flex items-center gap-2"
          >
            <AlertTriangle className="w-4 h-4" />
            Simulate Risk
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200 flex items-center gap-2">
            <Globe className="w-4 h-4" />
            Global View
          </button>
        </div>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard title="Total Active" value="1,248" icon={Package} trend="+5%" />
        <StatCard title="Critical Alerts" value="12" icon={AlertTriangle} trend="Action Req." alert />
        <StatCard title="Customs Holds" value="45" icon={Clock} trend="-2%" />
        <StatCard title="Carrier Capacity" value="82%" icon={TrendingUp} trend="Optimal" />
        <StatCard title="AI Predictions" value="8" icon={Cpu} trend="New Risks" />
        <StatCard title="System Health" value="99.9%" icon={Activity} trend="Stable" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Global Map Area */}
        <div className="lg:col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[600px]">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <h2 className="font-semibold text-slate-900 flex items-center gap-2">
              <Globe className="w-5 h-5 text-indigo-500" />
              Digital Twin Network
            </h2>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Healthy
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Warning
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span> Critical
              </div>
            </div>
          </div>
          <div className="flex-1 relative bg-[#f8fafc] overflow-hidden">
            <style>{`
              @keyframes flow {
                from { stroke-dashoffset: 24; }
                to { stroke-dashoffset: 0; }
              }
            `}</style>
            <div className="absolute inset-0">
              <ComposableMap projection="geoMercator" projectionConfig={{ scale: 140, center: [10, 35] }} width={800} height={400} style={{ width: "100%", height: "100%" }}>
                <Geographies geography={geoUrl}>
                  {({ geographies }) =>
                    geographies.map((geo) => (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        fill="#e2e8f0"
                        stroke="#ffffff"
                        strokeWidth={0.5}
                        style={{
                          default: { outline: "none" },
                          hover: { outline: "none", fill: "#cbd5e1" },
                          pressed: { outline: "none" },
                        }}
                      />
                    ))
                  }
                </Geographies>
                
                {/* Animated Routes */}
                {twinRoutes.map(route => {
                  const fromNode = twinNodes.find(n => n.id === route.from);
                  const toNode = twinNodes.find(n => n.id === route.to);
                  if (!fromNode || !toNode) return null;
                  
                  const color = getNodeColor(route.status);
                  
                  // Calculate rough midpoint for the badge
                  const midX = (fromNode.coordinates[0] + toNode.coordinates[0]) / 2;
                  const midY = (fromNode.coordinates[1] + toNode.coordinates[1]) / 2;
                  
                  return (
                    <g key={route.id}>
                      <MapLine
                        from={fromNode.coordinates as [number, number]}
                        to={toNode.coordinates as [number, number]}
                        stroke={color}
                        strokeWidth={2}
                        strokeLinecap="round"
                        style={{
                          strokeDasharray: "4 4",
                          animation: "flow 2s linear infinite",
                          opacity: 0.7
                        }}
                      />
                      <Marker coordinates={[midX, midY]}>
                        <rect x={-10} y={-7} width={20} height={14} rx={4} fill="#ffffff" stroke={color} strokeWidth={1.5} />
                        <text textAnchor="middle" y={3} style={{ fontFamily: "system-ui", fontSize: "8px", fontWeight: "bold", fill: color }}>
                          {route.count}
                        </text>
                      </Marker>
                    </g>
                  );
                })}

                {/* Network Nodes */}
                {twinNodes.map(node => (
                  <Marker key={node.id} coordinates={node.coordinates as [number, number]}>
                    <circle r={5} fill={getNodeColor(node.status)} stroke="#ffffff" strokeWidth={1.5} />
                    {node.status === 'critical' && (
                      <circle r={12} fill={getNodeColor(node.status)} opacity={0.3} className="animate-ping" />
                    )}
                    <text
                      textAnchor="middle"
                      y={-10}
                      style={{ 
                        fontFamily: "system-ui", 
                        fontSize: "9px", 
                        fill: "#334155", 
                        fontWeight: 600, 
                        pointerEvents: "none",
                        textShadow: "1px 1px 0 #fff, -1px -1px 0 #fff, 1px -1px 0 #fff, -1px 1px 0 #fff"
                      }}
                    >
                      {node.name}
                    </text>
                  </Marker>
                ))}
              </ComposableMap>
            </div>
            
            {/* Hover Tooltip Simulation */}
            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-slate-200 z-10 w-72">
              <div className="flex justify-between items-start mb-3">
                <span className="text-sm font-bold text-slate-900">Network Status</span>
                <span className="flex items-center gap-1 text-xs font-semibold text-red-600 bg-red-50 px-2 py-1 rounded-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  1 Critical Node
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-600">Active Shipments</span>
                  <span className="font-bold text-slate-900">182</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-600">Nodes Online</span>
                  <span className="font-bold text-slate-900">9/9</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-600">Network Latency</span>
                  <span className="font-bold text-emerald-600">24ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar Panels */}
        <div className="space-y-6 flex flex-col h-[600px]">
          {/* Temperature Risk Panel */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex-1 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-red-50">
              <h3 className="font-semibold text-red-900 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                Critical Excursions
              </h3>
            </div>
            <div className="p-0 overflow-y-auto flex-1 divide-y divide-slate-100">
              <RiskItem id="SHP-9921" tenant="Acme Pharma" issue="Temp > 8°C (30m)" route="FRA→JFK" />
              <RiskItem id="SHP-8832" tenant="BioGen" issue="Cooling Unit Fail" route="LHR→BOS" />
              <RiskItem id="SHP-7741" tenant="MediCorp" issue="Temp < 2°C (15m)" route="NRT→SFO" />
            </div>
          </div>

          {/* Delay Prediction Panel */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex-1 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-amber-50">
              <h3 className="font-semibold text-amber-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-600" />
                AI Delay Predictions
              </h3>
            </div>
            <div className="p-0 overflow-y-auto flex-1 divide-y divide-slate-100">
              <DelayItem id="SHP-1044" prob="85%" reason="JFK Customs Backlog" />
              <DelayItem id="SHP-2099" prob="72%" reason="Weather (Typhoon)" />
              <DelayItem id="SHP-3102" prob="60%" reason="Port Congestion (LAX)" />
            </div>
          </div>
        </div>
      </div>

      {/* Active Incidents Panel */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <h2 className="font-semibold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            Incident Response
          </h2>
          <span className="px-2.5 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">4 Active Incidents</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-100">
          <IncidentCard 
            id="SHP-9921"
            severity="Critical"
            time="10 mins ago"
            issue="Temperature above 8°C detected"
            action="Move shipment to nearest cold storage facility."
          />
          <IncidentCard 
            id="SHP-8832"
            severity="High"
            time="45 mins ago"
            issue="Customs delay at JFK"
            action="Expedite missing FDA Form 2877."
          />
          <IncidentCard 
            id="SHP-7741"
            severity="Medium"
            time="2 hours ago"
            issue="Carrier failure (Cooling Unit)"
            action="Dispatch backup reefer truck to LHR."
          />
          <IncidentCard 
            id="SHP-6650"
            severity="High"
            time="1 hour ago"
            issue="Route disruption (Typhoon)"
            action="Reroute flight path to alternative hub."
          />
        </div>
      </div>
    </motion.div>
  );
}

function StatCard({ title, value, icon: Icon, trend, alert }: any) {
  return (
    <div className={cn(
      "bg-white rounded-xl border shadow-sm p-4 relative overflow-hidden",
      alert ? "border-red-200" : "border-slate-200"
    )}>
      {alert && <div className="absolute top-0 left-0 w-full h-1 bg-red-500" />}
      <div className="flex justify-between items-start mb-2">
        <p className="text-xs font-medium text-slate-500">{title}</p>
        <Icon className={cn("w-4 h-4", alert ? "text-red-500" : "text-indigo-500")} />
      </div>
      <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{value}</h3>
      <span className={cn(
        "text-[10px] font-medium mt-1 block",
        alert ? "text-red-600" : "text-emerald-600"
      )}>
        {trend}
      </span>
    </div>
  );
}

function RiskItem({ id, tenant, issue, route }: any) {
  return (
    <div className="p-3 hover:bg-slate-50 cursor-pointer transition-colors">
      <div className="flex justify-between items-start mb-1">
        <span className="text-xs font-bold text-slate-900">{id}</span>
        <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">{tenant}</span>
      </div>
      <p className="text-xs font-semibold text-red-600 mb-1">{issue}</p>
      <p className="text-[10px] text-slate-500">{route}</p>
    </div>
  );
}

function DelayItem({ id, prob, reason }: any) {
  return (
    <div className="p-3 hover:bg-slate-50 cursor-pointer transition-colors">
      <div className="flex justify-between items-start mb-1">
        <span className="text-xs font-bold text-slate-900">{id}</span>
        <span className="text-[10px] font-bold text-amber-600">{prob} Prob.</span>
      </div>
      <p className="text-xs text-slate-600">{reason}</p>
    </div>
  );
}

function IncidentCard({ id, severity, time, issue, action }: any) {
  return (
    <div className="p-5 hover:bg-slate-50 transition-colors flex flex-col">
      <div className="flex justify-between items-start mb-3">
        <span className="text-sm font-bold text-slate-900">{id}</span>
        <span className={cn(
          "text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider",
          severity === 'Critical' && "bg-red-100 text-red-700",
          severity === 'High' && "bg-orange-100 text-orange-700",
          severity === 'Medium' && "bg-amber-100 text-amber-700",
        )}>
          {severity}
        </span>
      </div>
      <div className="mb-4 flex-1">
        <p className="text-sm font-semibold text-slate-800 mb-1">{issue}</p>
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Clock className="w-3.5 h-3.5" />
          Detected: {time}
        </div>
      </div>
      <div className="bg-slate-100 p-3 rounded-lg border border-slate-200 mb-3">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Recommended Action</p>
        <p className="text-xs text-slate-700 font-medium">{action}</p>
      </div>
      <button className="w-full py-2 bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition-colors mt-auto shadow-sm">
        Execute Action
      </button>
    </div>
  );
}

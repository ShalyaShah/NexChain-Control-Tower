import { useState } from 'react';
import { motion } from 'motion/react';
import { Plane, Ship, Train, Truck, ShieldAlert, Clock, DollarSign, CheckCircle2, Cpu, Activity, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { cn } from '../components/Sidebar';

const routes = [
  {
    id: 'air',
    type: 'Air Freight',
    carrier: 'Lufthansa Cargo',
    reliabilityScore: 96,
    onTimeRate: 94,
    tempCompliance: 98,
    icon: Plane,
    recommended: true,
    transitTime: '2 Days',
    cost: '$12,500',
    riskScore: 'Low',
    details: 'Direct flight FRA → JFK. Active container available. Minimal customs delay risk.',
    color: 'emerald'
  },
  {
    id: 'sea',
    type: 'Sea Freight',
    carrier: 'Maersk Line',
    reliabilityScore: 78,
    onTimeRate: 72,
    tempCompliance: 85,
    icon: Ship,
    recommended: false,
    transitTime: '14 Days',
    cost: '$3,200',
    riskScore: 'Medium',
    details: 'Reefer container via Rotterdam. High risk of port congestion.',
    color: 'amber'
  },
  {
    id: 'rail',
    type: 'Rail Freight',
    carrier: 'DB Cargo',
    reliabilityScore: 65,
    onTimeRate: 60,
    tempCompliance: 55,
    icon: Train,
    recommended: false,
    transitTime: '8 Days',
    cost: '$5,800',
    riskScore: 'High',
    details: 'Limited temperature control options. High vibration risk for biologics.',
    color: 'red'
  },
  {
    id: 'ref-road',
    type: 'Refrigerated Road',
    carrier: 'DHL Global',
    reliabilityScore: 88,
    onTimeRate: 85,
    tempCompliance: 92,
    icon: Truck,
    recommended: false,
    transitTime: '4 Days',
    cost: '$6,500',
    riskScore: 'Low',
    details: 'Dedicated reefer truck. Direct route with real-time temperature monitoring.',
    color: 'emerald'
  }
];

const getReliabilityColor = (score: number) => {
  if (score >= 90) return 'text-emerald-600';
  if (score >= 75) return 'text-amber-500';
  return 'text-red-500';
};

const getReliabilityBgColor = (score: number) => {
  if (score >= 90) return 'bg-emerald-500';
  if (score >= 75) return 'bg-amber-500';
  return 'bg-red-500';
};

export function RoutePlanning() {
  const [simParams, setSimParams] = useState({
    mode: 'Air',
    distance: 6000,
    carrier: 'Lufthansa Cargo',
    tempRequirement: '2-8°C',
    urgency: 'Express'
  });

  const calculateSimulation = () => {
    let days = 2;
    let cost = 12500;
    let risk = 'Low';
    let delayProb = 6;

    if (simParams.mode === 'Sea') { days = 14; cost = 3200; risk = 'Medium'; delayProb = 25; }
    if (simParams.mode === 'Rail') { days = 8; cost = 5800; risk = 'High'; delayProb = 40; }
    if (simParams.mode === 'Road') { days = 5; cost = 4500; risk = 'Medium'; delayProb = 15; }
    if (simParams.mode === 'Refrigerated Road') { days = 4; cost = 6500; risk = 'Low'; delayProb = 10; }

    const distFactor = simParams.distance / 6000;
    days = Math.max(1, Math.round(days * distFactor));
    cost = Math.round(cost * distFactor);

    if (simParams.urgency === 'Critical') { days = Math.max(1, days - 1); cost = Math.round(cost * 1.5); }
    if (simParams.urgency === 'Standard') { days += 1; cost = Math.round(cost * 0.8); }

    if (simParams.tempRequirement === '-20°C') { cost = Math.round(cost * 1.2); risk = risk === 'Low' ? 'Medium' : 'High'; }

    if (simParams.carrier === 'Maersk Line') delayProb += 5;
    if (simParams.carrier === 'DB Cargo') delayProb += 10;

    return {
      eta: `${days} Days`,
      cost: `$${cost.toLocaleString()}`,
      riskScore: risk,
      delayProb: `${delayProb}%`,
      color: risk === 'Low' ? 'emerald' : risk === 'Medium' ? 'amber' : 'red'
    };
  };

  const simResult = calculateSimulation();

  const original = {
    eta: '2 Days',
    cost: '$12,500',
    riskScore: 'Low',
    delayProb: '6%',
    color: 'emerald'
  };

  return (
    <motion.div 
      className="max-w-6xl mx-auto pb-12 space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Intelligent Route Planning</h1>
          <p className="text-sm text-slate-500 mt-1">AI-evaluated multimodal transport options for Order #ORD-9921.</p>
        </div>
        <div className="bg-slate-100 px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700">
          Frankfurt, DE → New York, US
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {routes.map((route) => {
          const Icon = route.icon;
          return (
            <div 
              key={route.id} 
              className={cn(
                "bg-white border rounded-xl p-6 shadow-sm relative overflow-hidden transition-all hover:shadow-md",
                route.recommended ? "border-indigo-500 ring-1 ring-indigo-500" : "border-slate-200"
              )}
            >
              {route.recommended && (
                <div className="absolute top-0 inset-x-0 h-1 bg-indigo-500" />
              )}
              
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
                    route.recommended ? "bg-indigo-100 text-indigo-600" : "bg-slate-100 text-slate-600"
                  )}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{route.type}</h3>
                    {route.recommended && (
                      <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">Recommended</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">Transit Time</span>
                  </div>
                  <span className="font-semibold text-slate-900">{route.transitTime}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <div className="flex items-center gap-2 text-slate-600">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-sm">Est. Cost</span>
                  </div>
                  <span className="font-semibold text-slate-900">{route.cost}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <div className="flex items-center gap-2 text-slate-600">
                    <ShieldAlert className="w-4 h-4" />
                    <span className="text-sm">Risk Score</span>
                  </div>
                  <span className={cn(
                    "text-sm font-bold px-2 py-0.5 rounded",
                    route.color === 'emerald' && "bg-emerald-100 text-emerald-700",
                    route.color === 'amber' && "bg-amber-100 text-amber-700",
                    route.color === 'red' && "bg-red-100 text-red-700",
                  )}>
                    {route.riskScore}
                  </span>
                </div>
              </div>

              <div className="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-100">
                <div className="flex justify-between items-center text-sm mb-3">
                  <span className="text-slate-500">Carrier</span>
                  <span className="font-semibold text-slate-900">{route.carrier}</span>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Activity className="w-3.5 h-3.5" />
                      Reliability Score
                    </span>
                    <span className={cn("font-bold", getReliabilityColor(route.reliabilityScore))}>{route.reliabilityScore}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-1.5">
                    <div className={cn("h-1.5 rounded-full", getReliabilityBgColor(route.reliabilityScore))} style={{ width: `${route.reliabilityScore}%` }}></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-200">
                  <div>
                    <div className="text-xs text-slate-500 mb-1">On-Time Rate</div>
                    <div className={cn("font-semibold text-sm", getReliabilityColor(route.onTimeRate))}>{route.onTimeRate}%</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-1">Temp Compliance</div>
                    <div className={cn("font-semibold text-sm", getReliabilityColor(route.tempCompliance))}>{route.tempCompliance}%</div>
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                {route.details}
              </p>

              <button className={cn(
                "w-full py-2.5 rounded-lg text-sm font-medium transition-colors",
                route.recommended 
                  ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-200" 
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
              )}>
                Select Route
              </button>
            </div>
          );
        })}
      </div>

      <div className="bg-slate-900 rounded-xl p-6 text-white mt-8">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Cpu className="w-5 h-5 text-indigo-400" />
          AI Routing Rationale
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
          Air Freight is recommended despite higher costs due to the strict 2-8°C requirement for Biologics Batch #B-992. Historical data indicates a 42% probability of temperature excursions on the Sea Freight route during current seasonal weather patterns. Carrier availability for active containers on the FRA→JFK route is currently confirmed.
        </p>
      </div>

      {/* What-If Simulation */}
      <div className="mt-12">
        <div className="flex items-center gap-2 mb-6">
          <SlidersHorizontal className="w-6 h-6 text-slate-700" />
          <h2 className="text-xl font-bold text-slate-900">What-If Simulation</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Controls */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-semibold text-slate-900 mb-4">Simulation Parameters</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Transport Mode</label>
                <select 
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                  value={simParams.mode}
                  onChange={e => setSimParams({...simParams, mode: e.target.value})}
                >
                  <option>Air</option>
                  <option>Sea</option>
                  <option>Rail</option>
                  <option>Road</option>
                  <option>Refrigerated Road</option>
                </select>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Route Distance (km): {simParams.distance}</label>
                <input 
                  type="range" 
                  min="1000" max="15000" step="100"
                  className="w-full accent-indigo-600"
                  value={simParams.distance}
                  onChange={e => setSimParams({...simParams, distance: parseInt(e.target.value)})}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Carrier Selection</label>
                <select 
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                  value={simParams.carrier}
                  onChange={e => setSimParams({...simParams, carrier: e.target.value})}
                >
                  <option>Lufthansa Cargo</option>
                  <option>Maersk Line</option>
                  <option>DB Cargo</option>
                  <option>DHL Global</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Temp Requirement</label>
                  <select 
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                    value={simParams.tempRequirement}
                    onChange={e => setSimParams({...simParams, tempRequirement: e.target.value})}
                  >
                    <option>2-8°C</option>
                    <option>-20°C</option>
                    <option>15-25°C</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">Urgency Level</label>
                  <select 
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                    value={simParams.urgency}
                    onChange={e => setSimParams({...simParams, urgency: e.target.value})}
                  >
                    <option>Standard</option>
                    <option>Express</option>
                    <option>Critical</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Panel */}
          <div className="lg:col-span-7 bg-slate-50 rounded-xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-semibold text-slate-900 mb-6">Scenario Comparison</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
              {/* Original */}
              <div className="bg-white rounded-lg border border-slate-200 p-5 shadow-sm">
                <div className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-4">Original Route</div>
                <div className="space-y-4">
                  <div>
                    <div className="text-xs text-slate-500">Delivery ETA</div>
                    <div className="text-lg font-semibold text-slate-900">{original.eta}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Estimated Cost</div>
                    <div className="text-lg font-semibold text-slate-900">{original.cost}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Risk Score</div>
                    <div className={cn("inline-flex px-2 py-0.5 rounded text-sm font-bold mt-1", 
                      original.color === 'emerald' && "bg-emerald-100 text-emerald-700",
                      original.color === 'amber' && "bg-amber-100 text-amber-700",
                      original.color === 'red' && "bg-red-100 text-red-700",
                    )}>{original.riskScore}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Probability of Delay</div>
                    <div className="text-lg font-semibold text-slate-900">{original.delayProb}</div>
                  </div>
                </div>
              </div>

              {/* VS arrow */}
              <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white border border-slate-200 rounded-full items-center justify-center shadow-sm z-10">
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </div>

              {/* Simulated */}
              <div className="bg-indigo-600 rounded-lg border border-indigo-700 p-5 shadow-sm text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Activity className="w-24 h-24" />
                </div>
                <div className="relative z-10">
                  <div className="text-xs font-bold text-indigo-200 uppercase tracking-wider mb-4">Simulated Route</div>
                  <div className="space-y-4">
                    <div>
                      <div className="text-xs text-indigo-200">Delivery ETA</div>
                      <div className="text-lg font-semibold">{simResult.eta}</div>
                    </div>
                    <div>
                      <div className="text-xs text-indigo-200">Estimated Cost</div>
                      <div className="text-lg font-semibold">{simResult.cost}</div>
                    </div>
                    <div>
                      <div className="text-xs text-indigo-200">Risk Score</div>
                      <div className={cn("inline-flex px-2 py-0.5 rounded text-sm font-bold mt-1", 
                        simResult.color === 'emerald' && "bg-emerald-400/20 text-emerald-300",
                        simResult.color === 'amber' && "bg-amber-400/20 text-amber-300",
                        simResult.color === 'red' && "bg-red-400/20 text-red-300",
                      )}>{simResult.riskScore}</div>
                    </div>
                    <div>
                      <div className="text-xs text-indigo-200">Probability of Delay</div>
                      <div className="text-lg font-semibold">{simResult.delayProb}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

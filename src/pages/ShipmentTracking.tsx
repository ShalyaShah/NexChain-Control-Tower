import { motion } from 'motion/react';
import { MapPin, Navigation, ThermometerSnowflake, Clock, AlertTriangle, CheckCircle2, BrainCircuit, Info } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { WorldMap } from '../components/WorldMap';
import { cn } from '../components/Sidebar';

const temperatureData = [
  { time: '08:00', temp: 4.2 },
  { time: '09:00', temp: 4.5 },
  { time: '10:00', temp: 4.8 },
  { time: '11:00', temp: 5.1 },
  { time: '12:00', temp: 5.5 },
  { time: '13:00', temp: 6.2 },
  { time: '14:00', temp: 7.8 },
  { time: '15:00', temp: 6.5 },
  { time: '16:00', temp: 5.2 },
  { time: '17:00', temp: 4.9 },
];

export function ShipmentTracking() {
  return (
    <motion.div 
      className="max-w-7xl mx-auto pb-12 space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Shipment Tracking</h1>
          <p className="text-sm text-slate-500 mt-1">Live telemetry and GPS tracking for SHP-10493.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
            Download Log
          </button>
          <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors shadow-sm shadow-red-200 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Report Excursion
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map & Timeline */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-100 rounded-xl border border-slate-200 h-96 relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0">
              <WorldMap 
                origin={[8.6821, 50.1109]} 
                destination={[-73.7781, 40.6413]} 
                progress={0.45} 
              />
            </div>
            <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-slate-200 flex items-center gap-3">
              <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full animate-ping" />
              <span className="text-sm font-semibold text-slate-900">Current Location: Mid-Atlantic</span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-semibold text-slate-900 mb-6">Progress Timeline</h3>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-200" />
              <div className="space-y-8 relative">
                <TimelineItem 
                  status="Departed Origin" 
                  time="Oct 24, 08:00 AM" 
                  location="Frankfurt, DE" 
                  completed 
                />
                <TimelineItem 
                  status="Customs Clearance (Export)" 
                  time="Oct 24, 11:30 AM" 
                  location="FRA Airport" 
                  completed 
                />
                <TimelineItem 
                  status="In Transit (Air)" 
                  time="Current Status" 
                  location="Flight LH400" 
                  active 
                />
                <TimelineItem 
                  status="Customs Clearance (Import)" 
                  time="Est. Oct 25, 02:00 PM" 
                  location="JFK Airport, NY" 
                />
                <TimelineItem 
                  status="Final Delivery" 
                  time="Est. Oct 26, 09:00 AM" 
                  location="New York, US" 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Telemetry & Details */}
        <div className="space-y-6">
          {/* AI ETA Prediction Panel */}
          <div className="bg-gradient-to-br from-indigo-50 to-white rounded-xl border border-indigo-100 shadow-sm p-6 relative overflow-hidden">
            <div className="absolute -top-4 -right-4 p-4 opacity-[0.03]">
              <BrainCircuit className="w-32 h-32 text-indigo-900" />
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 bg-indigo-100 rounded-md">
                  <BrainCircuit className="w-4 h-4 text-indigo-600" />
                </div>
                <h3 className="font-semibold text-slate-900">AI ETA Prediction</h3>
              </div>
              
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-slate-500 mb-1">Estimated Arrival</div>
                  <div className="text-xl font-bold text-slate-900 tracking-tight">Oct 26, 09:00</div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                    <div className="text-xs text-slate-500 mb-1">Confidence</div>
                    <div className="flex items-end gap-2">
                      <span className="text-lg font-bold text-emerald-600">92%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2">
                      <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                  </div>
                  
                  <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                    <div className="text-xs text-slate-500 mb-1">Delay Risk</div>
                    <div className="flex items-end gap-2">
                      <span className="text-lg font-bold text-amber-500">Medium</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 mt-2 flex">
                      <div className="bg-emerald-500 h-1.5 rounded-l-full" style={{ width: '33%' }}></div>
                      <div className="bg-amber-500 h-1.5" style={{ width: '33%' }}></div>
                      <div className="bg-slate-200 h-1.5 rounded-r-full" style={{ width: '34%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-indigo-50/50 rounded-lg border border-indigo-100/50 flex gap-3">
                  <Info className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-600 leading-relaxed">
                    This prediction considers weather conditions, carrier reliability, historical route delays, and customs congestion.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                <ThermometerSnowflake className="w-5 h-5 text-indigo-500" />
                Live Temperature
              </h3>
              <span className="text-2xl font-bold text-slate-900 tracking-tight">4.9°C</span>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={temperatureData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} domain={[0, 10]} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <ReferenceLine y={8} stroke="#ef4444" strokeDasharray="3 3" />
                  <ReferenceLine y={2} stroke="#3b82f6" strokeDasharray="3 3" />
                  <Line type="monotone" dataKey="temp" stroke="#4f46e5" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
              <span>Target: 2°C - 8°C</span>
              <span className="flex items-center gap-1 text-emerald-600 font-medium">
                <CheckCircle2 className="w-3 h-3" />
                In Range
              </span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-semibold text-slate-900 mb-4">Shipment Details</h3>
            <dl className="space-y-4 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Carrier</dt>
                <dd className="font-medium text-slate-900">Lufthansa Cargo</dd>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <dt className="text-slate-500">AWB Number</dt>
                <dd className="font-medium text-slate-900 font-mono">020-12345675</dd>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Packaging</dt>
                <dd className="font-medium text-slate-900">Envirotainer RAP e2</dd>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Contents</dt>
                <dd className="font-medium text-slate-900">Biologics Batch #B-992</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function TimelineItem({ status, time, location, completed, active }: any) {
  return (
    <div className="flex gap-4 relative">
      <div className={cn(
        "w-8 h-8 rounded-full flex items-center justify-center shrink-0 relative z-10 border-2",
        completed ? "bg-indigo-600 border-indigo-600 text-white" : 
        active ? "bg-white border-indigo-600 text-indigo-600" : "bg-white border-slate-200 text-slate-300"
      )}>
        {completed ? <CheckCircle2 className="w-4 h-4" /> : <div className={cn("w-2 h-2 rounded-full", active ? "bg-indigo-600 animate-pulse" : "bg-slate-200")} />}
      </div>
      <div className="pt-1">
        <h4 className={cn("text-sm font-semibold", active ? "text-indigo-600" : "text-slate-900")}>{status}</h4>
        <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
          <Clock className="w-3 h-3" />
          <span>{time}</span>
          <span className="mx-1">•</span>
          <MapPin className="w-3 h-3" />
          <span>{location}</span>
        </div>
      </div>
    </div>
  );
}

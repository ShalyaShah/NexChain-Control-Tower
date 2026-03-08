import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Package, ThermometerSnowflake, Truck, Clock, ShieldCheck } from 'lucide-react';

export function OrderCreation() {
  const [step, setStep] = useState(1);

  return (
    <motion.div 
      className="max-w-4xl mx-auto pb-12 space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Logistics Order Creation</h1>
        <p className="text-sm text-slate-500 mt-1">Create a new shipment request for approved procurement orders.</p>
      </div>

      {/* Progress Steps */}
      <div className="relative mb-8 pt-2">
        {/* Connecting lines */}
        <div className="absolute left-[15%] right-[15%] top-6 h-0.5 bg-slate-200 z-0">
          <div className="h-full bg-indigo-600 transition-all duration-300" style={{ width: `${(step - 1) * 50}%` }} />
        </div>
        
        <div className="flex items-center justify-between relative z-10">
          {[
            { num: 1, label: 'Origin & Dest' },
            { num: 2, label: 'Cargo Details' },
            { num: 3, label: 'Review & Submit' }
          ].map((s, i) => (
            <div key={s.num} className="flex flex-col items-center w-32">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ring-4 ring-slate-50 ${step >= s.num ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
                {s.num}
              </div>
              <span className={`text-xs mt-2 font-medium text-center ${step >= s.num ? 'text-indigo-900' : 'text-slate-500'}`}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <form className="p-6 space-y-6" onSubmit={(e) => { e.preventDefault(); if (step < 3) setStep(step + 1); }}>
          
          {step === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <h2 className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-4">Location Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    Pickup Location
                  </label>
                  <select className="w-full border-slate-200 rounded-lg py-2.5 px-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 border bg-white">
                    <option>Supplier A - Frankfurt, DE</option>
                    <option>Supplier B - Mumbai, IN</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    Destination
                  </label>
                  <select className="w-full border-slate-200 rounded-lg py-2.5 px-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 border bg-white">
                    <option>Basel Manufacturing Plant (CH)</option>
                    <option>New York Distribution Center (US)</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <h2 className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-4">Cargo & Requirements</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <ThermometerSnowflake className="w-4 h-4 text-slate-400" />
                    Temperature Requirement
                  </label>
                  <select className="w-full border-slate-200 rounded-lg py-2.5 px-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 border bg-white">
                    <option>2–8°C (Refrigerated)</option>
                    <option>-20°C (Frozen)</option>
                    <option>-70°C (Ultra-Low)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-400" />
                    Urgency Level
                  </label>
                  <select className="w-full border-slate-200 rounded-lg py-2.5 px-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 border bg-white">
                    <option>Standard (5-7 Days)</option>
                    <option>Expedited (2-3 Days)</option>
                    <option>Critical (Next Flight Out)</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <Package className="w-4 h-4 text-slate-400" />
                    Shipment Size
                  </label>
                  <input type="text" placeholder="e.g., 2 Pallets, 500kg" className="w-full border-slate-200 rounded-lg py-2.5 px-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 border bg-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-slate-400" />
                    Packaging Type
                  </label>
                  <select className="w-full border-slate-200 rounded-lg py-2.5 px-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 border bg-white">
                    <option>Active Container (Envirotainer)</option>
                    <option>Passive Packaging (Dry Ice)</option>
                    <option>Thermal Blankets</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Review Order Details</h2>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6">
                  <div>
                    <dt className="text-sm font-medium text-slate-500">Route</dt>
                    <dd className="mt-1 text-sm text-slate-900 font-medium">Frankfurt, DE → Basel, CH</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-slate-500">Temperature</dt>
                    <dd className="mt-1 text-sm text-slate-900 font-medium">2–8°C (Refrigerated)</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-slate-500">Urgency</dt>
                    <dd className="mt-1 text-sm text-slate-900 font-medium">Standard</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-slate-500">Packaging</dt>
                    <dd className="mt-1 text-sm text-slate-900 font-medium">Active Container</dd>
                  </div>
                </dl>
              </div>
              <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-lg flex items-start gap-3">
                <Truck className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                <p className="text-sm text-indigo-900">
                  Upon submission, the system will evaluate multimodal transport options and generate a route plan for approval.
                </p>
              </div>
            </motion.div>
          )}

          <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
            <button 
              type="button" 
              onClick={() => setStep(Math.max(1, step - 1))}
              className={`px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 ${step === 1 ? 'invisible' : ''}`}
            >
              Back
            </button>
            <button 
              type="submit" 
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200"
            >
              {step === 3 ? 'Submit Order' : 'Continue'}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}

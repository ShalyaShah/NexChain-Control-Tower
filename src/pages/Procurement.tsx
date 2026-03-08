import { useState } from 'react';
import { motion } from 'motion/react';
import { Box, Calendar, CheckCircle2, FlaskConical, MapPin, ThermometerSnowflake } from 'lucide-react';
import { cn } from '../components/Sidebar';

export function Procurement() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <motion.div 
      className="max-w-4xl mx-auto pb-12 space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Raw Material Procurement</h1>
        <p className="text-sm text-slate-500 mt-1">Request certified pharmaceutical raw materials with strict temperature controls.</p>
      </div>

      {submitted ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 text-center"
        >
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-emerald-900">Procurement Request Submitted</h2>
          <p className="text-emerald-700 mt-2 max-w-md mx-auto">
            Your request for API Raw Materials has been routed to approved suppliers. The system is verifying inventory and certification validity.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="mt-6 px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors"
          >
            Submit Another Request
          </button>
        </motion.div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-lg font-semibold text-slate-900">Procurement Request Form</h2>
          </div>
          
          <form className="p-6 space-y-6" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-slate-400" />
                  Material Type
                </label>
                <select className="w-full border-slate-200 rounded-lg py-2.5 px-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 border bg-white">
                  <option>Active Pharmaceutical Ingredient (API)</option>
                  <option>Excipients</option>
                  <option>Biologic Cell Lines</option>
                  <option>Packaging Materials</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Box className="w-4 h-4 text-slate-400" />
                  Quantity (kg/vials)
                </label>
                <input type="number" defaultValue={500} className="w-full border-slate-200 rounded-lg py-2.5 px-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 border bg-white" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-slate-400" />
                  Certification Requirements
                </label>
                <select className="w-full border-slate-200 rounded-lg py-2.5 px-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 border bg-white">
                  <option>GMP Certified (EU/FDA)</option>
                  <option>ISO 9001:2015</option>
                  <option>GDP Certified</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  Destination Facility
                </label>
                <select className="w-full border-slate-200 rounded-lg py-2.5 px-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 border bg-white">
                  <option>Basel Manufacturing Plant (CH)</option>
                  <option>New York Distribution Center (US)</option>
                  <option>Tokyo R&D Facility (JP)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  Delivery Deadline
                </label>
                <input type="date" className="w-full border-slate-200 rounded-lg py-2.5 px-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 border bg-white" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                  <ThermometerSnowflake className="w-4 h-4 text-slate-400" />
                  Required Storage Temperature
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['2–8°C', '-20°C', '-70°C'].map((temp) => (
                    <label key={temp} className="relative flex items-center justify-center p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50">
                      <input type="radio" name="temperature" value={temp} className="sr-only peer" defaultChecked={temp === '2–8°C'} />
                      <span className="text-sm font-medium text-slate-700 peer-checked:text-indigo-600">{temp}</span>
                      <div className="absolute inset-0 border-2 border-transparent peer-checked:border-indigo-600 rounded-lg pointer-events-none" />
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
              <button type="button" className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                Save Draft
              </button>
              <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200">
                Submit Request
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Supplier Inventory Check Simulation */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-900 mb-4">Automated Pre-checks</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span className="text-sm font-medium text-slate-700">Supplier Inventory Available</span>
            </div>
            <span className="text-xs text-slate-500">3 approved suppliers</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span className="text-sm font-medium text-slate-700">Certification Validity</span>
            </div>
            <span className="text-xs text-slate-500">GMP verified</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span className="text-sm font-medium text-slate-700">Expiry Constraints</span>
            </div>
            <span className="text-xs text-slate-500">&gt; 12 months remaining</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

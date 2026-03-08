import { motion } from 'motion/react';
import { FileText, ShieldCheck, Download, Search, Filter } from 'lucide-react';
import { cn } from '../components/Sidebar';

const documents = [
  { id: 'DOC-9921-A', type: 'Temperature Validation Log', shipment: 'SHP-10493', date: 'Oct 24, 2023', status: 'Verified', signed: true },
  { id: 'DOC-9921-B', type: 'Customs Declaration', shipment: 'SHP-10493', date: 'Oct 24, 2023', status: 'Pending', signed: false },
  { id: 'DOC-8842-A', type: 'GMP Certificate', shipment: 'SHP-10492', date: 'Oct 22, 2023', status: 'Verified', signed: true },
  { id: 'DOC-7751-C', type: 'Shipment Compliance Report', shipment: 'SHP-10490', date: 'Oct 20, 2023', status: 'Verified', signed: true },
];

export function Compliance() {
  return (
    <motion.div 
      className="max-w-6xl mx-auto pb-12 space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Compliance Document Center</h1>
          <p className="text-sm text-slate-500 mt-1">Manage 21 CFR Part 11 compliant e-signatures and regulatory documents.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            Batch Sign Documents
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search documents by ID or Shipment..." 
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>
          <button className="p-2 text-slate-500 hover:text-slate-700 border border-slate-200 rounded-lg bg-white">
            <Filter className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50/50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 font-medium">Document ID</th>
                <th className="px-6 py-3 font-medium">Type</th>
                <th className="px-6 py-3 font-medium">Shipment</th>
                <th className="px-6 py-3 font-medium">Date Generated</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {documents.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-slate-400" />
                    {doc.id}
                  </td>
                  <td className="px-6 py-4 text-slate-600">{doc.type}</td>
                  <td className="px-6 py-4 font-mono text-slate-500">{doc.shipment}</td>
                  <td className="px-6 py-4 text-slate-600">{doc.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      {doc.signed ? (
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3" /> Verified
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
                          Pending Signature
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-3">
                      {!doc.signed && (
                        <button className="text-indigo-600 hover:text-indigo-900 font-medium text-sm">Sign</button>
                      )}
                      <button className="text-slate-400 hover:text-slate-600">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

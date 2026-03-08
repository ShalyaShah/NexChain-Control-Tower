import { Box, LayoutDashboard, FileText, Settings, ShieldAlert, Truck, Users, FilePlus, Route, Map, Globe, ShieldCheck } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole?: string;
}

export function Sidebar({ activeTab, setActiveTab, userRole = 'client' }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Control Tower', icon: LayoutDashboard, roles: ['client'] },
    { id: 'operations-tower', label: 'Global Operations', icon: Globe, roles: ['internal'] },
    { id: 'procurement', label: 'Procurement', icon: Box, roles: ['client'] },
    { id: 'order-creation', label: 'Order Creation', icon: FilePlus, roles: ['client', 'internal'] },
    { id: 'route-planning', label: 'Route Planning', icon: Route, roles: ['client', 'internal'] },
    { id: 'shipment-tracking', label: 'Shipment Tracking', icon: Map, roles: ['client', 'internal'] },
    { id: 'compliance', label: 'Compliance', icon: ShieldCheck, roles: ['client', 'internal'] },
    { id: 'settings', label: 'Settings', icon: Settings, roles: ['client', 'internal'] },
  ];

  const filteredNavItems = navItems.filter(item => item.roles.includes(userRole));

  return (
    <div className="w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800">
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
            <Box className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-white tracking-tight">NexChain</span>
        </div>
      </div>

      <div className="p-4 flex-1">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">
          Navigation
        </div>
        <nav className="space-y-1">
          {filteredNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-indigo-500/10 text-indigo-400" 
                    : "hover:bg-slate-800 hover:text-white"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive ? "text-indigo-400" : "text-slate-400")} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
            <Users className="w-4 h-4 text-slate-300" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{userRole === 'internal' ? 'Global Logistics' : 'Acme Pharma'}</p>
            <p className="text-xs text-slate-500 truncate">{userRole === 'internal' ? 'Ops Admin' : 'Tenant ID: T-8492'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

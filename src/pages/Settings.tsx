import { useState } from 'react';
import { User, Building2, Bell, Shield, Globe, Moon, Save } from 'lucide-react';

export function Settings() {
  const [activeSection, setActiveSection] = useState('profile');

  const sections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'organization', label: 'Organization', icon: Building2 },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'preferences', label: 'Preferences', icon: Globe },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
          <p className="text-slate-500 text-sm mt-1">Manage your account and organization preferences.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium">
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Settings Sidebar */}
        <div className="w-full md:w-64 shrink-0">
          <nav className="space-y-1">
            {sections.map((section) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                  {section.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            {activeSection === 'profile' && (
              <div className="p-6 space-y-6">
                <h2 className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-4">Profile Information</h2>
                
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden">
                    <User className="w-8 h-8 text-slate-400" />
                  </div>
                  <div>
                    <button className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                      Change Avatar
                    </button>
                    <p className="text-xs text-slate-500 mt-2">JPG, GIF or PNG. Max size of 800K</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">First Name</label>
                    <input type="text" defaultValue="John" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Last Name</label>
                    <input type="text" defaultValue="Doe" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Email Address</label>
                    <input type="email" defaultValue="john.doe@acmepharma.com" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Phone Number</label>
                    <input type="tel" defaultValue="+1 (555) 123-4567" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'organization' && (
              <div className="p-6 space-y-6">
                <h2 className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-4">Organization Details</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Company Name</label>
                    <input type="text" defaultValue="Acme Pharma Corp" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Tenant ID</label>
                    <input type="text" defaultValue="T-8492" disabled className="w-full px-3 py-2 border border-slate-200 bg-slate-50 rounded-lg text-slate-500 text-sm cursor-not-allowed" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-slate-700">Headquarters Address</label>
                    <input type="text" defaultValue="123 Innovation Drive, Tech Park, CA 94043" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Industry</label>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm">
                      <option>Pharmaceuticals</option>
                      <option>Biotech</option>
                      <option>Medical Devices</option>
                      <option>Healthcare Logistics</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Tax ID / VAT</label>
                    <input type="text" defaultValue="US-123456789" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'notifications' && (
              <div className="p-6 space-y-6">
                <h2 className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-4">Notification Preferences</h2>
                
                <div className="space-y-4">
                  {[
                    { title: 'Shipment Updates', desc: 'Get notified when shipment status changes', email: true, push: true },
                    { title: 'Temperature Alerts', desc: 'Critical alerts for temperature excursions', email: true, push: true },
                    { title: 'Route Deviations', desc: 'Alerts when a vehicle deviates from planned route', email: true, push: false },
                    { title: 'Compliance Reports', desc: 'Weekly summary of compliance metrics', email: true, push: false },
                    { title: 'System Maintenance', desc: 'Notifications about scheduled downtime', email: true, push: false },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start justify-between py-3 border-b border-slate-100 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{item.title}</p>
                        <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" defaultChecked={item.email} className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                          <span className="text-xs text-slate-600">Email</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" defaultChecked={item.push} className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                          <span className="text-xs text-slate-600">Push</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'security' && (
              <div className="p-6 space-y-6">
                <h2 className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-4">Security Settings</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-medium text-slate-900 mb-2">Change Password</h3>
                    <div className="space-y-4 max-w-md">
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-slate-700">Current Password</label>
                        <input type="password" placeholder="••••••••" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-slate-700">New Password</label>
                        <input type="password" placeholder="••••••••" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-slate-700">Confirm New Password</label>
                        <input type="password" placeholder="••••••••" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                      </div>
                      <button className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                        Update Password
                      </button>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-slate-900">Two-Factor Authentication (2FA)</h3>
                        <p className="text-xs text-slate-500 mt-1">Add an extra layer of security to your account.</p>
                      </div>
                      <button className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-100 transition-colors">
                        Enable 2FA
                      </button>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-slate-900">Active Sessions</h3>
                        <p className="text-xs text-slate-500 mt-1">Manage devices currently logged into your account.</p>
                      </div>
                      <button className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                        Sign out all devices
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'preferences' && (
              <div className="p-6 space-y-6">
                <h2 className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-4">System Preferences</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Language</label>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm">
                      <option>English (US)</option>
                      <option>English (UK)</option>
                      <option>Spanish</option>
                      <option>French</option>
                      <option>German</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Timezone</label>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm">
                      <option>Pacific Time (PT)</option>
                      <option>Eastern Time (ET)</option>
                      <option>Coordinated Universal Time (UTC)</option>
                      <option>Central European Time (CET)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Date Format</label>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm">
                      <option>MM/DD/YYYY</option>
                      <option>DD/MM/YYYY</option>
                      <option>YYYY-MM-DD</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Temperature Unit</label>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm">
                      <option>Celsius (°C)</option>
                      <option>Fahrenheit (°F)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100">
                  <h3 className="text-sm font-medium text-slate-900 mb-4">Appearance</h3>
                  <div className="flex gap-4">
                    <button className="flex-1 p-4 border-2 border-indigo-600 rounded-xl bg-slate-50 flex flex-col items-center gap-2">
                      <div className="w-12 h-8 bg-white rounded shadow-sm border border-slate-200 flex overflow-hidden">
                        <div className="w-3 h-full bg-slate-100 border-r border-slate-200"></div>
                        <div className="flex-1 p-1"><div className="w-full h-1 bg-slate-200 rounded"></div></div>
                      </div>
                      <span className="text-sm font-medium text-slate-900">Light Mode</span>
                    </button>
                    <button className="flex-1 p-4 border border-slate-200 rounded-xl bg-white flex flex-col items-center gap-2 hover:bg-slate-50 transition-colors">
                      <div className="w-12 h-8 bg-slate-900 rounded shadow-sm border border-slate-800 flex overflow-hidden">
                        <div className="w-3 h-full bg-slate-800 border-r border-slate-700"></div>
                        <div className="flex-1 p-1"><div className="w-full h-1 bg-slate-700 rounded"></div></div>
                      </div>
                      <span className="text-sm font-medium text-slate-600">Dark Mode</span>
                    </button>
                    <button className="flex-1 p-4 border border-slate-200 rounded-xl bg-white flex flex-col items-center gap-2 hover:bg-slate-50 transition-colors">
                      <div className="w-12 h-8 bg-gradient-to-r from-slate-100 to-slate-900 rounded shadow-sm border border-slate-300 flex overflow-hidden">
                        <div className="w-3 h-full bg-slate-800 border-r border-slate-700"></div>
                        <div className="flex-1 p-1"><div className="w-full h-1 bg-slate-200 rounded"></div></div>
                      </div>
                      <span className="text-sm font-medium text-slate-600">System</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { LogOut, Menu, X, GraduationCap, Briefcase, Users, LayoutDashboard, FileText, Building2, BarChart3, Award, Calendar, Inbox, Settings, ShieldCheck } from 'lucide-react';

type NavItem = { id: string; label: string; icon: any; badge?: string };

const navByRole: Record<string, NavItem[]> = {
  student: [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'jobs', label: 'Jobs', icon: Briefcase, badge: '124' },
    { id: 'applications', label: 'Applications', icon: FileText, badge: '4' },
    { id: 'interviews', label: 'Interviews', icon: Calendar, badge: '2' },
    { id: 'resume', label: 'Resume & Skills', icon: Award },
    { id: 'alumni', label: 'Alumni Connect', icon: Users },
  ],
  tpo: [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'drives', label: 'Placement Drives', icon: Building2, badge: '7' },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'companies', label: 'Companies', icon: Briefcase },
    { id: 'approvals', label: 'Approvals', icon: ShieldCheck, badge: '18' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'inbox', label: 'Inbox', icon: Inbox, badge: '2' },
  ],
  hod: [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'performance', label: 'Student Performance', icon: BarChart3 },
    { id: 'at-risk', label: 'At-Risk Students', icon: Users, badge: '13' },
    { id: 'approvals', label: 'Approvals', icon: ShieldCheck, badge: '3' },
    { id: 'faculty', label: 'Faculty Mentors', icon: GraduationCap },
    { id: 'circulars', label: 'Circulars', icon: FileText },
  ],
};

export default function LinksiLayout({ children, active, onChange }: { children: React.ReactNode; active: string; onChange: (id: string) => void }) {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const role = user?.role || 'student';
  const nav = navByRole[role] || navByRole['student'];

  const roleMeta = {
    student: { label: 'Student Portal', color: '#6B1029', accent: '#C9A227' },
    tpo: { label: 'TPO Command Center', color: '#6B1029', accent: '#C9A227' },
    hod: { label: 'HOD Executive Suite', color: '#6B1029', accent: '#C9A227' },
  }[role] || { label: 'Linksi', color: '#6B1029', accent: '#C9A227' };

  return (
    <div className="min-h-screen bg-[#FBF6F1] w-full overflow-x-hidden flex flex-col">
      {/* Top Header */}
      <header className="h-[64px] bg-white border-b-[1.5px] border-[#E7D2C0] sticky top-0 z-[50] w-full box-border">
        <div className="h-full w-full max-w-[1600px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 box-border">
          <div className="flex items-center gap-3 min-w-0">
            <button className="lg:hidden p-2 rounded-lg border border-[#E7D2C0]" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={18}/> : <Menu size={18}/>}
            </button>
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-[10px] bg-[#6B1029] flex items-center justify-center text-white font-bold font-['Libre_Baskerville'] text-[18px] shrink-0">L</div>
              <div className="min-w-0 hidden sm:block">
                <div className="font-['Libre_Baskerville'] font-bold text-[17px] leading-none text-[#2D1A1E] tracking-tight">Linksi</div>
                <div className="text-[11px] font-semibold tracking-[0.14em] text-[#6B1029]/70 uppercase mt-[2px]">WHERE EXPERTISE MEETS CONNECTIVITY</div>
              </div>
              <div className="hidden md:flex items-center gap-2 ml-4 pl-4 border-l border-[#E7D2C0]">
                <Badge variant="heritage">{role.toUpperCase()}</Badge>
                <span className="text-[13px] font-medium text-[#6B4C4A]">{roleMeta.label}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden md:flex items-center gap-3 pl-3">
              <img src={user?.avatar || 'https://i.pravatar.cc/150'} className="w-9 h-9 rounded-full border-2 border-[#E7D2C0] object-cover" alt="avatar" />
              <div className="text-left leading-tight">
                <div className="text-[13.5px] font-bold text-[#2D1A1E]">{user?.name}</div>
                <div className="text-[11px] text-[#8B6B60]">{user?.department || user?.designation}</div>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={logout} leftIcon={<LogOut size={14}/>}>Logout</Button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 w-full max-w-[1600px] mx-auto box-border">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex w-[260px] shrink-0 flex-col gap-4 p-4 sticky top-[64px] h-[calc(100vh-64px)] overflow-y-auto box-border">
          <div className="bg-white border border-[#E7D2C0] rounded-[14px] p-4">
            <div className="flex items-center gap-3 mb-4">
              <img src={user?.avatar} className="w-10 h-10 rounded-full border border-[#E7D2C0]" />
              <div className="min-w-0">
                <div className="font-bold text-[14px] truncate">{user?.name}</div>
                <div className="text-[11px] text-[#8B6B60] truncate">{user?.email}</div>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="flex-1 bg-[#FBF6F1] border border-[#E7D2C0] rounded-[10px] p-2 text-center">
                <div className="text-[16px] font-bold text-[#6B1029]">{role === 'student' ? '8.7' : role === 'tpo' ? '74%' : '89%'}</div>
                <div className="text-[10px] uppercase tracking-wide text-[#8B6B60]">{role==='student'?'CGPA': 'Placed'}</div>
              </div>
              <div className="flex-1 bg-[#FDF6DF] border border-[#E7D39A] rounded-[10px] p-2 text-center">
                <div className="text-[16px] font-bold text-[#7A5F10]">{role==='student'?'82%' : role==='tpo'?'56' : '12'}</div>
                <div className="text-[10px] uppercase tracking-wide text-[#8A6B25]">{role==='student'?'Resume': role==='tpo'?'Companies': 'Faculty'}</div>
              </div>
            </div>
          </div>

          <nav className="bg-white border border-[#E7D2C0] rounded-[14px] p-2 flex flex-col gap-1">
            {nav.map(item => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onChange(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-[10px] rounded-[10px] text-[13.5px] font-medium transition-all text-left box-border
                    ${isActive ? 'bg-[#6B1029] text-white shadow-[0_4px_12px_rgba(107,16,41,0.18)]' : 'text-[#5A3A3A] hover:bg-[#FBF6F1] hover:text-[#6B1029]'}
                  `}
                >
                  <Icon size={18} className={`shrink-0 ${isActive ? 'text-white' : 'text-[#A68A7E]'}`} />
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.badge && (
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${isActive ? 'bg-[#C9A227] text-[#2D1A1E]' : 'bg-[#FDF6DF] text-[#7A5F10] border border-[#E7D2C0]'}`}>{item.badge}</span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="bg-gradient-to-br from-[#6B1029] to-[#8B1A3A] rounded-[14px] p-4 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#C9A227]/20 rounded-full blur-[18px]" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-full bg-[#C9A227] flex items-center justify-center text-[#2D1A1E] font-bold text-[13px]">!</div>
                <span className="font-['Libre_Baskerville'] font-bold">Prototype Mode</span>
              </div>
              <p className="text-[12px] leading-snug text-[#F9E7E9]">You are viewing static prototype data. All actions are simulated locally. LinkedIn DB ready for integration.</p>
              <div className="mt-3 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse" />
                <span className="text-[11px] tracking-wide">LOCAL DB • STATIC DATA</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-[60] flex">
            <div className="flex-1 bg-black/30 backdrop-blur-[2px]" onClick={() => setMobileOpen(false)} />
            <div className="w-[300px] bg-[#FBF6F1] border-l border-[#E7D2C0] h-full overflow-y-auto p-4 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-[8px] bg-[#6B1029] text-white flex items-center justify-center font-bold">L</div>
                  <span className="font-['Libre_Baskerville'] font-bold">Linksi</span>
                </div>
                <button onClick={() => setMobileOpen(false)} className="p-2 border border-[#E7D2C0] bg-white rounded-lg"><X size={16}/></button>
              </div>
              {nav.map(item => {
                const Icon = item.icon;
                const isActive = active === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => { onChange(item.id); setMobileOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-[10px] font-medium text-left
                      ${isActive ? 'bg-[#6B1029] text-white' : 'bg-white border border-[#E7D2C0] text-[#5A3A3A]'}
                    `}
                  >
                    <Icon size={18}/>
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 min-w-0 w-full p-4 sm:p-6 lg:p-7 box-border">
          <div className="w-full max-w-full">
            {children}
          </div>
        </main>
      </div>

      {/* Bottom Navigation for mobile - secondary */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t-[1.5px] border-[#E7D2C0] z-40 flex items-center justify-around px-2 py-2 gap-1 overflow-x-auto">
        {nav.slice(0,5).map(item => {
          const Icon = item.icon;
          const isActive = active===item.id;
          return (
            <button key={item.id} onClick={() => onChange(item.id)} className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-[10px] min-w-[60px] ${isActive ? 'bg-[#6B1029] text-white' : 'text-[#8B6B60]'}`}>
              <Icon size={18}/>
              <span className="text-[10px] font-semibold tracking-wide">{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

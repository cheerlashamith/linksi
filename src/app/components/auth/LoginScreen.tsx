import React, { useState } from 'react';
import { useAuth, UserRole } from '../../contexts/AuthContext';
import { Button } from '../ui/button';
import { Input, Label } from '../ui/input';
import { Card } from '../ui/card';
import { GraduationCap, Briefcase, Users, LogIn, ShieldCheck } from 'lucide-react';

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const roles: { id: UserRole; label: string; desc: string; icon: any; email: string; pass: string; color: string }[] = [
    { id: 'student', label: 'Student', desc: 'Jobs, Applications, Resume', icon: GraduationCap, email: 'student@linksi.edu', pass: 'student123', color: '#6B1029' },
    { id: 'tpo', label: 'TPO Officer', desc: 'Drives, Students, Companies', icon: Briefcase, email: 'tpo@linksi.edu', pass: 'tpo123', color: '#6B1029' },
    { id: 'hod', label: 'HOD', desc: 'Executive, Performance, Mentors', icon: Users, email: 'hod@linksi.edu', pass: 'hod123', color: '#6B1029' },
  ];

  const handleLogin = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setError('');
    setLoading(true);
    const success = await login(email, password, role);
    if (!success) setError('Invalid credentials. Use demo buttons or select role and try generic password like 123.');
    setLoading(false);
  };

  const quickLogin = (r: UserRole, em: string, pw: string) => {
    setRole(r);
    setEmail(em);
    setPassword(pw);
    setTimeout(async () => {
      setLoading(true);
      await login(em, pw, r);
      setLoading(false);
    }, 100);
  };

  return (
    <div className="min-h-screen w-full bg-[#FBF6F1] flex items-center justify-center p-4 box-border">
      <div className="w-full max-w-[1080px] grid lg:grid-cols-[1.1fr_0.9fr] gap-6 items-stretch">
        
        {/* Left Brand */}
        <div className="bg-gradient-to-br from-[#6B1029] via-[#7A1230] to-[#3D0A18] rounded-[22px] p-7 sm:p-10 text-white relative overflow-hidden flex flex-col justify-between min-h-[420px] lg:min-h-auto box-border">
          <div className="absolute top-[-40px] right-[-40px] w-[280px] h-[280px] bg-[#C9A227]/20 rounded-full blur-[30px]" />
          <div className="absolute bottom-[-60px] left-[-20px] w-[240px] h-[240px] bg-white/5 rounded-full blur-[25px]" />
          <div className="relative">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-[12px] bg-white text-[#6B1029] flex items-center justify-center font-['Libre_Baskerville'] font-bold text-[22px]">L</div>
              <div>
                <div className="font-['Libre_Baskerville'] font-bold text-[20px] tracking-tight">Linksi</div>
                <div className="text-[10px] tracking-[0.18em] uppercase text-[#F9DDBB] font-semibold">WHERE EXPERTISE MEETS CONNECTIVITY</div>
              </div>
            </div>

            <div className="mt-10">
              <h1 className="font-['Libre_Baskerville'] text-[32px] sm:text-[42px] font-bold leading-[0.95] tracking-tight">
                Empower <br/>
                <span className="text-[#C9A227]">Placements</span><br/>
                With Heritage.
              </h1>
              <p className="text-[14px] leading-snug text-[#F9DDBB] mt-4 max-w-[36ch]">A unified platform connecting students, TPO, and HODs. Styled with heritage maroon, gold accents, and Libre typography — fully rebuilt for prototype excellence.</p>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-10">
              {[
                { k: '3', l: 'Dashboards' },
                { k: '100%', l: 'Static Data' },
                { k: '24/7', l: 'Prototype Ready' },
              ].map(i=>(
                <div key={i.k} className="bg-white/10 border border-white/15 backdrop-blur rounded-[12px] p-3 text-center">
                  <div className="text-[20px] font-bold leading-none">{i.k}</div>
                  <div className="text-[10px] uppercase tracking-wide mt-1 text-[#F9DDBB]">{i.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-10 space-y-3">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-[#F9DDBB]">
              <ShieldCheck size={14}/> Secure • Heritage Design • Box-Sizing Fixed
            </div>
            <div className="bg-white/10 border border-white/15 rounded-[12px] p-3 backdrop-blur">
              <div className="text-[12px] font-bold">Color System</div>
              <div className="flex gap-2 mt-2">
                <span className="w-6 h-6 rounded-full bg-[#6B1029] border-2 border-white/20" title="#6B1029 Heritage Maroon"/>
                <span className="w-6 h-6 rounded-full bg-[#C9A227] border-2 border-white/20" title="#C9A227 Gold"/>
                <span className="w-6 h-6 rounded-full bg-[#FBF6F1] border-2 border-white/20" title="#FBF6F1 Cream"/>
                <span className="w-6 h-6 rounded-full bg-[#E7D2C0] border-2 border-white/20" title="#E7D2C0 Warm Border"/>
              </div>
              <div className="text-[10px] text-[#F9DDBB] mt-2">Libre Baskerville + Libre Franklin • Prototype Mode</div>
            </div>
          </div>
        </div>

        {/* Right Login */}
        <Card padding="lg" className="flex flex-col justify-center shadow-[0_16px_40px_rgba(107,16,41,0.12)]">
          <div className="mb-6">
            <h2 className="font-['Libre_Baskerville'] text-[24px] font-bold">Sign in to Linksi</h2>
            <p className="text-[13px] text-[#8B6B60] mt-1">Select role to continue • All static prototype data</p>
          </div>

          {/* Role Selector */}
          <div className="grid grid-cols-3 gap-2 mb-5">
            {roles.map(r=>{
              const I = r.icon;
              const active = role===r.id;
              return (
                <button
                  key={r.id}
                  onClick={()=>setRole(r.id)}
                  className={`p-3 rounded-[12px] border-[1.5px] text-left transition-all box-border
                    ${active ? 'bg-[#6B1029] text-white border-[#6B1029] shadow-[0_6px_16px_rgba(107,16,41,0.18)]' : 'bg-white border-[#E7D2C0] text-[#5A3A3A] hover:border-[#6B1029]/40'}
                  `}
                >
                  <I size={20} className={`${active?'text-[#C9A227]':'text-[#6B1029]'}`}/>
                  <div className="font-bold text-[13px] mt-2 leading-none">{r.label}</div>
                  <div className={`text-[10px] mt-1 leading-tight ${active?'text-[#F9DDBB]':'text-[#8B6B60]'}`}>{r.desc}</div>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input type="email" placeholder="your email or use demo" value={email} onChange={e=>setEmail(e.target.value)} required />
            </div>
            <div className="space-y-1.5">
              <Label>Password</Label>
              <Input type="password" placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)} required />
            </div>
            {error && <div className="bg-[#FDE8EA] border border-[#F0A8B0] text-[#7A1E2E] text-[12px] p-2.5 rounded-[10px]">{error}</div>}

            <Button type="submit" variant="heritage" size="lg" className="w-full" loading={loading} leftIcon={<LogIn size={16}/>}>
              Sign In as {role.toUpperCase()}
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="flex-1 h-[1px] bg-[#E7D2C0]" />
            <span className="text-[11px] font-semibold uppercase tracking-wide text-[#8B6B60]">Quick Demo Access</span>
            <div className="flex-1 h-[1px] bg-[#E7D2C0]" />
          </div>

          <div className="space-y-2">
            {roles.map(r=>(
              <button key={r.id} onClick={()=>quickLogin(r.id, r.email, r.pass)} className="w-full flex items-center justify-between gap-3 p-3 rounded-[12px] border border-[#E7D2C0] bg-[#FBF6F1]/60 hover:bg-white hover:border-[#6B1029] transition-all text-left group box-border">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-[9px] bg-[#6B1029] text-white flex items-center justify-center font-bold text-[12px] group-hover:bg-[#C9A227] group-hover:text-[#2D1A1E] transition-colors shrink-0">{r.label[0]}</div>
                  <div className="min-w-0">
                    <div className="font-bold text-[13px]">{r.label} Demo</div>
                    <div className="text-[11px] text-[#8B6B60] truncate">{r.email} / {r.pass}</div>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-[#6B1029] group-hover:translate-x-0.5 transition-transform shrink-0">Login →</span>
              </button>
            ))}
          </div>

          <div className="mt-6 p-3 bg-[#FDF6DF] border border-[#E7D39A] rounded-[12px]">
            <div className="text-[11px] font-bold uppercase tracking-wide text-[#7A5F10]">Prototype Notes</div>
            <div className="text-[11px] text-[#8A6B25] mt-1 leading-snug">All 3 dashboards (HOD/TPO/Student) work with static data. CSS box-size bugs fixed, heritage palette #6B1029 #C9A227 #FBF6F1 #E7D2C0 applied, Libre Baskerville used throughout. Unused files removed. LinkedIn DB integration slot ready.</div>
          </div>
        </Card>
      </div>
    </div>
  );
}

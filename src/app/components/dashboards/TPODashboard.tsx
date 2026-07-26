import React, { useState } from 'react';
import { Card, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { tpoStatic } from '../../data/staticData';
import { Building2, Users, TrendingUp, Calendar, CheckCircle, Clock, AlertTriangle, BarChart3, Briefcase, Mail, Search, Filter, MoreVertical, Eye } from 'lucide-react';

type Tab = 'overview'|'drives'|'students'|'companies'|'approvals'|'analytics'|'inbox';

export default function TPODashboard({ activeTab, onTabChange }: { activeTab: string; onTabChange: (s:string)=>void }) {
  const d = tpoStatic;
  const tab = (activeTab as Tab) || 'overview';
  const [driveFilter, setDriveFilter] = useState('All');

  return (
    <div className="space-y-5 pb-20 lg:pb-0 max-w-full">

      {/* Hero */}
      <div className="bg-white border-[1.5px] border-[#E7D2C0] rounded-[18px] p-5 sm:p-6 flex flex-col lg:flex-row justify-between gap-4 box-border">
        <div className="min-w-0">
          <h1 className="font-['Libre_Baskerville'] text-[22px] sm:text-[26px] font-bold tracking-tight">TPO Command Center</h1>
          <p className="text-[13px] text-[#8B6B60] mt-1">Manage drives, students, companies and approvals • Real-time prototype data</p>
          <div className="flex flex-wrap gap-2 mt-3">
            <span className="inline-flex items-center gap-1.5 bg-[#FBEAF0] border border-[#E7B0C0] text-[#6B1029] px-3 py-1 rounded-full text-[11px] font-bold"><span className="w-2 h-2 bg-[#2F7A4A] rounded-full animate-pulse"/>LIVE</span>
            <span className="bg-[#FBF6F1] border border-[#E7D2C0] px-3 py-1 rounded-full text-[11px] font-medium">Academic Year 2025-26</span>
            <span className="bg-[#FDF6DF] border border-[#E7D39A] text-[#7A5F10] px-3 py-1 rounded-full text-[11px] font-bold">{d.overview.pendingApprovals} Pending Approvals</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 lg:gap-3 shrink-0 w-full lg:w-auto">
          {[
            { label: 'Total Students', value: d.overview.totalStudents, sub: `${d.overview.placed} placed` },
            { label: 'Placement %', value: `${d.overview.placementRate}%`, sub: `Avg ${d.overview.avgPackage}` },
            { label: 'Active Drives', value: d.overview.activeCompanies, sub: `${d.overview.upcomingDrives} upcoming` },
          ].map(card => (
            <div key={card.label} className="bg-[#FBF6F1] border border-[#E7D2C0] rounded-[12px] p-3 text-center">
              <div className="text-[20px] font-bold text-[#6B1029] leading-none">{card.value}</div>
              <div className="text-[10px] font-bold uppercase tracking-wide text-[#6B1029]/70 mt-1">{card.label}</div>
              <div className="text-[11px] text-[#8B6B60] mt-1">{card.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {tab === 'overview' && (
        <div className="space-y-5 animate-fadeUp">
          {/* Stats Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { icon: Users, label: 'Students Registered', val: d.overview.totalStudents, trend: '+12 this week', color: 'heritage' as const },
              { icon: CheckCircle, label: 'Placed', val: d.overview.placed, trend: `${d.overview.placementRate}% rate`, color: 'success' as const },
              { icon: Building2, label: 'Companies', val: d.overview.activeCompanies, trend: '12 Dream Tier', color: 'gold' as const },
              { icon: Briefcase, label: 'Highest Package', val: d.overview.highestPackage, trend: 'Google • 32 LPA', color: 'neutral' as const },
            ].map(c => (
              <Card key={c.label} padding="md">
                <div className="flex justify-between items-start gap-2">
                  <div className={`w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0 ${c.color==='heritage'?'bg-[#FBEAF0] text-[#6B1029]': c.color==='success'?'bg-[#E4F2E8] text-[#2F5A3D]': c.color==='gold'?'bg-[#FDF6DF] text-[#7A5F10]':'bg-[#FBF6F1] text-[#8B6B60]'}`}>
                    <c.icon size={18}/>
                  </div>
                  <Badge variant={c.color==='heritage'?'heritage': c.color==='success'?'success': c.color==='gold'?'gold':'neutral'}>{c.trend}</Badge>
                </div>
                <div className="mt-3">
                  <div className="text-[22px] font-bold leading-none">{c.val}</div>
                  <div className="text-[11px] uppercase tracking-wide font-semibold text-[#8B6B60] mt-1">{c.label}</div>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-4">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Active Drives</CardTitle>
                <Button size="sm" variant="ghost" onClick={()=>onTabChange('drives')}>View All</Button>
              </CardHeader>
              <div className="overflow-x-auto -mx-1">
                <table className="w-full min-w-[560px] text-[12px]">
                  <thead>
                    <tr className="text-[11px] uppercase tracking-wide text-[#8B6B60] border-b border-[#E7D2C0]">
                      <th className="text-left py-2 px-2 font-semibold">Company</th>
                      <th className="text-left py-2 px-2 font-semibold">Role • CTC</th>
                      <th className="text-left py-2 px-2 font-semibold">Eligible / Applied</th>
                      <th className="text-left py-2 px-2 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.drives.map(dr => (
                      <tr key={dr.id} className="border-b border-[#F5EDE4] last:border-0 hover:bg-[#FBF6F1]/70">
                        <td className="py-3 px-2">
                          <div className="font-bold text-[13px] flex items-center gap-2"><span className="w-6 h-6 rounded-full bg-[#6B1029] text-white flex items-center justify-center text-[10px]">{dr.company[0]}</span>{dr.company}</div>
                          <div className="text-[11px] text-[#8B6B60]">{dr.type} • {dr.date}</div>
                        </td>
                        <td className="py-3 px-2"><div className="font-semibold">{dr.role}</div><div className="text-[#6B1029]">{dr.ctc}</div></td>
                        <td className="py-3 px-2"><span className="font-semibold">{dr.eligible}</span><span className="text-[#8B6B60]"> / {dr.applied}</span><div className="w-full h-1 bg-[#E7D2C0] rounded-full mt-1 max-w-[80px]"><div className="h-full bg-[#6B1029] rounded-full" style={{width:`${(dr.applied/dr.eligible)*100}%`}}/></div></td>
                        <td className="py-3 px-2"><Badge variant={dr.status==='Ongoing'?'gold':dr.status==='Interview'?'info':'neutral'}>{dr.status}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            <div className="space-y-4">
              <Card>
                <CardHeader><CardTitle>Pending Approvals</CardTitle><Badge variant="danger">{d.approvals.length}</Badge></CardHeader>
                <div className="space-y-2.5">
                  {d.approvals.map(ap=>(
                    <div key={ap.id} className="border border-[#E7D2C0] rounded-[10px] p-2.5 bg-[#FBF6F1]/40">
                      <div className="flex justify-between gap-2">
                        <div className="font-semibold text-[12px] truncate">{ap.type}</div>
                        <Badge variant={ap.priority==='High'?'danger':ap.priority==='Medium'?'warning':'neutral'}>{ap.priority}</Badge>
                      </div>
                      <div className="text-[11px] text-[#6B4C4A] mt-1 truncate">{ap.student || ap.company} • {ap.company || ap.role} • {ap.date}</div>
                      <div className="grid grid-cols-2 gap-1.5 mt-2">
                        <Button variant="ghost" size="sm" className="h-7 text-[11px]">Reject</Button>
                        <Button variant="heritage" size="sm" className="h-7 text-[11px]">Approve</Button>
                      </div>
                    </div>
                  ))}
                  <Button variant="ghost" size="sm" className="w-full" onClick={()=>onTabChange('approvals')}>View All Queue</Button>
                </div>
              </Card>

              <Card>
                <CardHeader><CardTitle>Branch Placement</CardTitle><Badge variant="heritage">Live</Badge></CardHeader>
                <div className="space-y-2.5">
                  {d.analytics.branchWise.map(b=>(
                    <div key={b.branch} className="flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between text-[11px] font-semibold"><span>{b.branch}</span><span>{b.rate}% • {b.avg}</span></div>
                        <div className="h-1.5 bg-[#FBF6F1] border border-[#E7D2C0] rounded-full overflow-hidden mt-1"><div className="h-full bg-[#6B1029]" style={{width:`${b.rate}%`}}/></div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      )}

      {tab === 'drives' && (
        <div className="space-y-4 animate-fadeUp">
          <div className="flex flex-col sm:flex-row justify-between gap-3">
            <h2 className="font-['Libre_Baskerville'] text-[20px] font-bold">Placement Drives</h2>
            <div className="flex gap-2">
              {['All','Dream','Regular','Mass'].map(f=>(
                <button key={f} onClick={()=>setDriveFilter(f)} className={`px-3 py-1.5 rounded-full text-[12px] font-semibold border ${driveFilter===f?'bg-[#6B1029] text-white border-[#6B1029]':'bg-white border-[#E7D2C0] text-[#6B4C4A]'}`}>{f}</button>
              ))}
            </div>
          </div>
          <div className="grid gap-3">
            {d.drives.filter(dr=>driveFilter==='All' || dr.type===driveFilter).map(dr=>(
              <Card key={dr.id} className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-[12px] bg-[#6B1029] text-white flex items-center justify-center font-bold text-[14px] shrink-0">{dr.company[0]}</div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap"><span className="font-bold text-[14px]">{dr.company}</span><Badge variant={dr.type==='Dream'?'gold':dr.type==='Mass'?'neutral':'heritage'}>{dr.type}</Badge><Badge variant="info">{dr.status}</Badge></div>
                    <div className="text-[13px] text-[#6B1029] font-semibold mt-0.5">{dr.role} • {dr.ctc}</div>
                    <div className="text-[11px] text-[#8B6B60] mt-1 flex gap-3 flex-wrap"><span><Calendar size={11} className="inline mr-1"/>{dr.date}</span><span>Eligible {dr.eligible}</span><span>Applied {dr.applied}</span><span>Shortlisted {dr.shortlisted}</span></div>
                  </div>
                </div>
                <div className="flex gap-2 shrink-0 w-full lg:w-auto">
                  <Button variant="ghost" size="sm" className="flex-1 lg:flex-none"><Eye size={14}/> Manage</Button>
                  <Button variant="heritage" size="sm" className="flex-1 lg:flex-none">View Applicants</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {tab === 'students' && (
        <div className="space-y-4 animate-fadeUp">
          <div className="flex justify-between gap-3 flex-wrap">
            <h2 className="font-['Libre_Baskerville'] text-[20px] font-bold">Students Management</h2>
            <div className="flex gap-2">
              <div className="relative"><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A68A7E]"/><input placeholder="Search by name, roll..." className="h-9 pl-9 pr-3 rounded-[10px] border border-[#E7D2C0] bg-white text-[13px] w-[220px]"/></div>
              <Button variant="gold" size="sm"><Filter size={14}/>Filters</Button>
            </div>
          </div>
          <Card padding="none" className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-[12px]">
                <thead className="bg-[#FBF6F1] border-b border-[#E7D2C0] text-[11px] uppercase tracking-wide text-[#8B6B60]">
                  <tr><th className="text-left py-3 px-4">Student</th><th className="text-left py-3 px-4">Branch • CGPA</th><th className="text-left py-3 px-4">Skills</th><th className="text-left py-3 px-4">Status</th><th className="text-left py-3 px-4">Action</th></tr>
                </thead>
                <tbody>
                  {d.students.map(st=>(
                    <tr key={st.id} className="border-b border-[#F5EDE4] last:border-0 hover:bg-[#FBF6F1]/50">
                      <td className="py-3 px-4"><div className="font-bold text-[13px]">{st.name}</div><div className="text-[11px] text-[#8B6B60]">{st.roll}</div></td>
                      <td className="py-3 px-4"><div className="font-semibold">{st.branch}</div><div className="text-[#6B1029]">{st.cgpa} CGPA</div></td>
                      <td className="py-3 px-4 text-[#6B4C4A]">{st.skills}</td>
                      <td className="py-3 px-4"><Badge variant={st.offers>0?'success':'warning'}>{st.status}</Badge></td>
                      <td className="py-3 px-4"><Button variant="ghost" size="sm" className="h-7"><MoreVertical size={14}/></Button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {tab === 'companies' && (
        <div className="space-y-4 animate-fadeUp">
          <h2 className="font-['Libre_Baskerville'] text-[20px] font-bold">Companies</h2>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {d.companies.map(cp=>(
              <Card key={cp.id} hover padding="lg">
                <div className="flex justify-between gap-2">
                  <div className="flex gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-[11px] bg-[#FBF6F1] border border-[#E7D2C0] flex items-center justify-center font-bold text-[#6B1029] shrink-0">{cp.logo}</div>
                    <div className="min-w-0"><div className="font-bold text-[14px] truncate">{cp.name}</div><div className="text-[11px] text-[#8B6B60]">{cp.industry} • Tier {cp.tier}</div></div>
                  </div>
                  <Badge variant={cp.status==='Active'?'success':cp.status==='Scheduled'?'gold':'neutral'}>{cp.status}</Badge>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                  <div className="bg-[#FBF6F1] border border-[#E7D2C0] rounded-[10px] p-2"><div className="font-bold">{cp.visits}</div><div className="text-[10px] text-[#8B6B60]">Visits</div></div>
                  <div className="bg-[#FDF6DF] border border-[#E7D39A] rounded-[10px] p-2"><div className="font-bold">{cp.hires}</div><div className="text-[10px] text-[#8B6B60]">Hires</div></div>
                  <div className="bg-[#FBEAF0] border border-[#E7B0C0] rounded-[10px] p-2"><div className="font-bold">4.8★</div><div className="text-[10px] text-[#8B6B60]">Rating</div></div>
                </div>
                <Button variant="heritage" size="sm" className="w-full mt-4">View Details</Button>
              </Card>
            ))}
          </div>
        </div>
      )}

      {tab === 'approvals' && (
        <div className="space-y-4 animate-fadeUp">
          <h2 className="font-['Libre_Baskerville'] text-[20px] font-bold">Approval Queue</h2>
          <div className="grid gap-3">
            {d.approvals.map(ap=>(
              <Card key={ap.id} className="flex flex-col sm:flex-row gap-3 justify-between">
                <div className="min-w-0">
                  <div className="flex gap-2 items-center flex-wrap"><span className="font-bold text-[13px]">{ap.type}</span><Badge variant={ap.priority==='High'?'danger':'warning'}>{ap.priority}</Badge><span className="text-[11px] text-[#8B6B60]">{ap.date}</span></div>
                  <div className="text-[12px] text-[#6B4C4A] mt-1">{ap.student || ap.company} requesting {ap.company || ap.role}</div>
                </div>
                <div className="flex gap-2 shrink-0 w-full sm:w-auto">
                  <Button variant="ghost" size="sm" className="flex-1 sm:flex-none">Review</Button>
                  <Button variant="heritage" size="sm" className="flex-1 sm:flex-none">Approve</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {tab === 'analytics' && (
        <div className="space-y-4 animate-fadeUp">
          <h2 className="font-['Libre_Baskerville'] text-[20px] font-bold">Placement Analytics</h2>
          <div className="grid lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader><CardTitle>Monthly Placements</CardTitle><Badge variant="heritage">Trend Up 18%</Badge></CardHeader>
              <div className="space-y-3">
                {d.analytics.monthlyPlacements.map(m=>(
                  <div key={m.month} className="flex items-center gap-3">
                    <div className="w-10 text-[12px] font-semibold">{m.month}</div>
                    <div className="flex-1 h-2 bg-[#FBF6F1] border border-[#E7D2C0] rounded-full overflow-hidden"><div className="h-full bg-[#6B1029]" style={{width:`${(m.placed/250)*100}%`}}/></div>
                    <div className="w-10 text-[12px] font-bold text-right">{m.placed}</div>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <CardHeader><CardTitle>Branch Performance</CardTitle><Badge variant="gold">Top CSE 89%</Badge></CardHeader>
              <div className="grid grid-cols-2 gap-3">
                {d.analytics.branchWise.map(b=>(
                  <div key={b.branch} className="bg-[#FBF6F1] border border-[#E7D2C0] rounded-[12px] p-3">
                    <div className="font-bold text-[14px]">{b.branch}</div>
                    <div className="text-[20px] font-bold text-[#6B1029] mt-1">{b.rate}%</div>
                    <div className="text-[11px] text-[#8B6B60]">Avg {b.avg}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {tab === 'inbox' && (
        <div className="space-y-4 animate-fadeUp">
          <h2 className="font-['Libre_Baskerville'] text-[20px] font-bold">Inbox</h2>
          <div className="space-y-2">
            {d.inbox.map(m=>(
              <Card key={m.id} className={`${m.unread?'border-[#6B1029] bg-[#FBEAF0]/30':''} flex gap-3 items-start`}>
                <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${m.unread?'bg-[#6B1029] text-white':'bg-[#FBF6F1] border border-[#E7D2C0]'}`}><Mail size={16}/></div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between gap-2"><span className="font-bold text-[13px] truncate">{m.from}</span><span className="text-[11px] text-[#8B6B60] shrink-0">{m.time}</span></div>
                  <div className={`text-[12px] mt-0.5 truncate ${m.unread?'font-semibold text-[#2D1A1E]':'text-[#6B4C4A]'}`}>{m.subject}</div>
                </div>
                {m.unread && <span className="w-2 h-2 rounded-full bg-[#6B1029] mt-2 shrink-0"/>}
              </Card>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

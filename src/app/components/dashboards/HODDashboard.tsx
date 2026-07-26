import React from 'react';
import { Card, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { hodStatic } from '../../data/staticData';
import { Users, TrendingUp, Award, AlertTriangle, CheckCircle, Clock, GraduationCap, BarChart3, FileText, ShieldCheck, Target, BookOpen } from 'lucide-react';

type Tab = 'overview'|'performance'|'at-risk'|'approvals'|'faculty'|'circulars';

export default function HODDashboard({ activeTab, onTabChange }: { activeTab: string; onTabChange: (t:string)=>void }) {
  const d = hodStatic;
  const tab = (activeTab as Tab) || 'overview';

  return (
    <div className="space-y-5 pb-20 lg:pb-0 max-w-full">

      {/* Header */}
      <div className="bg-gradient-to-br from-[#FBF6F1] to-white border-[1.5px] border-[#E7D2C0] rounded-[18px] p-5 sm:p-6 box-border">
        <div className="flex flex-col lg:flex-row justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="heritage">HOD EXECUTIVE</Badge>
              <span className="text-[11px] text-[#8B6B60] tracking-wide uppercase font-semibold">Department Analytics • Prototype Live</span>
            </div>
            <h1 className="font-['Libre_Baskerville'] text-[22px] sm:text-[27px] font-bold tracking-tight mt-2">Executive Dashboard - {d.overview.department}</h1>
            <p className="text-[13px] text-[#6B4C4A] mt-1.5 max-w-[720px] leading-snug">
              {d.insights.aiPrediction}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 shrink-0 w-full lg:w-auto lg:min-w-[420px]">
            <div className="bg-[#6B1029] text-white rounded-[12px] p-3 text-center">
              <div className="text-[22px] font-bold leading-none">{d.overview.placementRate}%</div>
              <div className="text-[10px] uppercase tracking-wide mt-1 text-[#F9DDBB]">Placement Rate</div>
            </div>
            <div className="bg-[#FDF6DF] border border-[#E7D39A] rounded-[12px] p-3 text-center">
              <div className="text-[22px] font-bold leading-none text-[#7A5F10]">{d.overview.avgPackage}</div>
              <div className="text-[10px] uppercase tracking-wide mt-1 text-[#8A6B25]">Avg Package</div>
            </div>
            <div className="bg-white border border-[#E7D2C0] rounded-[12px] p-3 text-center">
              <div className="text-[22px] font-bold leading-none text-[#2D1A1E]">{d.overview.totalStudents}</div>
              <div className="text-[10px] uppercase tracking-wide mt-1 text-[#8B6B60]">Total Students</div>
            </div>
          </div>
        </div>
      </div>

      {tab === 'overview' && (
        <div className="space-y-5 animate-fadeUp">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <Card padding="md" className="border-l-[4px] border-l-[#6B1029]">
              <div className="flex justify-between"><div className="w-8 h-8 rounded-[8px] bg-[#FBEAF0] flex items-center justify-center text-[#6B1029]"><Users size={16}/></div><Badge variant="heritage">{d.overview.placed} placed</Badge></div>
              <div className="mt-3"><div className="text-[22px] font-bold leading-none">{d.overview.totalStudents}</div><div className="text-[11px] uppercase tracking-wide font-semibold text-[#8B6B60] mt-1">Students • Final Year</div></div>
            </Card>
            <Card padding="md" className="border-l-[4px] border-l-[#C9A227]">
              <div className="flex justify-between"><div className="w-8 h-8 rounded-[8px] bg-[#FDF6DF] flex items-center justify-center text-[#7A5F10]"><Award size={16}/></div><Badge variant="gold">Top Offer</Badge></div>
              <div className="mt-3"><div className="text-[22px] font-bold leading-none">{d.overview.highest}</div><div className="text-[11px] uppercase tracking-wide font-semibold text-[#8B6B60] mt-1">Highest Offer</div></div>
            </Card>
            <Card padding="md" className="border-l-[4px] border-l-[#E67E22]">
              <div className="flex justify-between"><div className="w-8 h-8 rounded-[8px] bg-[#FDF3E0] flex items-center justify-center text-[#8A5A12]"><AlertTriangle size={16}/></div><Badge variant="warning">{d.overview.lowPerforming} at risk</Badge></div>
              <div className="mt-3"><div className="text-[22px] font-bold leading-none">{d.overview.pendingMentoring}</div><div className="text-[11px] uppercase tracking-wide font-semibold text-[#8B6B60] mt-1">Pending Mentoring</div></div>
            </Card>
            <Card padding="md" className="border-l-[4px] border-l-[#2F7A4A]">
              <div className="flex justify-between"><div className="w-8 h-8 rounded-[8px] bg-[#E4F2E8] flex items-center justify-center text-[#2F5A3D]"><GraduationCap size={16}/></div><Badge variant="success">{d.overview.facultyAssigned} mentors</Badge></div>
              <div className="mt-3"><div className="text-[22px] font-bold leading-none">{d.overview.facultyAssigned}</div><div className="text-[11px] uppercase tracking-wide font-semibold text-[#8B6B60] mt-1">Faculty Assigned</div></div>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-4">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><BarChart3 size={16}/> Department Comparison</CardTitle>
                <Badge variant="heritage">Live Data</Badge>
              </CardHeader>
              <div className="space-y-3">
                {d.insights.deptComparison.map(dep=>(
                  <div key={dep.dept} className="flex items-center gap-3">
                    <div className="w-14 text-[12px] font-bold">{dep.dept}</div>
                    <div className="flex-1 h-3 bg-[#FBF6F1] border border-[#E7D2C0] rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${dep.dept==='CSE'?'bg-[#6B1029]':'bg-[#D5B89F]'}`} style={{width:`${dep.rate}%`}} />
                    </div>
                    <div className="w-12 text-[12px] font-bold text-right">{dep.rate}%</div>
                  </div>
                ))}
              </div>
              <div className="mt-5 p-3 bg-[#FBEAF0] border border-[#E7B0C0] rounded-[12px]">
                <div className="font-bold text-[12px] text-[#6B1029] uppercase flex items-center gap-1"><Target size={12}/> AI Insight</div>
                <div className="text-[12px] text-[#5A3A3A] mt-1 leading-snug">{d.insights.aiPrediction}</div>
              </div>
            </Card>

            <div className="space-y-4">
              <Card>
                <CardHeader><CardTitle>Top Performers</CardTitle><Badge variant="success">Dream Placed</Badge></CardHeader>
                <div className="space-y-2.5">
                  {d.performance.topPerformers.map(st=>(
                    <div key={st.roll} className="border border-[#E7D2C0] rounded-[10px] p-2.5 flex gap-2.5 items-center bg-white hover:border-[#6B1029] transition-colors">
                      <img src={`https://i.pravatar.cc/100?img=${Math.floor(Math.random()*40)+5}`} className="w-9 h-9 rounded-full border border-[#E7D2C0] shrink-0" alt="student"/>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-[12px] truncate">{st.name}</div>
                        <div className="text-[11px] text-[#8B6B60] truncate">{st.roll} • {st.cgpa} CGPA • {st.package}</div>
                      </div>
                      <Badge variant="gold">{st.status}</Badge>
                    </div>
                  ))}
                </div>
              </Card>
              <Card>
                <CardHeader><CardTitle>Skills Gap Alert</CardTitle><Badge variant="danger">Action Needed</Badge></CardHeader>
                <div className="space-y-2">
                  {d.performance.skillsGap.map(sg=>(
                    <div key={sg.skill} className="flex justify-between items-center p-2 bg-[#FBF6F1] border border-[#E7D2C0] rounded-[10px]">
                      <div><div className="font-semibold text-[12px]">{sg.skill}</div><div className="text-[11px] text-[#8B6B60]">{sg.weakCount} students weak</div></div>
                      <Badge variant={sg.priority==='High'?'danger':'warning'}>{sg.priority}</Badge>
                    </div>
                  ))}
                  <Button variant="heritage" size="sm" className="w-full mt-1"><BookOpen size={14}/> Schedule Remedial</Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      )}

      {tab === 'performance' && (
        <div className="space-y-4 animate-fadeUp">
          <h2 className="font-['Libre_Baskerville'] text-[20px] font-bold">Student Performance Overview</h2>
          <div className="grid lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader><CardTitle>Top Performers</CardTitle><Badge variant="gold">3+ Offers</Badge></CardHeader>
              <div className="space-y-3">
                {d.performance.topPerformers.map(st=>(
                  <div key={st.roll} className="border-[1.5px] border-[#E7D2C0] rounded-[12px] p-3 bg-white">
                    <div className="flex justify-between"><span className="font-bold text-[13px]">{st.name}</span><Badge variant="success">{st.offers} Offers</Badge></div>
                    <div className="text-[11px] text-[#8B6B60] mt-1">{st.roll} • CGPA {st.cgpa} • {st.package}</div>
                    <div className="text-[11px] text-[#6B1029] font-semibold mt-1">Status: {st.status}</div>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <CardHeader><CardTitle>Placement Funnel</CardTitle><Badge variant="heritage">CSE Dept</Badge></CardHeader>
              <div className="space-y-3">
                {[
                  { stage: 'Eligible', count: 120, pct: 100 },
                  { stage: 'Applied', count: 118, pct: 98 },
                  { stage: 'Shortlisted', count: 82, pct: 68 },
                  { stage: 'Interviewed', count: 64, pct: 53 },
                  { stage: 'Placed', count: 107, pct: 89 },
                ].map(f=>(
                  <div key={f.stage} className="flex items-center gap-3">
                    <div className="w-[90px] text-[12px] font-semibold">{f.stage}</div>
                    <div className="flex-1 h-2.5 bg-[#FBF6F1] border border-[#E7D2C0] rounded-full overflow-hidden"><div className="h-full bg-[#6B1029]" style={{width:`${f.pct}%`}}/></div>
                    <div className="w-8 text-[12px] font-bold text-right">{f.count}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {tab === 'at-risk' && (
        <div className="space-y-4 animate-fadeUp">
          <div className="flex flex-col sm:flex-row justify-between gap-3">
            <h2 className="font-['Libre_Baskerville'] text-[20px] font-bold">At-Risk Students • Intervention Needed</h2>
            <Badge variant="danger">{d.performance.atRisk.length} Students</Badge>
          </div>
          <div className="grid gap-3">
            {d.performance.atRisk.map(st=>(
              <Card key={st.roll} className="border-l-[4px] border-l-[#C17A22] flex flex-col lg:flex-row gap-4 justify-between">
                <div className="flex gap-3 min-w-0 flex-1">
                  <div className="w-11 h-11 rounded-full bg-[#FDF3E0] border border-[#E7D39A] flex items-center justify-center text-[#8A5A12] font-bold shrink-0">{st.name[0]}</div>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-[14px]">{st.name} <span className="font-normal text-[#8B6B60] text-[12px]">• {st.roll} • CGPA {st.cgpa} • {st.backlogs} Backlogs</span></div>
                    <div className="text-[12px] text-[#7A1E2E] bg-[#FDE8EA] border border-[#F0A8B0] inline-flex px-2 py-0.5 rounded-full mt-1">Gap: {st.gap}</div>
                    <div className="text-[11px] text-[#8B6B60] mt-2">Mentor: {st.mentor} • Last Meeting: 3 days ago</div>
                  </div>
                </div>
                <div className="flex gap-2 shrink-0 w-full lg:w-auto">
                  <Button variant="ghost" size="sm" className="flex-1 lg:flex-none">View Profile</Button>
                  <Button variant="heritage" size="sm" className="flex-1 lg:flex-none">Assign Support</Button>
                </div>
              </Card>
            ))}
          </div>
          <Card className="bg-[#FDF6DF] border-[#E7D39A]">
            <div className="font-bold text-[14px] flex items-center gap-2"><Target size={16}/> Remedial Action Plan</div>
            <div className="text-[12px] text-[#7A5F10] mt-2 leading-snug">AI Recommended: Conduct 3-week intensive DSA + System Design bootcamp for 13 at-risk students. Assign 1:1 faculty mentoring. Schedule mock interviews with TPO team. Target: 80% of at-risk to placement by Jan end.</div>
            <Button variant="gold" size="sm" className="mt-3">Create Action Plan</Button>
          </Card>
        </div>
      )}

      {tab === 'approvals' && (
        <div className="space-y-4 animate-fadeUp">
          <h2 className="font-['Libre_Baskerville'] text-[20px] font-bold">HOD Approvals</h2>
          <div className="grid gap-3">
            {d.approvals.map(ap=>(
              <Card key={ap.id} className="flex flex-col sm:flex-row justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap"><span className="font-bold text-[13px]">{ap.type}</span><Badge variant={ap.status==='Pending'?'warning':ap.status==='Approved'?'success':'neutral'}>{ap.status}</Badge><span className="text-[11px] text-[#8B6B60]">{ap.date}</span></div>
                  <div className="text-[12px] text-[#6B4C4A] mt-1">{ap.student} • {ap.company}</div>
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button variant="ghost" size="sm">Review</Button>
                  <Button variant={ap.status==='Pending'?'heritage':'ghost'} size="sm">{ap.status==='Pending'?'Approve':'View'}</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {tab === 'faculty' && (
        <div className="space-y-4 animate-fadeUp">
          <h2 className="font-['Libre_Baskerville'] text-[20px] font-bold">Faculty Mentors</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {d.faculty.map(fc=>(
              <Card key={fc.name} hover padding="lg">
                <div className="flex items-center gap-3">
                  <img src={`https://i.pravatar.cc/100?img=${Math.floor(Math.random()*30)+10}`} className="w-10 h-10 rounded-full border border-[#E7D2C0]" alt="faculty"/>
                  <div className="min-w-0 flex-1"><div className="font-bold text-[13px] truncate">{fc.name}</div><div className="text-[11px] text-[#8B6B60]">Mentor • CSE</div></div>
                  <Badge variant="heritage">{fc.assigned} Stud</Badge>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                  <div className="bg-[#FBF6F1] border border-[#E7D2C0] rounded-[10px] p-2"><div className="font-bold">{fc.assigned}</div><div className="text-[10px] text-[#8B6B60]">Assigned</div></div>
                  <div className="bg-[#E4F2E8] border border-[#B8D9C2] rounded-[10px] p-2"><div className="font-bold text-[#2F5A3D]">{fc.placed}</div><div className="text-[10px] text-[#2F5A3D]">Placed</div></div>
                  <div className="bg-[#FDF6DF] border border-[#E7D39A] rounded-[10px] p-2"><div className="font-bold">{fc.pending}</div><div className="text-[10px] text-[#8B6B60]">Pending</div></div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {tab === 'circulars' && (
        <div className="space-y-4 animate-fadeUp">
          <h2 className="font-['Libre_Baskerville'] text-[20px] font-bold">Department Circulars</h2>
          <div className="space-y-3">
            {d.circulars.map(ci=>(
              <Card key={ci.id} className="flex gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-[#6B1029] text-white flex items-center justify-center shrink-0"><FileText size={18}/></div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-[13px]">{ci.title}</div>
                  <div className="text-[11px] text-[#8B6B60] mt-1 flex gap-3 flex-wrap"><span>{ci.date}</span><span>• {ci.audience}</span><Badge variant={ci.priority==='High'?'danger':'warning'}>{ci.priority}</Badge></div>
                </div>
                <Button variant="ghost" size="sm" className="shrink-0">View</Button>
              </Card>
            ))}
          </div>
          <Card className="bg-gradient-to-br from-[#6B1029] to-[#8B1A3A] text-white border-[#6B1029]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#C9A227] flex items-center justify-center text-[#2D1A1E] font-bold">✦</div>
              <div><div className="font-bold">Create New Circular</div><div className="text-[12px] text-[#F9DDBB] mt-0.5">Broadcast to all CSE students • Push to Linksi App • Email notification</div></div>
            </div>
            <Button variant="gold" size="sm" className="mt-3 w-full sm:w-auto">+ New Circular</Button>
          </Card>
        </div>
      )}

    </div>
  );
}

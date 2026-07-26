import React, { useState } from 'react';
import { Card, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { studentStatic } from '../../data/staticData';
import { Briefcase, Calendar, FileText, Award, MapPin, Clock, CheckCircle, Users, TrendingUp, ExternalLink, Star, AlertCircle, Target } from 'lucide-react';

type Tab = 'overview'|'jobs'|'applications'|'interviews'|'resume'|'alumni';

export default function StudentDashboard({ activeTab, onTabChange }: { activeTab: string; onTabChange: (t:string)=>void }) {
  const s = studentStatic;
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [appliedIds, setAppliedIds] = useState<Set<string>>(new Set());

  const tab = (activeTab as Tab) || 'overview';

  const handleApply = (id: string) => {
    const newSet = new Set(appliedIds);
    newSet.add(id);
    setAppliedIds(newSet);
  };

  return (
    <div className="space-y-5 pb-20 lg:pb-0 max-w-full">

      {/* Header Banner */}
      <div className="bg-gradient-to-br from-[#6B1029] via-[#7A1230] to-[#3D0A18] rounded-[18px] p-5 sm:p-7 text-white relative overflow-hidden box-border">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#C9A227]/15 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-20 w-[200px] h-[200px] bg-white/5 rounded-full blur-[30px]" />
        <div className="relative flex flex-col lg:flex-row gap-5 justify-between">
          <div className="flex gap-4 min-w-0">
            <img src={s.profile.avatar} className="w-14 h-14 sm:w-16 sm:h-16 rounded-[14px] border-2 border-[#C9A227]/50 object-cover shrink-0" alt="student" />
            <div className="min-w-0">
              <h1 className="font-['Libre_Baskerville'] text-[22px] sm:text-[26px] font-bold leading-tight tracking-tight">Welcome back, {s.profile.name.split(' ')[0]}! 👋</h1>
              <p className="text-[#F9DDBB] text-[13px] sm:text-[14px] mt-1">{s.profile.roll} • {s.profile.dept} • {s.profile.year} • CGPA {s.profile.cgpa}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="bg-white/15 border border-white/20 rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur">Resume Score {s.profile.resumeScore}%</span>
                <span className="bg-[#C9A227] text-[#2D1A1E] rounded-full px-3 py-1 text-[11px] font-bold">LinkedIn Verified ✓</span>
                <span className="bg-white/10 border border-white/10 rounded-full px-3 py-1 text-[11px]">Inbox {s.profile.inboxCount}</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 lg:grid-cols-5 gap-2 lg:gap-3 lg:max-w-[520px] w-full lg:w-auto shrink-0">
            {[
              { k: 'Applied', v: s.stats.applied },
              { k: 'Shortlisted', v: s.stats.shortlisted },
              { k: 'Interviews', v: s.stats.interviews },
              { k: 'Offers', v: s.stats.offers },
              { k: 'Views', v: s.stats.profileViews },
            ].map(it => (
              <div key={it.k} className="bg-white/10 border border-white/15 rounded-[12px] p-3 text-center backdrop-blur-sm">
                <div className="text-[18px] sm:text-[20px] font-bold leading-none">{it.v}</div>
                <div className="text-[10px] uppercase tracking-wide text-[#F9DDBB] mt-1">{it.k}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overview */}
      {tab === 'overview' && (
        <div className="space-y-5 animate-fadeUp">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-l-[4px] border-l-[#6B1029]">
              <CardHeader>
                <CardTitle>Your Progress</CardTitle>
                <Badge variant="heritage">Active</Badge>
              </CardHeader>
              <div className="space-y-3">
                {s.timeline.map((t,i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${t.done ? 'bg-[#6B1029] text-white' : 'bg-[#FBF6F1] border border-[#E7D2C0] text-[#A68A7E]'}`}>
                      {t.done ? <CheckCircle size={14}/> : <Clock size={14}/>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-semibold truncate">{t.stage}</div>
                      <div className="text-[11px] text-[#8B6B60]">{t.date}</div>
                    </div>
                    {t.done && <span className="w-2 h-2 rounded-full bg-[#2F7A4A] shrink-0" />}
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <CardHeader><CardTitle>Upcoming Interviews</CardTitle><Badge variant="gold">{s.interviews.length} Scheduled</Badge></CardHeader>
              <div className="space-y-3">
                {s.interviews.map(iv => (
                  <div key={iv.id} className="border border-[#E7D2C0] rounded-[12px] p-3 bg-[#FBF6F1]/60">
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-bold text-[13px]">{iv.company}</div>
                      <Badge variant="info">{iv.status}</Badge>
                    </div>
                    <div className="text-[12px] text-[#6B4C4A] mt-1">{iv.round}</div>
                    <div className="flex items-center gap-3 mt-2 text-[11px] text-[#8B6B60]">
                      <span className="flex items-center gap-1"><Calendar size={12}/>{iv.date}</span>
                      <span className="flex items-center gap-1"><Clock size={12}/>{iv.time}</span>
                    </div>
                  </div>
                ))}
                <Button variant="heritage" size="sm" className="w-full" onClick={() => onTabChange('interviews')}>View All Interviews</Button>
              </div>
            </Card>

            <Card>
              <CardHeader><CardTitle>Recent Applications</CardTitle><Badge variant="neutral">4 Active</Badge></CardHeader>
              <div className="space-y-2.5">
                {s.applications.map(app => (
                  <div key={app.id} className="flex items-center gap-3 p-2.5 rounded-[10px] border border-[#E7D2C0] bg-white hover:border-[#C9A227] transition-colors">
                    <div className="w-9 h-9 rounded-[9px] bg-[#6B1029] text-white flex items-center justify-center font-bold text-[13px] shrink-0">{app.logo}</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-[13px] truncate">{app.company} - {app.role}</div>
                      <div className="text-[11px] text-[#8B6B60] truncate">{app.package} • {app.status}</div>
                    </div>
                    <Badge variant={app.status==='Offer Received'?'success': app.status==='Interview Scheduled'?'gold' :'neutral'}>{app.match}%</Badge>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Recommended Jobs For You</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => onTabChange('jobs')}>View All</Button>
              </CardHeader>
              <div className="grid sm:grid-cols-2 gap-3">
                {s.jobs.slice(0,2).map(job => (
                  <div key={job.id} className="border-[1.5px] border-[#E7D2C0] rounded-[12px] p-4 bg-white hover:shadow-md transition-all">
                    <div className="flex justify-between gap-2">
                      <div className="font-bold text-[14px]">{job.company}</div>
                      <Badge variant={job.eligible?'success':'danger'}>{job.eligible?'Eligible':'Not Eligible'}</Badge>
                    </div>
                    <div className="text-[13px] font-semibold text-[#6B1029] mt-1">{job.role}</div>
                    <div className="text-[12px] text-[#8B6B60] flex items-center gap-1 mt-1"><MapPin size={12}/>{job.location} • {job.ctc}</div>
                    <div className="flex gap-1.5 mt-3 flex-wrap">
                      {job.skills.map(sk => <span key={sk} className="text-[10px] bg-[#FBF6F1] border border-[#E7D2C0] px-2 py-1 rounded-full font-medium">{sk}</span>)}
                    </div>
                    <Button variant="heritage" size="sm" className="w-full mt-3" onClick={() => onTabChange('jobs')}>Apply Now</Button>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <CardHeader><CardTitle>Skills Overview</CardTitle><Badge variant="neutral">Verified 4/6</Badge></CardHeader>
              <div className="space-y-3">
                {s.profile.skills.slice(0,4).map(sk => (
                  <div key={sk.name} className="">
                    <div className="flex justify-between text-[12px] font-medium mb-1">
                      <span className="flex items-center gap-1">{sk.name} {sk.verified && <CheckCircle size={12} className="text-[#2F7A4A]"/>}</span>
                      <span className="text-[#8B6B60]">{sk.level}%</span>
                    </div>
                    <div className="h-1.5 bg-[#FBF6F1] border border-[#E7D2C0] rounded-full overflow-hidden">
                      <div className="h-full bg-[#6B1029] rounded-full" style={{ width: `${sk.level}%` }} />
                    </div>
                  </div>
                ))}
                <Button variant="ghost" size="sm" className="w-full mt-2" onClick={()=>onTabChange('resume')}>Manage Skills</Button>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Jobs Tab */}
      {tab === 'jobs' && (
        <div className="space-y-4 animate-fadeUp">
          <div className="flex flex-col sm:flex-row justify-between gap-3">
            <h2 className="font-['Libre_Baskerville'] text-[20px] font-bold">Job Opportunities</h2>
            <div className="flex gap-2">
              <Badge variant="heritage">124 Open</Badge>
              <Badge variant="gold">12 New Today</Badge>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {s.jobs.map(job => (
              <Card key={job.id} hover padding="lg" className={`${!job.eligible ? 'opacity-75' : ''}`}>
                <div className="flex justify-between items-start gap-2">
                  <div className="flex gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-[11px] bg-[#6B1029] text-white flex items-center justify-center font-bold shrink-0">{job.company[0]}</div>
                    <div className="min-w-0">
                      <div className="font-bold text-[15px] truncate">{job.company}</div>
                      <div className="text-[13px] text-[#6B1029] font-semibold truncate">{job.role}</div>
                    </div>
                  </div>
                  <Badge variant={job.eligible?'success':'danger'}>{job.eligible?'Eligible':'Blocked'}</Badge>
                </div>
                <div className="mt-3 space-y-1.5 text-[12px] text-[#6B4C4A]">
                  <div className="flex items-center gap-1.5"><Briefcase size={13}/>{job.ctc} • {job.type}</div>
                  <div className="flex items-center gap-1.5"><MapPin size={13}/>{job.location}</div>
                  <div className="flex items-center gap-1.5"><Users size={13}/>{job.applicants} applicants • <Clock size={12}/>{job.deadline}</div>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {job.skills.map(k => <span key={k} className="text-[10px] px-2 py-1 bg-[#FBF6F1] border border-[#E7D2C0] rounded-full">{k}</span>)}
                </div>
                {!job.eligible && job.reason && (
                  <div className="mt-3 bg-[#FDE8EA] border border-[#F0A8B0] text-[#7A1E2E] text-[11px] p-2 rounded-[8px] flex gap-1.5">
                    <AlertCircle size={14} className="shrink-0"/> {job.reason}
                  </div>
                )}
                <div className="grid grid-cols-2 gap-2 mt-4">
                  <Button variant="ghost" size="sm" onClick={() => setSelectedJob(job)}>Details</Button>
                  <Button variant={appliedIds.has(job.id) ? "ghost" : "heritage"} size="sm" disabled={!job.eligible || appliedIds.has(job.id)} onClick={() => handleApply(job.id)}>
                    {appliedIds.has(job.id) ? 'Applied ✓' : 'Apply Now'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Job detail modal */}
          {selectedJob && (
            <div className="fixed inset-0 bg-[#2D1A1E]/60 backdrop-blur-[4px] z-[80] flex items-center justify-center p-4" onClick={() => setSelectedJob(null)}>
              <div className="bg-white rounded-[18px] border-[1.5px] border-[#E7D2C0] max-w-[520px] w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto" onClick={e=>e.stopPropagation()}>
                <div className="flex justify-between">
                  <h3 className="font-['Libre_Baskerville'] font-bold text-[18px]">{selectedJob.company} - {selectedJob.role}</h3>
                  <button onClick={()=>setSelectedJob(null)} className="w-8 h-8 rounded-full border border-[#E7D2C0] flex items-center justify-center">✕</button>
                </div>
                <div className="space-y-2 text-[13px]">
                  <div><strong>CTC:</strong> {selectedJob.ctc}</div>
                  <div><strong>Location:</strong> {selectedJob.location}</div>
                  <div><strong>Type:</strong> {selectedJob.type}</div>
                  <div className="bg-[#FDF6DF] border border-[#E7D39A] rounded-[10px] p-3">
                    <div className="font-bold flex items-center gap-1"><Target size={14}/> Your Match Score: <span className="text-[#6B1029] text-[18px]"> 85%</span></div>
                    <div className="mt-2">
                      <div className="h-2 bg-white border border-[#E7D2C0] rounded-full overflow-hidden"><div className="h-full bg-[#C9A227]" style={{width:'85%'}}/></div>
                    </div>
                  </div>
                </div>
                <Button variant="heritage" className="w-full" disabled={!selectedJob.eligible} onClick={()=>{handleApply(selectedJob.id); setSelectedJob(null);}}>Confirm Apply</Button>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'applications' && (
        <div className="space-y-4 animate-fadeUp">
          <h2 className="font-['Libre_Baskerville'] text-[20px] font-bold">My Applications</h2>
          <div className="grid gap-3">
            {s.applications.map(app => (
              <Card key={app.id} className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="flex gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-[12px] bg-[#6B1029] text-white flex items-center justify-center font-bold text-[16px] shrink-0">{app.logo}</div>
                  <div className="min-w-0">
                    <div className="font-bold text-[14px]">{app.company} • {app.role}</div>
                    <div className="text-[12px] text-[#6B4C4A] flex gap-2 flex-wrap mt-1">
                      <span>{app.package}</span><span>•</span><span>{app.location}</span><span>•</span><span>Applied {app.date}</span>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <Badge variant={app.status==='Offer Received'?'success':app.status==='Interview Scheduled'?'gold':'info'}>{app.status}</Badge>
                      <Badge variant="neutral">{app.match}% Match</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 shrink-0 w-full sm:w-auto">
                  <Button variant="ghost" size="sm" className="flex-1 sm:flex-none">Track</Button>
                  <Button variant="heritage" size="sm" className="flex-1 sm:flex-none">View</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {tab === 'interviews' && (
        <div className="space-y-4 animate-fadeUp">
          <h2 className="font-['Libre_Baskerville'] text-[20px] font-bold">Interviews & Calendar</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {s.interviews.map(iv => (
              <Card key={iv.id} padding="lg">
                <div className="flex justify-between">
                  <div className="font-bold text-[15px]">{iv.company}</div>
                  <Badge variant="gold">{iv.status}</Badge>
                </div>
                <div className="text-[13px] text-[#6B1029] font-semibold mt-1">{iv.round}</div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[12px]">
                  <div className="bg-[#FBF6F1] border border-[#E7D2C0] rounded-[10px] p-2.5"><div className="text-[#8B6B60] text-[11px] uppercase">Date</div><div className="font-semibold">{iv.date}</div></div>
                  <div className="bg-[#FBF6F1] border border-[#E7D2C0] rounded-[10px] p-2.5"><div className="text-[#8B6B60] text-[11px] uppercase">Time</div><div className="font-semibold">{iv.time}</div></div>
                </div>
                <div className="mt-3 text-[12px] flex items-center gap-2"><MapPin size={12}/>{iv.mode} {iv.link ? `• ${iv.link}` : `• ${iv.room}`}</div>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  <Button variant="ghost" size="sm"><ExternalLink size={14}/> Join Link</Button>
                  <Button variant="heritage" size="sm"><Calendar size={14}/> Add To Cal</Button>
                </div>
              </Card>
            ))}
          </div>
          <Card>
            <CardHeader><CardTitle>Preparation Checklist</CardTitle></CardHeader>
            <ul className="space-y-2 text-[13px]">
              {['Resume Printed (2 copies)', 'DSA Revision - Graphs & DP', 'System Design Mock', 'Company Research - Google Values'].map((t,i)=>(
                <li key={i} className="flex items-center gap-2 p-2 rounded-[8px] border border-[#E7D2C0] bg-[#FBF6F1]/50">
                  <input type="checkbox" className="accent-[#6B1029]" defaultChecked={i<2}/> {t}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}

      {tab === 'resume' && (
        <div className="space-y-4 animate-fadeUp">
          <div className="grid lg:grid-cols-3 gap-4">
            <Card className="lg:col-span-2">
              <CardHeader><CardTitle>Resume Manager</CardTitle><Badge variant="success">Primary • ATS 82%</Badge></CardHeader>
              <div className="border-2 border-dashed border-[#E7D2C0] rounded-[12px] p-6 text-center bg-[#FBF6F1]/50">
                <FileText size={36} className="mx-auto text-[#C9A227] mb-2"/>
                <div className="font-bold text-[14px]">Aarav_Sharma_Resume_v2.pdf</div>
                <div className="text-[12px] text-[#8B6B60] mt-1">Updated 2 days ago • 1.2 MB • 2 pages</div>
                <div className="flex gap-2 justify-center mt-4">
                  <Button variant="heritage" size="sm">View Resume</Button>
                  <Button variant="ghost" size="sm">Upload New</Button>
                </div>
              </div>
              <div className="mt-5">
                <h4 className="font-bold text-[13px] mb-2">Skills</h4>
                <div className="grid sm:grid-cols-2 gap-2">
                  {s.profile.skills.map(sk=>(
                    <div key={sk.name} className="border border-[#E7D2C0] rounded-[10px] p-2.5 flex items-center justify-between bg-white">
                      <div>
                        <div className="font-semibold text-[13px] flex items-center gap-1">{sk.name} {sk.verified && <CheckCircle size={12} className="text-[#2F7A4A]"/>}</div>
                        <div className="text-[11px] text-[#8B6B60]">{sk.level}% proficiency</div>
                      </div>
                      <div className="w-10 h-10 rounded-full border-[3px] border-[#6B1029] flex items-center justify-center font-bold text-[11px]">{sk.level}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
            <Card>
              <CardHeader><CardTitle>AI Feedback</CardTitle><Badge variant="gold">Powered by Linksi AI</Badge></CardHeader>
              <div className="space-y-3 text-[13px]">
                <div className="bg-[#FBEAF0] border border-[#E7B0C0] rounded-[10px] p-3">
                  <div className="font-bold text-[#6B1029] text-[12px] uppercase">Strong Points ✓</div>
                  <ul className="list-disc ml-4 mt-1 text-[#5A3A3A] space-y-1">
                    <li>Projects quantified with impact metrics</li>
                    <li>Strong internship experience</li>
                  </ul>
                </div>
                <div className="bg-[#FDF3E0] border border-[#E7D39A] rounded-[10px] p-3">
                  <div className="font-bold text-[#7A5F10] text-[12px] uppercase">Improvements Needed</div>
                  <ul className="list-disc ml-4 mt-1 text-[#5A3A3A] space-y-1">
                    <li>Add System Design project</li>
                    <li>Include Open Source contributions</li>
                    <li>Improve action verbs in experience</li>
                  </ul>
                </div>
                <Button variant="gold" size="sm" className="w-full"><Star size={14}/> Boost Score to 95%</Button>
              </div>
            </Card>
          </div>
        </div>
      )}

      {tab === 'alumni' && (
        <div className="space-y-4 animate-fadeUp">
          <h2 className="font-['Libre_Baskerville'] text-[20px] font-bold">Alumni Connect & Mentorship</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {s.alumni.map((al, i)=>(
              <Card key={i} hover>
                <div className="flex gap-3">
                  <img src={`https://i.pravatar.cc/100?img=${20+i}`} className="w-11 h-11 rounded-full border border-[#E7D2C0]" alt="alumni"/>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-[14px] truncate">{al.name}</div>
                    <div className="text-[12px] text-[#6B1029] font-semibold truncate">{al.role} @ {al.company}</div>
                    <div className="text-[11px] text-[#8B6B60]">Batch {al.year} • {al.linkedin}</div>
                  </div>
                  <Badge variant={al.mentoring?'success':'neutral'}>{al.mentoring?'Mentor':'Connect'}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  <Button variant="ghost" size="sm">View Profile</Button>
                  <Button variant="heritage" size="sm">{al.mentoring?'Request Mentorship':'Connect'}</Button>
                </div>
              </Card>
            ))}
          </div>
          <Card className="bg-gradient-to-r from-[#FDF6DF] to-[#FBF6F1] border-[#E7D39A]">
            <div className="flex gap-3 items-center">
              <div className="w-10 h-10 rounded-full bg-[#C9A227] flex items-center justify-center text-[#2D1A1E] font-bold">✦</div>
              <div>
                <div className="font-bold text-[14px]">LinkedIn DB Integration Ready</div>
                <div className="text-[12px] text-[#7A5F10] mt-0.5">You have LinkedIn DB access. Enable alumni sync to auto-import 1,200+ alumni from your institution with verified career paths and mentorship availability.</div>
              </div>
            </div>
            <Button variant="gold" size="sm" className="mt-3">Enable LinkedIn Sync (Prototype)</Button>
          </Card>
        </div>
      )}

    </div>
  );
}

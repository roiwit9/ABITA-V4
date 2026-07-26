"use client";
import Link from "next/link";
import { useMemo,useState } from "react";
import { ChevronDown,Filter,MapPin,Plus,Search,SlidersHorizontal } from "lucide-react";
import { jobs,teams } from "@/lib/data";
import type { JobStatus,WorkType } from "@/types/job";
import { StatusChip } from "@/components/shared/StatusChip";
const statuses:Array<"הכול"|JobStatus>=["הכול","ממתינה לשיבוץ","משובצת","בדרך","בביצוע","הושלמה"];
const workTypes:Array<"הכול"|WorkType>=["הכול","התקנה","שירות","המשך עבודה","מדידה"];
export function JobsWorkspace(){
 const [query,setQuery]=useState(""); const [status,setStatus]=useState<(typeof statuses)[number]>("הכול");
 const [workType,setWorkType]=useState<(typeof workTypes)[number]>("הכול"); const [team,setTeam]=useState("הכול");
 const filtered=useMemo(()=>jobs.filter(j=>{const q=query.trim().toLowerCase();return (!q||[j.customer,j.city,j.address,j.team,j.id,j.phone].some(v=>v.toLowerCase().includes(q)))&&(status==="הכול"||j.status===status)&&(workType==="הכול"||j.type===workType)&&(team==="הכול"||j.team===team)}),[query,status,workType,team]);
 return <main className="page jobsPage">
  <div className="pageTitleRow jobsTitleRow"><div><span className="versionLabel">ABITA CONNECT · OFFICE V3</span><h1>עבודות</h1><p>כל עבודות ההתקנה, השירות, ההמשך והמדידה במקום אחד</p></div><Link className="blackButton large" href="/jobs/new"><Plus size={18}/> עבודה חדשה</Link></div>
  <section className="jobsToolbar jobsToolbarFinal">
   <label className="searchField"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="חיפוש לפי מספר עבודה, לקוח, טלפון או עיר..."/></label>
   <label className="selectField"><Filter size={17}/><select value={status} onChange={e=>setStatus(e.target.value as typeof status)}>{statuses.map(x=><option key={x}>{x}</option>)}</select><ChevronDown size={15}/></label>
   <label className="selectField"><SlidersHorizontal size={17}/><select value={workType} onChange={e=>setWorkType(e.target.value as typeof workType)}>{workTypes.map(x=><option key={x}>{x}</option>)}</select><ChevronDown size={15}/></label>
   <label className="selectField"><select value={team} onChange={e=>setTeam(e.target.value)}><option>הכול</option>{teams.map(x=><option key={x}>{x}</option>)}</select><ChevronDown size={15}/></label>
  </section>
  <section className="surface jobsTableSurface"><div className="tableMeta"><div><strong>{filtered.length} עבודות</strong><span>{jobs.filter(j=>j.status!=="הושלמה").length} פעילות · {jobs.filter(j=>j.status==="הושלמה").length} הושלמו</span></div></div>
   <div className="jobsTableHeader final"><span>מספר עבודה</span><span>לקוח</span><span>עיר</span><span>סוג</span><span>תאריך</span><span>צוות</span><span>סטטוס</span></div>
   <div className="jobsRows">{filtered.map(j=><Link className="jobsTableRow final" key={j.id} href={`/jobs/${j.id}`}>
    <strong>{j.id}</strong><span>{j.customer}</span><span className="locationSimple"><MapPin size={14}/>{j.city}</span><span className={`workBadge type-${j.type.replace(" ","-")}`}>{j.type}</span><span>{j.date}</span><span className="teamCell"><i className={`teamDot team-${j.teamColor}`}/>{j.team}</span><StatusChip status={j.status}/>
   </Link>)}</div>
  </section>
 </main>
}

"use client";
import Link from "next/link"; import { useState } from "react"; import { ArrowRight,FileUp,Save } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell"; import { jobs,teams } from "@/lib/data";
export default function NewJobPage(){const [type,setType]=useState("התקנה");const linked=type==="שירות"||type==="המשך עבודה";return <AppShell><main className="page formPage">
 <div className="pageTitleRow"><div><Link className="backLink" href="/jobs"><ArrowRight size={16}/> חזרה לעבודות</Link><h1>עבודה חדשה</h1><p>המערכת תקשר ללקוח קיים או תיצור לקוח חדש אוטומטית.</p></div></div>
 <div className="formLayout"><section className="surface formCard"><h2>סוג העבודה</h2><div className="typeSelector">{["התקנה","שירות","המשך עבודה","מדידה"].map(x=><button key={x} onClick={()=>setType(x)} className={type===x?"active":""}>{x}</button>)}</div></section>
 <section className="surface formCard"><h2>פרטי הלקוח</h2><div className="formGrid"><label className="full">חיפוש לקוח קיים<input placeholder="שם, טלפון או מספר פרויקט"/></label><label>שם לקוח<input placeholder="לדוגמה: משפחת ישראלי"/></label><label>טלפון<input placeholder="05X-XXXXXXX"/></label><label>עיר<input placeholder="עיר"/></label><label>כתובת<input placeholder="רחוב ומספר"/></label></div></section>
 <section className="surface formCard"><h2>פרטי העבודה</h2><div className="formGrid"><label>תאריך מתוכנן<input type="date"/></label><label>צוות<select defaultValue=""><option value="">טרם שובץ</option>{teams.map(t=><option key={t}>{t}</option>)}</select></label>{linked&&<label className="full">עבודה מקורית<select><option>בחר עבודה מקורית...</option>{jobs.map(j=><option key={j.id}>{j.id} · {j.customer}</option>)}</select></label>}<label className="full">הערות<textarea rows={4} placeholder="הערות למשרד ולצוות המבצע"/></label></div></section>
 <section className="surface formCard"><h2>מסמכים</h2><button className="uploadZone"><FileUp/> העלאת תוכניות, PDF או תמונות</button></section>
 <div className="formActions"><Link className="outlineButton" href="/jobs">ביטול</Link><button className="blackButton large"><Save size={18}/> שמירה ופתיחת העבודה</button></div></div>
 </main></AppShell>}

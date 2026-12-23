"use client";
import { useState, type ReactNode } from "react";
import styles from "./mobile-navigation.module.css";

type Tab = "home" | "search" | "notifications" | "chat";
const tabs: { id: Tab; label: string; path: string }[] = [
 { id:"home", label:"Home", path:"M3 10 12 3l9 7v11h-6v-7H9v7H3z" },
 { id:"search", label:"Search", path:"M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm6-2 6 6" },
 { id:"notifications", label:"Notifications", path:"M5 17h14l-2-3V9a5 5 0 0 0-10 0v5z M10 20h4" },
 { id:"chat", label:"Chat", path:"M21 11a9 9 0 0 1-9 9 10 10 0 0 1-4-1l-5 2 1-5a9 9 0 1 1 17-5z" }
];
export default function MobileNavigation({children}:{children:ReactNode}) {
 const [active,setActive]=useState<Tab>("home");
 return <div className={styles.frame}>
  <div hidden={active!=="home"}>{children}</div>
  {active!=="home" && <section className={styles.panel} aria-label={tabs.find(t=>t.id===active)?.label}>
   <h1>{tabs.find(t=>t.id===active)?.label}</h1>
   <p>{active==="search"?"Search is not available in this build yet.":active==="notifications"?"Notifications are not available in this build yet.":"Chat is not available in this build yet."}</p>
  </section>}
  <nav className={styles.bar} aria-label="Main navigation">
   {tabs.map(t=><button key={t.id} type="button" aria-current={active===t.id?"page":undefined} onClick={()=>setActive(t.id)} className={active===t.id?styles.active:undefined}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={t.path}/></svg><span>{t.label}</span>
   </button>)}
  </nav>
 </div>;
}

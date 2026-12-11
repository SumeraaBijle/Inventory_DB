'use client'

import { useState } from 'react'
import { AlertTriangle, Bell, CalendarClock, ChevronRight } from 'lucide-react'
import styles from './dashboard.module.css'

export default function NotificationMenu({low,expiring,onLow,onExpiry}:{low:number;expiring:number;onLow:()=>void;onExpiry:()=>void}) {
  const [open,setOpen]=useState(false)
  return <div className={styles.notificationWrap}><button className="icon-button notification" aria-label={`${low+expiring} inventory notifications`} aria-expanded={open} onClick={()=>setOpen(value=>!value)}><Bell size={18}/>{low+expiring>0&&<i/>}</button>{open&&<div className={styles.notificationPanel} role="dialog" aria-label="Inventory notifications"><header><b>Notifications</b><small>{low+expiring} need attention</small></header><button onClick={()=>{setOpen(false);onLow()}}><i><AlertTriangle size={14}/></i><span><b>{low} low-stock products</b><small>Review items ready to reorder.</small></span><ChevronRight size={14}/></button><button onClick={()=>{setOpen(false);onExpiry()}}><i><CalendarClock size={14}/></i><span><b>{expiring} expiry alerts</b><small>Review products near their expiry date.</small></span><ChevronRight size={14}/></button></div>}</div>
}

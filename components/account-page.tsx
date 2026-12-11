'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Check, CircleUserRound, Mail, ShieldCheck, Store, UserRound } from 'lucide-react'
import styles from './management-pages.module.css'

type Profile={name:string;email:string}
export default function AccountPage({profile,onSave}:{profile:Profile;onSave:(profile:Profile)=>void}) {
  const [name,setName]=useState(profile.name)
  const [email,setEmail]=useState(profile.email)
  const [saved,setSaved]=useState(false)
  const [error,setError]=useState('')
  useEffect(()=>{setName(profile.name);setEmail(profile.email)},[profile.name,profile.email])
  const submit=(event:React.FormEvent<HTMLFormElement>)=>{event.preventDefault();const next={name:name.trim(),email:email.trim()};if(!next.name){setError('Enter a name for your profile.');return}if(!next.email.includes('@')){setError('Enter an email address that includes @.');return}onSave(next);setError('');setSaved(true);window.setTimeout(()=>setSaved(false),2200)}
  return <div className={styles.page}>
    <header className={styles.pageHeader}><div><span className={styles.eyebrow}>PERSONAL SETTINGS</span><h1>My account</h1><p>Manage the profile shown in your Invenzo workspace.</p></div><span className={styles.previewBadge}><CircleUserRound size={14}/> Current session</span></header>
    <div className={styles.accountLayout}><aside className={styles.accountCard}><div className={styles.accountAvatar}>{profile.name.split(/\s+/).filter(Boolean).slice(0,2).map(part=>part[0]).join('').toUpperCase()||'U'}</div><span className={styles.eyebrow}>SIGNED IN AS</span><h2>{profile.name}</h2><p>{profile.email||'No email on file'}</p><div className={styles.accountDivider}/><div className={styles.accountFact}><span><UserRound size={15}/>Workspace role</span><b>Store manager</b></div><div className={styles.accountFact}><span><Store size={15}/>Store</span><b>Willow Market</b></div><div className={styles.accountFact}><span><ShieldCheck size={15}/>Access</span><b>Demo preview</b></div><div className={styles.accountNotice}><ShieldCheck size={15}/><span>Profile updates are saved to this browser session. Authentication is not connected to a production account.</span></div></aside>
      <section className={styles.formCard}><header><span className={styles.formIcon}><UserRound size={18}/></span><span><b>Profile details</b><small>Update your display name and contact email.</small></span></header><form onSubmit={submit}><label>Display name<input value={name} onChange={event=>setName(event.target.value)} autoComplete="name" required/></label><label>Email address<span className={styles.inputWrap}><Mail size={15}/><input type="text" inputMode="email" value={email} onChange={event=>setEmail(event.target.value)} autoComplete="email" placeholder="name@business.com" required/></span></label>{error&&<p className={styles.formError} role="alert">{error}</p>}<div className={styles.formFooter}><small>Changes apply to the current browser session.</small><button className={styles.primaryButton} type="submit">{saved?<><Check size={15}/>Saved</>:<>Save changes<ArrowRight size={15}/></>}</button></div></form></section></div>
  </div>
}

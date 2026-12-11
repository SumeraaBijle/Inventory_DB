'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Command, Package, ScanLine, Search, X } from 'lucide-react'
import type { Product } from '@/lib/inventory-data'
import styles from './dashboard.module.css'

export function ScannerModal({products,onClose,onSubmit}:{products:Product[];onClose:()=>void;onSubmit:(sku:string)=>void}) {
  const [sku,setSku]=useState(''),[message,setMessage]=useState('Starting camera…')
  const video=useRef<HTMLVideoElement>(null)
  useEffect(()=>{
    let stream:MediaStream|undefined,timer:ReturnType<typeof setInterval>|undefined,cancelled=false
    const start=async()=>{try{if(!navigator.mediaDevices?.getUserMedia){setMessage('Camera unavailable. Enter a SKU below.');return}stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false});if(cancelled){stream.getTracks().forEach(track=>track.stop());return}if(video.current)video.current.srcObject=stream;setMessage('Point the camera at a product barcode.');const Detector=(window as Window&{BarcodeDetector?:new(options?:{formats:string[]})=>{detect:(source:CanvasImageSource)=>Promise<{rawValue:string}[]>}}).BarcodeDetector;if(Detector){const detector=new Detector({formats:['ean_13','ean_8','upc_a','code_128','qr_code']});timer=setInterval(async()=>{if(!video.current||video.current.readyState<2)return;try{const found=await detector.detect(video.current);if(found[0]?.rawValue){setSku(found[0].rawValue);setMessage('Barcode detected. Review the SKU and continue.')}}catch{/* Manual entry remains available. */}},700)}else setMessage('Camera ready. Enter the scanned SKU below.')}catch{setMessage('Camera permission unavailable. Enter a SKU below.')}}
    void start();return()=>{cancelled=true;if(timer)clearInterval(timer);stream?.getTracks().forEach(track=>track.stop())}
  },[])
  const match=products.find(p=>p.sku.toLowerCase()===sku.trim().toLowerCase())
  return <div className={styles.modalShade} onMouseDown={event=>{if(event.target===event.currentTarget)onClose()}}><section className={styles.scanModal} role="dialog" aria-modal="true" aria-labelledby="scan-title"><header><i><ScanLine size={18}/></i><span><b id="scan-title">Scan to add</b><small>Scan a barcode or enter its SKU.</small></span><button aria-label="Close scanner" onClick={onClose}><X size={16}/></button></header><video ref={video} autoPlay muted playsInline/><p>{message}</p><label>SKU or barcode<input autoFocus value={sku} onChange={event=>setSku(event.target.value)} placeholder="e.g. DAI-101"/></label>{sku&&<small>{match?`Found ${match.name}`:'No matching SKU; continue to create a product record.'}</small>}<footer><button onClick={onClose}>Cancel</button><button disabled={!sku.trim()} onClick={()=>onSubmit(sku.trim())}>{match?'Open product':'Continue'} <ArrowRight size={14}/></button></footer></section></div>
}

export function CommandPalette({products,onClose,onSelect,onOrders}:{products:Product[];onClose:()=>void;onSelect:(product:Product)=>void;onOrders:()=>void}) {
  const [query,setQuery]=useState(''),input=useRef<HTMLInputElement>(null)
  useEffect(()=>{input.current?.focus()},[])
  const matches=products.filter(p=>`${p.name} ${p.sku} ${p.category}`.toLowerCase().includes(query.toLowerCase())).slice(0,5)
  return <div className={styles.modalShade} onMouseDown={event=>{if(event.target===event.currentTarget)onClose()}}><section className={styles.commandModal} role="dialog" aria-modal="true" aria-label="Search inventory"><label><Search size={17}/><input ref={input} value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search products, SKUs, or actions…"/><kbd>ESC</kbd></label><div>{matches.map(p=><button key={p.id} onClick={()=>onSelect(p)}><Package size={15}/><span>{p.name}<small>{p.sku} · {p.category}</small></span><ArrowRight size={13}/></button>)}<button onClick={onOrders}><Command size={15}/><span>Open reorder planner<small>Review products needing stock</small></span><ArrowRight size={13}/></button>{!matches.length&&query&&<p>No matching products.</p>}</div></section></div>
}

"use client";
import { useState, type FormEvent } from "react";
import { ArrowUp, Search } from "lucide-react";
export function AIChatBox({ onSubmit, value, onChange, compact = false, placeholder = "Search a U.S. university by name or ask a question…", disabled = false }: { onSubmit:(value:string)=>void; value?:string; onChange?:(value:string)=>void; compact?:boolean; placeholder?:string; disabled?:boolean }) {
 const [internal,setInternal]=useState(""); const current=value??internal; const set=onChange??setInternal;
 const submit=(e:FormEvent)=>{e.preventDefault(); if(!current.trim()||disabled)return;onSubmit(current.trim());set("");};
 return <form onSubmit={submit} className={`flex w-full items-center gap-3 rounded-2xl border  bg-card p-2  focus-within:border-border ${compact?"":"max-w-2xl"}`}><Search className="ml-3 shrink-0 text-muted-foreground" size={19}/><input aria-label="Ask CollegeAI" value={current} onChange={e=>set(e.target.value)} disabled={disabled} maxLength={1000} placeholder={placeholder} className="min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground sm:text-base"/><button type="submit" aria-label="Send query" disabled={!current.trim()||disabled} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground transition hover:bg-primary disabled:bg-secondary disabled:text-muted-foreground"><ArrowUp size={18}/></button></form>;
}

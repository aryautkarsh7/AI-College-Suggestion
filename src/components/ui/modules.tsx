"use client";
import { useRef, type ReactNode } from "react";
export function Badge({children, state = "missing"}: {children:ReactNode; state?:"verified"|"estimated"|"missing"}) {
  return <span className={'badge '+state}>{children}</span>;
}
export function Notice({children, error=false}: {children:ReactNode; error?:boolean}) {
  return <div className={'notice '+(error?'error':'')} role={error?'alert':'status'}>{children}</div>;
}
export function Skeleton(){return <div className="skeleton" role="status" aria-label="Loading records"/>}
export function SourceDialog(){
  const ref=useRef<HTMLDialogElement>(null);
  return <><button className="action" onClick={()=>ref.current?.showModal()}>About this source</button><dialog ref={ref}><h3>College Scorecard</h3><p>The U.S. Department of Education publishes institution records. Retrieval dates indicate when CollegeAI read a record.</p><button className="action primary" onClick={()=>ref.current?.close()}>Close</button></dialog></>;
}

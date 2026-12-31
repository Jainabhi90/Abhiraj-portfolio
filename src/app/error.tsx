'use client';
import Link from 'next/link';
export default function Error({reset}:{error:Error&{digest?:string};reset:()=>void}){
  return <section className="section" role="alert"><span className="mono">ERROR / SOMETHING BROKE</span><h1 className="section-title">That did not load.<br/><em>Give it another go.</em></h1><div style={{display:'flex',gap:'28px',flexWrap:'wrap',alignItems:'baseline'}}><button type="button" onClick={()=>reset()} className="text-link" style={{background:'none',border:0,padding:0,cursor:'pointer',font:'inherit',textAlign:'left'}}>Reload this page ↗</button><Link href="/" className="text-link">Back to the portfolio ↗</Link><Link href="/projects" className="text-link">Browse the case studies →</Link></div></section>;
}

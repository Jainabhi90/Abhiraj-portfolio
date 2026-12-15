import Link from 'next/link';
import type {Metadata} from 'next';
import {projects,profile} from '@/content/portfolio';
const description=`Engineering case studies by ${profile.name}: ${projects.map(p=>p.name).join(', ')}.`;
export const metadata:Metadata={title:'Projects / Engineering case studies',description,openGraph:{title:'Projects / Engineering case studies',description,url:'/projects'},twitter:{card:'summary_large_image',title:'Projects / Engineering case studies',description},alternates:{canonical:'/projects'}};
export default function ProjectsIndex(){return <><section className="case-hero"><Link href="/#work" className="case-back mono">← BACK TO SELECTED WORK</Link><p className="mono muted">INDEX / CASE STUDIES</p><h1>Projects<span style={{color:'var(--accent)'}}>.</span></h1><p className="case-summary">{description}</p></section><div className="section case-body">{projects.map(p=><section className="case-section" key={p.slug}><p className="mono muted">{p.kind}</p><h2><Link href={`/projects/${p.slug}`}>{p.name}</Link></h2><p>{p.summary}</p><Link className="text-link" href={`/projects/${p.slug}`}>Read the case study →</Link></section>)}</div></>}

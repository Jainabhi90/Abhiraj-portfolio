import {ImageResponse} from 'next/og';
import {projects} from '@/content/portfolio';
export const alt='Engineering case study';
export const size={width:1200,height:630};
export const contentType='image/png';
export function generateStaticParams(){return projects.map((p)=>({slug:p.slug}));}
export default async function OpengraphImage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;
  const p=projects.find((x)=>x.slug===slug);
  const name=p?p.name:'Abhiraj Jain';
  const kind=p?p.kind:'SOFTWARE ENGINEER';
  const summary=p&&p.summary.length>150?p.summary.slice(0,150).trim()+'...':(p?p.summary:'');
  return new ImageResponse(
    <div style={{width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between',background:'#f6f5f0',padding:'72px 80px',fontFamily:'sans-serif'}}>
      <div style={{display:'flex',fontSize:22,letterSpacing:6,color:'#217e61'}}>{kind}</div>
      <div style={{display:'flex',flexDirection:'column'}}>
        <div style={{display:'flex',fontSize:76,fontWeight:700,color:'#0a0a0a'}}><span>{name}</span><span style={{display:'flex',width:14,height:14,background:'#2bcb98',borderRadius:7,marginLeft:12,marginTop:58}} /></div>
        <div style={{display:'flex',fontSize:28,color:'#151b17',marginTop:24,lineHeight:1.35,maxWidth:940}}>{summary}</div>
      </div>
      <div style={{display:'flex',justifyContent:'space-between',fontSize:22,color:'#151b17'}}>
        <span>abhirajjain.me</span>
        <span>CASE STUDY</span>
      </div>
    </div>,
    {...size}
  );
}

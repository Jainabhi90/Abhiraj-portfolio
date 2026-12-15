import {ImageResponse} from 'next/og';
import {projects} from '@/content/portfolio';
export const alt='Engineering case studies by Abhiraj Jain';
export const size={width:1200,height:630};
export const contentType='image/png';
export default async function OpengraphImage(){
  const names=projects.map((p)=>p.name).join('   /   ');
  return new ImageResponse(
    <div style={{width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between',background:'#f6f5f0',padding:'72px 80px',fontFamily:'sans-serif'}}>
      <div style={{display:'flex',fontSize:22,letterSpacing:6,color:'#217e61'}}>INDEX / CASE STUDIES</div>
      <div style={{display:'flex',flexDirection:'column'}}>
        <div style={{display:'flex',fontSize:76,fontWeight:700,color:'#0a0a0a'}}><span>Projects</span><span style={{display:'flex',width:14,height:14,background:'#2bcb98',borderRadius:7,marginLeft:12,marginTop:58}} /></div>
        <div style={{display:'flex',fontSize:30,color:'#151b17',marginTop:26,lineHeight:1.35,maxWidth:1000}}>{names}</div>
      </div>
      <div style={{display:'flex',justifyContent:'space-between',fontSize:22,color:'#151b17'}}>
        <span>abhirajjain.me/projects</span>
        <span>{projects.length} CASE STUDIES</span>
      </div>
    </div>,
    {...size}
  );
}

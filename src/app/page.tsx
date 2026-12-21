import { Hero, WhoAmI, Experience, OnlinePresence, Contact, Marquee } from "@/components/Sections";
import { WorkList, TechStack } from "@/components/CorrectedSections";
import { WhatIDo, Orbit, Journey, SectionCurve } from "@/components/Motion";
import { profile, projects } from "@/content/portfolio";
export const metadata = {twitter:{card:'summary_large_image',images:[{url:'/social.png',alt:'Abhiraj Jain, software engineer and co-founder of NioLearn'}],title:'Abhiraj Jain | Software Engineer & Co-Founder',description:'Building real products from idea to production.'}};
const worksLd={'@context':'https://schema.org','@type':'ItemList',name:'Selected work',itemListElement:projects.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.name,url:profile.site+'/projects/'+p.slug}))};
const siteLd={'@context':'https://schema.org','@type':'WebSite',name:profile.name,url:profile.site,publisher:{'@id':profile.site+'/#person'}};
export default function Home() {
  return (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(siteLd)}} /><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(worksLd)}} />
      <Hero />
      <WhoAmI />
      <Experience />
      <SectionCurve from="ivory" to="forest-2" />
      <WhatIDo />
      <Orbit />
      <SectionCurve from="forest-2" to="ivory" />
      <WorkList />
      <SectionCurve from="ivory" to="forest" />
      <TechStack />
      <SectionCurve from="forest" to="cream" />
      <Journey />
      <OnlinePresence />
      <Marquee />
      <SectionCurve from="cream" to="forest" />
      <Contact />
    </>
  );
}

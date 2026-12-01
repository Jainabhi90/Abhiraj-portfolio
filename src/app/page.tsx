import { Hero, WhoAmI, Experience, OnlinePresence, Contact, Marquee } from "@/components/Sections";
import { WorkList, TechStack } from "@/components/CorrectedSections";
import { WhatIDo, Orbit, Journey, SectionCurve } from "@/components/Motion";
import { profile } from "@/content/portfolio";
const jsonLd={'@context':'https://schema.org','@type':'Person',name:profile.name,url:profile.site,jobTitle:'Software Engineer',sameAs:[profile.github,profile.linkedin]};
export default function Home() {
  return (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}} />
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

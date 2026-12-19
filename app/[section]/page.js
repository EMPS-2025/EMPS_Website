import {notFound} from 'next/navigation';
import {pages} from '../content';
import {MarketExplorer,ServiceGrid} from '../components/Institutional';
import {PageHeading,AboutContent,Sectors,SectionHeading,SparkPanel,Resources,ContactContent,CTA} from '../components/Presentation';
export function generateStaticParams(){return Object.keys(pages).map(section=>({section}))}
export async function generateMetadata({params}){const {section}=await params;const p=pages[section];return p?{title:p.title,description:p.intro}:{}}
export default async function SectionPage({params}){const {section}=await params;const p=pages[section];if(!p)notFound();return <><PageHeading {...p}/>{section==='about'&&<><AboutContent/><Sectors/></>}{section==='services'&&<section className="section shell"><SectionHeading title="Our complete service portfolio"/><ServiceGrid detailed/></section>}{section==='markets'&&<section className="section shell"><SectionHeading title="Explore trading products" description="Select a market category to explore its products. Availability is subject to exchange rules and applicable regulations."/><MarketExplorer/></section>}{section==='insights'&&<section className="section shell"><SparkPanel/><div className="spacer-section"><SectionHeading title="Market resources"/><Resources/></div></section>}{section==='contact'?<ContactContent/>:<CTA/>}</>}

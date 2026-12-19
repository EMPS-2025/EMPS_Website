import {Analytics} from '@vercel/analytics/next';
import {Header,Footer} from './components/Institutional';
import './globals.css';
export const metadata={title:{default:'Energyminds | Power Trading & Market Intelligence',template:'%s | Energyminds'},description:'Energy Minds Power Solutions Private Limited — CERC-licensed inter-state power trading, renewable energy, scheduling, portfolio optimisation and market intelligence.',metadataBase:new URL('https://energyminds.co.in')};
export default function RootLayout({children}){return <html lang="en"><body><a className="skip" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/><Analytics/></body></html>}

import Image from 'next/image';
import type { ReactNode } from 'react';
import { Heading,Body } from './typography';
import { TextLink } from './actions';
import { SectionHeader } from './editorial';
import { ServiceList } from './home-motion';
import { clients } from '@/lib/content';
import { site } from '@/lib/site-content';
import logoMetrics from '@/lib/client-logo-metrics.json';
import styles from '@/app/home-editorial.module.css';
export function StatementSection({title=<>{['We focus on', 'essential value and', 'elevate it with beauty.'].map(line => <span className={styles.statementLine} key={line}>{line}</span>)}</>,lead='기획이 흔들리면 화면도 흔들립니다. 본질부터 정리한 뒤 보기 좋게 만듭니다.',children,headingAs='h2'}:{title?:ReactNode;lead?:string;children?:ReactNode;headingAs?:'h1'|'h2'}) {
 return <section className={`${styles.philosophy} container`} aria-labelledby="philosophy-title"><div data-scene-content><Heading as={headingAs} id="philosophy-title" language="en" className={styles.manifestoTitle}>{title}</Heading><div className={styles.philosophyBody}><div><Body size="lead" strong className={styles.philosophyLead}>{lead}</Body><Body>{children || site.description}</Body></div><TextLink href="/studio">스튜디오 소개</TextLink></div></div></section>;
}
export function ServicesSection({studio=false}:{studio?:boolean}) {
 return <section className={`${styles.method} ${styles.methodRevised}`} aria-labelledby="method-title"><div className={styles.methodBg}><Image src="/images/studio-interior-modern.webp" alt="" fill sizes="100vw"/></div><div className={`container ${styles.methodLayout}`} data-scene-content><div className={styles.methodHeading}><Heading id="method-title"><span className={styles.methodLine} data-reveal="line">Always there.</span><span className={styles.methodLine} data-reveal="line">From first idea to final detail.</span></Heading></div><div className={styles.methodEditorial}><div className={styles.methodBody} data-reveal-children><Body><span>아이디어가 막연한 단계부터 실제 서비스가 굴러가는 순간까지 곁에 있습니다.</span><span>브랜드·UX/UI·캐릭터 디자인의 실무 경험 위에 AI 탐색과 빠른 프로토타이핑을 더해, 팀에 꼭 맞는 답을 구체화합니다.</span></Body><div className={styles.methodLinks}><TextLink href={studio?'/work':'/studio'}>{studio?'프로젝트로 만나보기':'서비스 알아보기'}</TextLink></div></div><ServiceList/></div></div></section>;
}
export function ClientsSection() {
 return <section className={`${styles.clients} container`} aria-labelledby="clients-title"><SectionHeader className={styles.sectionIntro} id="clients-title" title={<>Clients we’ve<br/>partnered with.</>} description="다양한 산업의 팀들과 함께 전략, 디자인, 꾸준한 개선으로 오래가는 가치를 만듭니다."/><div className={styles.logoGrid} data-reveal-children>{clients.map(client=>{const size=logoMetrics[client.file as keyof typeof logoMetrics];return <div className={styles.logoCell} key={client.file}>{client.file==='lg-cns'?<div className={styles.combinedLogo}><span className={styles.logoMark}><Image src="/clients/normalized/lg-cns-mark.svg" alt="" fill sizes="70px"/></span><span className={styles.logoWord}><Image src="/clients/normalized/lg-cns-wordmark.svg" alt={client.name} fill sizes="53px"/></span></div>:<span className={styles.logoArtwork} style={{width:size.width,height:size.height}}><Image src={`/clients/normalized/${client.file}.svg`} alt={client.name} fill sizes="142px"/></span>}</div>})}</div></section>;
}

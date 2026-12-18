import Image from 'next/image';
import type { ReactNode } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { Heading,Body } from './typography';
import { TextLink, ButtonLink } from './actions';
import { SectionHeader } from './editorial';
import { ServiceList } from './home-motion';
import { clients } from '@/lib/content';
import { site } from '@/lib/site-content';
import logoMetrics from '@/lib/client-logo-metrics.json';
import styles from '@/app/home-editorial.module.css';
export function StatementSection({title=<>{['We focus on', 'essential value and', 'elevate it with beauty.'].map(line => <span className={styles.statementLine} key={line}>{line}</span>)}</>,lead='우리는 본질적인 가치에 집중하고, 그 위에 아름다움을 더합니다.',children,headingAs='h2'}:{title?:ReactNode;lead?:string;children?:ReactNode;headingAs?:'h1'|'h2'}) {
 return <section className={`${styles.philosophy} container`} aria-labelledby="philosophy-title"><div data-scene-content><Heading as={headingAs} id="philosophy-title" language="en" className={styles.manifestoTitle}>{title}</Heading><div className={styles.philosophyBody}><div><Body size="lead" strong className={styles.philosophyLead}>{lead}</Body><Body>{children || site.description}</Body></div><TextLink href="/studio">스튜디오 소개</TextLink></div></div></section>;
}
export function InquirySection() {
 return <section className={styles.inquiry} aria-labelledby="inquiry-title"><div className={`container ${styles.inquiryInner}`} data-scene-content><Heading id="inquiry-title" language="ko" className={styles.inquiryTitle}>브랜드의 언어와 컬러로 설계합니다.</Heading><ButtonLink href="/contact" className={styles.inquiryCta}>프로젝트 문의 <ArrowUpRight size={20} aria-hidden="true" /></ButtonLink></div></section>;
}
const render14Templates = [
 { code: 'WEB052', name: 'SQUARE COFFEE', category: '카페', image: 'https://render14.com/hub-previews/WEB052-square-coffee.jpg?v=20261103-ko-site', width: 1600, height: 1000 },
 { code: 'WEB044', name: 'OBJET&', category: '미술품 갤러리', image: 'https://render14.com/hub-previews/WEB044-art-gallery.jpg?v=20261027-final-site', width: 1200, height: 833 },
 { code: 'WEB042', name: 'LUMEN Dental', category: '치과', image: 'https://render14.com/hub-previews/WEB042-lumen-dental.jpg?v=20261102-copy', width: 1200, height: 833 },
 { code: 'WEB037', name: 'FORMA', category: '피규어 웹샵', image: 'https://render14.com/hub-previews/WEB037-figure-shop.jpg?v=20261104', width: 1200, height: 833 },
 { code: 'WEB020', name: 'CASSIA', category: '호텔', image: 'https://render14.com/hub-previews/WEB020-hotel.jpg?v=20261028-ko-standardized', width: 1200, height: 833 },
 { code: 'WEB001', name: 'SILO', category: '패션 쇼핑몰', image: 'https://render14.com/hub-previews/WEB001-fashion.jpg?v=20261215-motion', width: 1200, height: 833 },
] as const;
export function Render14Section() {
 return <section className={styles.render14} id="render14" aria-labelledby="render14-title"><div className={`container ${styles.render14Inner}`}>
  <div className={styles.render14Head}>
   <div><Heading as="h2" id="render14-title" language="en" className={styles.render14Title}>render14</Heading><Body size="lead" strong className={styles.render14Relation}>템플릿으로 빠르게 시작하는 제작</Body></div>
   <div className={styles.render14Meta}><Body className={styles.render14Price}>랜딩 1페이지 기준 100만 원부터, 최소 1주, 부가세 별도</Body><a className={styles.render14Cta} href="https://render14.com/ko" target="_blank" rel="noopener noreferrer">render14 보기 <ArrowUpRight size={20} aria-hidden="true" /></a></div>
  </div>
  <ul className={styles.render14Grid} aria-label="render14 템플릿 예시">{render14Templates.map(template => <li key={template.code}><figure className={styles.render14Card}><div className={styles.render14Thumb}><img src={template.image} alt={`${template.category} 템플릿 ${template.name}`} width={template.width} height={template.height} loading="lazy" decoding="async" /></div><figcaption><span>{template.category}</span> {template.name}</figcaption></figure></li>)}</ul>
 </div></section>;
}
export function ServicesSection({studio=false}:{studio?:boolean}) {
 return <section className={`${styles.method} ${styles.methodRevised}`} aria-labelledby="method-title"><div className={styles.methodBg}><Image src="/images/studio-interior-modern.webp" alt="" fill sizes="100vw"/></div><div className={`container ${styles.methodLayout}`} data-scene-content><div className={styles.methodHeading}><Heading id="method-title"><span className={styles.methodLine} data-reveal="line">Always there.</span><span className={styles.methodLine} data-reveal="line">From first idea to final detail.</span></Heading></div><div className={styles.methodEditorial}><div className={styles.methodBody} data-reveal-children><Body><span>아이디어가 막연한 단계부터 실제 서비스가 굴러가는 순간까지 곁에 있습니다.</span><span>브랜드·UX/UI·캐릭터 디자인의 실무 경험 위에 AI 탐색과 빠른 프로토타이핑을 더해, 팀에 꼭 맞는 답을 구체화합니다.</span></Body><div className={styles.methodLinks}><TextLink href={studio?'/work':'/studio'}>{studio?'프로젝트로 만나보기':'서비스 알아보기'}</TextLink></div></div><ServiceList/></div></div></section>;
}
export function ClientsSection() {
 return <section className={`${styles.clients} container`} aria-labelledby="clients-title"><SectionHeader className={styles.sectionIntro} id="clients-title" title={<>Clients we’ve<br/>partnered with.</>} description="다양한 산업의 팀들과 함께 전략, 디자인, 꾸준한 개선으로 오래가는 가치를 만듭니다."/><div className={styles.logoGrid} data-reveal-children>{clients.map(client=>{const size=logoMetrics[client.file as keyof typeof logoMetrics];return <div className={styles.logoCell} key={client.file}>{client.file==='lg-cns'?<div className={styles.combinedLogo}><span className={styles.logoMark}><Image src="/clients/normalized/lg-cns-mark.svg" alt="" fill sizes="70px"/></span><span className={styles.logoWord}><Image src="/clients/normalized/lg-cns-wordmark.svg" alt={client.name} fill sizes="53px"/></span></div>:<span className={styles.logoArtwork} style={{width:size.width,height:size.height}}><Image src={`/clients/normalized/${client.file}.svg`} alt={client.name} fill sizes="142px"/></span>}</div>})}</div></section>;
}

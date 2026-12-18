'use client';

import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react';
import { services } from '@/lib/content';
import styles from '@/app/home-editorial.module.css';
import { Heading, Body } from './typography';
import { ButtonLink } from './actions';

export function Hero() {
  return <section className={styles.intro} aria-labelledby="intro-title">
    <div className={`container ${styles.heroInner}`}>
      <Heading as="h1" scale="display" id="intro-title" className={styles.heroTitle}>{['Design', 'sustainable', 'growth.'].map(line => <span className={styles.lineMask} key={line}><span className={styles.titleLine}>{line}</span></span>)}</Heading>
      <Body size="lead" strong className={styles.heroSubtitle}>Brand strategy and web & app UX/UI — shaping direction, experience, and improvement together.</Body>
      <div className={styles.heroBottom}>
        <Body size="lead" strong className={styles.heroCopy}>브랜드 전략부터 웹·앱 UX/UI까지.<br />방향 설정과 출시 이후 개선까지 한 팀으로 맡습니다.</Body>
        <div className={styles.heroActions}>
          <div className={styles.heroActionRow}>
            <ButtonLink href="/contact" className={styles.heroContact}>프로젝트 문의 <ArrowUpRight size={20} aria-hidden="true" /></ButtonLink>
            <a className={styles.heroScrollLink} href="#work">Experience 살펴보기 <span className={styles.heroScrollIcon} aria-hidden="true"><ArrowDown size={18} /></span></a>
          </div>
          <a className={styles.heroSecondary} href="#render14">render14 · 템플릿으로 빠르게 시작하기</a>
        </div>
      </div>
    </div>
  </section>;
}

export function ServiceList() {
  return <div className={styles.serviceList} data-reveal-children>{services.map((service, index) => <section className={styles.service} key={service.title}>
    <span className={styles.serviceNumber}>{String(index + 1).padStart(2, '0')}</span>
    <Heading as="h3" scale="compact" language="en" className={styles.serviceName}>{service.title}</Heading>
    <div className={styles.serviceDetail}><Body>{service.text}</Body><div className={styles.serviceTags}>{service.tags.split(' · ').map(tag => <span key={tag}>{tag}</span>)}</div></div>
  </section>)}</div>;
}

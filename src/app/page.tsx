import { Hero } from '@/components/home-motion';
import Image from 'next/image';
import { HomeScrollMotion } from '@/components/home-scroll-motion';
import { WorkGallery } from '@/components/work-gallery';
import { StatementSection, ServicesSection, InquirySection, Render14Section } from '@/components/editorial-sections';
import { SectionHeader } from '@/components/editorial';
import { StoryList } from '@/components/story-list';
import { stories } from '@/lib/content';
import { getWorkProjects } from '@/lib/work-content';
import styles from './home-editorial.module.css';
import { JsonLd } from '@/components/json-ld';
import { organizationData, pageMetadata } from '@/lib/seo';
import { pageContent } from '@/lib/site-content';

export const metadata = pageMetadata(pageContent.home);

const openingImages = [
  '/images/growth-sculpture.webp',
  '/images/studio-interior-modern.webp',
  '/images/studio.webp',
  '/images/story-colors.webp',
  '/images/cinematic-hero.webp',
];

export const revalidate = 60;

export default async function Home() {
  const workProjects = await getWorkProjects();
  const latestStory = [...stories].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 1);
  return (
    <div className={`editorial-home ${styles.home}`}>
      <JsonLd data={organizationData()} />
      <HomeScrollMotion />
      <div className={styles.opening} data-opening>
        <div className={styles.openingStage} data-opening-stage>
          <Hero />
          <figure className={styles.openingVisual} data-opening-visual aria-hidden="true">
            {openingImages.map((src, index) => <span className={styles.openingFrame} data-opening-frame={index > 0 ? true : undefined} key={src}>
              <Image src={src} alt="" fill sizes="100vw" preload={index === 0} />
            </span>)}
          </figure>
        </div>
      </div>
      <div className={styles.statementPanel} data-statement-panel>
        <StatementSection />
      </div>
      <section className={styles.experience} id="work" aria-labelledby="experience-title">
        <div className={styles.experienceStage} data-experience-stage>
        <div className={styles.experienceContent} data-scene-content>
        <SectionHeader
          className={`container ${styles.workHeading}`}
          id="experience-title"
          title="Experience"
          layout="row"
          description="금융, 교육, 커머스, 캐릭터까지. 비즈니스 과제를 실제 작동하는 화면과 브랜드로 풀어낸 대표 작업입니다."
          href="/work"
          label="전체 작업 보기"
        />
        <WorkGallery projects={workProjects.slice(0, 6)} />
        <div className={`container ${styles.experienceProgress}`} aria-hidden="true">
          <span data-experience-current>01</span>
          <span className={styles.experienceProgressTrack}><span data-experience-progress /></span>
          <span data-experience-total />
        </div>
        </div>
        </div>
      </section>
      <div className={styles.inquiryPanel} data-inquiry-panel>
        <InquirySection />
      </div>
      <div className={styles.methodPanel} data-chapter-panel>
        <ServicesSection />
      </div>
      <div className={styles.insightsPanel} data-chapter-panel>
      <section className={`${styles.insights} container`} aria-labelledby="insights-title">
      <div className={styles.insightsContent} data-scene-content>
        <SectionHeader
          className={styles.sectionIntro}
          id="insights-title"
          title={<>Ideas &<br /> Insights</>}
          description={<>브랜드와 제품, 현장의 협업에서 건진 생각들.<br />작업하며 부딪힌 질문과 기준을 기록합니다.</>}
          href="/news"
          label="이야기 전체 보기"
        />
        <StoryList items={latestStory} />
      </div>
      </section>
      </div>
      <Render14Section />
      {/* The shared footer completes the last section: project inquiry and wordmark. */}
    </div>
  );
}

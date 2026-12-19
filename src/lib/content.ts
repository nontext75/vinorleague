import catalog from '@/data/vinus-catalog.json';
import workProjects from '@/data/vinus-work-projects.json';

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  client: string;
  period: string;
  overview: string;
  evidence?: string;
  seoTitle?: string;
  seoDescription?: string;
  sortOrder?: number;
  image: { src: string; width: number; height: number; animated: boolean; alt?: string };
  hero: { src: string; alt: string; position: string; width?: number; height?: number };
};
export const projects = workProjects as Project[];
export const stories = catalog.stories;

export const services = [
  { title: 'Product Strategy', subtitle: '올바른 질문에서 시작합니다.', text: '시장과 사용자를 먼저 살피고, 무엇을 왜 바꾸는지 핵심 목표와 우선순위를 정합니다.', tags: 'Brand Diagnosis · Roadmap · Positioning · AI Discovery' },
  { title: 'Experience Design', subtitle: '쓰임이 좋은 경험을 만듭니다.', text: '복잡한 정보 구조를 덜어내고, 첫 화면부터 문의·구매까지 자연스럽게 이어지는 웹·앱을 설계합니다.', tags: 'UX/UI · Design System · Responsive Web · Interaction' },
  { title: 'Brand Systems', subtitle: '오래 기억될 인상을 남깁니다.', text: '로고·타이포·컬러 같은 시각 언어부터 고유한 캐릭터와 스토리까지, 브랜드만의 온도를 일관되게 구축합니다.', tags: 'Identity · Character IP · Visual Guide · Contents' },
  { title: 'Launch & Operation', subtitle: '공개한 뒤에도 함께합니다.', text: '시안 전달에서 멈추지 않고 실제 배포·CMS 연동, 런칭 이후 데이터 기반 화면 개선까지 이어갑니다.', tags: 'Next.js · CMS · SEO · Analytics' },
] as const;

export const clients = [
  { file: 'samsung', name: 'Samsung' }, { file: 'lg-cns', name: 'LG CNS' },
  { file: 'daekyo', name: '대교' }, { file: 'koscom', name: '코스콤' },
  { file: 'shinhan-financial-group', name: '신한금융그룹' }, { file: 'kepco', name: '한국전력' },
  { file: 'kt-alpha', name: 'KT alpha' }, { file: 'deloitte', name: 'Deloitte' },
  { file: 'hyundai', name: 'Hyundai' }, { file: 'lotte-rental', name: '롯데렌탈' },
  { file: 'nh-bank', name: 'NH농협은행' }, { file: 'ace', name: 'ACE' },
  { file: 'gymboree', name: 'Gymboree' }, { file: 'korean-re', name: 'Korean Re' },
  { file: 'sgi', name: 'SGI' }, { file: 'nepa', name: 'NEPA' },
  { file: 'k-shopping', name: 'K Shopping' }, { file: 'ajou-university', name: '아주대학교' },
  { file: 'think-big', name: '웅진씽크빅' }, { file: 'pulmuone', name: '풀무원' },
  { file: 'hunet', name: '휴넷' }, { file: 'hankook-tire', name: '한국타이어' },
  { file: 'chunjae-education', name: '천재교육' }, { file: 'korea-federation-of-banks', name: '은행연합회' },
  { file: 'yonsei-university-health-system', name: '연세의료원' }, { file: 'lotte', name: '롯데' },
  { file: 'bnk', name: 'BNK금융그룹' }, { file: 'samsung-heavy-industries', name: '삼성중공업' },
] as const;

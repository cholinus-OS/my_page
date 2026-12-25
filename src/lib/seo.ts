export const SITE_URL = "https://cholinus-exerciseismedicine.com";
export const SITE_NAME = "바른관절 헬프센터";
export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@cholinus-EIM";
export const NAVER_BLOG_URL = "https://blog.naver.com/cholinus";
export const GOODSSEN_DOCTOR_URL = "https://www.goodssen.kr/#doctors";
export const LATEST_MEDICAL_REVIEW_DATE = "2026-12-11";

const TITLE_SUFFIX = " | 바른관절 헬프센터";

const TITLE_PREFIX_PATTERN = /^(?:\[(?:센터장\s*브리핑|우리\s*몸\s*사용\s*설명서)\]\s*|Chapter\s*\d+\s*[.\-:]?\s*)+/i;

export function formatDisplayTitle(rawTitle: string): string {
  const clean = (rawTitle || "").replace(/\s+/g, " ").trim();
  return clean.replace(TITLE_PREFIX_PATTERN, "").trim() || clean;
}

export function extractTitleBadges(rawTitle: string): string[] {
  const badges: string[] = [];
  if (/\[센터장\s*브리핑\]/.test(rawTitle)) {
    badges.push("센터장 브리핑");
  }
  const chMatch = rawTitle.match(/Chapter\s*(\d+)/i);
  if (chMatch) {
    badges.push(`Chapter ${chMatch[1]}`);
  }
  return badges;
}

export function formatSeoTitle(rawTitle: string): string {
  // 검색엔진 <title>에서는 앞쪽 고정 말머리를 덜어내고 핵심 질환·증상 키워드를 맨 앞에 배치
  const clean = formatDisplayTitle(rawTitle);

  const maxBase = 60 - TITLE_SUFFIX.length; // 48 chars
  let base = clean;
  if (base.length > maxBase) {
    base = base.slice(0, maxBase - 1).trimEnd() + "…";
  }
  let full = `${base}${TITLE_SUFFIX}`;
  if (full.length < 30) {
    full = `${base} 재활 가이드${TITLE_SUFFIX}`;
  }
  if (full.length < 30) {
    full = `${base} 정형외과 재활 가이드${TITLE_SUFFIX}`;
  }
  return full;
}

export function formatSeoDescription(rawDesc: string, context = "척추·관절 재활"): string {
  let clean = (rawDesc || "").replace(/\s+/g, " ").trim();
  if (clean.length < 70) {
    const addon = ` 정형외과 전문의 조형준 원장이 최신 임상 근거와 학회 지침을 바탕으로 정리한 ${context} 안내입니다.`;
    clean = `${clean}${addon}`.replace(/\s+/g, " ").trim();
  }
  if (clean.length > 155) {
    clean = clean.slice(0, 152).trimEnd() + "…";
  }
  return clean;
}

export const DOCTOR_PERSON_SCHEMA = {
  "@type": "Person",
  name: "조형준",
  alternateName: ["cholinus", "조형준 정형외과 전문의"],
  jobTitle: "정형외과 전문의 · 의학박사",
  image: `${SITE_URL}/images/doctor-jo-hyungjun.jpg`,
  description:
    "현 굳쎈 정형외과 의원 원장, 경희의료원 정형외과학 석·박사, 슬관절외과 전임의, 경희대학교 의과대학 외래교수, 대한정형외과학회·대한슬관절학회·대한견주관절학회·대한관절경학회·대한고관절학회 정회원",
  worksFor: {
    "@type": "MedicalClinic",
    name: "굳쎈 정형외과 의원",
    url: "https://www.goodssen.kr/",
  },
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "경희대학교 의과대학",
    },
    {
      "@type": "MedicalOrganization",
      name: "경희의료원 정형외과",
    },
  ],
  url: `${SITE_URL}/about/`,
  sameAs: [YOUTUBE_CHANNEL_URL, NAVER_BLOG_URL, GOODSSEN_DOCTOR_URL],
};

export const ORGANIZATION_PUBLISHER_SCHEMA = {
  "@type": "MedicalOrganization",
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo.png`,
  },
  sameAs: [YOUTUBE_CHANNEL_URL, NAVER_BLOG_URL],
};

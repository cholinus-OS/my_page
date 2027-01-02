export const SITE_URL = "https://cholinus-exerciseismedicine.com";
export const SITE_NAME = "바른관절 헬프센터";
export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@cholinus-EIM";
export const NAVER_BLOG_URL = "https://blog.naver.com/cholinus";
export const GOODSSEN_DOCTOR_URL = "https://www.goodssen.kr/#doctors";
export const KYOBO_EBOOK_URL = "https://ebook-product.kyobobook.co.kr/dig/epd/ebook/E000013913758";
export const KYOBO_EBOOK2_URL = "https://ebook-product.kyobobook.co.kr/ebook/E000014037612";
export const LATEST_MEDICAL_REVIEW_DATE = "2027-01-01";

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

export function formatSeoTitle(rawTitle: string, customSeoTitle?: string): string {
  if (customSeoTitle && customSeoTitle.trim()) {
    const cleanCustom = customSeoTitle.replace(/\s+/g, " ").trim();
    if (cleanCustom.includes(SITE_NAME)) {
      return cleanCustom;
    }
    return `${cleanCustom}${TITLE_SUFFIX}`;
  }

  // 검색엔진 <title>에서는 앞쪽 고정 말머리를 덜어내고 핵심 질환·증상 키워드를 맨 앞에 배치
  const clean = formatDisplayTitle(rawTitle);

  const maxBase = 55 - TITLE_SUFFIX.length; // 43 chars (전체 55자 이내 목표)
  let base = clean;
  if (base.length > maxBase) {
    // 콜론(:)이나 물음표(?) 앞뒤의 완결된 구절이 적정 길이면 말줄임 없이 깔끔하게 사용
    const splitMatch = clean.split(/\s*[:?]\s*/);
    if (splitMatch.length >= 2) {
      const firstPart = splitMatch[0].trim();
      const secondPart = splitMatch[1].trim();
      if (firstPart.length >= 16 && firstPart.length <= maxBase) {
        base = clean.includes("?") && clean.indexOf("?") < clean.indexOf(":")
          ? `${firstPart}?`
          : firstPart;
      } else if (secondPart.length >= 16 && secondPart.length <= maxBase) {
        base = secondPart;
      }
    }
    if (base.length > maxBase) {
      const sliced = base.slice(0, maxBase - 1);
      const lastSpace = sliced.lastIndexOf(" ");
      base = (lastSpace >= 22 ? sliced.slice(0, lastSpace) : sliced).trimEnd() + "…";
    }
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

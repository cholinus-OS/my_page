export const SITE_URL = "https://cholinus-exerciseismedicine.com";
export const SITE_NAME = "바른관절 헬프센터";
export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@cholinus-EIM";
export const NAVER_BLOG_URL = "https://blog.naver.com/cholinus";
export const GOODSSEN_DOCTOR_URL = "https://www.goodssen.kr/#doctors";
export const LATEST_MEDICAL_REVIEW_DATE = "2026-12-01";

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

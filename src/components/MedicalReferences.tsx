import { BookOpen, ExternalLink } from "lucide-react";

interface ReferenceItem {
  name: string;
  org: string;
  url: string;
}

interface MedicalReferencesProps {
  title?: string;
  category?: string;
  tags?: string[];
  partName?: string;
}

export default function MedicalReferences({
  title = "",
  category = "",
  tags = [],
  partName = "",
}: MedicalReferencesProps) {
  const combinedKeywords = `${title} ${category} ${tags.join(" ")} ${partName}`.toLowerCase();

  const references: ReferenceItem[] = [
    {
      name: "국가건강정보포털",
      org: "질병관리청",
      url: "https://health.kdca.go.kr",
    },
    {
      name: "대한정형외과학회",
      org: "KOA",
      url: "https://www.koa.or.kr",
    },
    {
      name: "PubMed",
      org: "NCBI",
      url: "https://pubmed.ncbi.nlm.nih.gov",
    },
  ];

  if (/무릎|슬관|반월상|십자인대|연골|관절염/.test(combinedKeywords)) {
    references.push({
      name: "AAOS Knee Guidelines",
      org: "미국정형외과학회",
      url: "https://orthoinfo.aaos.org/en/diseases--conditions/#Knee",
    });
  } else if (/어깨|회전근개|오십견|충돌증후군|견관절/.test(combinedKeywords)) {
    references.push({
      name: "AAOS Shoulder Guidelines",
      org: "미국정형외과학회",
      url: "https://orthoinfo.aaos.org/en/diseases--conditions/#Shoulder",
    });
  } else if (/목|경추|허리|요추|디스크|척추|협착/.test(combinedKeywords)) {
    references.push({
      name: "AAOS Spine Guidelines",
      org: "미국정형외과학회",
      url: "https://orthoinfo.aaos.org/en/diseases--conditions/#Spine",
    });
  } else if (/걷기|유산소|보행|러닝|달리기|스포츠/.test(combinedKeywords)) {
    references.push({
      name: "ACSM Physical Activity",
      org: "미국스포츠의학회",
      url: "https://www.acsm.org/education-resources/trending-topics-resources/physical-activity-guidelines",
    });
  } else if (/손목|팔꿈치|엘보|수근관|건초염|방아쇠/.test(combinedKeywords)) {
    references.push({
      name: "AAOS Arm & Hand",
      org: "미국정형외과학회",
      url: "https://orthoinfo.aaos.org/en/diseases--conditions/#Arm",
    });
  } else {
    references.push({
      name: "대한재활의학회",
      org: "KARM",
      url: "https://www.karm.or.kr",
    });
  }

  return (
    <section
      aria-label="의학 참고 기관"
      className="mt-8 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-4 sm:px-5"
    >
      <div className="flex items-center gap-2 text-xs font-bold text-slate-700 mb-2.5">
        <BookOpen className="h-3.5 w-3.5 text-teal-600 shrink-0" aria-hidden="true" />
        <span>참고 학회 및 기관</span>
      </div>
      <ul className="flex flex-wrap gap-2">
        {references.map((ref) => (
          <li key={ref.name}>
            <a
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-200/80 hover:border-teal-400 hover:text-teal-700 transition"
            >
              <span>{ref.name}</span>
              <span className="text-[10px] text-slate-400">({ref.org})</span>
              <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

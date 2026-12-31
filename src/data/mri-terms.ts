export type MriRegion = "knee" | "shoulder" | "spine" | "modifier";

export type MriUrgencyLevel = "reassuring" | "caution" | "check";

export interface MriRelatedLink {
  label: string;
  href: string;
  badge: "질환 사전" | "전문의 브리핑" | "팩트체크" | "실전 도구";
}

export interface MriTermEntry {
  id: string;
  region: MriRegion;
  englishTerm: string;
  koreanName: string;
  chipLabel: string;
  keywords: string[];
  patterns: RegExp[];
  urgencyLevel: MriUrgencyLevel;
  plainSummary: string;
  doctorNote: string;
  avoidAndAction: string;
  clinicQuestion: string;
  relatedLinks: MriRelatedLink[];
}

export const MRI_REGION_LABELS: Record<MriRegion, string> = {
  knee: "무릎 MRI",
  shoulder: "어깨 MRI",
  spine: "척추(목, 허리) MRI",
  modifier: "공통 등급 및 수식어",
};

export const MRI_SAMPLE_REPORTS: {
  id: string;
  label: string;
  regionLabel: string;
  text: string;
}[] = [
  {
    id: "knee-sample",
    label: "무릎 MRI 판독지 예시",
    regionLabel: "무릎",
    text: [
      "1. Horizontal tear involving the posterior horn of medial meniscus (Grade 3 signal).",
      "2. Small to moderate joint effusion in the suprapatellar pouch with a small Baker's cyst.",
      "3. Chondromalacia patellae, Outerbridge grade 2, with mild subchondral bone marrow edema.",
      "4. ACL, PCL, MCL, and LCL are intact without evidence of tear.",
    ].join("\n"),
  },
  {
    id: "shoulder-sample",
    label: "어깨 MRI 판독지 예시",
    regionLabel: "어깨",
    text: [
      "1. Articular-sided partial-thickness tear of the supraspinatus tendon (approximately 40% thickness) without tendon retraction.",
      "2. Mild subacromial-subdeltoid bursitis with type II downsloping acromial spur.",
      "3. Biceps long head tendon is intact within the bicipital groove. No SLAP or Bankart lesion.",
      "4. No significant fatty infiltration or muscle atrophy of rotator cuff muscles.",
    ].join("\n"),
  },
  {
    id: "spine-sample",
    label: "허리 MRI 판독지 예시",
    regionLabel: "척추",
    text: [
      "1. L4-5: Central to left paracentral disc protrusion (HNP) with mild left L5 nerve root compression.",
      "2. L4-5: Ligamentum flavum hypertrophy and facet joint arthropathy causing moderate central spinal stenosis.",
      "3. L5-S1: Diffuse disc bulging with posterior annular fissure (HIZ), without significant neural foraminal stenosis.",
      "4. No evidence of spondylolisthesis or acute fracture.",
    ].join("\n"),
  },
];

export const MRI_TERMS: MriTermEntry[] = [
  // ================= 무릎 MRI (16개) =================
  {
    id: "meniscus-tear",
    region: "knee",
    englishTerm: "Meniscus tear (Medial / Lateral, MMPH / LMPH / MMAH / LMAH)",
    koreanName: "반월상 연골판 파열 (내측 / 외측)",
    chipLabel: "Meniscus tear (연골판 파열)",
    keywords: ["meniscus tear", "meniscal tear", "medial meniscus", "lateral meniscus", "mm tear", "lm tear", "mmph", "mmah", "lmph", "lmah", "mmpr", "lmpr", "반월상연골판 파열", "연골판 파열"],
    patterns: [
      /\b(?:medial|lateral)?\s*menisc(?:us|al)\s+(?:posterior\s+horn\s+|anterior\s+horn\s+|body\s+)*(?:tear|rupture)\b/i,
      /\b(?:tear|rupture)\s*(?:,|:|of|in|at|involving)\s*(?:the\s+)?(?:posterior\s+horn\s+of\s+|anterior\s+horn\s+of\s+)?(?:medial\s+|lateral\s+)?menisc(?:us|al)\b/i,
      /\b(?:mm|lm|mmph|mmah|mmb|mmpr|lmph|lmah|lmb|lmpr)\s+tear\b|\b(?:tear|rupture)\s*(?:,|:|of|at|in)\s*(?:[a-z\s,]+\b)?(?:mm|lm|mmph|mmah|mmb|mmpr|lmph|lmah|lmb|lmpr)\b/i,
      /반월상\s*연골판\s*파열|내측\s*연골판\s*파열|외측\s*연골판\s*파열/,
    ],
    urgencyLevel: "check",
    plainSummary: "무릎 위아래 뼈 사이에서 충격을 흡수하는 C자 모양 쿠션(반월상 연골판)에 금이 가거나 찢어진 소견입니다.",
    doctorNote:
      "판독지에서는 약어로 MMPH(내측 연골판 후각), MMAH(내측 연골판 전각), LMPH(외측 연골판 후각), LMAH(외측 연골판 전각)처럼 부위를 줄여 적는 경우가 많습니다. MRI에 파열이 적혀 있어도 모두 수술하는 것은 아니며, 무릎이 특정 각도에서 걸려 안 펴지는 잠김 현상(locking)이나 젊은 층의 급성 외상성 파열은 봉합 등 수술을 적극 검토하지만 중장년층의 퇴행성 파열은 허벅지 근력 재활과 주사, 약물 치료를 먼저 시행하는 경우가 많습니다.",
    avoidAndAction:
      "쪼그려 앉기, 양반다리, 90도 이상 깊게 앉는 스쿼트는 찢어진 연골판(특히 후각, PH)을 강하게 비틀어 틈을 넓히므로 피해야 합니다.",
    clinicQuestion:
      "제 연골판 파열은 나이 변화에 따른 퇴행성 파열인가요, 아니면 무릎이 걸리는 기계적 증상이 있어 수술을 고려해야 하는 형태인가요?",
    relatedLinks: [
      { label: "반월상 연골판 파열 질환 사전", href: "/disease/meniscus-tear/", badge: "질환 사전" },
      { label: "반월상연골판 파열, 수술과 재활의 기준", href: "/blog/2026-11-28-chapter4-meniscus-surgery-criteria/", badge: "팩트체크" },
      { label: "연골판 파열 시 스쿼트 위험성과 대체 재활", href: "/blog/2026-08-02-meniscus-squat/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "meniscus-horn-abbreviations",
    region: "knee",
    englishTerm: "MMPH / MMAH / LMPH / LMAH (MM / LM Posterior & Anterior Horn)",
    koreanName: "반월상 연골판 부위 약어 (내측/외측 및 전각/후각/체부)",
    chipLabel: "MMPH / LMAH 외 (연골판 약어)",
    keywords: ["mmph", "mmah", "mmb", "mmpr", "lmph", "lmah", "lmb", "lmpr", "posterior horn", "anterior horn", "연골판 후각", "연골판 전각"],
    patterns: [
      /\b(?:mmph|mmah|mmb|mmpr|lmph|lmah|lmb|lmpr)\b/i,
      /\b(?:posterior|anterior)\s+horn\s+of\s+(?:the\s+)?(?:medial|lateral)(?:\s+and\s+(?:medial|lateral))?\s+menisc(?:us|al)\b/i,
      /\b(?:medial|lateral)\s+menisc(?:us|al)\s+(?:posterior|anterior)\s+horn\b/i,
      /(?:내측|외측)\s*(?:반월상\s*)?연골판\s*(?:후각|전각|체부)/,
    ],
    urgencyLevel: "caution",
    plainSummary: "무릎 안쪽(MM)과 바깥쪽(LM) C자 연골판 중 앞쪽 뿔(전각, AH), 중간 몸통(체부, Body), 뒤쪽 뿔(후각, PH) 어디에 병변이 있는지 가리키는 표준 약어입니다.",
    doctorNote:
      "무릎 판독지에서 ACL만큼 자주 쓰이는 필수 약어입니다. MM은 내측 반월상 연골판(Medial Meniscus), LM은 외측 반월상 연골판(Lateral Meniscus)이고, 뒤에 붙는 AH는 앞쪽 뿔인 전각(Anterior Horn), PH는 뒤쪽 뿔인 후각(Posterior Horn), PR은 뼈에 붙는 뒤쪽 뿌리(Posterior Root)를 뜻합니다. 한국인은 좌식 생활과 무릎 구부림 때문에 체중이 실리는 내측 후각(MMPH) 손상이 가장 흔합니다.",
    avoidAndAction:
      "후각(MMPH, LMPH) 병변이 있을 때는 무릎을 깊게 구부리는 쪼그려 앉기와 계단 두 칸씩 오르기를 피하고, 전각(MMAH, LMAH) 병변이 있을 때는 무릎을 뒤로 과하게 꺾어 잠그는 과신전 자세를 피하세요.",
    clinicQuestion:
      "연골판의 앞쪽(전각), 중간(체부), 뒤쪽(후각) 중 손상된 위치가 체중 부하에 얼마나 영향을 주는 자리인가요?",
    relatedLinks: [
      { label: "반월상 연골판 파열 질환 사전", href: "/disease/meniscus-tear/", badge: "질환 사전" },
      { label: "추워서 무릎 시큰한 줄 알았는데? 관절염 vs 연골판 파열 구별", href: "/blog/2026-12-10-briefing-winter-knee-pain-meniscus/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "meniscus-degeneration-signal",
    region: "knee",
    englishTerm: "Meniscal degeneration / Intrameniscal signal (Grade 1-3)",
    koreanName: "반월상 연골판 퇴행 및 내부 신호 변화 (등급)",
    chipLabel: "Meniscal degeneration / Grade 1-3",
    keywords: ["meniscal degeneration", "intrameniscal signal", "mucoid degeneration", "grade 1", "grade 2", "grade 3 signal", "transverse increased signal", "연골판 퇴행"],
    patterns: [
      /\bmenisc(?:us|al)\s+(?:mucoid\s+)?degeneration\b/i,
      /\bintrameniscal\s+(?:high\s+)?signal\b/i,
      /\b(?:transverse\s+|horizontal\s+|linear\s+|globular\s+)?(?:increased|high)\s+signal\s+(?:intensity\s+)?(?:at|in|of|involving)\s+(?:the\s+)?(?:posterior\s+horn\s+of\s+|anterior\s+horn\s+of\s+)?(?:the\s+)?(?:medial|lateral)(?:\s+and\s+(?:medial|lateral))?\s+menisc(?:us|al)\b/i,
      /\bmucoid\s+degeneration\s+of\s+(?:the\s+)?(?:medial|lateral)?\s*meniscus\b/i,
      /\bgrade\s*(?:1|2|3|i|ii|iii)\s+signal\b/i,
      /연골판\s*퇴행|점액성\s*변성|연골판\s*신호\s*변화/,
    ],
    urgencyLevel: "caution",
    plainSummary: "연골판 내부가 세월과 반복 사용으로 닳거나 수분 함량이 변해 MRI 화면에서 하얗게 신호가 잡히는 상태입니다.",
    doctorNote:
      "연골판 내부 신호는 보통 Grade 1-3으로 나눕니다. Grade 1과 Grade 2는 연골판 안쪽에만 노화성 변화가 머물러 있고 바깥 표면까지는 찢어지지 않은 상태여서 수술 대상이 아닙니다. Grade 3은 흰 신호가 연골판 표면까지 닿아 실제 파열로 간주하는 단계입니다.",
    avoidAndAction:
      "Grade 1-2 퇴행 단계라면 무릎을 아끼느라 안 움직이기보다 통증 없는 범위의 대퇴사두근과 둔근 강화 운동을 시작하는 편이 연골판 수명을 지키는 데 유리합니다.",
    clinicQuestion:
      "판독지의 신호 변화가 연골판 안쪽에만 머문 퇴행(Grade 1-2)인가요, 아니면 관절 표면까지 이어진 파열(Grade 3)인가요?",
    relatedLinks: [
      { label: "관절염 vs 반월상연골판 파열 구별과 MRI 기준", href: "/blog/2026-12-10-briefing-winter-knee-pain-meniscus/", badge: "전문의 브리핑" },
      { label: "무릎 셀프 재활 루틴 따라하기", href: "/tools/rehab-routine/knee/", badge: "실전 도구" },
    ],
  },
  {
    id: "meniscus-root-bucket-tear",
    region: "knee",
    englishTerm: "Root tear / Bucket-handle / Complex / Horizontal tear",
    koreanName: "연골판 파열 세부 모양 (뿌리, 양동이손잡이, 복합, 수평 파열)",
    chipLabel: "Root / Bucket-handle / Horizontal tear",
    keywords: ["root tear", "bucket-handle", "bucket handle", "complex tear", "horizontal tear", "radial tear", "flap tear", "뿌리 파열", "수평 파열", "복합 파열"],
    patterns: [
      /\b(?:posterior\s+)?root\s+tear\b/i,
      /\bbucket[\s-]*handle\s+tear\b/i,
      /\b(?:horizontal|radial|complex|longitudinal|vertical|flap|oblique)\s+(?:cleavage\s+)?tear\b/i,
      /연골판\s*뿌리\s*파열|양동이\s*손잡이|수평\s*파열|방사형\s*파열|복합\s*파열/,
    ],
    urgencyLevel: "check",
    plainSummary: "연골판이 찢어진 방향과 모양을 설명하는 용어로, 향후 치료 방침(재활 우선 vs 봉합술)을 가르는 핵심 단서입니다.",
    doctorNote:
      "Horizontal tear(수평 파열)는 중장년층 퇴행성 변화에서 흔해 비수술 재활로 잘 조절되는 경우가 많습니다. 반면 Root tear(뼈에 붙는 뿌리 부위 파열)는 무릎에서 " +
      "'뚝' 소리와 함께 쿠션 기능이 한꺼번에 사라져 관절염이 빨리 진행할 수 있고, Bucket-handle tear(양동이 손잡이처럼 찢어진 조각이 관절 중앙으로 뒤집혀 끼인 파열)는 무릎이 안 펴지는 원인이 되어 조기 정형외과 진찰이 중요합니다.",
    avoidAndAction:
      "특히 뿌리 파열이나 양동이손잡이 파열이 의심될 때는 억지로 무릎을 꺾어 펴거나 체중을 실어 비트는 동작을 즉시 멈추고 전문의 진료를 받아야 합니다.",
    clinicQuestion:
      "찢어진 모양(수평, 방사형, 뿌리, 복합 등)을 볼 때 쿠션 기능을 살리는 봉합이 필요한 위치인가요, 비수술 재활로 지켜볼 수 있는 형태인가요?",
    relatedLinks: [
      { label: "반월상 연골판 봉합술 맞춤 재활 가이드", href: "/blog/2026-08-21-meniscus-repair-guide/", badge: "전문의 브리핑" },
      { label: "연골판 절제술 후 0-12주 재활 로드맵", href: "/blog/2026-08-22-meniscectomy-rehab/", badge: "전문의 브리핑" },
      { label: "무릎, 어깨 수술 후 재활 주차 계산기", href: "/tools/rehab-timeline/", badge: "실전 도구" },
    ],
  },
  {
    id: "acl-tear",
    region: "knee",
    englishTerm: "ACL tear (Anterior cruciate ligament, Partial / Complete)",
    koreanName: "전방십자인대 파열 (부분 / 완전)",
    chipLabel: "ACL tear (전방십자인대)",
    keywords: ["acl tear", "anterior cruciate ligament", "acl rupture", "acl sprain", "전방십자인대 파열"],
    patterns: [
      /\b(?:partial|complete|full[\s-]*thickness|high[\s-]*grade|low[\s-]*grade)?\s*(?:acl|anterior\s+cruciate\s+ligament)\s+(?:tear|rupture|injury|sprain|discontinuity|mucoid\s+degeneration)\b/i,
      /\b(?:tear|rupture|discontinuity)\s+of\s+(?:the\s+)?(?:acl|anterior\s+cruciate\s+ligament)\b/i,
      /\b(?:acl|anterior\s+cruciate\s+ligament)\b/i,
      /전방\s*십자\s*인대(?:\s*(?:부분\s*|완전\s*)?(?:파열|손상))?/,
    ],
    urgencyLevel: "check",
    plainSummary: "정강이뼈가 앞으로 밀리지 않게 잡아주고 회전 안정성을 지키는 무릎 중앙 핵심 인대(전방십자인대)가 손상된 소견입니다.",
    doctorNote:
      "Partial tear는 인대 다발 일부가 남았거나 늘어난 상태이고, Complete tear(또는 full-thickness rupture)는 완전히 끊어진 상태입니다. 최근 연구에서도 MRI 파열 여부만이 아니라 환자의 나이, 방향 전환 스포츠(축구, 농구, 스키) 복귀 희망 여부, 일상 중 무릎이 덜컥 빠지는 불안정성(giving way) 유무를 종합해 재건술과 체계적 비수술 재활 중 최적의 길을 결정합니다.",
    avoidAndAction:
      "진료 전까지는 달리기 중 급정지, 축구나 배드민턴 같은 회전 동작을 중단하고, 부기를 가라앉히며 무릎이 0도로 곧게 펴지는지 확인하세요.",
    clinicQuestion:
      "인대 손상 정도와 제 활동량을 고려할 때 체계적인 근력 재활을 먼저 해볼 수 있나요, 아니면 이차 연골판 손상을 막기 위해 재건술이 유리한가요?",
    relatedLinks: [
      { label: "전방십자인대 파열 질환 사전", href: "/disease/acl-tear/", badge: "질환 사전" },
      { label: "전방십자인대 파열, 비수술 재활 vs 수술 2026 팩트체크", href: "/blog/2026-12-30-chapter4-acl-surgery-vs-rehab-swe/", badge: "팩트체크" },
      { label: "전방십자인대 재건술 환자 맞춤 가이드", href: "/blog/2026-08-16-acl-reconstruction/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "pcl-tear",
    region: "knee",
    englishTerm: "PCL tear (Posterior cruciate ligament)",
    koreanName: "후방십자인대 파열",
    chipLabel: "PCL tear (후방십자인대)",
    keywords: ["pcl tear", "posterior cruciate ligament", "pcl injury", "후방십자인대 파열"],
    patterns: [
      /\b(?:pcl|posterior\s+cruciate\s+ligament)\s+(?:tear|rupture|injury|sprain)\b/i,
      /\b(?:tear|rupture|injury)\s+of\s+(?:the\s+)?(?:pcl|posterior\s+cruciate\s+ligament)\b/i,
      /\b(?:pcl|posterior\s+cruciate\s+ligament)\b/i,
      /후방\s*십자\s*인대(?:\s*(?:파열|손상))?/,
    ],
    urgencyLevel: "check",
    plainSummary: "무릎을 굽힌 채 정강이 앞쪽을 부딪혔을 때 주로 다치며, 정강이뼈가 뒤로 밀리지 않게 막아주는 후방십자인대의 손상입니다.",
    doctorNote:
      "후방십자인대는 전방십자인대보다 굵고 혈류 공급이 좋아서, 다른 인대 복합 손상이 없다면 보조기 고정과 대퇴사두근 집중 재활 등 보존적 치료로 회복되는 비율이 꽤 높습니다. 초기 6주 동안 정강이가 중력 때문에 뒤로 처지지 않게 받쳐주는 관리가 예후를 좌우합니다.",
    avoidAndAction:
      "초기에는 무릎 뒤쪽 오금을 강하게 굽히는 햄스트링 컬 운동이 정강이를 뒤로 당겨 인대 치유를 방해하므로 피해야 합니다.",
    clinicQuestion:
      "단독 손상인지 다른 인대 동반 손상이 있는지 궁금하며, 보조기 착용과 초기 6주 재활 프로토콜로 비수술 회복을 기대할 수 있는 단계인가요?",
    relatedLinks: [
      { label: "후방십자인대 파열 질환 사전", href: "/disease/pcl-tear/", badge: "질환 사전" },
      { label: "후방십자인대 손상 후 6주 골든타임 재활 가이드", href: "/blog/2026-09-03-pcl-rehab-6weeks/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "mcl-lcl-collateral",
    region: "knee",
    englishTerm: "MCL / LCL sprain or tear (Collateral ligament)",
    koreanName: "내측 / 외측 측부인대 염좌 및 파열",
    chipLabel: "MCL / LCL (측부인대 손상)",
    keywords: ["mcl tear", "mcl sprain", "lcl tear", "lcl sprain", "medial collateral ligament", "lateral collateral ligament", "측부인대"],
    patterns: [
      /\b(?:mcl|lcl|medial\s+collateral\s+ligament|lateral\s+collateral\s+ligament|fibular\s+collateral\s+ligament)\s+(?:grade\s*[1-3i-iii]+\s+)?(?:sprain|tear|injury|rupture)\b/i,
      /\b(?:sprain|tear|rupture)\s+of\s+(?:the\s+)?(?:mcl|lcl|medial\s+collateral\s+ligament|lateral\s+collateral\s+ligament)\b/i,
      /\b(?:mcl|lcl|medial\s+collateral\s+ligament|lateral\s+collateral\s+ligament)\b/i,
      /(?:내측|외측)\s*측부\s*인대(?:\s*(?:염좌|파열|손상))?/,
    ],
    urgencyLevel: "caution",
    plainSummary: "무릎 양옆에서 다리가 좌우로 꺾이지 않도록 버텨주는 인대(안쪽 MCL, 바깥쪽 LCL)가 늘어나거나 찢어진 소견입니다.",
    doctorNote:
      "손상 정도에 따라 Grade 1(미세 늘어남), Grade 2(부분 파열), Grade 3(완전 파열)으로 적힙니다. 특히 무릎 안쪽의 MCL은 관절 바깥쪽에 위치해 피가 잘 통하므로 단독 손상은 보조기 보호와 단계별 재활로 수술 없이 아무는 경우가 많습니다. 다만 바깥쪽 LCL이나 후외측 구조물 복합 손상, 십자인대 동반 파열 여부는 꼭 함께 확인해야 합니다.",
    avoidAndAction:
      "무릎이 안쪽(X자 다리 방향)이나 바깥쪽으로 꺾이는 옆 방향 하중, 평영 발차기 동작을 당분간 삼가세요.",
    clinicQuestion:
      "측부인대 손상이 몇 단계(Grade)에 해당하며, 보조기 착용 기간과 체중 부하 운동 시점은 어떻게 잡으면 될까요?",
    relatedLinks: [
      { label: "무릎 재활의 핵심, 고유수용성 감각 깨우기", href: "/blog/2026-08-04-knee-proprioception-rehab/", badge: "전문의 브리핑" },
      { label: "무릎 수술 환자를 위한 4방향 고관절 운동", href: "/blog/2026-06-28-knee-4way-hip-rehab/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "joint-effusion",
    region: "knee",
    englishTerm: "Joint effusion / Suprapatellar effusion",
    koreanName: "관절 삼출액 (무릎에 물이 참)",
    chipLabel: "Joint effusion (관절 물 참)",
    keywords: ["joint effusion", "suprapatellar effusion", "knee effusion", "관절 삼출", "무릎 물"],
    patterns: [
      /\b(?:joint|knee|suprapatellar)\s+effusion\b/i,
      /\beffusion\s+in\s+(?:the\s+)?(?:knee|joint|suprapatellar)/i,
      /\bfluid\s+collection\s+in\s+(?:the\s+)?(?:knee\s+)?joint(?:\s+space|\s+cavity)?\b/i,
      /관절\s*삼출|관절액\s*증가|무릎에\s*물/,
    ],
    urgencyLevel: "caution",
    plainSummary: "관절 내부에 자극이나 염증이 생겨 윤활액(관절액)이 평소보다 많이 고인, 흔히 '무릎에 물이 찼다'고 부르는 소견입니다.",
    doctorNote:
      "Suprapatellar pouch는 무릎 앞 뚜껑뼈(슬개골) 위쪽 주머니 공간으로 물이 가장 먼저 차오르는 곳입니다. 물이 찬 것 자체가 병명이라기보다 연골 마모, 연골판 자극, 활막염 등 관절 내부에 불이 났다는 결과 신호입니다. 또한 관절 안에 물이 차면 신경 반사로 허벅지 앞 근육에 힘이 안 들어가는 관절발생 근육억제(AMI) 현상이 생겨 다리가 급격히 가늘어질 수 있습니다.",
    avoidAndAction:
      "열감과 붓기가 심할 때는 온찜질 대신 냉찜질을 하고, 침대에 누워 무릎 뒤를 바닥에 지그시 누르는 안전한 등척성 수축부터 시작하세요.",
    clinicQuestion:
      "무릎에 물이 차게 만든 근본 원인(연골, 연골판, 활막염 등)은 무엇이며, 물을 빼는 처치가 필요한 양인가요?",
    relatedLinks: [
      { label: "물 찬 무릎에도 운동이 필요한 이유 (AMI와 0도 신전)", href: "/blog/2026-11-19-briefing-knee-ami-effusion/", badge: "전문의 브리핑" },
      { label: "무릎 연골주사 vs 스테로이드 vs 프롤로 주사 기준", href: "/blog/2026-12-02-chapter4-knee-injection-guide/", badge: "팩트체크" },
    ],
  },
  {
    id: "bakers-cyst",
    region: "knee",
    englishTerm: "Baker's cyst / Popliteal cyst",
    koreanName: "베이커 낭종 (오금 물혹)",
    chipLabel: "Baker's cyst (베이커 낭종)",
    keywords: ["baker's cyst", "baker cyst", "bakers cyst", "popliteal cyst", "베이커 낭종", "슬와 낭종"],
    patterns: [
      /\bbaker(?:'s|s)?\s+cyst\b/i,
      /\bpopliteal\s+cyst\b/i,
      /베이커\s*낭종|슬와\s*낭종|오금\s*물혹/,
    ],
    urgencyLevel: "reassuring",
    plainSummary: "무릎 관절 안에 늘어난 관절액이 뒤쪽 오금의 약한 틈으로 밀려 나가 볼록한 물주머니를 만든 양성 물혹입니다.",
    doctorNote:
      "이름에 cyst(낭종, 혹)가 들어가 종양일까 봐 놀라는 분이 많지만 암이나 나쁜 종양이 전혀 아닙니다. 성인에서는 무릎 안쪽의 퇴행성 관절염이나 반월상 연골판 파열 때문에 물이 많이 만들어져 뒤로 넘어간 경우가 대부분입니다. 따라서 물혹만 떼어내기보다 무릎 안쪽 염증을 가라앉히면 낭종 크기도 자연히 줄어드는 경우가 흔합니다.",
    avoidAndAction:
      "오금 뒤쪽을 강하게 주무르거나 꾹꾹 누르면 물주머니가 터져 종아리가 붓고 아플 수 있으니 강한 마사지는 피하세요.",
    clinicQuestion:
      "오금 물혹을 따로 건드릴 필요가 있나요, 아니면 무릎 안쪽 관절염이나 연골판 문제를 먼저 다스리면 자연히 줄어드나요?",
    relatedLinks: [
      { label: "퇴행성 슬관절염(무릎 관절염) 질환 사전", href: "/disease/knee-arthritis/", badge: "질환 사전" },
      { label: "물 찬 무릎과 관절발생 근육억제(AMI) 원리", href: "/blog/2026-11-19-briefing-knee-ami-effusion/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "chondromalacia-cartilage-defect",
    region: "knee",
    englishTerm: "Chondromalacia / Cartilage defect (Outerbridge / ICRS grade)",
    koreanName: "연골연화증 및 관절연골 결손 (연골 손상 등급)",
    chipLabel: "Chondromalacia / Cartilage defect",
    keywords: ["chondromalacia", "cartilage defect", "chondral defect", "chondral loss", "outerbridge", "icrs grade", "full-thickness chondral", "연골연화증", "연골 결손"],
    patterns: [
      /\bchondromalacia(?:\s+patella[e]?)?\b/i,
      /\b(?:cartilage|chondral|osteochondral|articular\s+cartilage)\s+(?:defect|loss|erosion|fissuring|thinning|delamination|lesion|surface\s+irregularity)\b/i,
      /\b(?:outerbridge|icrs)\s+grade\s*(?:[1-4]|i|ii|iii|iv)\b/i,
      /연골\s*연화증|연골\s*결손|연골\s*미란|골연골\s*손상/,
    ],
    urgencyLevel: "caution",
    plainSummary: "뼈 끝을 매끄럽게 감싸는 유리연골이 말랑해지거나(연화증) 패이고 벗겨진(결손) 정도를 1-4단계로 나타낸 소견입니다.",
    doctorNote:
      "Outerbridge 또는 ICRS 등급 기준 Grade 1은 연골 표면이 무른 단계, Grade 2는 두께 절반 미만 실금, Grade 3은 절반 이상 깊게 패인 단계, Grade 4는 연골이 다 벗겨져 아래 뼈(연골하골)가 드러난 단계입니다. 초기-중등도(Grade 1-2)는 체중 조절과 허벅지, 엉덩이 근육 재활로 관절 압력을 줄여주는 것이 핵심이며, 국소적인 Grade 3-4 결손은 결손 크기와 나이에 따라 주사 치료나 연골 재생 수술 여부를 상의합니다.",
    avoidAndAction:
      "계단 내려가기나 가파른 하산처럼 슬개골과 대퇴골 사이 압력이 체중의 몇 배로 치솟는 동작을 줄이고 평지 걷기나 실내 자전거(안장 높게)로 전환하세요.",
    clinicQuestion:
      "연골 손상의 깊이(Grade)와 면적을 볼 때 주사 및 근력 재활로 보호하며 쓸 수 있는 단계인가요?",
    relatedLinks: [
      { label: "무릎 연골 결손(골연골 손상) 질환 사전", href: "/disease/cartilage-defect/", badge: "질환 사전" },
      { label: "슬개골 가동성 운동: 무릎 재활의 필수 열쇠", href: "/blog/2026-07-06-patellar-mobility/", badge: "전문의 브리핑" },
      { label: "무릎연골 수술과 CPM 재활 가이드", href: "/blog/2026-08-27-cpm-rehab-guide/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "knee-osteoarthritis-osteophyte",
    region: "knee",
    englishTerm: "Osteoarthritis / Osteophyte / Joint space narrowing",
    koreanName: "퇴행성 관절염, 골극(뼈 웃자람), 관절 간격 협소",
    chipLabel: "Osteoarthritis / Osteophyte (관절염)",
    keywords: ["osteoarthritis", "osteophyte", "marginal spur", "joint space narrowing", "tricompartmental", "퇴행성 관절염", "골극"],
    patterns: [
      /\bosteoarthrit(?:is|ic)\b/i,
      /\b(?:marginal\s+)?osteophyte[s]?\b/i,
      /\bjoint\s+space\s+narrowing\b/i,
      /퇴행성\s*(?:슬)?관절염|골극|관절\s*간격\s*협소/,
    ],
    urgencyLevel: "caution",
    plainSummary: "관절 연골이 점차 닳아 뼈 사이 간격이 좁아지고, 압력을 분산하려고 관절 가장자리 뼈가 뾰족하게 자라난(골극) 퇴행성 변화입니다.",
    doctorNote:
      "MRI에서 골극(osteophyte)이나 퇴행성 변화가 보인다고 해서 곧장 인공관절 수술을 하는 것은 아닙니다. 영상 소견보다 환자가 실제로 걸을 때 느끼는 통증과 다리 정렬(O다리 변형 정도), 일상생활 제약이 훨씬 중요합니다. 적절한 근력 운동으로 무릎 주변 근육 충격을 분산시키면 진행 속도를 늦추고 통증을 크게 줄일 수 있습니다.",
    avoidAndAction:
      "바닥 좌식 생활(무릎 꿇기, 걸레질)을 의자, 침대 중심 입식 생활로 바꾸고 하지 직거상(SLR) 운동으로 허벅지 앞 근육을 먼저 깨우세요.",
    clinicQuestion:
      "현재 관절염 진행 단계에서 비수술 치료(운동, 약물, 주사)로 충분히 관리 가능한지, 체중 부하 엑스레이상 다리 축 정렬은 어떤지 궁금합니다.",
    relatedLinks: [
      { label: "퇴행성 슬관절염 질환 사전", href: "/disease/knee-arthritis/", badge: "질환 사전" },
      { label: "하지 직거상 운동(SLR) 핵심 재활 가이드", href: "/blog/2026-07-05-slr-exercise/", badge: "전문의 브리핑" },
      { label: "무릎 인공관절 전치환술(TKA) 맞춤 재활 가이드", href: "/blog/2026-08-18-tka-rehabilitation/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "bone-marrow-edema-bruise",
    region: "knee",
    englishTerm: "Bone marrow edema / Subchondral edema / Bone bruise",
    koreanName: "골수 부종, 연골하골 부종, 골타박상(뼈 멍)",
    chipLabel: "Bone marrow edema (골수 부종/뼈 멍)",
    keywords: ["bone marrow edema", "subchondral edema", "bone bruise", "bone contusion", "subchondral cyst", "골수 부종", "골타박"],
    patterns: [
      /\bbone\s+marrow\s+edema\b/i,
      /\bsubchondral\s+(?:bone\s+)?(?:marrow\s+)?(?:edema|cyst[s]?)\b/i,
      /\bbone\s+(?:bruise|contusion)[s]?\b/i,
      /골수\s*부종|연골하\s*부종|골\s*타박상|뼈\s*멍/,
    ],
    urgencyLevel: "caution",
    plainSummary: "엑스레이에는 안 보이지만 MRI에서만 확인되는 소견으로, 뼈 내부 해면골에 충격이나 압력이 몰려 미세한 멍과 수분(부종)이 찬 상태입니다.",
    doctorNote:
      "다친 직후라면 뼈끼리 부딪혀 생긴 골타박상(bone bruise)인 경우가 많고, 다친 적 없는 중장년층이라면 연골이 얇아진 자리 아래쪽 뼈가 체중 스트레스를 그대로 받아 생긴 연골하 부종(subchondral edema)인 경우가 많습니다. 뼈 안에 부종이 있으면 욱신거리는 실제 통증과 연관이 깊어 일정 기간 충격 부하를 줄여주어야 가라앉습니다.",
    avoidAndAction:
      "골수 부종이 빠지는 수주 동안은 줄넘기, 달리기, 장거리 등산 같은 반복 충격 운동을 쉬고 체중 부하를 조절해야 합니다.",
    clinicQuestion:
      "뼈 속 부종이 가라앉을 때까지 일상 보행은 그대로 해도 되는지, 아니면 목발이나 운동 제한으로 하중을 덜어줘야 하는 수준인가요?",
    relatedLinks: [
      { label: "무릎 수술 및 손상 후 체중 부하 시기 가이드", href: "/blog/2026-08-03-knee-surgery-weight-bearing/", badge: "전문의 브리핑" },
      { label: "진료실 준비 1장 요약표 만들기", href: "/tools/clinic-prep/", badge: "실전 도구" },
    ],
  },
  {
    id: "patellar-quadriceps-tendinopathy",
    region: "knee",
    englishTerm: "Patellar tendinitis / Quadriceps tendinopathy",
    koreanName: "슬개건염 및 대퇴사두건병증",
    chipLabel: "Patellar tendinopathy (슬개건염)",
    keywords: ["patellar tendinitis", "patellar tendinopathy", "patellar tendinosis", "quadriceps tendinopathy", "jumper's knee", "슬개건염"],
    patterns: [
      /\b(?:patellar|quadriceps)\s+tendin(?:itis|osis|opathy)\b/i,
      /\bjumper(?:'s|s)?\s+knee\b/i,
      /슬개건(?:염|병증)|대퇴사두건(?:염|병증)/,
    ],
    urgencyLevel: "caution",
    plainSummary: "무릎 앞쪽 뚜껑뼈 위아래를 연결하는 굵은 힘줄(대퇴사두건, 슬개건)에 과부하가 쌓여 미세 손상과 부종이 생긴 소견입니다.",
    doctorNote:
      "점프나 달리기, 급격한 하체 웨이트를 한 뒤 무릎 바로 아래 앞쪽이 찌릿할 때 흔히 나타납니다. 단순 급성 염증(tendinitis)을 넘어 힘줄 콜라겐 섬유가 푸석해진 건병증(tendinosis) 단계라면 무조건 쉬기만 해서는 재발하기 쉽고, 통증 신호등을 지키며 천천히 버티며 내려가는 신장성 수축 재활이 힘줄 회복의 핵심입니다.",
    avoidAndAction:
      "반동을 주는 빠른 점프 스쿼트는 멈추고, 통증이 3점 이하인 범위에서 천천히 버티는 등척성 및 신장성 근력 훈련으로 전환하세요.",
    clinicQuestion:
      "힘줄 내부에 부분 파열까지 동반된 상태인가요, 아니면 점진적인 신장성 재활 운동을 바로 시작해도 되는 건병증 단계인가요?",
    relatedLinks: [
      { label: "재활 운동의 기본, 신장성 수축의 원리와 적용법", href: "/blog/2026-09-01-eccentric-contraction/", badge: "전문의 브리핑" },
      { label: "운동 중 통증 신호등 공식 가이드", href: "/blog/2026-12-06-briefing-pain-traffic-light/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "plica-fat-pad-impingement",
    region: "knee",
    englishTerm: "Medial plica / Hoffa's fat pad impingement",
    koreanName: "추벽 증후군 및 슬개하 지방체 충돌",
    chipLabel: "Plica / Hoffa's fat pad (추벽/지방체)",
    keywords: ["medial plica", "plica syndrome", "hoffa", "fat pad impingement", "infrapatellar fat pad", "추벽", "지방체"],
    patterns: [
      /\b(?:medial\s+|suprapatellar\s+)?plica(?:\s+syndrome|\s+thickening)?\b/i,
      /\b(?:hoffa(?:'s|s)?|infrapatellar|prefemoral)\s+fat\s+pad\s+(?:impingement|edema|inflammation)\b/i,
      /추벽\s*(?:증후군|비후)|지방체\s*(?:충돌|부종|염증)/,
    ],
    urgencyLevel: "reassuring",
    plainSummary: "무릎 안쪽의 얇은 막 주름(추벽)이나 슬개골 아래 지방 쿠션(호파 지방체)이 관절 사이에 반복해서 끼여 부은 상태입니다.",
    doctorNote:
      "추벽(plica) 자체는 태아 시기부터 많은 사람이 원래 가지고 있는 정상 흔적 구조물입니다. 따라서 MRI에 plica가 적혀 있다고 모두 병은 아니며, 반복 마찰로 두꺼워져 딱딱 소리와 앞쪽 통증을 유발할 때만 치료 대상이 됩니다. 대부분 스트레칭, 자세 교정(무릎 과신전 습관 교정), 약물 치료로 호전됩니다.",
    avoidAndAction:
      "서 있을 때 무릎을 뒤로 끝까지 꺾어 잠그는 습관(과신전)이 앞쪽 지방체를 짓누르므로 무릎을 아주 살짝 부드럽게 풀고 서는 연습을 하세요.",
    clinicQuestion:
      "판독지에 적힌 추벽이나 지방체 부종이 지금 제 앞쪽 무릎 통증의 직접 원인인가요, 아니면 우연히 함께 보인 소견인가요?",
    relatedLinks: [
      { label: "슬개골 가동성 운동 가이드", href: "/blog/2026-07-06-patellar-mobility/", badge: "전문의 브리핑" },
      { label: "러너스 니(무릎 바깥, 앞쪽 통증) 재활 가이드", href: "/blog/2026-11-16-chapter1-guide/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "ocd-sifk",
    region: "knee",
    englishTerm: "Osteochondritis dissecans (OCD) / Subchondral insufficiency fracture",
    koreanName: "박리성 골연골염 및 연골하 부전골절",
    chipLabel: "OCD / Insufficiency fracture",
    keywords: ["osteochondritis dissecans", "subchondral insufficiency fracture", "sifk", "spontaneous osteonecrosis", "sonk", "박리성 골연골염", "부전골절"],
    patterns: [
      /\bosteochondritis\s+dissecans\b|\bocd\s+lesion\b/i,
      /\bsubchondral\s+insufficiency\s+fracture\b|\bsifk\b/i,
      /\bspontaneous\s+osteonecrosis\b|\bsonk\b/i,
      /박리성\s*골연골염|연골하\s*부전\s*골절/,
    ],
    urgencyLevel: "check",
    plainSummary: "연골 바로 아래 받침대 역할을 하는 뼈(연골하골)에 미세 피로골절이 생기거나 뼈-연골 조각이 본체에서 들뜨는 소견입니다.",
    doctorNote:
      "청소년과 젊은 층에서는 반복 충격으로 뼈와 연골 조각이 분리되는 박리성 골연골염(OCD)이, 중노년층(특히 골다공증이나 연골판 뿌리 파열 동반 시)에서는 갑작스러운 극심한 통증과 함께 연골하 부전골절(SIFK)이 발견되곤 합니다. 초기에 체중 부하를 철저히 줄여 뼈가 내려앉지 않게 보호해야 예후가 좋으므로 전문의 대면 상담이 꼭 필요합니다.",
    avoidAndAction:
      "통증이 있는 쪽 다리에 체중을 싣고 오래 걷거나 등산하는 것을 즉시 멈추고, 진료 시 목발 사용 필요 여부를 반드시 확인하세요.",
    clinicQuestion:
      "골연골 병변이 흔들리거나 내려앉을 위험(불안정성)이 있는 상태인가요, 그리고 몇 주 동안 목발로 체중 부하를 줄여야 하나요?",
    relatedLinks: [
      { label: "무릎 연골 결손(골연골 손상) 질환 사전", href: "/disease/cartilage-defect/", badge: "질환 사전" },
      { label: "무릎 체중 부하 시기 맞춤 가이드", href: "/blog/2026-08-03-knee-surgery-weight-bearing/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "loose-body",
    region: "knee",
    englishTerm: "Intra-articular loose body",
    koreanName: "관절 내 유리체 (관절 속 작은 뼈, 연골 조각)",
    chipLabel: "Loose body (관절 내 유리체)",
    keywords: ["loose body", "loose bodies", "intra-articular body", "관절 내 유리체", "관절 유리체"],
    patterns: [
      /\b(?:intra[\s-]*articular\s+)?loose\s+bod(?:y|ies)\b/i,
      /관절\s*(?:내\s*)?유리체/,
    ],
    urgencyLevel: "check",
    plainSummary: "떨어져 나온 작은 연골이나 뼈 조각이 관절 주머니 안을 돌아다니거나 한쪽 구석에 자리 잡은 소견입니다.",
    doctorNote:
      "구석에 조용히 고정되어 아무 증상을 일으키지 않는 작은 유리체는 그대로 두고 지켜보기도 합니다. 하지만 걸을 때마다 관절 틈 사이에 끼여 무릎이 갑자기 안 펴지거나(잠김 현상) 주변 건강한 연골에 흠집을 내는 위치라면 관절내시경으로 간단히 제거하는 치료를 상의하게 됩니다.",
    avoidAndAction:
      "무릎을 구부렸다 펼 때 뭔가 걸리면서 딱 멈추는 느낌이 든다면 억지로 힘주어 펴지 말고 정형외과 진찰을 받으세요.",
    clinicQuestion:
      "관절 내 유리체가 관절이 움직이는 길목에 끼일 위험이 있는 위치인가요, 아니면 증상 없이 지켜봐도 되는 구석 위치인가요?",
    relatedLinks: [
      { label: "무릎 연골 결손 질환 사전", href: "/disease/cartilage-defect/", badge: "질환 사전" },
      { label: "진료실 준비 1장 요약표 만들기", href: "/tools/clinic-prep/", badge: "실전 도구" },
    ],
  },

  // ================= 어깨 MRI (15개) =================
  {
    id: "rotator-cuff-tear",
    region: "shoulder",
    englishTerm: "Rotator cuff tear (Supraspinatus / Infraspinatus / Subscapularis tear)",
    koreanName: "회전근개 파열 (어깨 힘줄 파열 및 결손)",
    chipLabel: "Rotator cuff tear (회전근개 파열)",
    keywords: ["rotator cuff tear", "cuff tear", "rct", "supraspinatus tear", "infraspinatus tear", "subscapularis tear", "회전근개 파열"],
    patterns: [
      /\brotator\s+cuff\s+(?:tendon\s+)?(?:tear|rupture|defect)\b/i,
      /\b(?:supraspinatus|infraspinatus|subscapularis|teres\s+minor)\s+(?:tendon\s+)?(?:tear|rupture|perforation)\b/i,
      /\b(?:tear|rupture)[s]?\s*(?:,|:|of|in|at|involving)\s*(?:the\s+)?(?:[a-z\s,]+\b)?(?:rotator\s+cuff|supraspinatus|infraspinatus|subscapularis|teres\s+minor)\b/i,
      /\b(?:fluid(?:\s+filled)?\s+(?:defect|detect)|tendon\s+defect|focal\s+defect)\s+(?:at|in|of)\s+(?:the\s+)?(?:rotator\s+cuff|supraspinatus|infraspinatus|subscapularis|teres\s+minor)\b/i,
      /회전근개\s*(?:힘줄\s*)?파열|(?:극상근|극하근|견갑하근|소원근)\s*(?:힘줄\s*)?파열/,
    ],
    urgencyLevel: "check",
    plainSummary: "팔을 들어 올리고 어깨 관절을 중심에 단단히 잡아주는 4개의 핵심 힘줄(회전근개) 중 일부가 찢어진 소견입니다.",
    doctorNote:
      "회전근개 파열은 크게 두께 일부만 닳아 찢어진 부분층 파열(partial-thickness)과 힘줄 전체 두께에 구멍이 난 전층 파열(full-thickness)로 나뉩니다. 파열 비율, 힘줄이 안으로 말려 들어간 정도(retraction), 근육의 지방 변성 여부, 환자의 나이와 야간통 정도를 종합해 비수술 재활과 관절내시경 봉합술 중 적절한 치료를 결정합니다.",
    avoidAndAction:
      "아픈 팔로 무거운 물건을 몸에서 멀리 뻗어 들거나 철봉 매달리기, 머리 위 오버헤드 숄더 프레스 동작을 삼가세요.",
    clinicQuestion:
      "제 힘줄 파열은 부분 파열인가요 전층 파열인가요? 그리고 파열 크기와 근육 상태를 볼 때 재활을 먼저 해볼 수 있는 단계인가요?",
    relatedLinks: [
      { label: "어깨 회전근개 파열 질환 사전", href: "/disease/rotator-cuff-tear/", badge: "질환 사전" },
      { label: "어깨 회전근개 부분파열, 파열 비율별 치료 기준", href: "/blog/2026-12-30-chapter4-rotator-cuff-partial-tear-treatment/", badge: "팩트체크" },
      { label: "회전근개 봉합술 단계별 재활 가이드", href: "/blog/2026-08-18-rotator-cuff-repair-guide/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "supraspinatus-cuff-tendons",
    region: "shoulder",
    englishTerm: "Supraspinatus / Infraspinatus / Subscapularis / Teres minor",
    koreanName: "극상근, 극하근, 견갑하근, 소원근 (회전근개 4대 힘줄 위치)",
    chipLabel: "Supraspinatus 외 (힘줄 이름)",
    keywords: ["supraspinatus", "infraspinatus", "subscapularis", "teres minor", "극상근", "극하근", "견갑하근", "소원근"],
    patterns: [
      /\b(?:supraspinatus|infraspinatus|subscapularis|teres\s+minor)(?:\s+tendon)?\b/i,
      /극상근|극하근|견갑하근|소원근/,
    ],
    urgencyLevel: "caution",
    plainSummary: "회전근개를 이루는 4개 힘줄의 개별 해부학 이름으로, 어깨의 어느 방향 힘줄에 문제가 생겼는지 알려줍니다.",
    doctorNote:
      "가장 위쪽에 있어 팔을 옆으로 들어 올릴 때 쓰이고 파열의 약 80% 이상이 발생하는 힘줄이 Supraspinatus(극상근)입니다. 뒤쪽에서 팔을 바깥으로 돌리는 힘줄이 Infraspinatus(극하근)와 Teres minor(소원근)이고, 앞쪽에서 팔을 안으로 돌리거나 등 뒤로 열중쉬어 자세를 돕는 굵은 힘줄이 Subscapularis(견갑하근)입니다. 어느 힘줄이냐에 따라 강화해야 할 재활 방향이 달라집니다.",
    avoidAndAction:
      "극상근 손상 시에는 어깨를 으쓱거리며 팔을 옆으로 억지로 올리는 속임수 동작(견갑골 거상)이 충돌을 악화시키므로 주의하세요.",
    clinicQuestion:
      "4개의 회전근개 힘줄 중 손상된 힘줄이 극상근 하나뿐인가요, 아니면 앞쪽 견갑하근이나 뒤쪽 극하근까지 함께 침범되었나요?",
    relatedLinks: [
      { label: "어깨 외회전 운동, 회전근개만 제대로 자극하는 법", href: "/blog/2026-08-04-shoulder-external-rotation/", badge: "전문의 브리핑" },
      { label: "어깨 재활의 적, 팔 올리기 속임수(견갑골 거상) 주의", href: "/blog/2026-08-02-shoulder-hiking/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "partial-thickness-cuff-tear",
    region: "shoulder",
    englishTerm: "Partial-thickness / Interstitial / Intrasubstance tear (Articular / Bursal)",
    koreanName: "회전근개 부분층 파열 및 층간 파열 (관절면 / 점액낭면 / 힘줄 내부)",
    chipLabel: "Partial / Interstitial tear (부분, 층간파열)",
    keywords: ["partial-thickness tear", "partial thickness tear", "interstitial tear", "articular-sided", "bursal-sided", "intrasubstance tear", "pasta lesion", "부분층 파열", "층간 파열", "부분 파열"],
    patterns: [
      /\b(?:articular[\s-]*sided\s+|bursal[\s-]*sided\s+|intrasubstance\s+|interstitial\s+)?partial(?:[\s-]*thickness)?\s+(?:rotator\s+cuff\s+|supraspinatus\s+|infraspinatus\s+|subscapularis\s+)?tear\b/i,
      /\b(?:articular|bursal)[\s-]*surface\s+partial\s+tear\b|\bpasta\s+lesion\b/i,
      /\b(?:intrasubstance|interstitial|delaminating)\s+(?:delaminating\s+)?(?:rotator\s+cuff\s+|supraspinatus\s+|infraspinatus\s+|subscapularis\s+)?tear\b/i,
      /부분(?:층)?\s*파열|층간\s*파열|관절면\s*부분\s*파열|점액낭면\s*부분\s*파열/,
    ],
    urgencyLevel: "caution",
    plainSummary: "어깨 힘줄 전체가 완전히 끊어지지 않고, 옷감이 닳거나 결을 따라 갈라지듯 힘줄 두께 일부만 찢어진 부분파열 상태입니다.",
    doctorNote:
      "관절 안쪽 면이 닳은 Articular-sided, 위쪽 뼈(견봉)와 마찰되는 바깥 면이 닳은 Bursal-sided, 힘줄 한가운데 속살이 결을 따라 갈라진 Interstitial(또는 Intrasubstance, 층간 파열)로 나뉩니다. 일반적으로 힘줄 두께의 50% 미만 저등급 부분파열이나 층간 파열은 수술보다 날개뼈 안정화 재활과 염증 조절 등 비수술 치료가 1차 원칙입니다. 50% 이상 고등급 부분파열이면서 3-6개월 보존 치료에도 통증이 심할 때 수술 여부를 신중히 검토합니다.",
    avoidAndAction:
      "통증이 심한 급성기에는 무리한 스트레칭보다 날개뼈를 뒤아래로 모으는 견갑골 안정화 운동부터 가볍게 시작하는 것이 안전합니다.",
    clinicQuestion:
      "부분 파열의 깊이가 전체 힘줄 두께의 50% 미만인가요 이상인가요? 비수술 재활 치료를 몇 개월 정도 먼저 시도해 볼 수 있을까요?",
    relatedLinks: [
      { label: "회전근개 부분파열, 파열 비율에 따른 치료 기준", href: "/blog/2026-12-30-chapter4-rotator-cuff-partial-tear-treatment/", badge: "팩트체크" },
      { label: "어깨 셀프 재활 루틴 따라하기", href: "/tools/rehab-routine/shoulder/", badge: "실전 도구" },
    ],
  },
  {
    id: "full-thickness-cuff-tear",
    region: "shoulder",
    englishTerm: "Full-thickness tear",
    koreanName: "전층 파열 (힘줄 전체 두께 관통 파열)",
    chipLabel: "Full-thickness tear (전층 파열)",
    keywords: ["full-thickness tear", "full thickness tear", "complete tear of supraspinatus", "massive rotator cuff tear", "전층 파열"],
    patterns: [
      /\bfull[\s-]*thickness\s+(?:rotator\s+cuff\s+|supraspinatus\s+|infraspinatus\s+|subscapularis\s+)?tear\b/i,
      /\bmassive\s+rotator\s+cuff\s+tear\b/i,
      /전층\s*파열|광범위\s*회전근개\s*파열/,
    ],
    urgencyLevel: "check",
    plainSummary: "힘줄의 위부터 아래까지 전체 두께가 관통되어 작은 구멍이나 끊어진 틈이 생긴 상태입니다.",
    doctorNote:
      "'전층 파열'이라는 말 때문에 어깨 힘줄이 전부 다 끊어졌다고 오해하기 쉽지만, 힘줄의 '넓이'가 아니라 '두께' 전체에 구멍이 났다는 뜻입니다(바늘구멍만 한 소형 전층 파열부터 대형 파열까지 다양함). 다만 한 번 전층으로 뚫린 구멍은 시간이 지날수록 점점 넓어지고 힘줄이 안으로 딸려 들어가(retraction) 나중에 봉합이 어려워질 수 있으므로, 활동 연령대라면 전문의와 정기 추적 또는 봉합 시점을 상의해야 합니다.",
    avoidAndAction:
      "갑자기 무거운 짐을 확 채어 들거나 넘어질 때 손을 짚는 충격은 소형 전층 파열을 대형 파열로 키울 수 있으니 각별히 조심하세요.",
    clinicQuestion:
      "전층 파열된 구멍의 실제 크기(몇 cm, 소형/중형/대형)와 힘줄이 당겨 들어간 정도를 볼 때 조기 봉합이 유리한 상태인가요?",
    relatedLinks: [
      { label: "회전근개 수술 후 0-6-12주 재활 로드맵", href: "/blog/2026-12-05-briefing-rotator-cuff-rehab-roadmap/", badge: "전문의 브리핑" },
      { label: "어깨 수술 후 외전 보조기 착용 생존 수칙", href: "/blog/2026-12-08-briefing-shoulder-abduction-brace-guide/", badge: "전문의 브리핑" },
      { label: "무릎, 어깨 수술 후 재활 주차 계산기", href: "/tools/rehab-timeline/", badge: "실전 도구" },
    ],
  },
  {
    id: "shoulder-tendinosis-tendinitis",
    region: "shoulder",
    englishTerm: "Tendinosis / Tendinopathy / Tendinitis / Intratendinous signal",
    koreanName: "힘줄 변성(건증), 건염 및 힘줄 내 신호 변화",
    chipLabel: "Tendinosis / Tendinitis (건증/건염)",
    keywords: ["tendinosis", "tendinopathy", "tendinitis", "cuff tendinosis", "globular increased signal", "건염", "건증", "건병증"],
    patterns: [
      /\b(?:rotator\s+cuff\s+|supraspinatus\s+|infraspinatus\s+|subscapularis\s+)?tendin(?:osis|opathy|itis)\b/i,
      /\b(?:globular|linear|focal)\s+(?:increased|high)\s+signal\s+(?:intensity\s+)?(?:at|in|of)\s+(?:the\s+)?(?:supraspinatus|infraspinatus|subscapularis|teres\s+minor|rotator\s+cuff)\b/i,
      /회전근개\s*건(?:염|증|병증)|어깨\s*힘줄염/,
    ],
    urgencyLevel: "reassuring",
    plainSummary: "힘줄이 찢어지지는 않았지만 반복 마찰과 노화로 힘줄이 붓거나 탄력이 떨어져 푸석해진 상태입니다.",
    doctorNote:
      "MRI 판독지에서 매우 흔하게 보이는 소견으로, 수술 대상이 아닙니다. 어깨만 치료해도 자꾸 재발한다면 굽은 등(흉추 후만)과 앞으로 말린 날개뼈 때문에 팔을 들 때마다 힘줄 공간이 좁아지는 자세 원인이 숨어 있는 경우가 많습니다.",
    avoidAndAction:
      "굽은 등을 펴고 날개뼈 주변 근육을 깨우는 밴드 당기기(페이스 풀, 로우)와 흉추 가동성 운동을 꾸준히 실천하면 호전에 큰 도움이 됩니다.",
    clinicQuestion:
      "힘줄은 끊어지지 않고 부어 있는 건증 단계로 이해하면 될까요? 주사나 약물 외에 어떤 자세 교정 재활을 병행하면 좋을까요?",
    relatedLinks: [
      { label: "회전근개 건염(어깨 힘줄염) 질환 사전", href: "/disease/rotator-cuff-tendinitis/", badge: "질환 사전" },
      { label: "어깨 주사 맞아도 재발하는 이유: 목과 등 삼각동맹", href: "/blog/2026-11-28-briefing-shoulder-triangle-alliance/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "sasd-bursitis",
    region: "shoulder",
    englishTerm: "Subacromial-subdeltoid (SASD) / Subacromiodeltoid / Subcoracoid bursitis",
    koreanName: "견봉하-삼각근하 및 오구하 점액낭염(삼출)",
    chipLabel: "SASD / Subcoracoid bursitis (점액낭염)",
    keywords: ["subacromial", "subdeltoid", "subacromiodeltoid", "subcoracoid", "sasd bursitis", "bursal fluid", "bursitis", "견봉하 점액낭염", "오구하 점액낭염", "점액낭염"],
    patterns: [
      /\b(?:subacromial[\s/-]*subdeltoid|subacromiodeltoid|subacromial|subdeltoid|subcoracoid|sasd)(?:\s+and\s+subcoracoid)?\s+(?:bursitis|bursal\s+effusion|bursal\s+fluid|bursal\s+thickening|bursa)\b/i,
      /\b(?:fluid\s+collection|synovial\s+thickening|effusion)[a-z\s]{0,30}\b(?:subacromial|subacromiodeltoid|subdeltoid|subcoracoid)\s+bursa\b/i,
      /\bbursitis\b/i,
      /견봉하\s*점액낭염|삼각근하\s*점액낭염|오구하\s*점액낭염|어깨\s*점액낭염/,
    ],
    urgencyLevel: "caution",
    plainSummary: "어깨 지붕뼈(견봉)와 회전근개 힘줄 사이에서 마찰을 줄여주는 얇은 윤활 주머니(점액낭)에 염증과 물이 찬 상태입니다.",
    doctorNote:
      "점액낭에는 통증 신경이 풍부해서 힘줄 파열은 없거나 아주 경미한데도 밤에 돌아누울 때 잠을 설칠 만큼 심한 통증을 유발하곤 합니다. 반대로 염증 조절(약물, 물리치료, 필요 시 점액낭 주사)과 견갑골 재활을 병행하면 통증이 비교적 빠르게 가라앉는 대표적 비수술 질환입니다.",
    avoidAndAction:
      "잠잘 때 아픈 어깨가 아래로 깔리지 않게 옆으로 눕는 자세를 피하고, 바로 누울 때는 아픈 팔꿈치 아래에 수건을 접어 받쳐 두면 야간통이 한결 줄어듭니다.",
    clinicQuestion:
      "밤에 쑤시는 통증이 점액낭 염증 때문인가요? 급성 염증을 가라앉힌 뒤 재활 운동은 언제부터 시작하면 좋을까요?",
    relatedLinks: [
      { label: "회전근개 건염 및 점액낭염 질환 사전", href: "/disease/rotator-cuff-tendinitis/", badge: "질환 사전" },
      { label: "어깨 기본 재활 운동 개요", href: "/blog/2026-06-28-shoulder-rehab-overview/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "subacromial-impingement-spur",
    region: "shoulder",
    englishTerm: "Subacromial impingement / Acromial spur / Downsloping acromion",
    koreanName: "어깨 충돌증후군 및 견봉 골극(뼈 돌기)",
    chipLabel: "Impingement / Acromial spur (충돌증후군)",
    keywords: ["subacromial impingement", "acromial spur", "subacromial spur", "type ii acromion", "type iii acromion", "downsloping acromion", "충돌증후군", "견봉 골극"],
    patterns: [
      /\b(?:subacromial\s+)?impingement\b/i,
      /\b(?:sub)?acromial\s+(?:bone\s+)?spur\b/i,
      /\b(?:downsloping|hooked|type\s*(?:2|3|ii|iii))\s+acromion\b/i,
      /어깨\s*충돌\s*증후군|견봉하\s*충돌|견봉\s*골극/,
    ],
    urgencyLevel: "caution",
    plainSummary: "어깨 지붕뼈(견봉) 아래쪽 공간이 좁거나 뼈가 갈고리처럼 자라나 팔을 들 때 아래쪽 회전근개 힘줄이 마찰되기 쉬운 구조입니다.",
    doctorNote:
      "견봉 모양은 평평한 1형, 완만히 굽은 2형, 갈고리처럼 휜 3형(Type III)으로 나눕니다. 뼈 돌기(spur)가 보인다고 무조건 뼈를 깎는 수술을 하지는 않습니다. 날개뼈가 앞으로 기울어져 지붕이 내려앉은 기능적 충돌이 대부분이므로, 날개뼈를 뒤로 세워 지붕 공간을 넓혀주는 재활이 1차 치료입니다.",
    avoidAndAction:
      "팔을 옆으로 들어 올릴 때 엄지손가락이 바닥을 향하게 내회전한 채로 들면(빈 캔 자세) 충돌이 심해지므로 엄지가 천장을 향하게 해서 움직이세요.",
    clinicQuestion:
      "견봉 아래 뼈 돌기가 힘줄을 실제로 찢고 있는 상태인가요, 아니면 날개뼈 자세 교정과 재활로 마찰 공간을 넓혀 관리할 수 있나요?",
    relatedLinks: [
      { label: "혹시 날개뼈가 튀어나왔나요? 익상견갑 5분 교정", href: "/blog/2026-11-02-chapter2-guide/", badge: "전문의 브리핑" },
      { label: "어깨 견갑골(날개뼈) 운동 가이드", href: "/blog/2026-06-28-shoulder-scapular-exercise/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "slap-lesion",
    region: "shoulder",
    englishTerm: "SLAP lesion (Superior labrum anterior to posterior)",
    koreanName: "상관절와순 파열 (SLAP 병변)",
    chipLabel: "SLAP lesion (상관절와순 파열)",
    keywords: ["slap lesion", "slap tear", "superior labral tear", "superior labrum", "상관절와순 파열", "슬랩 병변"],
    patterns: [
      /\bslap\s+(?:type\s*[1-4i-iv]+\s+)?(?:lesion|tear)\b/i,
      /\bsuperior\s+labr(?:um|al)\s+(?:anterior[\s-]*to[\s-]*posterior\s+)?tear\b/i,
      /\bslap\b/i,
      /상관절와순\s*파열|슬랩\s*(?:병변|파열)/,
    ],
    urgencyLevel: "caution",
    plainSummary: "어깨 관절 받침뼈 위쪽 테두리를 감싸는 연골 링(상관절와순)과 이두근 힘줄 부착부가 들뜨거나 찢어진 소견입니다.",
    doctorNote:
      "매우 중요한 임상 포인트가 있습니다. 40세 이상 중장년층에서는 어깨 증상이 전혀 없는 사람도 MRI를 찍으면 노화 변화로 SLAP 소견이 흔히 발견됩니다. 따라서 야구 투구, 배드민턴, 크로스핏처럼 팔을 머리 뒤로 젖히는 젊은 스포츠인의 급성 손상이 아니라면 대부분 수술 없이 재활과 보존 치료로 관리합니다.",
    avoidAndAction:
      "팔을 머리 뒤로 크게 젖혀 공을 던지는 와인드업 동작, 무거운 턱걸이(풀업), 딥스 동작은 위쪽 관절와순을 강하게 잡아당기므로 피하세요.",
    clinicQuestion:
      "MRI에 적힌 SLAP 소견이 현재 제 통증의 주원인인가요, 아니면 연령에 흔히 동반되는 변화여서 비수술 재활로 충분한가요?",
    relatedLinks: [
      { label: "상관절와순 파열(SLAP) 질환 사전", href: "/disease/slap-tear/", badge: "질환 사전" },
      { label: "어깨 관절 운동 범위(ROM) 종류와 정상 기준", href: "/blog/2026-07-09-shoulder-rom/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "bankart-hill-sachs-labrum",
    region: "shoulder",
    englishTerm: "Labral tear / Bankart lesion / Hill-Sachs lesion",
    koreanName: "관절와순 파열, 방카르트 및 힐삭스 병변",
    chipLabel: "Labral tear / Bankart (관절와순/탈구)",
    keywords: ["labral tear", "bankart", "hill-sachs", "hill sachs", "anteroinferior labral tear", "glenoid labrum tear", "방카르트", "힐삭스", "관절와순 파열"],
    patterns: [
      /\b(?:bony\s+)?bankart\s+(?:lesion|tear|defect)\b/i,
      /\bhill[\s-]*sachs\s+(?:lesion|defect|deformity|impaction)\b/i,
      /\b(?:anteroinferior\s+|posterior\s+|glenoid\s+|apparent\s+)?labr(?:al|um)\s+(?:tear|lesion|detachment)\b/i,
      /\btear\s*(?:,|:|of)\s*(?:the\s+)?(?:glenoid\s+)?labrum\b/i,
      /방카르트\s*병변|힐삭스\s*병변|(?:전하방\s*)?관절와순\s*파열/,
    ],
    urgencyLevel: "check",
    plainSummary: "어깨가 앞으로 빠졌을 때(탈구, 아탈구) 앞아래쪽 연골 둑이 찢어진 자국(방카르트)과 위팔뼈 머리가 눌린 자국(힐삭스)입니다.",
    doctorNote:
      "어깨가 한 번 빠질 때 관절 앞아래 턱받이 역할을 하는 관절와순이 뜯어지면(Bankart), 작은 동작에도 어깨가 자꾸 빠질 것 같은 불안감(재발성 탈구)이 남기 쉽습니다. 특히 10-20대 젊은 층에서 반복 탈구가 있거나 관절와 뼈 결손(bony Bankart)이 동반되면 관절내시경 봉합술 필요성이 높아지므로 전문의 평가가 중요합니다.",
    avoidAndAction:
      "팔을 옆으로 벌린 채 손바닥이 정면을 향하도록 뒤로 젖히는 하이파이브 자세(외전 및 외회전 끝 범위)에서 탈구가 재발하므로 주의하세요.",
    clinicQuestion:
      "관절와순 손상 외에 받침뼈 결손(골성 방카르트)이 동반되어 있나요? 재탈구를 막기 위해 봉합술이 필요한지 재활이 우선인지 궁금합니다.",
    relatedLinks: [
      { label: "다발성 어깨 불안정증 질환 사전", href: "/disease/shoulder-instability/", badge: "질환 사전" },
      { label: "무릎, 어깨(방카르트 포함) 수술 후 재활 주차 계산기", href: "/tools/rehab-timeline/", badge: "실전 도구" },
    ],
  },
  {
    id: "adhesive-capsulitis",
    region: "shoulder",
    englishTerm: "Adhesive capsulitis / Axillary capsule thickening / Rotator interval",
    koreanName: "유착성 관절낭염 (오십견) 및 관절낭 비후",
    chipLabel: "Adhesive capsulitis (오십견/관절낭염)",
    keywords: ["adhesive capsulitis", "capsular thickening", "axillary recess", "rotator interval", "frozen shoulder", "유착성 관절낭염", "오십견"],
    patterns: [
      /\badhesive\s+capsulitis\b|\bfrozen\s+shoulder\b/i,
      /\b(?:axillary\s+pouch|axillary\s+recess|joint\s+capsule|capsular)\s+(?:thickening|edema|enhancement)\b/i,
      /\brotator\s+interval\s+(?:obliteration|inflammation|edema|synovitis)\b/i,
      /유착성\s*관절낭염|오십견|관절낭\s*비후/,
    ],
    urgencyLevel: "caution",
    plainSummary: "어깨 관절을 싸고 있는 주머니(관절낭)가 염증으로 두꺼워지고 쪼그라들어 모든 방향의 어깨 움직임이 굳은 오십견 소견입니다.",
    doctorNote:
      "MRI에서 겨드랑이 쪽 관절낭(axillary recess)이 두꺼워지거나 회전근개 간격(rotator interval)에 염증이 차 있을 때 진단합니다. 힘줄이 끊어진 회전근개 파열과 달리 남이 내 팔을 대신 들어 올려줘도 굳어서 안 올라가는 수동 운동 범위 제한이 특징입니다. 대부분 비수술 치료(관절 내 염증 조절 주사 + 온찜질 후 부드러운 스트레칭)로 회복됩니다.",
    avoidAndAction:
      "밤에 쑤시는 극심한 염증기(통증기)에 이를 악물고 억지로 팔을 꺾으면 관절낭 염증이 오히려 폭발하므로, 먼저 병원 치료로 염증 불길을 낮춘 뒤 스트레칭 강도를 높이세요.",
    clinicQuestion:
      "현재 오십견 진행 단계가 염증이 심한 초기 통증기인가요, 아니면 적극적인 관절 가동 범위 스트레칭을 밀어붙여야 할 굳은 시기인가요?",
    relatedLinks: [
      { label: "유착성 관절낭염(오십견) 질환 사전", href: "/disease/frozen-shoulder/", badge: "질환 사전" },
      { label: "어깨 관절 운동 범위(ROM) 정상 기준과 측정법", href: "/blog/2026-07-09-shoulder-rom/", badge: "전문의 브리핑" },
      { label: "어깨 셀프 재활 루틴 따라하기", href: "/tools/rehab-routine/shoulder/", badge: "실전 도구" },
    ],
  },
  {
    id: "biceps-tendinopathy-subluxation",
    region: "shoulder",
    englishTerm: "Biceps tendinopathy / Tenosynovitis / Subluxation / Tear (LHBT)",
    koreanName: "이두근 장두 건염, 아탈구 및 파열(결손)",
    chipLabel: "Biceps tear / tendinopathy (이두근 장두)",
    keywords: ["biceps tendinopathy", "biceps tear", "biceps defect", "biceps tenosynovitis", "long head of biceps", "lhbt", "biceps subluxation", "이두근 장두", "이두건초염", "이두건 파열"],
    patterns: [
      /\b(?:long\s+head\s+of\s+(?:the\s+)?)?biceps\s+(?:long\s+head\s+)?(?:tendon\s+)?(?:tendin(?:opathy|osis|itis)|tenosynovitis|subluxation|dislocation|tear|rupture|defect)\b/i,
      /\b(?:tear|rupture|intra[\s-]*articular\s+defect|defect)[s]?\s*(?:,|:|of|in|at|involving)\s*(?:the\s+)?(?:[a-z\s,]+\b(?:and|,)\s+)?(?:long\s+head\s+of\s+)?biceps(?:\s+long\s+head)?(?:\s+tendon)?\b/i,
      /\b(?:biceps\s+long\s+head\s+tendon|long\s+head\s+of\s+biceps\s+tendon|biceps\s+tendon|\blhbt\b)\b/i,
      /이두(?:근\s*장두|건)\s*(?:건염|건초염|아탈구|파열|결손)?/,
    ],
    urgencyLevel: "caution",
    plainSummary: "알통 근육(이두박근)에서 올라와 어깨 관절 안과 앞쪽 고랑을 지나가는 긴 힘줄에 염증, 부분 결손(파열) 또는 고랑 이탈(아탈구)이 생긴 소견입니다.",
    doctorNote:
      "어깨 앞쪽 깊은 곳 통증의 단골 원인이며, 회전근개(특히 극상근이나 견갑하근) 파열과 매우 자주 동반됩니다. 고령이나 만성 변화에서는 이두근 장두가 닳거나 부분 파열되어도 아래쪽 단두 힘줄이 기능을 대신하므로 단독 봉합이 필수는 아니지만, 동반된 회전근개 파열 치료 방침을 정할 때 건고정술이나 건절단술 여부를 함께 상의하게 됩니다.",
    avoidAndAction:
      "손바닥을 위로 향한 채 무거운 덤벨을 들어 올리는 이두 컬이나 무거운 장바구니를 팔꿈치 펴고 앞으로 드는 동작을 줄이세요.",
    clinicQuestion:
      "이두근 힘줄 염증만 단독으로 있는 건가요, 아니면 옆에 있는 견갑하근 힘줄 손상과 연결되어 고랑에서 흔들리는 상태인가요?",
    relatedLinks: [
      { label: "회전근개 건염 질환 사전", href: "/disease/rotator-cuff-tendinitis/", badge: "질환 사전" },
      { label: "어깨 기본 재활 운동 개요", href: "/blog/2026-06-28-shoulder-rehab-overview/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "calcific-tendinitis",
    region: "shoulder",
    englishTerm: "Calcific tendinitis",
    koreanName: "석회성 건염 (어깨 힘줄 내 석회 침착)",
    chipLabel: "Calcific tendinitis (석회성 건염)",
    keywords: ["calcific tendinitis", "calcific tendinopathy", "intratendinous calcification", "석회성 건염", "석회화 건염"],
    patterns: [
      /\bcalcific\s+tendin(?:itis|opathy|osis)\b/i,
      /\bintratendinous\s+calcific(?:ation|\s+deposit)\b/i,
      /석회(?:성|화)\s*건염/,
    ],
    urgencyLevel: "caution",
    plainSummary: "회전근개 힘줄 안에 분필 가루나 치약 같은 칼슘(석회) 침전물이 쌓여 주변에 급성 화학적 염증을 일으키는 소견입니다.",
    doctorNote:
      "석회가 몸에 다시 흡수되며 녹아내리는 시기에 압력이 치솟아 응급실에 갈 만큼 극심한 통증이 갑자기 찾아오기도 합니다. 다행히 대부분 수술로 파내지 않아도 주사 치료, 약물, 초음파 유도 세척술(주사기 흡인), 체외충격파 등 비수술 치료로 호전되며 석회는 시간이 지나며 자연 흡수되는 경향을 보입니다.",
    avoidAndAction:
      "극심하게 욱신거리고 열감이 있는 급성 발작기에는 온찜질보다 냉찜질이 통증 완화에 유리하며 팔을 억지로 돌리지 말고 안정을 취하세요.",
    clinicQuestion:
      "현재 석회의 굳기(딱딱한 형성기 vs 치약처럼 녹는 흡수기)와 크기를 볼 때 약물, 주사, 충격파 중 어떤 비수술 치료가 적합한가요?",
    relatedLinks: [
      { label: "회전근개 건염 질환 사전", href: "/disease/rotator-cuff-tendinitis/", badge: "질환 사전" },
      { label: "진료실 준비 1장 요약표 만들기", href: "/tools/clinic-prep/", badge: "실전 도구" },
    ],
  },
  {
    id: "ac-joint-arthropathy",
    region: "shoulder",
    englishTerm: "AC joint osteoarthritis / Hypertrophy (Acromioclavicular)",
    koreanName: "견쇄관절(AC joint) 퇴행성 관절염 및 비대",
    chipLabel: "AC joint arthropathy (견쇄관절 관절염)",
    keywords: ["ac joint", "acromioclavicular joint", "ac joint arthropathy", "ac joint hypertrophy", "견쇄관절"],
    patterns: [
      /\b(?:ac|acromioclavicular)\s+joint\s+(?:osteoarthritis|arthropathy|hypertrophy|arthrosis|degenerative)\b/i,
      /\b(?:osteoarthritis|arthropathy|hypertrophy|arthrosis)[a-z\s,]{0,45}\b(?:ac|acromioclavicular)\s+joint\b/i,
      /견쇄\s*관절\s*(?:관절염|비대|퇴행)/,
    ],
    urgencyLevel: "reassuring",
    plainSummary: "쇄골(빗장뼈) 끝과 어깨 지붕뼈(견봉)가 만나는 어깨 꼭대기 작은 관절이 노화나 반복 사용으로 두꺼워지고 닳은 흔한 소견입니다.",
    doctorNote:
      "40대 이후 어깨 MRI 판독지에서 거의 단골로 적히는 노화 소견입니다. 어깨 꼭대기를 손가락으로 직접 눌렀을 때 아프거나 팔을 반대쪽 어깨로 가로질러 당길 때 통증이 있는 경우가 아니라면, 판독지에 적혀 있어도 특별히 수술할 필요가 없는 소견인 경우가 대부분입니다.",
    avoidAndAction:
      "어깨 꼭대기 통증이 있다면 무거운 벤치프레스나 팔을 가슴 앞으로 과하게 교차하는 동작을 잠시 줄여보세요.",
    clinicQuestion:
      "견쇄관절 관절염과 비대는 나이에 따른 자연스러운 소견으로 봐도 될까요, 아니면 아래쪽 회전근개 힘줄을 누르고 있어 함께 관리해야 하나요?",
    relatedLinks: [
      { label: "어깨 수술 후 초기 재활 운동 가이드", href: "/blog/2026-08-18-shoulder-early-rehab/", badge: "전문의 브리핑" },
      { label: "어깨 셀프 재활 루틴 따라하기", href: "/tools/rehab-routine/shoulder/", badge: "실전 도구" },
    ],
  },
  {
    id: "glenohumeral-osteoarthritis",
    region: "shoulder",
    englishTerm: "Glenohumeral osteoarthritis / Chondral surface irregularity",
    koreanName: "어깨 본관절(관절와상완관절) 퇴행성 관절염 및 연골 마모",
    chipLabel: "Glenohumeral OA (어깨 본관절염)",
    keywords: ["glenohumeral joint", "glenohumeral osteoarthritis", "chondral surface irregularity", "어깨 관절염", "관절와상완관절"],
    patterns: [
      /\bglenohumeral\s+(?:joint\s+)?osteoarthrit(?:is|ic)\b/i,
      /\bosteoarthrit(?:is|ic)\s*(?:,|:|of|at|in)\s*(?:the\s+)?glenohumeral\s+joint\b/i,
      /\b(?:chondral\s+surface\s+irregularity|joint\s+space\s+narrowing)[a-z\s,]{0,45}\bglenohumeral\s+joint\b/i,
      /(?:관절와상완관절|견관절|어깨\s*관절)\s*(?:퇴행성\s*)?관절염/,
    ],
    urgencyLevel: "caution",
    plainSummary: "위팔뼈 머리와 날개뼈 소켓이 만나는 어깨 본관절(관절와상완관절)의 연골 표면이 거칠어지고 관절 간격이 좁아진 퇴행성 관절염 소견입니다.",
    doctorNote:
      "무릎처럼 체중이 실리는 관절은 아니어서 초기-중등도 어깨 관절염은 약물, 관절 내 주사, 견갑골 및 회전근개 균형 재활 등 보존적 치료로 통증을 조절하며 지내는 경우가 많습니다. 다만 회전근개 파열이 크게 동반되어 위팔뼈가 위로 밀려 올라가거나 관절 운동 범위 제한이 심한 말기 단계인지는 전문의 진찰로 함께 확인해야 합니다.",
    avoidAndAction:
      "무거운 아령을 머리 위로 밀어 올리거나 팔을 짚고 체중을 버티는 푸시업, 플랭크 동작은 닳은 어깨 연골면에 압박을 주므로 피하세요.",
    clinicQuestion:
      "어깨 본관절의 연골 마모와 간격 협소가 초기-중등도 수준이어서 주사와 재활 운동으로 관리 가능한 단계인가요?",
    relatedLinks: [
      { label: "어깨 관절 운동 범위(ROM) 정상 기준 가이드", href: "/blog/2026-07-09-shoulder-rom/", badge: "전문의 브리핑" },
      { label: "어깨 기본 재활 운동 개요", href: "/blog/2026-06-28-shoulder-rehab-overview/", badge: "전문의 브리핑" },
      { label: "어깨 셀프 재활 루틴 따라하기", href: "/tools/rehab-routine/shoulder/", badge: "실전 도구" },
    ],
  },
  {
    id: "fatty-infiltration-atrophy",
    region: "shoulder",
    englishTerm: "Fatty infiltration / Muscle atrophy (Goutallier grade)",
    koreanName: "회전근개 근육 지방 침윤 및 근위축",
    chipLabel: "Fatty infiltration / Atrophy (지방 변성)",
    keywords: ["fatty infiltration", "fatty degeneration", "muscle atrophy", "goutallier", "지방 침윤", "지방 변성", "근위축"],
    patterns: [
      /\bfatty\s+(?:infiltration|degeneration|atrophy)\b/i,
      /\b(?:supraspinatus|infraspinatus|rotator\s+cuff)?\s*muscle\s+atrophy\b/i,
      /\bgoutallier\s+(?:grade|stage)\s*[0-4]\b/i,
      /지방\s*(?:침윤|변성)|근\s*위축/,
    ],
    urgencyLevel: "check",
    plainSummary: "힘줄이 끊어진 채 오래 방치되어 연결된 어깨 근육이 줄어들고(위축) 근육 살 사이사이가 마블링처럼 지방으로 바뀐(지방 침윤) 소견입니다.",
    doctorNote:
      "정형외과 의사가 회전근개 파열 수술 시점을 결정할 때 가장 중요하게 보는 지표(Goutallier 0-4단계)입니다. 한 번 근육이 심하게 지방으로 바뀌면(Grade 3-4) 나중에 힘줄을 꿰매도 탄력이 떨어져 재파열 위험이 커집니다. 반대로 판독지에 'No fatty infiltration'(지방 침윤 없음)이라고 적혀 있다면 근육 품질이 잘 보존되어 있다는 아주 긍정적인 신호입니다.",
    avoidAndAction:
      "지방 침윤이 시작되고 있다는 소견을 들었다면 통증이 참을 만하더라도 치료 결정을 너무 오래 미루지 말고 견주관절 전문의와 상의하세요.",
    clinicQuestion:
      "회전근개 근육의 위축이나 지방 변성 단계(Goutallier 등급)가 아직 양호한 편인가요, 아니면 더 진행하기 전에 치료 방침을 정해야 하나요?",
    relatedLinks: [
      { label: "어깨 회전근개 파열 질환 사전", href: "/disease/rotator-cuff-tear/", badge: "질환 사전" },
      { label: "어깨 수술 후 후기 재활 단계별 가이드", href: "/blog/2026-08-19-shoulder-late-stage-rehab/", badge: "전문의 브리핑" },
    ],
  },

  // ================= 척추(목·허리) MRI (14개) =================
  {
    id: "degenerative-spondylosis",
    region: "spine",
    englishTerm: "Degenerative spondylosis / Disc desiccation / Spur change",
    koreanName: "퇴행성 척추증 (경추증, 요추증, 디스크 수분 감소 및 골극)",
    chipLabel: "Spondylosis (퇴행성 척추증)",
    keywords: ["spondylosis", "degenerative spondylosis", "cervical spondylosis", "lumbar spondylosis", "disc desiccation", "spur change", "척추증", "경추증", "요추증"],
    patterns: [
      /\b(?:degenerative\s+|cervical\s+|lumbar\s+|thoracic\s+)?spondylosis\b/i,
      /\bdis[ck]\s+(?:desiccation|dehydration)\b/i,
      /\blow\s+signal\s+intensity\s+of\s+(?:the\s+)?dis[ck]\b/i,
      /\bspur\s+change[s]?\b/i,
      /(?:퇴행성\s*)?(?:척추증|경추증|요추증)|디스크\s*탈수/,
    ],
    urgencyLevel: "reassuring",
    plainSummary: "나이와 반복 사용으로 척추 디스크의 수분이 빠져 탄력이 줄고, 하중을 분산하려고 척추뼈 모서리에 작은 뼈 돌기(골극, spur)가 자라난 전반적인 척추 노화 소견입니다.",
    doctorNote:
      "피부에 주름이 생기듯 40-50대 이후 목이나 허리 MRI에서 매우 흔하게 적히는 총칭 진단명입니다. MRI에서 T2 영상의 디스크가 검게 보이거나(low signal intensity, 수분 감소) 뼈 모서리가 살짝 자라난 것(spur change) 자체는 수술 대상이 아닙니다. 다만 자라난 뼈 돌기가 옆쪽 신경 구멍(추간공)을 얼마나 좁히는지와 실제 팔다리 저림 유무를 함께 살펴 자세 교정과 근력 재활로 관리합니다.",
    avoidAndAction:
      "목을 앞으로 빼고 스마트폰을 내려다보거나 구부정하게 오래 앉는 자세가 척추 앞뒤 마모를 재촉하므로, 눈높이 조절과 등-날개뼈 펴기 운동을 꾸준히 실천하세요.",
    clinicQuestion:
      "판독지의 퇴행성 척추증(spondylosis)과 골극 변화는 나이에 따른 일반적인 변화 수준으로 보고 자세 및 운동 관리를 하면 될까요?",
    relatedLinks: [
      { label: "거북목 증후군(일자목) 질환 사전", href: "/disease/turtle-neck/", badge: "질환 사전" },
      { label: "깍지 끼고 목 젖히기 운동의 생체역학과 디스크 보호", href: "/blog/2026-09-05-cervicothoracic-exercise/", badge: "전문의 브리핑" },
      { label: "목 셀프 재활 루틴 따라하기", href: "/tools/rehab-routine/neck/", badge: "실전 도구" },
    ],
  },
  {
    id: "disc-bulging",
    region: "spine",
    englishTerm: "Disc bulging / Diffuse annular bulging",
    koreanName: "디스크 팽윤 (추간판이 전반적으로 둥글게 부풀어 오름)",
    chipLabel: "Disc bulging (디스크 팽윤)",
    keywords: ["disc bulging", "disk bulging", "diffuse bulging", "annular bulging", "bulging disc", "디스크 팽윤", "추간판 팽윤"],
    patterns: [
      /\b(?:diffuse\s+|circumferential\s+|symmetric\s+|annular\s+)?dis[ck][s]?\s+(?:(?:demonstrate[s]?|show[s]?|reveal[s]?|exhibit[s]?)\s+)?(?:diffuse\s+|mild\s+|minimal\s+|annular\s+)?bulg(?:ing|e)\b/i,
      /\b(?:diffuse\s+)?bulging\s+(?:intervertebral\s+)?dis[ck][s]?\b/i,
      /\b(?:annular|diffuse)\s+bulg(?:ing|e)\b/i,
      /(?:디스크|추간판)\s*팽윤/,
    ],
    urgencyLevel: "reassuring",
    plainSummary: "척추뼈 사이 디스크(추간판)의 수분이 빠지고 탄력이 줄면서 바람 빠진 타이어처럼 테두리가 전반적으로 살짝 둥글게 밀려 나온 초기 노화 소견입니다.",
    doctorNote:
      "국소적으로 뾰족하게 터져 나온 디스크 탈출증(protrusion, extrusion)보다 가벼운 단계로, 허리 통증이 전혀 없는 성인의 MRI에서도 매우 흔하게 관찰됩니다. 신경을 강하게 누르지 않는 단순 팽윤은 수술 대상이 아니며 코어 안정화 운동과 앉는 자세 교정으로 충분히 관리합니다.",
    avoidAndAction:
      "바닥에 양반다리로 구부정하게 오래 앉는 자세가 디스크 압력을 가장 높이므로 허리 오목 곡선(요추 전만)을 지키는 의자 생활과 복압 코어 훈련을 실천하세요.",
    clinicQuestion:
      "디스크 팽윤 단계라면 신경이 눌리는 소견은 없는 건가요? 지금 바로 코어 근력 운동을 시작해도 될까요?",
    relatedLinks: [
      { label: "웨이트 중 허리 통증 막는 코어 방패 훈련", href: "/blog/2026-11-02-chapter1-guide/", badge: "전문의 브리핑" },
      { label: "허리 셀프 재활 루틴 따라하기", href: "/tools/rehab-routine/waist/", badge: "실전 도구" },
    ],
  },
  {
    id: "disc-protrusion-hnp",
    region: "spine",
    englishTerm: "Disc protrusion / HNP / HIVD",
    koreanName: "추간판 돌출증 (목 디스크, 허리 디스크)",
    chipLabel: "Disc protrusion / HNP (디스크 돌출)",
    keywords: ["disc protrusion", "disk protrusion", "hnp", "hivd", "disc herniation", "paracentral protrusion", "추간판 돌출", "추간판 탈출증"],
    patterns: [
      /\b(?:central\s+|paracentral\s+|subarticular\s+|foraminal\s+)?dis[ck]\s+(?:protrusion|herniation)\b/i,
      /\bhnp\b|\bhivd\b|\bherniated\s+nucleus\s+pulposus\b/i,
      /추간판\s*(?:돌출|탈출증)|(?:목|허리|경추|요추)\s*디스크/,
    ],
    urgencyLevel: "caution",
    plainSummary: "디스크 안쪽의 말랑한 수핵이 약해진 섬유륜 벽을 밀고 특정 방향(중앙 또는 좌우 신경 쪽)으로 볼록하게 튀어나온 전형적인 디스크 소견입니다.",
    doctorNote:
      "L4-5, L5-S1은 허리 아래쪽 마디, C5-6, C6-7은 목 아래쪽 마디 번호를 뜻합니다. MRI에 디스크 돌출(HNP)이 보여도 팔다리 마비나 대소변 장애 같은 응급 신경 증상이 없다면 전체 환자의 80-90%는 수술 없이 약물, 신경 염증 주사, 맥켄지 신전 및 척추 안정화 재활로 호전됩니다.",
    avoidAndAction:
      "허리를 둥글게 말아 바닥의 무거운 짐을 번쩍 들거나, 아침 기상 직후 뻣뻣한 상태에서 앞으로 깊게 숙이는 스트레칭(폴더 접기)은 돌출을 악화시키므로 피하세요.",
    clinicQuestion:
      "돌출된 디스크 위치(L4-5, C5-6 등)가 지금 제가 느끼는 팔이나 다리 저림 부위와 실제로 일치하나요?",
    relatedLinks: [
      { label: "허리 디스크(요추 추간판 탈출증) 질환 사전", href: "/disease/lumbar-herniation/", badge: "질환 사전" },
      { label: "목 디스크(경추 추간판 탈출증) 질환 사전", href: "/disease/cervical-herniation/", badge: "질환 사전" },
      { label: "2030 초기 허리 디스크 예방 및 관리 솔루션", href: "/blog/2026-11-23-chapter3-guide/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "disc-extrusion-sequestration",
    region: "spine",
    englishTerm: "Disc extrusion / Sequestration / Migration",
    koreanName: "추간판 탈출 및 부골화(분리형 디스크 탈출)",
    chipLabel: "Disc extrusion / Sequestration (심한 탈출)",
    keywords: ["disc extrusion", "disk extrusion", "sequestration", "sequestered disc", "inferior migration", "superior migration", "디스크 파열", "부골화"],
    patterns: [
      /\bdis[ck]\s+(?:extrusion|sequestration)\b/i,
      /\b(?:extruded|sequestered)\s+dis[ck]\b/i,
      /\b(?:superior|inferior|caudal|cranial)\s+migration\b/i,
      /추간판\s*파열|디스크\s*파열|부골화/,
    ],
    urgencyLevel: "check",
    plainSummary: "디스크 바깥 막을 뚫고 수핵이 길게 흘러나오거나(extrusion) 조각이 떨어져 나온(sequestration), 흔히 '디스크가 터졌다'고 표현하는 단계입니다.",
    doctorNote:
      "단어만 보면 가장 무섭게 들리지만 흥미로운 의학적 사실이 있습니다. 바깥 막을 완전히 뚫고 나온 수핵 조각은 오히려 우리 몸 면역세포가 이물질로 인식해 몇 달에 걸쳐 자연 흡수(크기가 줄어듦)되는 비율이 작은 돌출보다 더 높기도 합니다. 다만 발목이나 발가락에 힘이 빠져 슬리퍼가 벗겨지는 마비(족하수)나 대소변 감각 이상이 동반되면 신경 손상을 막기 위해 신속한 수술 평가가 필수입니다.",
    avoidAndAction:
      "발목이나 엄지발가락을 몸 쪽으로 당기는 힘이 반대쪽보다 눈에 띄게 약해지거나 회음부 감각이 둔해지면 지체하지 말고 즉시 병원을 방문하세요.",
    clinicQuestion:
      "현재 근력이나 신경 반사 검사상 응급 감압 수술이 필요한 마비 징후는 없는지, 비수술로 자연 흡수를 기다려볼 수 있는지 궁금합니다.",
    relatedLinks: [
      { label: "허리 디스크 질환 사전", href: "/disease/lumbar-herniation/", badge: "질환 사전" },
      { label: "고관절 통증 vs 허리디스크 10초 구별법", href: "/blog/2026-12-28-briefing-hip-pain-vs-lumbar-disc/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "annular-fissure-hiz",
    region: "spine",
    englishTerm: "Annular fissure / Annular tear / High intensity zone (HIZ)",
    koreanName: "섬유륜 균열(파열) 및 고신호 구역",
    chipLabel: "Annular fissure / HIZ (섬유륜 균열)",
    keywords: ["annular fissure", "annular tear", "high intensity zone", "hiz", "섬유륜 파열", "섬유륜 균열"],
    patterns: [
      /\bannular\s+(?:fissure|tear)\b/i,
      /\bhigh[\s-]*intensity\s+zone\b|\bhiz\b/i,
      /섬유륜\s*(?:파열|균열)/,
    ],
    urgencyLevel: "caution",
    plainSummary: "디스크를 감싸는 질긴 바깥 껍질(섬유륜)에 잔금이 가서 MRI에서 작은 흰 점(HIZ)으로 빛나 보이는 소견입니다.",
    doctorNote:
      "디스크가 크게 튀어나와 다리 신경을 누르지는 않아도, 섬유륜 바깥층에는 통증 신경이 분포해 있어 오래 앉아 있거나 허리를 숙일 때 묵직한 요통(디스크성 요통)을 유발할 수 있습니다. 피부 상처에 딱지가 앉듯 섬유륜 잔금이 아물도록 허리를 구부리는 습관을 줄이는 보존 치료가 핵심입니다.",
    avoidAndAction:
      "장시간 운전이나 책상 업무 시 40-50분마다 일어나 허리를 가볍게 세워 디스크 뒤쪽 벽에 가해지는 압력을 풀어주세요.",
    clinicQuestion:
      "다리로 내려가는 신경 압박 없이 디스크 바깥 막에만 실금이 간 상태로 이해하면 될까요?",
    relatedLinks: [
      { label: "웨이트 및 일상 속 허리 보호 코어 훈련", href: "/blog/2026-11-02-chapter1-guide/", badge: "전문의 브리핑" },
      { label: "허리 셀프 재활 루틴 따라하기", href: "/tools/rehab-routine/waist/", badge: "실전 도구" },
    ],
  },
  {
    id: "central-spinal-stenosis",
    region: "spine",
    englishTerm: "Central spinal stenosis / Canal stenosis",
    koreanName: "중심성 척추관 협착증",
    chipLabel: "Central spinal stenosis (척추관 협착)",
    keywords: ["central spinal stenosis", "central canal stenosis", "spinal stenosis", "thecal sac compression", "척추관 협착증", "중심성 협착"],
    patterns: [
      /\b(?:central\s+)?(?:spinal\s+|canal\s+)stenosis\b/i,
      /\bthecal\s+sac\s+compression\b/i,
      /(?:중심성\s*)?척추(?:관|간)\s*협착(?:증)?/,
    ],
    urgencyLevel: "check",
    plainSummary: "척추 한가운데로 큰 신경 다발이 지나가는 통로(척추관)가 인대 비후와 디스크, 뼈 마디 비대로 좁아진 소견입니다.",
    doctorNote:
      "허리 협착증은 서서 조금만 걸어도 엉덩이와 종아리가 터질 듯 저려 쪼그려 앉아 쉬어야 다시 걸을 수 있는 신경인성 파행이 대표 증상입니다(허리를 살짝 굽히는 쇼핑카트나 자전거 타기는 오히려 편함). 목(경추)의 심한 중심성 협착은 척수 신경 자체를 눌러 손놀림이 둔해지거나 걸음걸이가 비틀거리는 척수증 위험이 있는지 세심하게 진찰해야 합니다.",
    avoidAndAction:
      "허리 협착증 환자가 허리를 뒤로 과하게 젖히는 동작을 무리하게 반복하면 신경 통로가 더 좁아져 저림이 심해질 수 있으니 통증 없는 중립 코어 운동을 우선하세요.",
    clinicQuestion:
      "협착 정도(경도, 중등도, 고도)와 제가 한 번에 쉬지 않고 걸을 수 있는 거리를 볼 때 약물, 주사, 재활로 먼저 관리할 수 있는 단계인가요?",
    relatedLinks: [
      { label: "척추관 협착증 질환 사전", href: "/disease/spinal-stenosis/", badge: "질환 사전" },
      { label: "허리 셀프 재활 루틴 따라하기", href: "/tools/rehab-routine/waist/", badge: "실전 도구" },
    ],
  },
  {
    id: "neural-foraminal-stenosis",
    region: "spine",
    englishTerm: "Neural foraminal stenosis / Foraminal narrowing",
    koreanName: "추간공 협착증 (신경 가지가 빠져나가는 옆 구멍 좁아짐)",
    chipLabel: "Foraminal stenosis (추간공 협착)",
    keywords: ["neural foraminal stenosis", "spinal foraminal stenosis", "foraminal stenosis", "foraminal narrowing", "narrowing of neural foramen", "subarticular stenosis", "lateral recess stenosis", "추간공 협착"],
    patterns: [
      /\b(?:spinal\s+|neural\s+)?foraminal\s+(?:stenosis|narrowing)\b/i,
      /\b(?:narrowing|stenosis)\s+of\s+(?:the\s+)?(?:bilateral\s+|left\s+|right\s+|lt\.?\s+|rt\.?\s+)?(?:spinal\s+)?(?:neural\s+)?foram(?:en|ina)\b/i,
      /\b(?:lateral\s+recess|subarticular)\s+(?:stenosis|narrowing)\b/i,
      /추간공\s*협착(?:증)?|외측\s*함요부\s*협착/,
    ],
    urgencyLevel: "caution",
    plainSummary: "중앙 신경 다발에서 팔이나 다리로 뻗어 나가는 좌우 신경 가지의 출구(추간공)가 좁아진 소견입니다.",
    doctorNote:
      "가운데 통로가 좁아지는 중심성 협착과 달리, 추간공 협착(또는 외측 함요부 협착 lateral recess stenosis)은 왼쪽이나 오른쪽 한쪽 팔 또는 한쪽 다리로 뻗치는 방사통과 저림을 유발하기 쉽습니다. 영상에서 경도-중등도 좁아짐이 보여도 신경 주위 부종만 가라앉히면 통증이 사라지는 경우가 매우 많습니다.",
    avoidAndAction:
      "목 추간공 협착이 있을 때 고개를 아픈 쪽 뒤로 젖혀 누르는 동작(스펄링 자세)은 신경 구멍을 더 좁히므로 피해야 합니다.",
    clinicQuestion:
      "오른쪽과 왼쪽 추간공 중 어느 쪽이 좁아져 있으며, 지금 저린 증상 방향과 일치하나요?",
    relatedLinks: [
      { label: "뒷목과 날개뼈 결림, 담 vs 목디스크 감별과 5분 루틴", href: "/blog/2026-12-25-chapter2-neck-rehab/", badge: "전문의 브리핑" },
      { label: "척추관 협착증 질환 사전", href: "/disease/spinal-stenosis/", badge: "질환 사전" },
    ],
  },
  {
    id: "nerve-root-compression",
    region: "spine",
    englishTerm: "Nerve root compression / Impingement / Contact",
    koreanName: "신경근 압박 또는 접촉",
    chipLabel: "Nerve root compression (신경근 압박)",
    keywords: ["nerve root compression", "nerve root impingement", "abutting nerve root", "displacing nerve root", "cord signal change", "myelomalacia", "신경근 압박"],
    patterns: [
      /\b(?:[clts]\d\s+)?nerve\s+root\s+(?:compression|impingement|displacement|contact|irritation)\b/i,
      /\b(?:compressing|impinging|abutting|displacing)\s+(?:the\s+)?(?:left\s+|right\s+)?(?:exiting\s+|traversing\s+)?(?:[clts]\d\s+)?nerve\s+root\b/i,
      /\bcord\s+(?:compression|signal\s+change)\b|\bmyelomalacia\b/i,
      /신경근\s*(?:압박|접촉|자극)|척수\s*(?:압박|신호\s*변화)/,
    ],
    urgencyLevel: "check",
    plainSummary: "튀어나온 디스크나 좁아진 뼈 통로가 실제로 신경 뿌리에 닿거나(contact) 누르고 있는(compression) 소견입니다.",
    doctorNote:
      "판독지 표현에도 강도 차이가 있습니다. Contact이나 Abutting은 신경에 살짝 닿아 있다는 뜻이고, Compression이나 Displacement는 신경이 눌리거나 밀렸다는 뜻입니다. 특히 경추(목) MRI에서 신경 뿌리가 아니라 중앙 척수에 Cord signal change(척수 음영 변화, myelomalacia)가 적혀 있다면 척수증 여부를 확인하기 위해 반드시 정형외과 또는 신경외과 전문의 대면 진찰을 받아야 합니다.",
    avoidAndAction:
      "신경이 눌린 급성기에 강한 도수 교정이나 목을 우두둑 꺾는 조작, 무리한 거꾸리 매달리기는 신경 손상을 악화시킬 수 있으므로 금물입니다.",
    clinicQuestion:
      "신경에 살짝 닿아 있는(contact) 수준인가요, 실제로 강하게 눌린(compression) 상태인가요? 신경 주사나 약물로 부종을 먼저 빼볼 수 있을까요?",
    relatedLinks: [
      { label: "목 디스크 질환 사전", href: "/disease/cervical-herniation/", badge: "질환 사전" },
      { label: "허리 디스크 질환 사전", href: "/disease/lumbar-herniation/", badge: "질환 사전" },
      { label: "진료실 들어가기 전 꼭 적어가야 할 질문 3가지", href: "/blog/2026-11-30-chapter4-clinic-questions-briefing/", badge: "팩트체크" },
    ],
  },
  {
    id: "spondylolisthesis-retrolisthesis",
    region: "spine",
    englishTerm: "Spondylolisthesis / Retrolisthesis / Spondylolysis",
    koreanName: "척추전방전위증, 후방전위증 및 척추분리증",
    chipLabel: "Spondylolisthesis (척추전방전위증)",
    keywords: ["spondylolisthesis", "anterolisthesis", "retrolisthesis", "spondylolysis", "pars defect", "척추전방전위증", "척추분리증"],
    patterns: [
      /\b(?:anterolisthesis|spondylolisthesis|retrolisthesis)\b/i,
      /\bspondylolysis\b|\bpars\s+(?:interarticularis\s+)?defect\b/i,
      /척추\s*(?:전방|후방)\s*전위증|척추\s*분리증/,
    ],
    urgencyLevel: "check",
    plainSummary: "위아래 척추뼈 마디가 일렬로 맞물리지 않고 앞쪽(전방전위증)이나 뒤쪽(후방전위증)으로 계단처럼 살짝 어긋나 밀린 소견입니다.",
    doctorNote:
      "밀려 나간 비율에 따라 Grade 1(25% 이하)부터 Grade 4까지 나누며, 외래에서 보는 대다수는 경미한 Grade 1입니다. MRI는 누워서 찍기 때문에 서서 찍는 동적 엑스레이(허리를 숙이고 젖힐 때 얼마나 흔들리는지 보는 촬영)를 함께 확인해 불안정성 여부를 판단합니다. 1단계 전위증은 복횡근, 다열근 같은 속 코어 근육이 천연 복대 역할을 해주면 수술 없이 잘 지내는 분이 많습니다.",
    avoidAndAction:
      "전방전위증이 있을 때 엎드려 허리를 과도하게 뒤로 꺾는 코브라 자세는 위 척추뼈를 더 앞으로 밀어낼 수 있으므로 복부를 조이는 중립 코어 안정화 운동을 선택하세요.",
    clinicQuestion:
      "어긋난 정도가 1단계(경도)인가요? 서서 찍는 굴곡-신전 엑스레이상 척추 마디가 실제로 흔들리는 불안정성이 있는지 궁금합니다.",
    relatedLinks: [
      { label: "척추전방전위증 질환 사전", href: "/disease/spondylolisthesis/", badge: "질환 사전" },
      { label: "허리 보호 코어 방패 훈련 가이드", href: "/blog/2026-11-02-chapter1-guide/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "opll",
    region: "spine",
    englishTerm: "OPLL (Ossification of posterior longitudinal ligament)",
    koreanName: "후종인대골화증",
    chipLabel: "OPLL (후종인대골화증)",
    keywords: ["opll", "ossification of posterior longitudinal ligament", "ossification of the posterior longitudinal ligament", "후종인대골화증", "후방인대골화증"],
    patterns: [
      /\bopll\b/i,
      /\bossification\s+of\s+(?:the\s+)?posterior\s+longitudinal\s+ligament\b/i,
      /후(?:종|방)\s*인대\s*골화증/,
    ],
    urgencyLevel: "check",
    plainSummary: "척추뼈 뒤쪽(신경 통로 앞벽)을 따라 세로로 붙어 있는 부드러운 인대가 뼈처럼 딱딱하게 굳어 두꺼워지는 질환입니다.",
    doctorNote:
      "한국을 비롯한 동아시아 중장년층의 경추(목)에서 비교적 자주 발견됩니다. 서서히 자라기 때문에 신경 공간 여유가 충분하고 증상이 없다면 정기 관찰만 하지만, 신경 통로가 좁아진 상태에서 가벼운 낙상이나 교통사고로 목이 확 젖혀지면 척수 충격 위험이 커지므로 일상 속 낙상 예방과 전문가 추적 관리가 매우 중요합니다.",
    avoidAndAction:
      "목을 뒤로 과하게 젖히는 동작, 목 도수 교정(추나 등 강한 충격 요법), 빙판길 낙상을 각별히 피하고 단추 잠그기나 젓가락질이 둔해지면 즉시 진료받으세요.",
    clinicQuestion:
      "굳어진 인대가 척수 신경 통로를 몇 % 정도 차지하고 있으며, 뼈 상태를 더 정확히 보기 위한 경추 CT 확인이나 정기 추적 주기는 어떻게 잡아야 하나요?",
    relatedLinks: [
      { label: "후방인대골화증(OPLL) 질환 사전", href: "/disease/opll/", badge: "질환 사전" },
      { label: "깍지 끼고 목 젖히기 운동의 생체역학과 주의점", href: "/blog/2026-09-05-cervicothoracic-exercise/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "ligamentum-flavum-hypertrophy",
    region: "spine",
    englishTerm: "Ligamentum flavum hypertrophy / Thickening",
    koreanName: "황색인대 비후 (척추관 뒤쪽 인대 두꺼워짐)",
    chipLabel: "Ligamentum flavum (황색인대 비후)",
    keywords: ["ligamentum flavum hypertrophy", "ligamentum flavum thickening", "hypertrophy of ligamentum flavum", "황색인대 비후"],
    patterns: [
      /\bligamentum\s+flavum\s+(?:hypertrophy|thickening|buckling)\b/i,
      /\b(?:hypertrophy|thickening)\s+of\s+(?:the\s+)?ligamentum\s+flavum\b/i,
      /황색\s*인대\s*비후/,
    ],
    urgencyLevel: "caution",
    plainSummary: "척추 신경 통로의 뒤쪽 벽을 덮고 있는 황색인대가 세월과 반복 부하로 두꺼워져 신경 길을 뒤에서 좁히고 있는 소견입니다.",
    doctorNote:
      "단독 질환이라기보다 척추관 협착증을 만드는 가장 대표적인 원인 요소 중 하나입니다. 디스크가 앞에서 밀고 황색인대와 후관절이 뒤에서 두꺼워지면 가운데 신경 통로가 모래시계처럼 좁아집니다. 심한 보행 장애나 마비가 없다면 보존적 치료와 자세, 코어 관리로 증상을 조절합니다.",
    avoidAndAction:
      "오래 서 있거나 걸을 때 다리 저림이 올라오면 억지로 참고 걷기보다 잠시 앉아 허리 긴장을 풀어주며 유산소 운동은 실내 자전거를 활용하세요.",
    clinicQuestion:
      "황색인대 비후로 인한 척추관 협착 정도가 현재 제 다리 저림이나 보행 불편의 주된 원인인가요?",
    relatedLinks: [
      { label: "척추관 협착증 질환 사전", href: "/disease/spinal-stenosis/", badge: "질환 사전" },
      { label: "진료실 준비 1장 요약표 만들기", href: "/tools/clinic-prep/", badge: "실전 도구" },
    ],
  },
  {
    id: "facet-joint-arthropathy",
    region: "spine",
    englishTerm: "Facet joint arthropathy / Hypertrophy / Effusion",
    koreanName: "척추 후관절 퇴행성 변화 및 비대",
    chipLabel: "Facet arthropathy (후관절 퇴행)",
    keywords: ["facet joint arthropathy", "facet arthropathy", "facet hypertrophy", "facet joint effusion", "후관절 비대", "후관절염"],
    patterns: [
      /\bfacet\s+(?:joint\s+)?(?:arthropathy|hypertrophy|osteoarthritis|arthrosis|effusion|degeneration)\b/i,
      /후관절\s*(?:비대|관절염|퇴행|삼출)/,
    ],
    urgencyLevel: "reassuring",
    plainSummary: "척추뼈 뒤쪽에서 위아래 마디를 맞물려 지탱하는 작은 관절(후관절)에 무릎 관절염처럼 노화와 마모가 생긴 소견입니다.",
    doctorNote:
      "디스크 높이가 낮아지면 뒤쪽 후관절이 떠안는 하중이 커져 관절이 굵어집니다(hypertrophy). 아침에 일어날 때 허리가 뻣뻣하거나 허리를 뒤로 젖힐 때 허리 자체에 묵직한 통증이 생기는 원인이 되며, 후관절 안에 물이 많이 찬 소견(facet effusion)은 마디가 미세하게 흔들린다는 단서가 되기도 합니다. 코어와 둔근 강화로 대부분 비수술 관리가 가능합니다.",
    avoidAndAction:
      "허리를 좌우로 강하게 비틀어 우두둑 소리를 내는 습관은 마모된 후관절을 더욱 자극하므로 즉시 멈추세요.",
    clinicQuestion:
      "제 허리 통증이 앞쪽 디스크 문제보다 뒤쪽 후관절 마모와 자극에서 오는 비중이 더 큰가요?",
    relatedLinks: [
      { label: "고관절 앞쪽 찝힘과 허리 보호 3단계 교정법", href: "/blog/2026-09-08-hip-flexor-reset/", badge: "전문의 브리핑" },
      { label: "허리 셀프 재활 루틴 따라하기", href: "/tools/rehab-routine/waist/", badge: "실전 도구" },
    ],
  },
  {
    id: "modic-change",
    region: "spine",
    englishTerm: "Modic change (Type 1, 2, 3) / Endplate change",
    koreanName: "모딕 변화 (척추 종판 골수 신호 변화)",
    chipLabel: "Modic change (척추 종판 변화)",
    keywords: ["modic change", "modic type", "endplate change", "degenerative endplate", "모딕 변화", "종판 변성"],
    patterns: [
      /\bmodic\s+(?:type\s*(?:1|2|3|i|ii|iii)\s+)?(?:endplate\s+)?change[s]?\b/i,
      /\bmodic\s+type\s*(?:1|2|3|i|ii|iii)\b/i,
      /\bdegenerative\s+endplate\s+change[s]?\b/i,
      /모딕\s*변화|종판\s*(?:변성|변화)/,
    ],
    urgencyLevel: "caution",
    plainSummary: "디스크와 맞닿은 위아래 척추뼈 바닥면(종판)에 반복 압력이 쌓여 뼈 골수 성분이 부종이나 지방으로 변한 소견입니다.",
    doctorNote:
      "Type 1은 종판에 현재 활성 염증과 골수 부종이 있어 묵직한 만성 요통과 가장 연관이 깊은 단계이고, Type 2는 염증이 지나가고 안정적인 지방 성분으로 바뀐 단계, Type 3은 뼈가 단단히 굳은(경화) 단계입니다. 종양이나 심각한 감염이 아닌 퇴행성 치유 과정의 일부이므로 과도하게 불안해할 필요는 없습니다.",
    avoidAndAction:
      "특히 Modic Type 1(염증성 부종)이 있을 때는 무거운 데드리프트나 반복 굴곡 운동을 줄이고 척추 중립을 지키는 코어 버티기 운동 위주로 관리하세요.",
    clinicQuestion:
      "판독지의 종판 변화(Modic change)가 현재 염증이 남아 있는 Type 1인가요, 아니면 이미 안정기에 접어든 Type 2인가요?",
    relatedLinks: [
      { label: "허리 디스크 질환 사전", href: "/disease/lumbar-herniation/", badge: "질환 사전" },
      { label: "웨이트 중 허리 통증 막는 코어 방패 훈련", href: "/blog/2026-11-02-chapter1-guide/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "loss-of-lordosis-straightening",
    region: "spine",
    englishTerm: "Straightening / Loss of cervical or lumbar lordosis",
    koreanName: "일자목, 일자허리 (정상 C자 전만 곡선 소실)",
    chipLabel: "Loss of lordosis (일자목/전만 소실)",
    keywords: ["loss of lordosis", "straightening of cervical", "straightening of lumbar", "kyphotic alignment", "일자목", "전만 소실"],
    patterns: [
      /\bloss\s+of\s+(?:normal\s+)?(?:cervical\s+|lumbar\s+)?lordosis\b/i,
      /\bstraightening\s+of\s+(?:the\s+)?(?:cervical|lumbar)\s+(?:spine|lordosis)\b/i,
      /일자목|거북목|(?:경추|요추)\s*전만\s*소실/,
    ],
    urgencyLevel: "reassuring",
    plainSummary: "충격을 흡수하는 목이나 허리의 완만한 C자 곡선이 펴져서 일자로 곧게 섰다는 정렬 소견입니다.",
    doctorNote:
      "평소 스마트폰과 모니터를 보는 거북목 습관 때문일 수도 있지만, 급성 통증으로 근육이 잔뜩 긴장했거나 MRI 통 안에 베개를 베고 똑바로 누운 촬영 자세 때문에 일시적으로 펴져 보이는 경우도 많습니다. 그 자체로 수술할 병이 아니며 굽은 등을 펴고 심부 경추 굴곡근을 깨우는 자세 재활의 신호탄으로 삼으시면 됩니다.",
    avoidAndAction:
      "고개만 억지로 뒤로 꺾기보다 모니터 높이를 눈높이로 올리고 날개뼈와 흉추(등)를 먼저 펴주는 밴드 페이스 풀 운동을 생활화하세요.",
    clinicQuestion:
      "일자 정렬과 함께 실제 디스크나 신경 압박이 동반되어 있나요, 아니면 근육 긴장과 자세 교정 위주로 관리하면 되나요?",
    relatedLinks: [
      { label: "거북목 증후군(일자목) 질환 사전", href: "/disease/turtle-neck/", badge: "질환 사전" },
      { label: "굽은 등과 거북목을 한 번에 펴는 밴드 페이스 풀", href: "/blog/2026-09-05-band-face-pull/", badge: "전문의 브리핑" },
      { label: "거북목 교정 운동부터 수면 자세까지 총정리", href: "/blog/2026-08-26-neck-pain-posture/", badge: "전문의 브리핑" },
    ],
  },

  // ================= 공통 MRI 상태·등급 수식어 (6개) =================
  {
    id: "modifier-severity",
    region: "modifier",
    englishTerm: "Mild / Moderate / Severe (Minimal / High-grade)",
    koreanName: "경도 / 중등도 / 고도 (손상 및 협착의 심한 정도)",
    chipLabel: "Mild / Moderate / Severe (정도)",
    keywords: ["mild", "moderate", "severe", "minimal", "low-grade", "high-grade", "경도", "중등도", "고도"],
    patterns: [
      /\b(?:minimal|mild|moderate|moderately\s+severe|severe|low[\s-]*grade|high[\s-]*grade)\b/i,
      /\b(?:경도|중등도|고도|심한)\b/,
    ],
    urgencyLevel: "reassuring",
    plainSummary: "질환명 앞뒤에 붙어 영상에서 보이는 변화가 가벼운지(Mild), 중간인지(Moderate), 심한 편인지(Severe)를 알려주는 온도계 역할을 합니다.",
    doctorNote:
      "Minimal이나 Mild(경도), Low-grade는 대부분 연령에 흔한 가벼운 수준이어서 비수술 관리가 우선입니다. 심지어 MRI에 Severe(고도)라고 적혀 있어도 환자가 실제로 잘 걷고 마비가 없다면 당장 수술하지 않고 보존 치료를 먼저 해보는 경우가 많습니다. 반대로 영상은 Moderate인데 통증이 극심할 수도 있어 반드시 임상 진찰과 맞춰 보아야 합니다.",
    avoidAndAction:
      "판독지의 Severe나 High-grade 단어 하나만 보고 지레 겁먹어 검증되지 않은 시술을 급히 결정하기보다 전문의에게 내 실제 증상과의 일치 여부를 먼저 확인하세요.",
    clinicQuestion:
      "영상 판독지에 적힌 등급(경도, 중등도, 고도)과 지금 제 실제 신체 검진 결과가 서로 일치하는 편인가요?",
    relatedLinks: [
      { label: "진료실 들어가기 전 꼭 적어가야 할 질문 3가지", href: "/blog/2026-11-30-chapter4-clinic-questions-briefing/", badge: "팩트체크" },
      { label: "진료실 준비 1장 요약표 만들기", href: "/tools/clinic-prep/", badge: "실전 도구" },
    ],
  },
  {
    id: "modifier-acute-chronic-degenerative",
    region: "modifier",
    englishTerm: "Acute / Subacute / Chronic / Degenerative",
    koreanName: "급성 / 아급성 / 만성 / 퇴행성 (발생 시기와 성격)",
    chipLabel: "Acute / Chronic / Degenerative",
    keywords: ["acute", "subacute", "chronic", "degenerative", "senile", "급성", "만성", "퇴행성"],
    patterns: [
      /\b(?:acute|subacute|chronic|degenerative)\b/i,
      /\b(?:급성|아급성|만성|퇴행성)\b/,
    ],
    urgencyLevel: "reassuring",
    plainSummary: "최근 갑자기 다쳐서 생긴 변화인지(Acute), 오랜 세월 쓰면서 서서히 닳아 생긴 변화인지(Chronic, Degenerative)를 구분해 줍니다.",
    doctorNote:
      "Acute(급성) 소견은 주변에 신선한 부종이 동반되어 초기 보호와 염증 조절이 중요하고, Degenerative(퇴행성) 또는 Chronic(만성) 소견은 흰머리가 나듯 수년에 걸쳐 생긴 흔적이어서 수술보다 근육이 관절 짐을 대신 들어주게 만드는 꾸준한 재활 운동이 훨씬 근본적인 해법이 됩니다.",
    avoidAndAction:
      "급성(Acute) 손상 초기에는 휴식과 냉찜질로 관절을 진정시키고, 만성 및 퇴행성 변화에는 통증 신호등 초록불 범위에서 근력 저축을 시작하세요.",
    clinicQuestion:
      "이 소견은 이번에 새로 다쳐서 생긴 급성 손상인가요, 아니면 예전부터 서서히 쌓여온 만성 퇴행성 흔적인가요?",
    relatedLinks: [
      { label: "통증 신호등 셀프 재활 루틴", href: "/tools/rehab-routine/", badge: "실전 도구" },
      { label: "운동하다 아프면 멈춰야 할까? 통증 신호등 공식", href: "/blog/2026-12-06-briefing-pain-traffic-light/", badge: "전문의 브리핑" },
    ],
  },
  {
    id: "modifier-signal-intensity",
    region: "modifier",
    englishTerm: "High signal intensity / Hyperintensity (T1 / T2 / PD)",
    koreanName: "고신호 강도 (MRI 화면에서 하얗게 빛나는 수분, 염증, 손상 신호)",
    chipLabel: "High signal intensity (T2 고신호)",
    keywords: ["high signal intensity", "increased signal", "hyperintensity", "t2 high signal", "fluid signal", "고신호 강도"],
    patterns: [
      /\b(?:t1\s+|t2\s+|pd\s+|fluid[\s-]*)?(?:high|increased|hyperintense)\s+signal(?:\s+intensity)?\b/i,
      /\bt2\s+hyperintens(?:e|ity)\b/i,
      /고신호\s*강도|신호\s*강도\s*증가/,
    ],
    urgencyLevel: "reassuring",
    plainSummary: "MRI 촬영 기법(주로 T2 강조 영상)에서 물, 부종, 염증 또는 힘줄과 연골의 틈새에 스며든 액체가 화면상 밝고 하얗게 보인다는 영상의학 표현입니다.",
    doctorNote:
      "정상 힘줄과 인대는 수분이 적어 MRI에서 까맣게(low signal) 보입니다. 그 안에 High signal(밝은 흰색 신호)이 보인다는 것은 미세하게 붓거나(건증, 염좌) 찢어진 틈으로 관절액이 스며들었다는 뜻입니다. 영상의학과 전문의가 파열과 염증을 판독하는 물리적 근거를 적어둔 표현입니다.",
    avoidAndAction:
      "고신호 강도라는 표현 자체는 병명이 아니므로, 그 뒤에 어떤 구조물(힘줄, 인대, 연골판, 골수)의 이름으로 결론(Impression)이 맺어져 있는지 함께 확인하세요.",
    clinicQuestion:
      "판독지 본문에 적힌 신호 강도 변화가 최종 결론(Impression)에서 치료가 필요한 실제 파열이나 염증을 뜻하는 건가요?",
    relatedLinks: [
      { label: "진료실 준비 1장 요약표 만들기", href: "/tools/clinic-prep/", badge: "실전 도구" },
    ],
  },
  {
    id: "modifier-intact-unremarkable",
    region: "modifier",
    englishTerm: "Intact / Unremarkable / Preserved / No evidence of",
    koreanName: "온전함 / 특이 이상 없음 / 잘 보존됨 (정상 안심 표현)",
    chipLabel: "Intact / Unremarkable (정상 소견)",
    keywords: ["intact", "unremarkable", "preserved", "no evidence of", "within normal limits", "wnl", "정상", "이상 없음"],
    patterns: [
      /\b(?:intact|unremarkable|preserved|within\s+normal\s+limits|\bwnl\b)\b/i,
      /\bno\s+(?:definite\s+|significant\s+|mr\s+)?evidence\s+of\b/i,
      /특이\s*소견\s*없음|이상\s*소견\s*없음|잘\s*보존/,
    ],
    urgencyLevel: "reassuring",
    plainSummary: "해당 인대, 힘줄, 연골 또는 뼈 구조물이 끊어지지 않고 건강하게 잘 유지되어 있다는 안심 표현입니다.",
    doctorNote:
      "MRI 판독지 문장의 절반 이상은 '무엇무엇은 정상이다'를 확인해 기록하는 문장입니다. 예를 들어 'ACL and PCL are intact'는 전방, 후방십자인대가 튼튼하게 잘 붙어 있다는 뜻이고, 'Unremarkable'은 눈여겨볼 나쁜 이상이 없다는 뜻이며, 'Preserved joint space'는 연골 간격이 잘 살아 있다는 뜻입니다.",
    avoidAndAction:
      "판독지에서 아는 질환 영단어(예: ACL tear)가 보이더라도 같은 줄 앞뒤에 No, Without, Intact, Unremarkable이 붙어 있다면 정상이라는 뜻이니 안심하셔도 됩니다.",
    clinicQuestion:
      "정상(intact, unremarkable)으로 확인된 구조물 외에 실제로 제가 신경 써서 관리해야 할 핵심 한두 군데만 짚어 주실 수 있나요?",
    relatedLinks: [
      { label: "관절별 통증 자가진단 바로가기", href: "/diagnosis/", badge: "실전 도구" },
    ],
  },
  {
    id: "modifier-retraction",
    region: "modifier",
    englishTerm: "Tendon retraction (Medial retraction)",
    koreanName: "힘줄 퇴축 (끊어진 힘줄 끝이 안쪽으로 말려 들어감)",
    chipLabel: "Retraction (힘줄 말려 들어감)",
    keywords: ["retraction", "retracted", "tendon retraction", "퇴축"],
    patterns: [
      /\b(?:tendon\s+|medial\s+)?retract(?:ion|ed)\b/i,
      /힘줄\s*퇴축|건\s*퇴축/,
    ],
    urgencyLevel: "check",
    plainSummary: "뼈에서 끊어진 힘줄(주로 어깨 회전근개)이 고무줄처럼 안쪽으로 당겨져 원래 붙어 있던 뼈 자리와 간격이 벌어진 상태입니다.",
    doctorNote:
      "판독지에 'without retraction'(퇴축 없음)이라고 적혀 있으면 끊어진 힘줄 끝이 아직 제자리 근처에 머물러 있다는 좋은 신호입니다. 반대로 'retraction of 2 cm'처럼 숫자와 함께 퇴축이 진행되었다면 시간이 흐를수록 힘줄을 원래 뼈 위치로 당겨 꿰매기 까다로워질 수 있어 전문의와 치료 시점을 상의해야 합니다.",
    avoidAndAction:
      "힘줄 퇴축이 동반된 전층 파열이라면 팔로 무거운 것을 들어 올리는 동작이 힘줄을 더 안으로 잡아당기므로 피해야 합니다.",
    clinicQuestion:
      "끊어진 힘줄이 원래 부착 부위에서 얼마나 당겨 들어가(retraction) 있나요? 무리 없이 봉합 가능한 범위인지 궁금합니다.",
    relatedLinks: [
      { label: "회전근개 봉합술 단계별 재활 가이드", href: "/blog/2026-08-18-rotator-cuff-repair-guide/", badge: "전문의 브리핑" },
      { label: "회전근개 파열 질환 사전", href: "/disease/rotator-cuff-tear/", badge: "질환 사전" },
    ],
  },
  {
    id: "modifier-effusion-edema-synovitis",
    region: "modifier",
    englishTerm: "Effusion / Edema / Synovitis",
    koreanName: "삼출액(물 참) / 부종(부기) / 활막염(관절막 염증)",
    chipLabel: "Effusion / Edema / Synovitis",
    keywords: ["synovitis", "edema", "effusion", "soft tissue swelling", "활막염", "부종", "삼출"],
    patterns: [
      /\bsynovitis\b|\bsynovial\s+(?:thickening|proliferation|enhancement)\b/i,
      /\b(?:soft\s+tissue|peritendinous|marrow|subcutaneous)\s+edema\b/i,
      /활막염|연부조직\s*부종/,
    ],
    urgencyLevel: "caution",
    plainSummary: "관절을 싸는 안쪽 막에 불이 나고(활막염), 주변 조직이 붓거나(부종) 물이 고인(삼출) 현재진행형 염증 신호입니다.",
    doctorNote:
      "만성 퇴행성 변화만 있을 때보다 활막염(synovitis)이나 부종(edema)이 함께 적혀 있을 때 환자가 느끼는 욱신거림, 야간통, 아침 뻣뻣함이 더 뚜렷한 경향이 있습니다. 다행히 이러한 염증성 요소는 휴식, 약물, 주사 치료에 반응해 비교적 먼저 가라앉습니다.",
    avoidAndAction:
      "관절이 붓고 열감이 느껴지는 동안에는 사우나, 뜨거운 찜질, 강도 높은 스트레칭을 피하고 먼저 염증 불길을 식혀주세요.",
    clinicQuestion:
      "관절막 염증(활막염)이나 부종을 먼저 가라앉히면 지금 느끼는 통증과 뻣뻣함이 많이 줄어들 수 있을까요?",
    relatedLinks: [
      { label: "물 찬 무릎과 관절발생 근육억제(AMI) 원리", href: "/blog/2026-11-19-briefing-knee-ami-effusion/", badge: "전문의 브리핑" },
      { label: "진료실 준비 1장 요약표 만들기", href: "/tools/clinic-prep/", badge: "실전 도구" },
    ],
  },
  {
    id: "modifier-tear-defect",
    region: "modifier",
    englishTerm: "Tear / Rupture / Defect (Tendon, Ligament, Cartilage)",
    koreanName: "파열(Tear) 및 조직 결손(Defect)",
    chipLabel: "Tear / Defect (파열 및 결손)",
    keywords: ["tear", "rupture", "defect", "intraarticular defect", "fluid defect", "파열", "결손"],
    patterns: [
      /\b(?:tear|rupture)[s]?\b/i,
      /\b(?:intra[\s-]*articular|tendon|focal|fluid(?:\s+filled)?)\s+(?:defect|detect)[s]?\b/i,
      /(?:파열|결손)/,
    ],
    urgencyLevel: "check",
    plainSummary: "힘줄, 인대, 연골판 또는 관절와순 조직에 연속성이 끊어지거나 찢어진 틈(결손)이 관찰된다는 핵심 병변 용어입니다.",
    doctorNote:
      "영어 판독지의 결론(Conc, Imp)에서는 'Tear, Supraspinatus and biceps tendon'처럼 병변(Tear)을 맨 앞에 적고 쉼표 뒤에 찢어진 힘줄 이름을 나열하는 형식이 자주 쓰입니다. Tear(파열)나 Defect(결손)가 적혀 있어도 두께 일부만 갈라진 부분파열인지 전체가 관통된 전층파열인지, 실제 근력 저하와 통증이 일치하는지에 따라 비수술 재활과 봉합 수술 여부가 갈립니다.",
    avoidAndAction:
      "파열이나 결손이 언급된 부위는 무거운 저항 운동이나 끝 범위 꺾기 스트레칭을 잠시 멈추고 전문의에게 파열 범위와 재활 시점을 먼저 확인하세요.",
    clinicQuestion:
      "판독지에 적힌 파열(Tear) 또는 결손(Defect)의 실제 크기와 깊이가 수술적 봉합이 필요한 수준인가요, 아니면 재활로 관리 가능한 수준인가요?",
    relatedLinks: [
      { label: "진료실 들어가기 전 꼭 적어가야 할 질문 3가지", href: "/blog/2026-11-30-chapter4-clinic-questions-briefing/", badge: "팩트체크" },
      { label: "진료실 준비 1장 요약표 만들기", href: "/tools/clinic-prep/", badge: "실전 도구" },
    ],
  },
];

export interface AnalyzedClauseItem {
  clauseText: string;
  isConclusion: boolean;
  clauseStatus: "finding" | "reassuring" | "neutral";
  koreanSummary: string;
  detectedTerms: {
    term: MriTermEntry;
    matchedSnippet: string;
    displayLabel: string;
    isNegatedContext: boolean;
    isSuspectedContext: boolean;
  }[];
}

export interface UnsupportedRegionNotice {
  id: "hip" | "ankle" | "wrist" | "elbow";
  name: string;
  matchedWords: string[];
  links: { label: string; href: string }[];
}

export interface SpecialAlertItem {
  id: "fracture" | "osteonecrosis" | "tumor-mass" | "infection" | "post-op";
  level: "urgent" | "postop";
  title: string;
  message: string;
  matchedText: string;
  actionLink?: { label: string; href: string };
}

export interface ClinicPrepPrefillData {
  bodyPart: string;
  side: string;
  summaryMemo: string;
}

export interface PositiveFindingItem {
  term: MriTermEntry;
  matchedSnippets: string[];
  sourceClauses: string[];
  isSuspectedOnly: boolean;
  inConclusion: boolean;
  isHelperLocationTerm: boolean;
}

export const MAX_MRI_REPORT_CHARS = 6000;
export const MAX_MRI_REPORT_CLAUSES = 60;

export interface MriAnalysisResult {
  clauses: AnalyzedClauseItem[];
  hasConclusionSection: boolean;
  hasMaskedPersonalInfo: boolean;
  isClauseTruncated: boolean;
  positiveFindings: PositiveFindingItem[];
  modifierFindings: {
    term: MriTermEntry;
    matchedSnippets: string[];
    sourceClauses: string[];
  }[];
  negatedFindings: {
    term: MriTermEntry;
    matchedSnippets: string[];
    sourceClauses: string[];
  }[];
  unsupportedRegions: UnsupportedRegionNotice[];
  specialAlerts: SpecialAlertItem[];
  clinicPrepPrefill: ClinicPrepPrefillData;
}

const PRE_NEGATION_REGEX =
  /\b(?:no|without|absent|absence\s+of|negative\s+for|free\s+of|neither|nor|ruled\s+out|no\s+(?:definite\s+|significant\s+|apparent\s+|acute\s+|frank\s+|obvious\s+|gross\s+|mr\s+)?(?:evidence\s+of|sign[s]?\s+of)?)\b|(?:없음|없으며|보이지\s*않|관찰되지\s*않|소견\s*없|배제됨)/i;

const POST_NEGATION_REGEX =
  /^(?:\s*(?:and|or|,)\s*[a-zA-Z\s]{0,30})?\s*\b(?:is|are|appear[s]?|remain[s]?)\s+(?:grossly\s+|otherwise\s+)?(?:intact|normal|unremarkable|preserved|well[\s-]*preserved|ruled\s+out)\b|^\s*(?:is|are)?\s*(?:not\s+seen|not\s+identified|not\s+detected|absent|intact|unremarkable|ruled\s+out)\b|^\s*(?:소견(?:이|은)?\s*없|이상\s*없|정상|온전)/i;

const PRE_SUSPECTED_REGEX =
  /\b(?:r\s*\/\s*o|rule\s+out|possible|possibly|probable|probably|suspected|suspicious\s+for|suggestive\s+of|cannot\s+(?:completely\s+)?exclude|cannot\s+be\s+excluded|equivocal|questionable)\b|(?:의심|감별\s*요망|가능성)/i;

const POST_SUSPECTED_REGEX =
  /^\s*(?:is|are)?\s*(?:suspected|possible|probable|suggested|cannot\s+be\s+excluded|not\s+excluded)\b|^\s*(?:의심|감별\s*필요|가능성|배제할\s*수\s*없)/i;

const HELPER_LOCATION_TERM_IDS = new Set([
  "supraspinatus-cuff-tendons",
  "meniscus-horn-abbreviations",
]);

const SPECIFIC_TEAR_TERM_IDS = new Set([
  "meniscus-tear",
  "meniscus-root-bucket-tear",
  "acl-tear",
  "pcl-tear",
  "mcl-lcl-collateral",
  "rotator-cuff-tear",
  "partial-thickness-cuff-tear",
  "full-thickness-cuff-tear",
  "biceps-tendinopathy-subluxation",
  "slap-lesion",
  "bankart-hill-sachs-labrum",
]);

const SHOULDER_EXCLUSIVE_CONTEXT_REGEX =
  /\b(?:glenohumeral|acromioclavicular|\bac\s+joint\b|supraspinatus|infraspinatus|subscapularis|teres\s+minor|subacromial|subacromiodeltoid|subdeltoid|subcoracoid|acromion|acromial|glenoid|humeral|bicipital|rotator\s+cuff)\b|(?:견관절|관절와상완|견쇄관절|회전근개|극상근|극하근|견갑하근|견봉하|오구하)/i;

const SPINE_EXCLUSIVE_CONTEXT_REGEX =
  /\b(?:[clt]\d\s*[-/]\s*[clts]?\d|cervical|thoracic|lumbar|sacral|spondylosis|spondylolisthesis|foram(?:en|ina|inal)|thecal\s+sac|spinal\s+cord|intervertebral|dis[ck]\s+materials?|annular|ligamentum\s+flavum)\b|(?:경추|흉추|요추|척추|추간판|추간공|경막낭)/i;

const OTHER_JOINT_RULES: {
  id: UnsupportedRegionNotice["id"];
  name: string;
  clinicPrepBodyPart: string;
  regex: RegExp;
  links: { label: string; href: string }[];
}[] = [
  {
    id: "hip",
    name: "고관절(엉덩이 관절)",
    clinicPrepBodyPart: "고관절·엉덩이",
    regex:
      /\b(?:hip\s+joint|acetabul(?:um|ar)|femoral\s+head|femoral\s+neck|greater\s+trochanter|iliofemoral)\b|(?:고관절|대퇴골두|비구)/gi,
    links: [
      { label: "고관절 충돌 증후군 질환 사전", href: "/disease/hip-impingement/" },
      { label: "대퇴골두 무혈성 괴사 질환 사전", href: "/disease/avn-hip/" },
      { label: "고관절 1분 자가진단", href: "/diagnosis/hip/" },
    ],
  },
  {
    id: "ankle",
    name: "발목 및 발",
    clinicPrepBodyPart: "발목·발바닥",
    regex:
      /\b(?:ankle(?:\s+joint)?|talocrural|talus|talar\s+dome|calcane(?:us|al)|achilles|\batfl\b|\bcfl\b|\bptfl\b|anterior\s+talofibular|calcaneofibular|deltoid\s+ligament|plantar\s+fascia)\b|(?:발목|거골|종골|아킬레스|전거비인대|족저근막)/gi,
    links: [
      { label: "발목 염좌(인대 손상) 질환 사전", href: "/disease/ankle-sprain/" },
      { label: "만성 발목 불안정증 질환 사전", href: "/disease/ankle-instability/" },
      { label: "발목 1분 자가진단", href: "/diagnosis/ankle/" },
    ],
  },
  {
    id: "wrist",
    name: "손목 및 손",
    clinicPrepBodyPart: "손목·손가락",
    regex:
      /\b(?:wrist(?:\s+joint)?|radiocarpal|\btfcc\b|triangular\s+fibrocartilage|scaphoid|lunate|carpal\s+tunnel|flexor\s+pollicis|extensor\s+carpi)\b|(?:손목|삼각섬유연골|주상골|수근관)/gi,
    links: [
      { label: "손목 터널 증후군 질환 사전", href: "/disease/carpal-tunnel/" },
      { label: "삼각섬유연골(TFCC) 손상 보호 훈련", href: "/blog/2026-11-30-chapter1-guide/" },
      { label: "손목 1분 자가진단", href: "/diagnosis/wrist/" },
    ],
  },
  {
    id: "elbow",
    name: "팔꿈치(주관절)",
    clinicPrepBodyPart: "팔꿈치",
    regex:
      /\b(?:elbow(?:\s+joint)?|lateral\s+epicondyl(?:e|itis)|medial\s+epicondyl(?:e|itis)|common\s+extensor\s+tendon|common\s+flexor\s+tendon|ulnar\s+collateral\s+ligament|olecranon|cubital\s+tunnel)\b|(?:팔꿈치|외측\s*상과|내측\s*상과|주관절)/gi,
    links: [
      { label: "외측 상과염(테니스 엘보) 질환 사전", href: "/disease/tennis-elbow/" },
      { label: "내측 상과염(골프 엘보) 질환 사전", href: "/disease/golf-elbow/" },
      { label: "팔꿈치 1분 자가진단", href: "/diagnosis/elbow/" },
    ],
  },
];

const SPECIAL_ALERT_RULES: {
  id: SpecialAlertItem["id"];
  level: SpecialAlertItem["level"];
  title: string;
  message: string;
  regex: RegExp;
  actionLink?: { label: string; href: string };
}[] = [
  {
    id: "fracture",
    level: "urgent",
    title: "골절(Fracture) 관련 표현 감지 — 임의 운동 전 주치의 확인 필수",
    message:
      "판독문에 골절 또는 압박골절, 미세골절 관련 단어가 포함되어 있습니다. 뼈의 안정성이 확인되기 전 자가 스트레칭이나 무리한 체중 부하를 시작하면 어긋남이 심해질 수 있으니 고정 기간과 허용 동작을 주치의에게 먼저 확인하세요.",
    regex:
      /\b(?:compression\s+fracture|acute\s+fracture|hairline\s+fracture|microfracture|avulsion\s+fracture|burst\s+fracture|insufficiency\s+fracture|stress\s+fracture|fracture\s+line|fracture)\b|(?:압박\s*골절|피로\s*골절|견열\s*골절|골절\s*소견)/i,
    actionLink: { label: "진료실 준비 1장 요약표 바로가기", href: "/tools/clinic-prep/" },
  },
  {
    id: "osteonecrosis",
    level: "urgent",
    title: "골괴사 / 무혈성 괴사(Osteonecrosis, AVN) 감별 표현 감지",
    message:
      "뼈 내부 혈류 저하와 관련된 골괴사(Osteonecrosis / AVN) 표현이 포함되어 있습니다. 관절면 함몰을 예방하기 위해 충격 하중을 줄이고 정형외과 전문의와 조기에 치료 단계를 상의하시기 바랍니다.",
    regex:
      /\b(?:avascular\s+necrosis|\bavn\b|osteonecrosis|bone\s+infarct(?:ion)?)\b|(?:무혈성\s*괴사|골\s*괴사)/i,
    actionLink: { label: "대퇴골두 무혈성 괴사 질환 사전 참고", href: "/disease/avn-hip/" },
  },
  {
    id: "infection",
    level: "urgent",
    title: "감염성 염증(골수염, 화농성 관절염 등) 감별 표현 감지",
    message:
      "세균성 또는 감염성 염증 감별과 관련된 전문 용어가 포함되어 있습니다. 관절 부종, 국소 열감, 전신 발열이 동반된다면 미루지 말고 즉시 의료기관을 방문하세요.",
    regex:
      /\b(?:osteomyelitis|septic\s+arthritis|spondylodiscitis|infectious\s+spondylitis|abscess)\b|(?:골수염|화농성\s*관절염|감염성\s*척추염|농양)/i,
  },
  {
    id: "tumor-mass",
    level: "urgent",
    title: "종괴 / 종양(Mass, Neoplasm) 감별 표현 감지",
    message:
      "일반 물혹(낭종) 외에 연부조직 또는 골 내부 종괴 감별 표현이 포함되어 있습니다. 자가 판단이나 물리적 자극을 피하고 담당 전문의에게 정밀 영상 판독 결과를 우선 설명 들으시기 바랍니다.",
    regex:
      /\b(?:neoplasm|metasta(?:sis|tic)|malignan(?:cy|t)|sarcoma|soft\s+tissue\s+mass|enhancing\s+mass|bone\s+tumor|enchondroma)\b|(?:악성|전이성|골종양|연부조직\s*종괴)/i,
  },
  {
    id: "post-op",
    level: "postop",
    title: "수술 후 상태(Post-op, s/p) 또는 재건/봉합 부위 판독문 감지",
    message:
      "수술 후 추적 촬영(Post-operative, s/p, anchor, graft, retear 등) 관련 표현이 포함되어 있습니다. 수술받은 관절은 일반 비수술 재활과 허용 각도 및 체중 부하 시점이 다르므로 집도의의 수술 후 주차별 지침을 최우선으로 따르세요.",
    regex:
      /\b(?:post[\s-]*op(?:erative)?|\bs\/p\b|status\s+post|re[\s-]*tear|graft\s+(?:tear|failure|impingement|intact)|suture\s+anchor[s]?|arthroplast(?:y|ic)|fixation\s+hardware|metallic\s+artifact[s]?)\b|(?:수술\s*후\s*상태|재건술\s*후|봉합술\s*후|재파열)/i,
    actionLink: { label: "무릎, 어깨 수술 후 재활 주차 계산기", href: "/tools/rehab-timeline/" },
  },
];

interface SplitClauseMeta {
  text: string;
  isConclusion: boolean;
}

function sanitizeAndMaskPersonalInfo(rawText: string): {
  maskedText: string;
  hasMasked: boolean;
} {
  const safeBounded = rawText.slice(0, MAX_MRI_REPORT_CHARS);
  let hasMasked = false;
  const mark = (replacement: string) => {
    hasMasked = true;
    return replacement;
  };

  const masked = safeBounded
    // 주민등록번호 / 외국인등록번호 패턴 (마스킹된 뒷자리 포함)
    .replace(/\b\d{6}\s*[-]\s*[1-8](?:\d{6}|\*{3,6})\b/g, () => mark("[주민번호 자동 가림]"))
    // 휴대폰 번호 패턴
    .replace(/\b01[016789]\s*[-.]\s*\d{3,4}\s*[-.]\s*\d{4}\b/g, () => mark("[연락처 자동 가림]"))
    // 성명 / 환자명 라벨
    .replace(
      /((?:환자\s*성명|환자명|수진자명|성\s*명|patient\s*name)\s*[:：]\s*)([^\s,;/|\n]{2,16})/gi,
      (_, label: string) => mark(`${label}***(자동 가림)`)
    )
    // 병원 등록번호 / 차트번호 / 환자번호 라벨
    .replace(
      /((?:등록\s*번호|병록\s*번호|차트\s*번호|환자\s*번호|patient\s*id|\bmrn\b|chart\s*no\.?)\s*[:：#]\s*)([a-zA-Z0-9-]{3,18})/gi,
      (_, label: string) => mark(`${label}***(자동 가림)`)
    );

  return { maskedText: masked, hasMasked };
}

function splitReportIntoClauses(rawText: string): {
  clauses: SplitClauseMeta[];
  isTruncated: boolean;
} {
  const lines = rawText
    .split(/\r?\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const clauses: SplitClauseMeta[] = [];
  let inConclusionSection = false;
  let isTruncated = false;

  for (const line of lines) {
    if (/^(?:conc(?:lusion)?|imp(?:ression)?|결론|요약)\s*(?:[):\]-]|\b)/i.test(line)) {
      inConclusionSection = true;
    }

    const strippedHeader = line.replace(/^(?:conc(?:lusion)?|imp(?:ression)?|결론|요약)\s*[):\]-]*\s*/i, "").trim();
    if (!strippedHeader) {
      continue;
    }

    const protectedNumbering = line.replace(
      /(^|(?:conc(?:lusion)?|imp(?:ression)?|결론|요약)\s*[):\]-]*\s*)(\d+)\.\s+/gi,
      "$1$2) "
    );

    const separatedRunOn = protectedNumbering.replace(
      /(?<=\b(?:tendon|joint|bursa|meniscus|ligament|muscle|pouch|groove))\s+(?=(?:Intra[\s-]*articular|Extra[\s-]*articular|Globular|Synovial|Chondral|Fluid\s+(?:defect|detect)|No\s+(?:evidence|apparent|definite|significant|bony))\b)/g,
      " / "
    );

    const parts = separatedRunOn
      .split(/(?<=[a-zA-Z가-힣0-9)%])\.(?=\s+[A-Z가-힣])|;\s*|\s+\/\s+/)
      .map((p) => p.trim())
      .filter(Boolean);

    for (const part of parts) {
      if (clauses.length >= MAX_MRI_REPORT_CLAUSES) {
        isTruncated = true;
        break;
      }
      clauses.push({
        text: part,
        isConclusion: inConclusionSection,
      });
    }
    if (isTruncated) break;
  }
  return { clauses, isTruncated };
}

function isMatchNegatedInClause(clause: string, matchIndex: number, matchLength: number): boolean {
  const beforeFull = clause.slice(0, matchIndex);

  if (
    /^\s*(?:\d+\s*[.)]\s*)?no\s+(?:definite\s+|significant\s+|apparent\s+|mr\s+|acute\s+|focal\s+|abnormal\s+)*(?:evidence\s+of|sign[s]?\s+of|finding[s]?\s+of|swelling|signal|lesion|tear|rupture|fracture|stenosis|herniation)\b/i.test(
      clause
    ) &&
    !/\b(?:but|however|except|whereas|although)\b|;/i.test(beforeFull)
  ) {
    return true;
  }

  const subClauseSplit = beforeFull.split(/[,;]|\b(?:but|however|whereas|although)\b|\bwith\b(?!\s*out)/i);
  const immediateBefore = (subClauseSplit[subClauseSplit.length - 1] || "").slice(-75);

  if (PRE_NEGATION_REGEX.test(immediateBefore)) {
    return true;
  }

  const widerBefore = beforeFull.slice(-95);
  if (
    /\bno\s+(?:definite\s+|significant\s+|apparent\s+|evidence\s+of\s+)?[a-z0-9\s,/()-]{0,75}\b(?:or|and|nor|at|in|of)\s*$/i.test(
      widerBefore
    )
  ) {
    return true;
  }

  const afterText = clause.slice(matchIndex + matchLength, matchIndex + matchLength + 65);
  if (POST_NEGATION_REGEX.test(afterText)) {
    return true;
  }

  const afterToCommaOrEnd = clause.slice(matchIndex + matchLength).split(/[.;]/)[0] || "";
  if (
    /^(?:\s*(?:,|and|or)\s*(?:the\s+)?[a-zA-Z\s-]{2,35}){0,4}\s+\b(?:is|are|appear[s]?|remain[s]?)\s+(?:grossly\s+)?(?:intact|normal|unremarkable|preserved|ruled\s+out)\b/i.test(
      afterToCommaOrEnd
    )
  ) {
    return true;
  }

  return false;
}

function isMatchSuspectedInClause(clause: string, matchIndex: number, matchLength: number): boolean {
  // 문장 전체가 R/O 또는 Rule out, Possible, Probable, Suspected로 시작하는 결론 항목인 경우
  const beforeFull = clause.slice(0, matchIndex);
  if (
    /^\s*(?:(?:conc(?:lusion)?|imp(?:ression)?)\s*[):\]-]*\s*)?(?:\d+\s*[.)]\s*)?(?:r\s*\/\s*o|rule\s+out|possible|probable|suspected|suspicious\s+for|suggestive\s+of)\b/i.test(
      clause
    ) &&
    !/\b(?:but|however|without)\b|;/i.test(beforeFull)
  ) {
    return true;
  }

  const subClauseSplit = beforeFull.split(/[;]|\b(?:but|however|whereas|although|without)\b/i);
  const immediateBefore = (subClauseSplit[subClauseSplit.length - 1] || "").slice(-75);
  if (PRE_SUSPECTED_REGEX.test(immediateBefore)) {
    return true;
  }

  const afterText = clause.slice(matchIndex + matchLength, matchIndex + matchLength + 50);
  if (POST_SUSPECTED_REGEX.test(afterText)) {
    return true;
  }

  return false;
}

function extractMeniscusAbbrevDetails(text: string): { shortBadge: string; fullKorean: string }[] {
  const items: { shortBadge: string; fullKorean: string }[] = [];
  const addUnique = (shortBadge: string, fullKorean: string) => {
    if (!items.some((x) => x.shortBadge === shortBadge)) {
      items.push({ shortBadge, fullKorean });
    }
  };

  if (/\bmmph\b/i.test(text)) {
    addUnique(
      "MMPH: 내측 연골판 후각",
      "내측 반월상 연골판 후각(MMPH, Medial meniscus posterior horn)"
    );
  }
  if (/\bmmah\b/i.test(text)) {
    addUnique(
      "MMAH: 내측 연골판 전각",
      "내측 반월상 연골판 전각(MMAH, Medial meniscus anterior horn)"
    );
  }
  if (/\bmmb\b/i.test(text)) {
    addUnique(
      "MMB: 내측 연골판 체부",
      "내측 반월상 연골판 체부(MMB, Medial meniscus body)"
    );
  }
  if (/\bmmpr\b/i.test(text)) {
    addUnique(
      "MMPR: 내측 연골판 후각 뿌리",
      "내측 반월상 연골판 후각 뿌리(MMPR, Medial meniscus posterior root)"
    );
  }
  if (/\blmph\b/i.test(text)) {
    addUnique(
      "LMPH: 외측 연골판 후각",
      "외측 반월상 연골판 후각(LMPH, Lateral meniscus posterior horn)"
    );
  }
  if (/\blmah\b/i.test(text)) {
    addUnique(
      "LMAH: 외측 연골판 전각",
      "외측 반월상 연골판 전각(LMAH, Lateral meniscus anterior horn)"
    );
  }
  if (/\blmb\b/i.test(text)) {
    addUnique(
      "LMB: 외측 연골판 체부",
      "외측 반월상 연골판 체부(LMB, Lateral meniscus body)"
    );
  }
  if (/\blmpr\b/i.test(text)) {
    addUnique(
      "LMPR: 외측 연골판 후각 뿌리",
      "외측 반월상 연골판 후각 뿌리(LMPR, Lateral meniscus posterior root)"
    );
  }

  // 풀네임 영어 표기("posterior horn of the medial and lateral meniscus" 등)
  if (/\bposterior\s+horn\s+of\s+(?:the\s+)?medial\s+and\s+lateral\s+menisc(?:us|al)\b/i.test(text)) {
    addUnique("내측 연골판 후각(MMPH)", "내측 반월상 연골판 후각(MMPH)");
    addUnique("외측 연골판 후각(LMPH)", "외측 반월상 연골판 후각(LMPH)");
  } else if (/\banterior\s+horn\s+of\s+(?:the\s+)?medial\s+and\s+lateral\s+menisc(?:us|al)\b/i.test(text)) {
    addUnique("내측 연골판 전각(MMAH)", "내측 반월상 연골판 전각(MMAH)");
    addUnique("외측 연골판 전각(LMAH)", "외측 반월상 연골판 전각(LMAH)");
  } else {
    if (
      /\bposterior\s+horn\s+of\s+(?:the\s+)?medial\s+menisc(?:us|al)\b|\bmedial\s+menisc(?:us|al)\s+posterior\s+horn\b/i.test(
        text
      )
    ) {
      addUnique("내측 연골판 후각(MMPH)", "내측 반월상 연골판 후각(MMPH)");
    }
    if (
      /\banterior\s+horn\s+of\s+(?:the\s+)?medial\s+menisc(?:us|al)\b|\bmedial\s+menisc(?:us|al)\s+anterior\s+horn\b/i.test(
        text
      )
    ) {
      addUnique("내측 연골판 전각(MMAH)", "내측 반월상 연골판 전각(MMAH)");
    }
    if (
      /\bposterior\s+horn\s+of\s+(?:the\s+)?lateral\s+menisc(?:us|al)\b|\blateral\s+menisc(?:us|al)\s+posterior\s+horn\b/i.test(
        text
      )
    ) {
      addUnique("외측 연골판 후각(LMPH)", "외측 반월상 연골판 후각(LMPH)");
    }
    if (
      /\banterior\s+horn\s+of\s+(?:the\s+)?lateral\s+menisc(?:us|al)\b|\blateral\s+menisc(?:us|al)\s+anterior\s+horn\b/i.test(
        text
      )
    ) {
      addUnique("외측 연골판 전각(LMAH)", "외측 반월상 연골판 전각(LMAH)");
    }
  }

  return items;
}

function getContextualDisplayLabel(term: MriTermEntry, clauseText: string): string {
  if (term.id === "meniscus-horn-abbreviations") {
    const abbrevs = extractMeniscusAbbrevDetails(clauseText);
    if (abbrevs.length > 0) {
      return `부위 약어: ${abbrevs.map((a) => a.shortBadge).join(", ")}`;
    }
  }
  if (term.id === "meniscus-tear") {
    const abbrevs = extractMeniscusAbbrevDetails(clauseText);
    if (abbrevs.length > 0) {
      return `반월상 연골판 파열 (${abbrevs.map((a) => a.shortBadge).join(", ")})`;
    }
  }
  if (term.id === "mcl-lcl-collateral") {
    const hasMcl = /\bmcl\b|medial\s+collateral|내측\s*측부/i.test(clauseText);
    const hasLcl = /\blcl\b|lateral\s+collateral|fibular\s+collateral|외측\s*측부/i.test(clauseText);
    const hasInjuryWord = /\b(?:tear|sprain|rupture|injury)\b|파열|염좌|손상/i.test(clauseText);
    if (hasMcl && hasLcl) {
      return hasInjuryWord ? "내측(MCL) 및 외측(LCL) 측부인대 손상" : "내측(MCL) 및 외측(LCL) 측부인대";
    }
    if (hasMcl) return hasInjuryWord ? "내측 측부인대(MCL) 손상" : "내측 측부인대(MCL)";
    if (hasLcl) return hasInjuryWord ? "외측 측부인대(LCL) 손상" : "외측 측부인대(LCL)";
  }
  if (term.id === "acl-tear" && !/\b(?:tear|rupture|sprain|injury|discontinuity|degeneration)\b|파열|손상/i.test(clauseText)) {
    return "전방십자인대(ACL)";
  }
  if (term.id === "pcl-tear" && !/\b(?:tear|rupture|sprain|injury)\b|파열|손상/i.test(clauseText)) {
    return "후방십자인대(PCL)";
  }
  if (term.id === "modifier-severity") {
    const levels: string[] = [];
    if (/\bmoderately\s+severe\b/i.test(clauseText)) {
      levels.push("중등도-고도(Moderately severe)");
    } else {
      if (/\b(?:minimal|low[\s-]*grade)\b/i.test(clauseText)) levels.push("경미(Minimal)");
      if (/\bmild\b|경도/i.test(clauseText)) levels.push("경도(Mild)");
      if (/\bmoderate\b|중등도/i.test(clauseText)) levels.push("중등도(Moderate)");
      if (/\b(?:severe|high[\s-]*grade)\b|고도|심한/i.test(clauseText)) levels.push("고도(Severe)");
    }
    if (levels.length > 0) {
      return `정도: ${levels.join(", ")}`;
    }
  }
  if (term.id === "modifier-acute-chronic-degenerative") {
    const kinds: string[] = [];
    if (/\bacute\b|급성/i.test(clauseText)) kinds.push("급성(Acute)");
    if (/\bsubacute\b|아급성/i.test(clauseText)) kinds.push("아급성(Subacute)");
    if (/\bchronic\b|만성/i.test(clauseText)) kinds.push("만성(Chronic)");
    if (/\bdegenerative\b|퇴행성/i.test(clauseText)) kinds.push("퇴행성(Degenerative)");
    if (kinds.length > 0) {
      return `성격: ${kinds.join(", ")}`;
    }
  }
  if (term.id === "modifier-intact-unremarkable") {
    const words: string[] = [];
    if (/\bintact\b/i.test(clauseText)) words.push("온전함(Intact)");
    if (/\bunremarkable\b|특이\s*소견\s*없음/i.test(clauseText)) words.push("특이 이상 없음(Unremarkable)");
    if (/\bpreserved\b|잘\s*보존/i.test(clauseText)) words.push("잘 보존됨(Preserved)");
    if (/\bwithin\s+normal\s+limits\b|\bwnl\b/i.test(clauseText)) words.push("정상 범위(WNL)");
    if (/\bno\s+(?:definite\s+|significant\s+|mr\s+)?evidence\s+of\b|이상\s*소견\s*없음/i.test(clauseText)) {
      words.push("이상 근거 없음(No evidence)");
    }
    if (words.length > 0) {
      return words.join(", ");
    }
  }
  if (term.id === "modifier-effusion-edema-synovitis") {
    const items: string[] = [];
    if (/\bsynovitis\b|\bsynovial\b|활막염/i.test(clauseText)) items.push("활막염/관절막 비후");
    if (/\bedema\b|부종/i.test(clauseText)) items.push("부종(Edema)");
    if (/\beffusion\b|삼출/i.test(clauseText)) items.push("삼출액(물 참)");
    if (items.length > 0) {
      return items.join(", ");
    }
  }
  if (term.id === "supraspinatus-cuff-tendons") {
    const names: string[] = [];
    if (/supraspinatus|극상근/i.test(clauseText)) names.push("극상근(Supraspinatus)");
    if (/infraspinatus|극하근/i.test(clauseText)) names.push("극하근(Infraspinatus)");
    if (/subscapularis|견갑하근/i.test(clauseText)) names.push("견갑하근(Subscapularis)");
    if (/teres\s+minor|소원근/i.test(clauseText)) names.push("소원근(Teres minor)");
    if (names.length > 0) {
      return `부위 위치: ${names.join(", ")} 힘줄`;
    }
  }
  if (term.id === "biceps-tendinopathy-subluxation") {
    if (/\b(?:tear|rupture)\b|파열/i.test(clauseText)) {
      return "이두근(Biceps) 힘줄 파열";
    }
    if (/\bdefect\b|결손/i.test(clauseText)) {
      return "이두근(Biceps) 힘줄 관절 내 결손(파열 의심)";
    }
  }
  if (term.id === "partial-thickness-cuff-tear" && /\b(?:interstitial|intrasubstance)\b|층간/i.test(clauseText)) {
    return "회전근개 힘줄 내부 층간 부분파열(Interstitial tear)";
  }
  return term.koreanName;
}

function translateSeverityWord(raw: string): string {
  const w = raw.toLowerCase();
  if (w.includes("minimal") || w.includes("low")) return "경미";
  if (w.includes("moderately severe")) return "중등도-고도";
  if (w.includes("moderate")) return "중등도";
  if (w.includes("mild")) return "경도";
  if (w.includes("severe") || w.includes("high")) return "고도";
  return raw;
}

function translateSideWord(raw: string): string {
  const w = raw.toLowerCase().replace(".", "").trim();
  if (w === "lt" || w === "left") return "좌측 ";
  if (w === "rt" || w === "right") return "우측 ";
  if (w === "both" || w === "bilateral") return "양측 ";
  return "";
}

function extractAnatomyLabels(text: string): string[] {
  const found: string[] = [];

  // 1) 척추 마디 다중 추출 (예: "Lt C5-6(moderate) and Lt C6-7(mild)", "Lt posterior portion of C5-6 and C6-7")
  const spineLevelRegex =
    /(?:(\b(?:lt\.?|rt\.?|left|right|both|bilateral)\b)\s*(posterior\s+portion\s+of\s+)?)?\b([clt]\d\s*[-/]\s*[clts]?\d)\b(?:\s*\(\s*(minimal|mild|moderate|moderately\s+severe|severe)\s*\))?/gi;
  const spineLevels: string[] = [];

  for (const m of text.matchAll(spineLevelRegex)) {
    const sideStr = m[1] ? translateSideWord(m[1]) : "";
    const posStr = m[2] ? "후방 " : "";
    const levelStr = m[3].toUpperCase().replace(/\s+/g, "");
    const gradeStr = m[4] ? `(${translateSeverityWord(m[4])})` : "";
    const item = `${sideStr}${posStr}${levelStr}${gradeStr}`;
    if (!spineLevels.includes(item)) spineLevels.push(item);
  }
  if (spineLevels.length > 0) {
    found.push(`${spineLevels.join(", ")} 척추 마디`);
  }

  // 2) 관절 좌/우 표기 (예: "Rt. knee", "Lt. shoulder")
  const jointSideMatch = text.match(/\b(rt\.?|lt\.?|right|left|both|bilateral)\s+(knee|shoulder)\b/i);
  if (jointSideMatch) {
    const sideKor = translateSideWord(jointSideMatch[1]).trim();
    const jointKor = jointSideMatch[2].toLowerCase() === "knee" ? "무릎" : "어깨";
    const rawMatched = jointSideMatch[0].trim();
    found.push(`${sideKor} ${jointKor}(${rawMatched})`);
  }

  // 3) 반월상 연골판 세부 약어(MMPH, MMAH, LMPH, LMAH 등) 우선 추출
  const meniscusAbbrevs = extractMeniscusAbbrevDetails(text);
  for (const ma of meniscusAbbrevs) {
    if (!found.includes(ma.fullKorean)) {
      found.push(ma.fullKorean);
    }
  }

  const rules: [RegExp, string][] = [
    [/\bglenohumeral\s+joint\b|관절와상완/i, "어깨 본관절(관절와상완관절)"],
    [/\b(?:ac|acromioclavicular)\s+joint\b|견쇄관절/i, "어깨 꼭대기 견쇄관절(AC joint)"],
    [/\bsupraspinatus(?:\s+tendon)?\b|극상근/i, "회전근개 극상근 힘줄"],
    [/\binfraspinatus(?:\s+tendon)?\b|극하근/i, "회전근개 극하근 힘줄"],
    [/\bsubscapularis(?:\s+tendon)?\b|견갑하근/i, "회전근개 견갑하근 힘줄"],
    [/\bteres\s+minor(?:\s+tendon)?\b|소원근/i, "회전근개 소원근 힘줄"],
    [/\b(?:long\s+head\s+of\s+)?biceps(?:\s+long\s+head)?(?:\s+tendon)?\b|\blhbt\b|이두(?:근|건)/i, "이두근(장두) 힘줄"],
    [/\b(?:subacromial[\s/-]*subdeltoid|subacromiodeltoid)\b|견봉하/i, "견봉하-삼각근하 점액낭"],
    [/\bsubcoracoid(?:\s+bursa|\s+bursitis)?\b|오구하/i, "오구돌기하 점액낭"],
    [/\blabr(?:um|al)\b|관절와순/i, "어깨 관절와순"],
    ...(meniscusAbbrevs.length === 0
      ? ([
          [/\bmedial\s+menisc(?:us|al)\b|\bmm\b|내측\s*(?:반월상\s*)?연골판/i, "무릎 내측 반월상 연골판"],
          [/\blateral\s+menisc(?:us|al)\b|\blm\b|외측\s*(?:반월상\s*)?연골판/i, "무릎 외측 반월상 연골판"],
        ] as [RegExp, string][])
      : []),
    [/\b(?:bilateral\s+)?condyle[s]?\s+of\s+(?:the\s+)?femur\s+and\s+tibia\b|\bfemoral\s+and\s+tibial\s+condyle[s]?\b/i, "대퇴골-경골(허벅지-정강이뼈) 관절면"],
    [/\bpatellofemoral\s+(?:articulation|joint|compartment)\b/i, "슬개대퇴관절(무릎 뚜껑뼈 관절)"],
    [/\b(?:acl|anterior\s+cruciate\s+ligament)\b|전방\s*십자/i, "전방십자인대(ACL)"],
    [/\b(?:pcl|posterior\s+cruciate\s+ligament)\b|후방\s*십자/i, "후방십자인대(PCL)"],
    [/\bmcl\b|medial\s+collateral|내측\s*측부/i, "내측 측부인대(MCL)"],
    [/\blcl\b|lateral\s+collateral|외측\s*측부/i, "외측 측부인대(LCL)"],
    ...(!/\bpatellofemoral\b/i.test(text)
      ? ([[/\bpatella[er]?\b|슬개골/i, "슬개골(무릎 뚜껑뼈)"]] as [RegExp, string][])
      : []),
    [/\bsuprapatellar\b/i, "슬개상낭(무릎 위 관절주머니)"],
  ];

  for (const [re, label] of rules) {
    const m = text.match(re);
    if (m && !found.includes(label)) {
      found.push(label);
    }
  }
  return found;
}

function buildClauseKoreanSummary(
  clauseText: string,
  isConclusion: boolean,
  detected: AnalyzedClauseItem["detectedTerms"]
): { status: "finding" | "reassuring" | "neutral"; summary: string } {
  const prefix = isConclusion ? "[판독 결론] " : "";

  // 1) 전형적인 정상 마무리 관용구 (흔한 타이핑 오타 Otherise 포함)
  if (/^\s*otherw?ise\s+(?:grossly\s+)?(?:unremarkable|normal)\b/i.test(clauseText)) {
    return {
      status: "reassuring",
      summary: `${prefix}그 외 나머지 구조물에는 특이 이상 소견이 없다는 정상 확인 문장입니다.`,
    };
  }
  if (/\bno\s+bony\s+cortical\s+defect\s+or\s+erosion\b/i.test(clauseText)) {
    return {
      status: "reassuring",
      summary: `${prefix}뼈 겉면(골피질)이 깨진 결손이나 뼈가 패이는 골미란 소견은 없다는 정상 확인 문장입니다.`,
    };
  }
  if (/\bno\s+(?:focal|abnormal|definite|significant)?\s*(?:signal\s+)?(?:lesion|abnormality|change)[a-z\s]{0,25}\bspinal\s+cord\b/i.test(clauseText)) {
    return {
      status: "reassuring",
      summary: `${prefix}중추 신경인 척수(spinal cord) 내부에 비정상 국소 병변이 없다는 안심 확인 문장입니다.`,
    };
  }
  if (/\bno\s+(?:definite\s+|significant\s+)?evidence\s+of\s+high\s+signal\s+intensity\s+lesion\s+at\s+other\s+muscles\s+and\s+tendons\b/i.test(clauseText)) {
    return {
      status: "reassuring",
      summary: `${prefix}위에서 언급된 부위 외 다른 근육과 힘줄에는 비정상 고신호(염증이나 파열) 병변이 없다는 안심 문장입니다.`,
    };
  }

  const positiveNonModifiers = detected.filter(
    (d) => !d.isNegatedContext && d.term.region !== "modifier"
  );
  const positiveTearFallback = detected.filter(
    (d) => !d.isNegatedContext && d.term.id === "modifier-tear-defect"
  );
  const negatedItems = detected.filter((d) => d.isNegatedContext);

  // 2) 전체가 정상/부정 문맥인 문장 ("ACL, PCL are intact", "No apparent labral tear", "No evidence of spondylolisthesis")
  if (
    positiveNonModifiers.length === 0 &&
    positiveTearFallback.length === 0 &&
    (negatedItems.length > 0 ||
      /^\s*no\s+(?:apparent|definite|significant|evidence\s+of|acute|frank)\b/i.test(clauseText))
  ) {
    const negAnatomy = extractAnatomyLabels(clauseText);
    if (negAnatomy.length > 0) {
      return {
        status: "reassuring",
        summary: `${prefix}${negAnatomy.join(", ")} 부위는 파열이나 뚜렷한 이상 없이 온전하다(정상)고 확인해 준 문장입니다.`,
      };
    }
    const names = negatedItems.map((n) => n.displayLabel.replace(/^부위 위치:\s*/, ""));
    if (names.length > 0) {
      return {
        status: "reassuring",
        summary: `${prefix}${Array.from(new Set(names)).join(", ")} 소견은 관찰되지 않는다(정상)고 확인해 준 문장입니다.`,
      };
    }
    return {
      status: "reassuring",
      summary: `${prefix}해당 항목에 뚜렷한 파열이나 비정상 소견이 관찰되지 않는다는 정상 확인 문장입니다.`,
    };
  }

  // 3) 양성 병변이 포함된 문장: 해부학 위치 + 핵심 병변을 정확히 직결해 오해 없는 한 줄 해석 생성
  const mainPart = clauseText.split(/\bwithout\b/i)[0] || clauseText;
  const anatomy = extractAnatomyLabels(mainPart);
  const actions: string[] = [];

  if (/\bfull[\s-]*thickness\s+(?:[a-z]+\s+)?tear\b|전층\s*파열/i.test(mainPart)) {
    actions.push("힘줄 전체 두께를 관통하는 전층 파열(Full-thickness tear)");
  } else if (/\b(?:interstitial|intrasubstance|delaminating)\s+(?:[a-z]+\s+)?tear\b|층간\s*파열/i.test(mainPart)) {
    actions.push("힘줄 내부 결을 따라 갈라진 층간 부분파열(Interstitial tear)");
  } else if (/\bpartial(?:[\s-]*thickness)?\s+(?:[a-z]+\s+)?tear\b|부분(?:층)?\s*파열/i.test(mainPart)) {
    if (/\barticular[\s-]*sided\b/i.test(mainPart)) {
      actions.push("관절면 쪽 부분층 파열(Articular-sided partial tear)");
    } else if (/\bbursal[\s-]*sided\b/i.test(mainPart)) {
      actions.push("점액낭면 쪽 부분층 파열(Bursal-sided partial tear)");
    } else {
      actions.push("두께 일부가 찢어진 부분층 파열(Partial-thickness tear)");
    }
  } else if (/\b(?:horizontal|radial|complex|bucket[\s-]*handle|root)\s+tear\b/i.test(mainPart)) {
    if (/horizontal/i.test(mainPart)) actions.push("수평 파열(Horizontal tear)");
    else if (/root/i.test(mainPart)) actions.push("뿌리 부위 파열(Root tear)");
    else if (/bucket/i.test(mainPart)) actions.push("양동이손잡이형 파열(Bucket-handle tear)");
    else if (/radial/i.test(mainPart)) actions.push("방사형 파열(Radial tear)");
    else actions.push("복합 파열(Complex tear)");
  } else if (/\b(?:tear|rupture)[s]?\b|파열/i.test(mainPart)) {
    actions.push("파열(Tear)");
  }

  if (/\b(?:fluid(?:\s+filled)?\s+(?:defect|detect)|intra[\s-]*articular\s+defect|tendon\s+defect)\b/i.test(mainPart)) {
    actions.push("조직 결손 및 액체 신호(파열 또는 부분 결손 의심)");
  }
  if (/\b(?:chondral|cartilage|articular\s+cartilage)\s+(?:surface\s+irregularity|erosion|defect|loss|thinning|fissuring)\b/i.test(mainPart)) {
    actions.push("관절 연골이 닳거나 패인 연골 마모(연골 미란/결손)");
  }
  if (/\bchondromalacia\b/i.test(mainPart)) {
    actions.push("연골이 말랑해지고 닳은 연골연화증");
  }
  if (/\bjoint\s+space\s+narrowing\b/i.test(mainPart)) {
    actions.push("관절 간격 협소(좁아짐)");
  }
  if (/\bosteoarthrit(?:is|ic)\b|퇴행성\s*관절염/i.test(mainPart)) {
    actions.push("퇴행성 관절염(Osteoarthritis)");
  }
  if (/\bbursitis\b/i.test(mainPart)) {
    actions.push("점액낭염(Bursitis)");
  } else if (/\bfluid\s+collection\b[a-z\s,-]{0,65}\bbursa\b/i.test(mainPart)) {
    actions.push("점액낭 내 물 고임(점액낭염 및 삼출)");
  }
  if (/\bsynovial\s+thickening\b|\bsynovitis\b/i.test(mainPart)) {
    actions.push("관절막(활막) 비후 및 염증");
  }
  if (
    /\b(?:joint|suprapatellar)\s+effusion\b|\bfluid\s+collection\s+in\s+(?:the\s+)?(?:knee\s+)?joint(?:\s+space|\s+cavity)?\b/i.test(
      mainPart
    )
  ) {
    actions.push("관절 내 물 참(관절 삼출액)");
  }
  if (/\bbaker(?:'s|s)?\s+cyst\b|\bpopliteal\s+cyst\b/i.test(mainPart)) {
    actions.push("오금 베이커 낭종(양성 물혹)");
  }
  if (/\b(?:bone\s+marrow|subchondral)\s+edema\b/i.test(mainPart)) {
    actions.push("뼈 내부 골수 부종");
  }
  if (/\bhypertrophy\b/i.test(mainPart)) {
    actions.push("두꺼워짐(비대)");
  }
  if (
    /\b(?:globular\s+|transverse\s+|horizontal\s+|linear\s+)?(?:increased|high)\s+signal\s+intensity\b/i.test(mainPart) &&
    actions.length === 0
  ) {
    if (/\bmenisc(?:us|al)|mmph|mmah|lmph|lmah\b/i.test(mainPart)) {
      actions.push("연골판 내부 고신호 강도(연골판 퇴행성 변성 또는 파열 신호)");
    } else {
      actions.push("내부 고신호 강도(힘줄 변성, 부종 또는 석회 침착 감별 신호)");
    }
  }
  if (/\bacromial\s+spur\b|\bdownsloping\s+acromion\b/i.test(mainPart)) {
    actions.push("견봉 뼈 돌기(골극) 동반");
  }
  if (/\b(?:degenerative\s+|cervical\s+|lumbar\s+|thoracic\s+)?spondylosis\b/i.test(mainPart)) {
    actions.push("퇴행성 척추증(Spondylosis, 디스크 노화 및 뼈 마디 골극 변화)");
  } else {
    if (/\blow\s+signal\s+intensity\s+of\s+(?:the\s+)?dis[ck]\b|\bdis[ck]\s+(?:desiccation|dehydration)\b/i.test(mainPart)) {
      actions.push("디스크 수분 감소(T2 저신호 퇴행 변화)");
    }
    if (/\bspur\s+change[s]?\b/i.test(mainPart) && !/\bforam(?:en|ina|inal)\b/i.test(mainPart)) {
      actions.push("척추뼈 모서리 골극(뼈 웃자람) 변화");
    }
  }
  if (/\bdis[ck][s]?\s+(?:[a-z]+\s+)*protrusion\b|\bhnp\b|\bhivd\b/i.test(mainPart)) {
    actions.push("디스크 돌출(추간판 탈출증, HNP)");
  } else if (/\bdis[ck][s]?\s+(?:[a-z]+\s+)*extrusion\b|\bsequestration\b/i.test(mainPart)) {
    actions.push("디스크 심한 탈출(Extrusion)");
  } else if (/\bdis[ck][s]?\s+(?:[a-z]+\s+)*bulg(?:ing|e)\b|\bbulging\s+(?:[a-z]+\s+)*dis[ck][s]?\b/i.test(mainPart)) {
    actions.push("디스크 팽윤(둥글게 밀려 나옴)");
  }
  if (/\bannular\s+(?:fissure|tear)\b|\bhiz\b/i.test(mainPart)) {
    actions.push("디스크 바깥 막 섬유륜 균열(HIZ)");
  }
  if (/\bcentral\s+(?:spinal\s+|canal\s+)?stenosis\b/i.test(mainPart)) {
    actions.push("중심성 척추관 협착증");
  } else if (
    /\b(?:spinal\s+|neural\s+)?foraminal\s+(?:stenosis|narrowing)\b|\b(?:narrowing|stenosis)\s+of\s+(?:the\s+)?(?:[a-z]+\s+)*foram(?:en|ina)\b/i.test(
      mainPart
    )
  ) {
    const dueToSpur = /\bdue\s+to\s+spur\b/i.test(mainPart) ? "(골극으로 인함)" : "";
    actions.push(`신경 가지 출구가 좁아진 추간공 협착${dueToSpur}`);
  }
  if (/\bnerve\s+root\s+(?:compression|impingement|contact)\b/i.test(mainPart)) {
    actions.push("신경근 압박/접촉");
  }

  // 마디 괄호 안에 등급이 이미 들어간 경우가 아니라면 문장 내 단일 등급(경도/중등도/고도)을 병변 앞에 자연스럽게 표기
  let clauseGradePrefix = "";
  const anatomyAlreadyHasGrade = anatomy.some((a) => /\((?:경미|경도|중등도|중등도-고도|고도)\)/.test(a));
  if (!anatomyAlreadyHasGrade && actions.length > 0) {
    const singleGrades: string[] = [];
    if (/\bmoderately\s+severe\b/i.test(mainPart)) singleGrades.push("중등도-고도");
    else {
      if (/\b(?:minimal|low[\s-]*grade)\b/i.test(mainPart)) singleGrades.push("경미한");
      if (/\bmild\b/i.test(mainPart)) singleGrades.push("경도(mild)");
      if (/\bmoderate\b/i.test(mainPart)) singleGrades.push("중등도(moderate)");
      if (/\b(?:severe|high[\s-]*grade)\b/i.test(mainPart)) singleGrades.push("고도(severe)");
    }
    if (singleGrades.length === 1) {
      clauseGradePrefix = `${singleGrades[0]} `;
    }
  }

  // without 절이 뒤에 붙어 안심 정보를 함께 주는 경우("... without tendon retraction", "... without thecal sac compression")
  let withoutAddon = "";
  if (/\bwithout\b/i.test(clauseText)) {
    if (/\bwithout\s+thecal\s+sac\s+(?:compression|indentation)\b/i.test(clauseText)) {
      withoutAddon = " (다행히 중앙 신경 주머니인 경막낭 압박은 없음)";
    } else if (negatedItems.length > 0) {
      const safeLabels = negatedItems.map((n) => n.term.koreanName.split("(")[0].trim());
      withoutAddon = ` (다행히 ${Array.from(new Set(safeLabels)).join(", ")} 소견은 없음)`;
    }
  }

  // 타 부위(고관절, 발목, 손목, 팔꿈치) 전용 문장인 경우 오작동 대신 정확한 부위 안내 표시
  for (const rule of OTHER_JOINT_RULES) {
    const singleRe = new RegExp(rule.regex.source, "i");
    if (singleRe.test(clauseText) && positiveNonModifiers.length === 0) {
      if (/^\s*no\s+\b|\bintact\b|\bunremarkable\b/i.test(clauseText)) {
        return {
          status: "reassuring",
          summary: `${prefix}${rule.name} 부위의 해당 구조물에 뚜렷한 이상이 없다는 정상 확인 문장입니다.`,
        };
      }
      return {
        status: "neutral",
        summary: `${prefix}${rule.name} 부위 판독 문장입니다. (본 해석기는 무릎, 어깨, 척추 전용이므로 상단 ${rule.name} 가이드를 함께 참고해 주세요.)`,
      };
    }
  }

  const isSuspectedSentence =
    positiveNonModifiers.some((d) => d.isSuspectedContext) ||
    /\b(?:r\s*\/\s*o|rule\s+out|possible|possibly|probable|probably|suspected|suspicious\s+for|cannot\s+(?:completely\s+)?exclude|cannot\s+be\s+excluded)\b|(?:의심|감별\s*요망)/i.test(
      mainPart
    );
  const endingWord = isSuspectedSentence
    ? "의심(이학적 진찰 및 감별 확인 필요, R/O) 소견입니다."
    : "소견입니다.";

  if (anatomy.length > 0 && actions.length > 0) {
    return {
      status: "finding",
      summary: `${prefix}${anatomy.join(" 및 ")} 부위의 ${clauseGradePrefix}${actions.join(", ")} ${endingWord}${withoutAddon}`,
    };
  }
  if (actions.length > 0) {
    return {
      status: "finding",
      summary: `${prefix}${clauseGradePrefix}${actions.join(", ")} ${
        isSuspectedSentence ? "의심(감별 필요, R/O) 소견이 기술된 문장입니다." : "소견이 기술된 문장입니다."
      }${withoutAddon}`,
    };
  }
  if (positiveNonModifiers.length > 0) {
    const fallbackNames = positiveNonModifiers.map((p) => p.displayLabel);
    return {
      status: "finding",
      summary: `${prefix}${Array.from(new Set(fallbackNames)).join(", ")} 관련 ${
        isSuspectedSentence ? "의심(R/O) 소견이 언급된 문장입니다." : "소견이 언급된 문장입니다."
      }${withoutAddon}`,
    };
  }

  return {
    status: "neutral",
    summary: `${prefix}촬영 범위 또는 일반 해부학 상태를 설명하는 보조 문장입니다.`,
  };
}

function detectUnsupportedRegions(clauses: SplitClauseMeta[]): UnsupportedRegionNotice[] {
  const notices: UnsupportedRegionNotice[] = [];
  const fullText = clauses.map((c) => c.text).join("\n");

  for (const rule of OTHER_JOINT_RULES) {
    const matches = Array.from(fullText.matchAll(rule.regex)).map((m) => m[0].trim());
    if (matches.length > 0) {
      notices.push({
        id: rule.id,
        name: rule.name,
        matchedWords: Array.from(new Set(matches)).slice(0, 4),
        links: rule.links,
      });
    }
  }
  return notices;
}

function detectSpecialAlerts(clauses: SplitClauseMeta[]): SpecialAlertItem[] {
  const alertMap = new Map<SpecialAlertItem["id"], SpecialAlertItem>();

  for (const { text: clauseText } of clauses) {
    for (const rule of SPECIAL_ALERT_RULES) {
      if (alertMap.has(rule.id)) continue;
      const m = rule.regex.exec(clauseText);
      if (!m) continue;

      // "No evidence of acute fracture"처럼 부정 문맥일 때는 경고를 띄우지 않음 (단 post-op의 "graft intact" 등은 수술 후 상태 자체 안내이므로 유지)
      const negated = isMatchNegatedInClause(clauseText, m.index, m[0].length);
      if (negated && rule.id !== "post-op") {
        continue;
      }

      alertMap.set(rule.id, {
        id: rule.id,
        level: rule.level,
        title: rule.title,
        message: rule.message,
        matchedText: m[0].trim(),
        actionLink: rule.actionLink,
      });
    }
  }

  return Array.from(alertMap.values());
}

function buildClinicPrepPrefill(
  rawText: string,
  clauses: AnalyzedClauseItem[],
  positiveFindings: PositiveFindingItem[],
  unsupportedRegions: UnsupportedRegionNotice[]
): ClinicPrepPrefillData {
  // 1) 부위 자동 추론
  const regionCounts: Record<MriRegion, number> = { knee: 0, shoulder: 0, spine: 0, modifier: 0 };
  for (const pf of positiveFindings) {
    regionCounts[pf.term.region] = (regionCounts[pf.term.region] || 0) + (pf.inConclusion ? 2 : 1);
  }

  let bodyPart = "무릎";
  if (
    positiveFindings.filter((p) => p.term.region !== "modifier").length === 0 &&
    unsupportedRegions.length > 0
  ) {
    const matchedRule = OTHER_JOINT_RULES.find((r) => r.id === unsupportedRegions[0].id);
    if (matchedRule) bodyPart = matchedRule.clinicPrepBodyPart;
  } else if (regionCounts.shoulder > regionCounts.knee && regionCounts.shoulder >= regionCounts.spine) {
    bodyPart = "어깨";
  } else if (regionCounts.spine > regionCounts.knee && regionCounts.spine > regionCounts.shoulder) {
    bodyPart = /\bc[1-7]\b|cervical|경추|목/i.test(rawText) ? "목" : "허리";
  } else if (regionCounts.knee > 0) {
    bodyPart = "무릎";
  }

  // 2) 좌/우 방향 자동 추론
  const hasRt = /\b(?:rt\.?|right)\b|우측|오른쪽/i.test(rawText);
  const hasLt = /\b(?:lt\.?|left)\b|좌측|왼쪽/i.test(rawText);
  const hasBilateral = /\b(?:bilateral|both)\b|양측|양쪽/i.test(rawText);
  let side = "오른쪽";
  if (hasBilateral || (hasRt && hasLt)) {
    side = "양쪽 모두";
  } else if (hasLt) {
    side = "왼쪽";
  } else if (hasRt) {
    side = "오른쪽";
  } else if (bodyPart === "목" || bodyPart === "허리") {
    side = "가운데·해당 없음";
  }

  // 3) 진료실 전달 메모 요약 생성
  const concLines = clauses
    .filter((c) => c.isConclusion && c.clauseStatus === "finding")
    .map((c) => c.koreanSummary.replace(/^\[판독 결론\]\s*/, ""));

  const primaryFindings = positiveFindings.filter((p) => !p.isHelperLocationTerm);
  const targetFindings =
    primaryFindings.filter((p) => p.inConclusion).length > 0
      ? primaryFindings.filter((p) => p.inConclusion)
      : primaryFindings;

  const memoParts: string[] = [];
  if (concLines.length > 0) {
    memoParts.push(`[MRI 판독 결론 요약] ${concLines.slice(0, 3).join(" / ")}`);
  } else if (targetFindings.length > 0) {
    memoParts.push(
      `[MRI 판독 주요 용어] ${targetFindings
        .slice(0, 3)
        .map((f) => `${f.term.koreanName}${f.isSuspectedOnly ? "(의심, R/O)" : ""}`)
        .join(", ")}`
    );
  }
  if (targetFindings.length > 0) {
    memoParts.push(`[여쭤볼 질문] ${targetFindings[0].term.clinicQuestion}`);
  }

  return {
    bodyPart,
    side,
    summaryMemo: memoParts.join("\n"),
  };
}

export function analyzeMriReportText(rawText: string): MriAnalysisResult {
  const { maskedText, hasMasked: hasMaskedPersonalInfo } = sanitizeAndMaskPersonalInfo(rawText);
  const { clauses: splitClauses, isTruncated: isClauseTruncated } = splitReportIntoClauses(maskedText);
  const hasConclusionSection = splitClauses.some((c) => c.isConclusion);

  const positiveMap = new Map<
    string,
    {
      term: MriTermEntry;
      snippets: Set<string>;
      clauses: Set<string>;
      hasConfirmed: boolean;
      hasSuspected: boolean;
      inConclusion: boolean;
    }
  >();
  const modifierMap = new Map<string, { term: MriTermEntry; snippets: Set<string>; clauses: Set<string> }>();
  const negatedMap = new Map<string, { term: MriTermEntry; snippets: Set<string>; clauses: Set<string> }>();

  const analyzedClauses: AnalyzedClauseItem[] = [];

  for (const { text: clauseText, isConclusion } of splitClauses) {
    const isShoulderClause = SHOULDER_EXCLUSIVE_CONTEXT_REGEX.test(clauseText);
    const isSpineClause = SPINE_EXCLUSIVE_CONTEXT_REGEX.test(clauseText);
    const isOtherJointClause = OTHER_JOINT_RULES.some((r) =>
      new RegExp(r.regex.source, "i").test(clauseText)
    );
    const isKneeExplicitClause = /\b(?:knee|menisc(?:us|al)|mmph|mmah|lmph|lmah|\bacl\b|\bpcl\b|patell(?:a|ar|ofemoral)|suprapatellar|popliteal)\b|무릎|슬관절|연골판|십자인대|슬개/i.test(
      clauseText
    );

    const rawMatches: AnalyzedClauseItem["detectedTerms"] = [];

    for (const term of MRI_TERMS) {
      // 1) 고관절, 발목, 손목, 팔꿈치 문장에서 무릎/어깨 전용 항목이 엉뚱하게 켜지지 않도록 차단
      if (isOtherJointClause && !isKneeExplicitClause && term.region === "knee") {
        continue;
      }
      if (isOtherJointClause && !isShoulderClause && term.region === "shoulder") {
        continue;
      }

      // 2) 어깨/척추 전용 문장에서 무릎 관절염/무릎 연골연화증이 잘못 매칭되지 않도록 가드
      if (
        (isShoulderClause || isSpineClause) &&
        (term.id === "knee-osteoarthritis-osteophyte" || term.id === "chondromalacia-cartilage-defect")
      ) {
        continue;
      }

      let matchedResult: RegExpExecArray | null = null;
      for (const pat of term.patterns) {
        const flags = pat.flags.includes("g") ? pat.flags.replace("g", "") : pat.flags;
        const re = new RegExp(pat.source, flags);
        const m = re.exec(clauseText);
        if (m) {
          matchedResult = m;
          break;
        }
      }

      if (!matchedResult) continue;

      const matchedSnippet = matchedResult[0].trim();
      const matchIdx = matchedResult.index;

      const isNegated =
        term.id === "modifier-intact-unremarkable"
          ? false
          : isMatchNegatedInClause(clauseText, matchIdx, matchedResult[0].length);

      const isSuspected =
        !isNegated &&
        term.region !== "modifier" &&
        isMatchSuspectedInClause(clauseText, matchIdx, matchedResult[0].length);

      rawMatches.push({
        term,
        matchedSnippet,
        displayLabel: getContextualDisplayLabel(term, clauseText),
        isNegatedContext: isNegated,
        isSuspectedContext: isSuspected,
      });
    }

    const hasSpecificTear = rawMatches.some((m) => SPECIFIC_TEAR_TERM_IDS.has(m.term.id));
    const detectedInClause = hasSpecificTear
      ? rawMatches.filter((m) => m.term.id !== "modifier-tear-defect")
      : rawMatches;

    detectedInClause.sort((a, b) => {
      const aIsLoc = HELPER_LOCATION_TERM_IDS.has(a.term.id) ? 1 : 0;
      const bIsLoc = HELPER_LOCATION_TERM_IDS.has(b.term.id) ? 1 : 0;
      return aIsLoc - bIsLoc;
    });

    for (const item of detectedInClause) {
      const { term, matchedSnippet, isNegatedContext: isNegated, isSuspectedContext: isSuspected } = item;

      if (
        isNegated &&
        term.id !== "modifier-intact-unremarkable" &&
        term.id !== "modifier-severity" &&
        term.id !== "modifier-acute-chronic-degenerative"
      ) {
        if (!negatedMap.has(term.id)) {
          negatedMap.set(term.id, { term, snippets: new Set(), clauses: new Set() });
        }
        const entry = negatedMap.get(term.id)!;
        entry.snippets.add(matchedSnippet);
        entry.clauses.add(clauseText);
      } else if (term.id === "modifier-tear-defect") {
        // 타 부위 전용 문장(예: ATFL tear of ankle, TFCC tear of wrist)이 아닐 때만 단독 Tear 안전망 카드 노출
        if (!isOtherJointClause) {
          if (!positiveMap.has(term.id)) {
            positiveMap.set(term.id, {
              term,
              snippets: new Set(),
              clauses: new Set(),
              hasConfirmed: false,
              hasSuspected: false,
              inConclusion: false,
            });
          }
          const entry = positiveMap.get(term.id)!;
          entry.snippets.add(matchedSnippet);
          entry.clauses.add(clauseText);
          if (isSuspected) entry.hasSuspected = true;
          else entry.hasConfirmed = true;
          if (isConclusion) entry.inConclusion = true;
        }
      } else if (term.region === "modifier") {
        if (!modifierMap.has(term.id)) {
          modifierMap.set(term.id, { term, snippets: new Set(), clauses: new Set() });
        }
        const entry = modifierMap.get(term.id)!;
        entry.snippets.add(matchedSnippet);
        entry.clauses.add(clauseText);
      } else {
        if (!positiveMap.has(term.id)) {
          positiveMap.set(term.id, {
            term,
            snippets: new Set(),
            clauses: new Set(),
            hasConfirmed: false,
            hasSuspected: false,
            inConclusion: false,
          });
        }
        const entry = positiveMap.get(term.id)!;
        entry.snippets.add(matchedSnippet);
        entry.clauses.add(clauseText);
        if (isSuspected) entry.hasSuspected = true;
        else entry.hasConfirmed = true;
        if (isConclusion) entry.inConclusion = true;
      }
    }

    const { status: clauseStatus, summary: koreanSummary } = buildClauseKoreanSummary(
      clauseText,
      isConclusion,
      detectedInClause
    );

    analyzedClauses.push({
      clauseText,
      isConclusion,
      clauseStatus,
      koreanSummary,
      detectedTerms: detectedInClause,
    });
  }

  for (const posId of positiveMap.keys()) {
    negatedMap.delete(posId);
  }
  for (const modId of modifierMap.keys()) {
    negatedMap.delete(modId);
  }

  const urgencyWeight: Record<MriUrgencyLevel, number> = {
    check: 0,
    caution: 1,
    reassuring: 2,
  };

  // 정렬 우선순위: 결론(Conc/Imp) 등장 진단 > 일반 병변 진단 > 해부학 위치/약어 보조 카드
  const positiveFindings: PositiveFindingItem[] = Array.from(positiveMap.values())
    .map((v) => ({
      term: v.term,
      matchedSnippets: Array.from(v.snippets),
      sourceClauses: Array.from(v.clauses),
      isSuspectedOnly: v.hasSuspected && !v.hasConfirmed,
      inConclusion: v.inConclusion,
      isHelperLocationTerm: HELPER_LOCATION_TERM_IDS.has(v.term.id),
    }))
    .sort((a, b) => {
      if (a.isHelperLocationTerm !== b.isHelperLocationTerm) {
        return a.isHelperLocationTerm ? 1 : -1;
      }
      if (a.inConclusion !== b.inConclusion) {
        return a.inConclusion ? -1 : 1;
      }
      return urgencyWeight[a.term.urgencyLevel] - urgencyWeight[b.term.urgencyLevel];
    });

  const modifierFindings = Array.from(modifierMap.values()).map((v) => ({
    term: v.term,
    matchedSnippets: Array.from(v.snippets),
    sourceClauses: Array.from(v.clauses),
  }));

  const negatedFindings = Array.from(negatedMap.values()).map((v) => ({
    term: v.term,
    matchedSnippets: Array.from(v.snippets),
    sourceClauses: Array.from(v.clauses),
  }));

  const unsupportedRegions = detectUnsupportedRegions(splitClauses);
  const specialAlerts = detectSpecialAlerts(splitClauses);
  const clinicPrepPrefill = buildClinicPrepPrefill(
    maskedText,
    analyzedClauses,
    positiveFindings,
    unsupportedRegions
  );

  return {
    clauses: analyzedClauses,
    hasConclusionSection,
    hasMaskedPersonalInfo,
    isClauseTruncated,
    positiveFindings,
    modifierFindings,
    negatedFindings,
    unsupportedRegions,
    specialAlerts,
    clinicPrepPrefill,
  };
}

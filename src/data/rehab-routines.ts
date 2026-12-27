export type TrafficLightLevel = "green" | "yellow" | "red";

export interface RehabExercise {
  id: string;
  order: number;
  title: string;
  subtitle?: string | null;
  stage: string;
  isCore: boolean;
  image?: string | null;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  holdSeconds: number;
  holdLabel: string;
  recommendedSets: number;
  recommendedReps: string;
  setup: string[];
  execution: string[];
  breathingTempo: string[];
  trafficLight: {
    green: string;
    yellow: string;
    yellowAction: string;
    red: string;
  };
  commonMistakes: string[];
}

export interface RehabStageRow {
  stage: string;
  range: string;
  goal: string;
  mistake: string;
}

export interface RehabFaqItem {
  q: string;
  a: string;
}

export interface RehabRoutinePart {
  slug: string;
  name: string;
  shortName: string;
  bookChapter: string;
  status: "ready" | "coming-soon";
  tagline: string;
  description: string;
  estimatedMinutes: number;
  thumbnail: string;
  thumbnailWidth: number;
  thumbnailHeight: number;
  relatedDiagnosisHref: string;
  guideTitle: string;
  guideIntro: string;
  stagesTable: RehabStageRow[];
  faqs: RehabFaqItem[];
  exercises: RehabExercise[];
}

export const REHAB_ROUTINE_PARTS: RehabRoutinePart[] = [
  {
    "slug": "neck",
    "name": "목 셀프 재활 루틴",
    "shortName": "목",
    "bookChapter": "7-1. 목 재활",
    "status": "ready",
    "tagline": "후두하근 이완부터 심부 경부 안정화·승모근 협응까지 10단계",
    "description": "거북목과 목 디스크, 만성 뒷목 뻐근함을 줄이기 위해 후두하근 이완, 심부 경부 굴곡근 인지, 경추 회전·신전 가동성, 어깨 분리 안정화를 통증 신호등에 맞춰 따라 하는 10동작 루틴입니다.",
    "estimatedMinutes": 15,
    "thumbnail": "/images/rehab-routine/neck/neck-01.webp",
    "thumbnailWidth": 639,
    "thumbnailHeight": 902,
    "relatedDiagnosisHref": "/diagnosis/neck/",
    "guideTitle": "목 재활 운동, 왜 이완·인지·안정화 순서가 중요할까요?",
    "guideIntro": "목이 아플 때 무작정 고개를 강하게 돌리거나 뒤로 꺾으면 좁아진 신경 구멍이 더 눌릴 수 있습니다. 뻣뻣한 후두하근을 먼저 풀어 긴장을 낮춘 뒤, 턱 당기기(심부 경부 굴곡근)로 목뼈의 중심축을 세우고, 마지막에 밴드 저항과 견갑골 안정화로 이어가야 일상 속 거북목 자세가 실제로 교정됩니다.",
    "stagesTable": [
      {
        "stage": "1단계<br/>이완·중립 인지",
        "range": "동작 1-4",
        "goal": "후두하근 긴장 완화 및 심부 경부 굴곡근·흉추 정렬 인지",
        "mistake": "턱을 억지로 목에 짓누르거나 어깨를 함께 으쓱 올리는 동작"
      },
      {
        "stage": "2단계<br/>가동성 회복",
        "range": "동작 5-7",
        "goal": "누운 자세 턱 당기기, 경추 좌우 회전 및 C자 신전 커브 회복",
        "mistake": "고개를 급하게 꺾거나 몸통이 함께 돌아가는 보상 움직임"
      },
      {
        "stage": "3단계<br/>저항·견갑 안정화",
        "range": "동작 8-10",
        "goal": "밴드 저항 신전과 상·중부 승모근·능형근 협응 강화",
        "mistake": "승모근 위쪽만 과도하게 긴장하거나 팔 힘으로만 당기는 습관"
      }
    ],
    "faqs": [
      {
        "q": "Q. 목 디스크 진단을 받았는데 고개를 뒤로 젖히는 동작도 해도 되나요?",
        "a": "팔이나 손끝으로 찌릿하게 뻗어 나가는 방사통(빨간불)이 생기면 즉시 중단해야 합니다. 처음에는 동작 1-5처럼 통증이 없는 이완과 턱 당기기 중심으로 시작하고, 신전 동작은 초록불 범위 안에서만 진행하세요."
      },
      {
        "q": "Q. 동작 도중 어지럼증이나 두통이 살짝 느껴지면 어떻게 하나요?",
        "a": "후두하근이 과도하게 눌리거나 목 뒤 혈류·신경이 자극받는 노란불 또는 빨간불 신호입니다. 즉시 당기는 힘을 줄이고, 증상이 가라앉지 않으면 중단 후 전문의 진료를 권합니다."
      }
    ],
    "exercises": [
      {
        "id": "neck-01",
        "order": 1,
        "title": "후두하근 및 경추 신전근 이완",
        "subtitle": "목 뒤쪽 깊은 스트레칭",
        "stage": "1단계 · 이완·가동성",
        "isCore": true,
        "image": "/images/rehab-routine/neck/neck-01.webp",
        "imageWidth": 639,
        "imageHeight": 902,
        "imageAlt": "목 재활 동작 1. 후두하근 및 경추 신전근 이완 일러스트",
        "holdSeconds": 8,
        "holdLabel": "5-10초간 천천히 유지",
        "recommendedSets": 3,
        "recommendedReps": "개인 능력에 맞게 5-10회 반복, 2-3세트",
        "setup": [
          "의자에 등을 곧게 펴고 앉거나 매트 위에 바르게 앉습니다.",
          "어깨와 등의 힘을 완전히 빼고, 양손을 깍지 끼워 뒤통수 가장 튀어나온 뼈 바로 아랫부분(후두하 부위)에 편안하게 얹습니다."
        ],
        "execution": [
          "손으로 머리를 강제로 짓누르지 말고, 양 팔꿈치의 자연스러운 무게감만 이용해 턱을 가슴 쪽으로 천천히 떨어뜨립니다.",
          "머리 뒤통수와 목덜미가 만나는 지점의 근육이 길게 늘어나는 감각에 집중합니다."
        ],
        "breathingTempo": [
          "숨을 길게 내쉬며 고개를 숙여 5-10초간 지그시 유지하고, 들이마시며 천천히 시작 자세로 돌아옵니다.",
          "권장 횟수: 개인 능력에 맞게 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "목덜미 뒤쪽이 시원하고 뻐근하게 늘어나는 느낌 (정상, 계속 진행)",
          "yellow": "목 양옆 승모근이 뻣뻣하게 굳으며 뻐근함이 심해지는 느낌",
          "yellowAction": "손의 힘을 빼고 고개 각도를 줄일 것",
          "red": "팔이나 손가락 끝으로 찌릿한 전기 통증이나 저림 발생 (즉시 중단 후 병원 내원)"
        },
        "commonMistakes": [
          "등을 둥글게 구부리거나 어깨를 으쓱하며 손으로 머리를 과도하게 잡아 당기지 마십시오. 등은 곧게 펴고 목만 부드럽게 숙여야 합니다."
        ]
      },
      {
        "id": "neck-02",
        "order": 2,
        "title": "심부 경부 신전근, 굴곡근 활성화",
        "subtitle": "턱 당기기 및 목 정렬 인지",
        "stage": "1단계 · 이완·가동성",
        "isCore": false,
        "image": "/images/rehab-routine/neck/neck-02.webp",
        "imageWidth": 634,
        "imageHeight": 895,
        "imageAlt": "목 재활 동작 2. 심부 경부 신전근, 굴곡근 활성화 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "허리를 펴고 바르게 앉아 시선은 정면 눈높이에 둡니다.",
          "어깨를 아래로 가볍게 끌어내려 목을 길게 뽑아냅니다.",
          "양손을 깍지 끼워 뒤통수 가장 튀어나온 뼈 바로 아랫부분(후두하 부위)에 편안하게 얹습니다."
        ],
        "execution": [
          "뒤통수 전체를 뒤쪽 벽으로 2cm 밀어 넣는다는 느낌으로 턱을 수평으로 당깁니다. 턱을 아래로 내리지 않습니다. (투턱을 만드는 감각)",
          "목 앞쪽 깊은 근육에 단단하게 힘이 들어오는 것을 인지합니다.",
          "턱을 들면서 목 앞쪽이 늘어나는 감각에 집중합니다."
        ],
        "breathingTempo": [
          "숨을 가볍게 내쉬면서 턱을 당겨 5초간 버틴 뒤, 턱을 들어 올렸다 내린 후, 숨을 들이마시며 천천히 제자리로 돌아옵니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "목 앞쪽 깊은 곳이 조여지고 앞목이 길어지는 느낌 (정상)",
          "yellow": "턱밑이나 목젖 부위가 답답하게 눌리는 느낌",
          "yellowAction": "당기는 거리를 1cm로 줄일 것",
          "red": "뒷통수에서 찌르는 듯한 두통이나 눈 주위 압박감 발생 (즉시 중단)"
        },
        "commonMistakes": [
          "고개를 아래로 숙이거나 턱을 가슴에 닿을 때까지 내리지 않습니다. 시선은 계속 정면을 유지한 채 수평으로 밀어 넣어야 합니다."
        ]
      },
      {
        "id": "neck-03",
        "order": 3,
        "title": "흉추 신전 유도 경추 중립 안정화",
        "subtitle": "등 펴며 목 세우기",
        "stage": "1단계 · 이완·가동성",
        "isCore": false,
        "image": "/images/rehab-routine/neck/neck-03.webp",
        "imageWidth": 636,
        "imageHeight": 899,
        "imageAlt": "목 재활 동작 3. 흉추 신전 유도 경추 중립 안정화 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "양손을 등 뒤로 돌려 깍지를 끼거나 의자 등받이를 가볍게 잡습니다.",
          "가슴을 열고 턱을 가볍게 당겨 중립 정렬을 만듭니다."
        ],
        "execution": [
          "등 위쪽(흉추)을 지그시 펴면서 쇄골을 양옆으로 넓힌다는 느낌으로 상체를 세웁니다.",
          "엄지손가락을 위를 거쳐 후방으로 최대한 돌리면 자연스럽게 어깨가 외회전됩니다.",
          "등이 펴지는 힘에 따라 목이 자연스럽게 위로 길어지는 정렬을 인지합니다."
        ],
        "breathingTempo": [
          "가슴을 열며 숨을 깊게 들이마시고, 등 뒤 견갑골 사이가 가볍게 조여진 상태에서 숨을 내쉬며 5초간 유지합니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "굽었던 가슴 앞쪽이 시원하게 열리고 등 중앙에 은은한 힘이 들어오는 느낌",
          "yellow": "허리 뒤쪽이 과하게 꺾이면서 뻐근한 느낌",
          "yellowAction": "배에 힘을 주어 허리 꺾임을 방지할 것",
          "red": "쇄골 아래나 팔 안쪽으로 찌릿한 신경 자극 발생 (즉시 중단)"
        },
        "commonMistakes": [
          "허리를 꺾어 등을 펴는 척 보상하지 마십시오. 갈비뼈를 닫고 어깨가 외회전되면서 견갑이 후인 하강하면서 순수하게 흉추 윗부분만 펴내야 합니다."
        ]
      },
      {
        "id": "neck-04",
        "order": 4,
        "title": "상부 경추 굴곡 및 후두하근 스트레칭",
        "subtitle": null,
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": "/images/rehab-routine/neck/neck-04.webp",
        "imageWidth": 638,
        "imageHeight": 879,
        "imageAlt": "목 재활 동작 4. 상부 경추 굴곡 및 후두하근 스트레칭 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "매트 위에 엎드리거나, 침대 끝에 엎드립니다.",
          "유연성에 따라 깍지를 끼지 않아도 가능합니다."
        ],
        "execution": [
          "양손으로 뒤통수를 가볍게 감싸 쥐고, 손가락 힘이 아닌 팔의 무게로 턱을 쇄골 중앙 쪽으로 미세하게 굴곡시킵니다.",
          "바닥에 닿은 뒤통수가 미끄러지듯 목덜미 상단부가 늘어나는 감각을 찾습니다.",
          "흉추를 바로 세우면서 천천히 들어올립니다.",
          "목을 꺾어 과신전하는 것이 아니고, 앞목이 늘어나면서 뒷목이 수축 가능한 만큼만 젖힙니다."
        ],
        "breathingTempo": [
          "천천히 숨을 내쉬며 5초간 흉추를 들어올려주고, 들이마시며 내립니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "뒤통수 아래쪽 두개골 경계면이 시원하게 열리는 느낌",
          "yellow": "목 앞쪽 근육이 과하게 긴장하여 목소리가 잠기는 느낌",
          "yellowAction": "각도를 완화할 것",
          "red": "어지럼증이나 눈앞이 흐려지는 현상 발생 (혈관 압박 가능성, 즉시 중단)"
        },
        "commonMistakes": [
          "흉추를 과신전하지 않습니다. 목을 꺾는 것이 아니고 앞목을 늘리면서 뒷목에 힘이 들어감을 느낍니다."
        ]
      },
      {
        "id": "neck-05",
        "order": 5,
        "title": "누워서 하는 심부 경부 굴곡근 인지",
        "subtitle": "누운 자세 턱 당기기",
        "stage": "2단계 · 정렬·조절",
        "isCore": true,
        "image": "/images/rehab-routine/neck/neck-05.webp",
        "imageWidth": 640,
        "imageHeight": 862,
        "imageAlt": "목 재활 동작 5. 누워서 하는 심부 경부 굴곡근 인지 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "매트에 등을 대고 누워 무릎을 세우고 골반을 중립으로 둡니다.",
          "시선은 천장을 수직으로 바라봅니다."
        ],
        "execution": [
          "뒤통수로 바닥을 누르지 말고, 계란 하나를 목 아래에 품는다는 느낌으로 턱을 부드럽게 끄덕입니다.",
          "목 뒤가 길어지며 목뼈 뒤쪽이 매트에 부드럽게 밀착되는 정렬을 감지합니다."
        ],
        "breathingTempo": [
          "숨을 편안히 내쉬며 턱을 끄덕여 5초간 유지하고 천천히 복귀합니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "목 앞쪽 깊은 속근육이 단단해지는 감각",
          "yellow": "목 양옆의 겉근육(흉쇄유돌근)이 딱딱하게 튀어나오는 느낌",
          "yellowAction": "힘을 절반으로 줄일 것",
          "red": "목 디스크 부위의 날카로운 찌릿함 (즉시 중단)"
        },
        "commonMistakes": [
          "턱을 바닥 쪽으로 세게 내리찍지 마십시오. 아주 미세하고 부드러운 끄덕임이어야 깊은 속근육이 활성화됩니다.",
          "머리를 바닥에서 들지 않습니다. 어깨가 들리지 않도록 주의합니다."
        ]
      },
      {
        "id": "neck-06",
        "order": 6,
        "title": "경추 회전 및 측면 가동성 운동",
        "subtitle": "좌우 90도 고개 돌리기",
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": "/images/rehab-routine/neck/neck-06.webp",
        "imageWidth": 638,
        "imageHeight": 841,
        "imageAlt": "목 재활 동작 6. 경추 회전 및 측면 가동성 운동 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2세트",
        "setup": [
          "앉아서 할 때 i. 의자에 등을 곧게 펴고 앉아 턱을 가볍게 당겨 중립을 유지합니다. ii. 양 어깨를 아래로 늘어뜨립니다.",
          "누워서 할 때 i. 어깨를 들지 않고 편안하게 눕습니다."
        ],
        "execution": [
          "몸통이나 어깨가 따라가지 않도록 고정한 상태에서, 시선과 함께 고개를 오른쪽 어깨 너머로 천천히 회전합니다.",
          "최대 가동 범위 끝(End-range)에서 2-3초간 부드럽게 멈춘 후 중앙으로 돌아와 반대쪽으로 회전합니다."
        ],
        "breathingTempo": [
          "고개를 돌릴 때 숨을 길게 내쉬고, 중앙으로 올 때 들이마십니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2세트."
        ],
        "trafficLight": {
          "green": "목 측면과 어깨선 근육이 팽팽하게 늘어나는 시원한 느낌",
          "yellow": "특정 각도에서 목덜미가 찝히는 느낌",
          "yellowAction": "통증 직전 각도까지만 회전할 것",
          "red": "고개를 돌릴 때 팔로 찌릿한 방사통이 번지는 느낌 (즉시 중단)"
        },
        "commonMistakes": [
          "반동을 주어 홱 돌리거나, 턱이 어깨 쪽으로 삐뚤어지며 기울어지지 않도록 주의하십시오."
        ]
      },
      {
        "id": "neck-07",
        "order": 7,
        "title": "하부 경추·흉추 연결 가동성 신전",
        "subtitle": "C자 커브 고개 젖히기",
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/neck/neck-07.webp",
        "imageWidth": 636,
        "imageHeight": 838,
        "imageAlt": "목 재활 동작 7. 하부 경추·흉추 연결 가동성 신전 일러스트",
        "holdSeconds": 4,
        "holdLabel": "3-5초간 천천히 유지",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "매트 위에 등을 대고 바르게 눕습니다.",
          "폼롤러를 목뒤 커브에 맞춰 벱니다."
        ],
        "execution": [
          "턱을 과도하게 치켜들지 말고, 목뼈 전체가 부드러운 C자 곡선을 그리며 뒤로 넘어간다는 느낌으로 서서히 신전합니다.",
          "목 앞쪽 식도와 근육 라인이 길게 늘어나는 감각을 확인합니다."
        ],
        "breathingTempo": [
          "숨을 천천히 들이마시며 고개를 젖혀 3-5초 유지하고, 내쉬며 천천히 정면으로 돌아옵니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "목 앞부분이 시원하게 펴지고 가슴 윗부분이 들리는 느낌",
          "yellow": "목 뒤쪽 뼈끼리 맞닿으면 묵직하게 눌리는 느낌",
          "yellowAction": "젖히는 각도를 줄일 것",
          "red": "어지러움, 메스꺼움, 뒤통수 찌릿함 발생 (즉시 중단)"
        },
        "commonMistakes": [
          "턱을 과도하게 들지 않습니다(턱을 살짝 들면서 가능한 최대 신전).",
          "허리를 뒤로 꺾어 고개를 젖히는 보상 동작을 절대 하지 마십시오. 허리는 단단히 고정해야 합니다."
        ]
      },
      {
        "id": "neck-08",
        "order": 8,
        "title": "탄력 밴드(수건) 저항 경추 신전 안정화 운동",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": null,
        "imageAlt": "목 재활 동작 8. 탄력 밴드(수건) 저항 경추 신전 안정화 운동 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "탄력 밴드나 얇은 수건을 목 뒤 중앙에 걸치고, 양손으로 양 끝을 잡아 비스듬히 앞쪽 대각선 위로 가볍게 당겨 텐션을 만듭니다."
        ],
        "execution": [
          "밴드의 저항을 목 뒤 근육으로 지그시 버텨내며, 고개를 뒤쪽 수평 방향으로 2cm 밀어냅니다.",
          "목 뒤 신전근과 경추 심부 안정화 근육이 단단하게 수축하는 감각을 인지합니다."
        ],
        "breathingTempo": [
          "숨을 내쉬며 밴드 저항에 맞서 5초간 버티고, 들이마시며 힘을 천천히 뺍니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "목 뒤 중심부에 단단한 지지력이 생기는 느낌",
          "yellow": "손으로 밴드를 너무 세게 당겨 목이 앞으로 꺾이는 느낌",
          "yellowAction": "밴드 장력을 약하게 조절.",
          "red": "목 뒤 신경 압박감이나 어깨 결림 악화 (즉시 중단)"
        },
        "commonMistakes": [
          "턱을 앞으로 삐죽 내밀며 밴드를 버티지 마십시오. 턱은 당긴 상태에서 뒤통수 전체로 밀어야 합니다."
        ]
      },
      {
        "id": "neck-09",
        "order": 9,
        "title": "상부 승모근 및 삼각근 협응 운동",
        "subtitle": "어깨 으쓱 방지 목-어깨 분리",
        "stage": "3단계 · 근력·안정화",
        "isCore": true,
        "image": "/images/rehab-routine/neck/neck-09.webp",
        "imageWidth": 636,
        "imageHeight": 878,
        "imageAlt": "목 재활 동작 9. 상부 승모근 및 삼각근 협응 운동 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "의자에 바르게 앉거나 바닥에 다리펴고 앉아, 척추를 중립으로 고정합니다.",
          "탄력 밴드를 발에 걸고 양손으로 양끝을 잡습니다."
        ],
        "execution": [
          "어깨뼈(견갑골)를 아래로 지그시 끌어내린 상태(후인하강)를 유지합니다.",
          "턱을 살짝 당겨 고정합니다.",
          "견갑을 후인 하강위치에 유지하면서 밴드를 잡아당겨 만세를 합니다."
        ],
        "breathingTempo": [
          "숨을 내쉬며 팔을 들어 올려 3초간 멈추고, 들이마시며 천천히 내립니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "어깨 측면과 날개죽지에 기분 좋은 피로감이 오고 목덜미는 편안한 상태",
          "yellow": "팔을 들 때 목덜미 승모근이 딱딱하게 솟아오름",
          "yellowAction": "팔 높이를 낮추고 견갑골을 더 내릴 것",
          "red": "어깨 관절 안쪽에서 뼈가 부딪히는 날카로운 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "어깨를 '으쓱' 끌어올리며 팔을 들지 마십시오. 목과 어깨의 거리를 최대한 멀리 유지해야 합니다.",
          "견갑을 후인하강 위치를 잘 고정합니다.",
          "허리를 과신전하지 않고 중립을 유지합니다."
        ]
      },
      {
        "id": "neck-10",
        "order": 10,
        "title": "상·중부 승모근 및 능형근 경추 안정화",
        "subtitle": "견갑골 하강 후인 유지",
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/neck/neck-10.webp",
        "imageWidth": 634,
        "imageHeight": 773,
        "imageAlt": "목 재활 동작 10. 상·중부 승모근 및 능형근 경추 안정화 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "의자에 바르게 앉거나 바닥에 앉아 무릎을 살짝 구부리고 허리와 골반의 중립을 유지합니다.",
          "탄력 밴드를 앞쪽 기둥에 어깨 높이로 묶고, 양손으로 양끝을 잡습니다."
        ],
        "execution": [
          "팔꿈치를 90도로 구부리면서 귀 높이에서 그 후방까지 밴드를 잡아당깁니다.",
          "어깨를 으쓱이지 말고 아래로 내린 상태에서, 양 날개뼈(견갑골) 사이를 등 뒤 중앙으로 지그시 모아줍니다.",
          "등 중앙의 능형근과 중부 승모근이 조여지며 목이 편안해지는 지지력을 감각합니다."
        ],
        "breathingTempo": [
          "숨을 내쉬며 날개뼈를 모아 5초간 유지하고, 들이마시며 천천히 이완합니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "날개뼈 안쪽 등이 뻐근하게 조여지며 굽은 어깨가 펴지는 느낌",
          "yellow": "허리가 과하게 꺾이면서 등보다 허리에 힘이 들어감",
          "yellowAction": "복압을 잡고 각도를 줄일 것",
          "red": "날개뼈 안쪽으로 찌릿한 신경통 번짐 (즉시 중단)"
        },
        "commonMistakes": [
          "가슴을 내밀면서 허리를 꺾지 마십시오. 오직 등 뒤 날개뼈만 모아야 합니다.",
          "견갑 거상을 하지 않습니다(으쓱 금지). 견갑을 하강 후인을 유지합니다."
        ]
      }
    ]
  },
  {
    "slug": "thoracic",
    "name": "흉추 셀프 재활 루틴",
    "shortName": "흉추",
    "bookChapter": "7-2. 흉추 재활",
    "status": "ready",
    "tagline": "굽은 등 펴기와 흉곽 회전·신전 가동성 회복 10단계",
    "description": "목과 어깨, 허리 통증의 숨은 원인인 뻣뻣한 등뼈(흉추)를 부드럽게 열어주는 굴곡·신전·회전 10동작 루틴입니다. 허리를 꺾지 않고 흉추만 정확히 움직이도록 통증 신호등으로 점검합니다.",
    "estimatedMinutes": 15,
    "thumbnail": "/images/rehab-routine/thoracic/thoracic-01.webp",
    "thumbnailWidth": 633,
    "thumbnailHeight": 476,
    "relatedDiagnosisHref": "/diagnosis/waist/",
    "guideTitle": "등뼈(흉추)가 굳으면 왜 목과 허리가 대신 아플까요?",
    "guideIntro": "흉추는 갈비뼈와 연결되어 회전과 펴짐(신전)을 담당해야 하는 구간입니다. 흉추가 굽어 굳어 버리면 팔을 올릴 때 어깨가 찝히고, 몸을 돌릴 때 허리(요추)가 과도하게 비틀리며 손상이 쌓입니다. 폼롤러와 호흡을 활용해 갈비뼈와 흉추의 움직임을 되살려 주면 목·어깨·허리 부담이 함께 줄어듭니다.",
    "stagesTable": [
      {
        "stage": "1단계<br/>등 이완·회전 열기",
        "range": "동작 1-3",
        "goal": "등 둥글게 말기, 런지 회전, 전신 통합 열기로 흉곽 긴장 해소",
        "mistake": "목을 과하게 꺾거나 골반이 함께 무너지는 보상 자세"
      },
      {
        "stage": "2단계<br/>벽·폼롤러 신전",
        "range": "동작 4-6",
        "goal": "벽·의자 지지 신전과 하체 고정 흉추 회전으로 분절 움직임 확보",
        "mistake": "등 대신 허리 아래쪽만 과하게 꺾어 요추에 압박이 몰리는 실수"
      },
      {
        "stage": "3단계<br/>누운 흉추 신전·열기",
        "range": "동작 7-10",
        "goal": "폼롤러 축 신전, 힙 브릿지 연동, 옆으로 누워 흉곽 열기",
        "mistake": "갈비뼈가 천장으로 들뜨거나 머리를 뒤로 떨어뜨려 목이 아픈 자세"
      }
    ],
    "faqs": [
      {
        "q": "Q. 폼롤러를 등 뒤에 대고 누우면 허리가 더 아픈데 괜찮나요?",
        "a": "폼롤러 위치가 날개뼈 아래쪽 흉추가 아니라 허리 쪽으로 내려갔거나, 갈비뼈가 들리면서 허리가 과신전된 노란불 상태입니다. 배에 가볍게 힘을 주고 폼롤러를 날개뼈 중앙-하단으로 올려 다시 시도해 보세요."
      },
      {
        "q": "Q. 폼롤러가 집에 없을 때는 어떤 동작부터 하면 좋을까요?",
        "a": "동작 1(의자 등 말기), 동작 2-3(런지 흉추 회전), 동작 4(벽·의자 지지 신전), 동작 10(옆으로 누워 흉곽 열기)은 폼롤러나 별도 기구 없이도 바로 시작할 수 있습니다."
      }
    ],
    "exercises": [
      {
        "id": "thoracic-01",
        "order": 1,
        "title": "흉추 굴곡 가동성 유도 (등 둥글게 말아 이완하기)",
        "subtitle": null,
        "stage": "1단계 · 이완·가동성",
        "isCore": true,
        "image": "/images/rehab-routine/thoracic/thoracic-01.webp",
        "imageWidth": 633,
        "imageHeight": 476,
        "imageAlt": "흉추 재활 동작 1. 흉추 굴곡 가동성 유도 (등 둥글게 말아 이완하기) 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "바닥에 앉아 허리를 쿠션에 기대거나 의자에 앉아 양손을 뒤통수 뒤에 살짝 깍지를 낍니다."
        ],
        "execution": [
          "허리를 억지로 구부리지 말고, 배꼽을 등 쪽으로 쏙 집어넣는다는 느낌으로 등 위쪽을 공처럼 둥글게 말아냅니다.",
          "등 뒤 갈비뼈 사이사이가 부채처럼 넓게 벌어지고 견갑이 앞쪽으로 벌어지는 감각에 집중합니다.",
          "가슴을 열면서 견갑이 후인하강되면서 등을 쭉 폅니다."
        ],
        "breathingTempo": [
          "등을 말면서 숨을 끝까지 길게 내쉬어 갈비뼈를 닫고, 등이 최대로 둥글 어진 상태에서 등 뒤쪽으로 깊게 숨을 들이마십니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "굳어 있던 날개뼈 사이 등 근육이 시원하게 이완되는 느낌",
          "yellow": "목을 너무 꺾어서 목뒤가 당김",
          "yellowAction": "목에 힘을 빼고 등에 집중.",
          "red": "갈비뼈를 따라 날카로운 결림 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "허리 아래쪽(요추)을 억지로 눌러 구부리지 마십시오. 타깃은 명치 뒤쪽 등뼈입니다.",
          "목을 과하게 숙이거나 힘으로 끌어당기지 않습니다. (꺾는 느낌이 아니고 한쪽이 늘어나는 느낌에 집중합니다.",
          "등을 펼 때는 허리를 과신전하지 않습니다."
        ]
      },
      {
        "id": "thoracic-02",
        "order": 2,
        "title": "런지 자세 흉추 회전 및 측굴 (가슴 열고 닫기)",
        "subtitle": null,
        "stage": "1단계 · 이완·가동성",
        "isCore": false,
        "image": "/images/rehab-routine/thoracic/thoracic-02.webp",
        "imageWidth": 498,
        "imageHeight": 371,
        "imageAlt": "흉추 재활 동작 2. 런지 자세 흉추 회전 및 측굴 (가슴 열고 닫기) 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회, 2-3세트",
        "setup": [
          "한쪽 다리를 앞으로 내밀어 무릎을 90도로 세운 반 무릎(런지) 자세를 잡습니다.",
          "양손을 머리 뒤에 가볍게 댑니다."
        ],
        "execution": [
          "닫힘: 숨을 내쉬며 상체를 앞 무릎 쪽으로 가볍게 숙이며 회전합니다. (갈비뼈 닫힘)",
          "열림: 숨을 들이마시며 상체를 세우고 반대 대각선 위쪽으로 가슴을 활짝 열어젖힙니다. (흉곽 확장, 갈비뼈 열림)"
        ],
        "breathingTempo": [
          "내쉬며 닫고(3초), 들이마시며 활짝 열어(3초) 좌우 갈비뼈가 확장되는 것을 느낍니다.",
          "권장 횟수: 좌우 각 5-10회, 2-3세트."
        ],
        "trafficLight": {
          "green": "등과 옆구리 갈비뼈가 시원하게 늘어나며 호흡이 깊어지는 느낌",
          "yellow": "골반이 흔들리며 중심을 잃음",
          "yellowAction": "다리 보폭을 넓혀 지지 기반 확보.",
          "red": "허리 뒤쪽의 찌릿한 찝힘 통증 (회전 범위를 즉시 축소)"
        },
        "commonMistakes": [
          "골반이 함께 돌아가면 안 됩니다. 골반은 정면을 고정하고 오직 등뼈만 비틀어야 합니다.",
          "요추를 과도하게 회전하지 않습니다.",
          "팔로만 동작하는 것이 아니고 흉추가 굴곡 회전하는 겁니다."
        ]
      },
      {
        "id": "thoracic-03",
        "order": 3,
        "title": "고관절·흉추·어깨 전신 통합 열기",
        "subtitle": "월드 그레이티스트 스트레칭 변형",
        "stage": "1단계 · 이완·가동성",
        "isCore": false,
        "image": null,
        "imageAlt": "흉추 재활 동작 3. 고관절·흉추·어깨 전신 통합 열기 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "깊은 런지 자세에서 양손으로 앞발 안쪽 바닥을 단단히 짚습니다.",
          "익숙해지면 뒷 발은 쭉 펴서 균형을 잡고 진행합니다."
        ],
        "execution": [
          "바닥을 짚은 팔로 지면을 강하게 밀어내며, 견갑도 같이 벌어져, 반대쪽 팔을 천장을 향해 수직으로 곧게 뻗어 가슴과 흉추를 활짝 열어 젖힙니 다.",
          "시선은 천장으로 뻗은 손끝을 자연스럽게 따라갑니다."
        ],
        "breathingTempo": [
          "가슴을 열 때 숨을 깊게 들이마셔 폐 전체를 확장하고, 손을 바닥으로 내릴 때 길게 내쉽니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "앞쪽 고관절과 등 전체가 대각선으로 시원하게 열리는 감각",
          "yellow": "바닥 짚은 어깨가 으쓱 올라가 목이 묻힘",
          "yellowAction": "바닥을 더 강하게 밀어낼 것",
          "red": "손목 관절의 심한 압박 통증 (주먹을 쥐고 짚거나 의자 높이에서 수행)"
        },
        "commonMistakes": [
          "앞발 무릎이 바깥으로 무너지거나 시선만 억지로 위로 치켜뜨지 마십시오.",
          "요추 과신전 주의, 골반 회전 손실 주의, 무릎 안쪽 붕괴 주의"
        ]
      },
      {
        "id": "thoracic-04",
        "order": 4,
        "title": "벽/의자 지지 흉추 신전 가동성",
        "subtitle": "등 위쪽과 겨드랑이 늘리기",
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": null,
        "imageAlt": "흉추 재활 동작 4. 벽/의자 지지 흉추 신전 가동성 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "박스 위에 폼롤러를 둡니다.",
          "무릎을 꿇고 손목을 폼롤러 위에 둡니다."
        ],
        "execution": [
          "허리를 숙이는 것이 아니고 허리 중립을 유지합니다.",
          "엉덩이를 뒤로 지그시 밀어내며(힙힌지를 이용하여 고관절 굴곡) 가슴을 바닥 쪽으로 편안하게 떨어뜨리면서 폼롤러를 앞으로 굴립니다.",
          "겨드랑이 아래와 등 위쪽이 길어지며 가슴 전면이 시원하게 열리는 감각을 느낍니다."
        ],
        "breathingTempo": [
          "가슴을 떨어뜨리며 숨을 길게 내쉬어 5초간 머물고, 들이마시며 상체를 세웁니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "겨드랑이 안쪽과 등 중앙이 팽팽하게 펴지는 시원함",
          "yellow": "허리가 아래로 푹 꺼지며 요추에 체중이 실림",
          "yellowAction": "배꼽을 당겨 허리 수평 유지.",
          "red": "어깨 관절 위쪽에서 찝히는 날카로운 통증 (팔 간격을 더 넓힐 것)"
        },
        "commonMistakes": [
          "허리를 과하게 꺾어 오목하게 만들지 마십시오. 허리는 평평하게 버티고 등뼈만 펴져야 합니다.",
          "어깨를 으쓱하거나 목에 힘을 주어 버티지 않습니다."
        ]
      },
      {
        "id": "thoracic-05",
        "order": 5,
        "title": "폼롤러 흉추 신전 가동성",
        "subtitle": "등 중앙 펴며 요추 부담 분산",
        "stage": "2단계 · 정렬·조절",
        "isCore": true,
        "image": "/images/rehab-routine/thoracic/thoracic-05.webp",
        "imageWidth": 523,
        "imageHeight": 170,
        "imageAlt": "흉추 재활 동작 5. 폼롤러 흉추 신전 가동성 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "매트에 엎드려 무릎을 꿇고, 폼롤러를 세로로 세우고 폼롤러 위쪽 끝을 손으로 잡습니다."
        ],
        "execution": [
          "엉덩이를 뒤꿈치 쪽으로 지그시 누르며 폼롤러 끝을 잡은 손으로 체중을 버팁니다.",
          "등 중앙 뼈마디가 부드럽게 펴지면서 상체가 바닥과 가까워집니다.",
          "흉추의 신전을 유도합니다."
        ],
        "breathingTempo": [
          "가슴이 바닥을 향하면서 숨을 천천히 내쉬고, 끝 지점에서 5초 유지 후 들이마시며 복귀합니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "등 한가운데가 시원하게 스트레칭되는 느낌",
          "yellow": "어깨가 귀에 바짝 붙으며 긴장됨",
          "yellowAction": "어깨를 끌어내릴 것",
          "red": "허리 디스크 부위의 찌릿한 당김 (즉시 중단)"
        },
        "commonMistakes": [
          "가슴을 너무 바닥으로 내려 어깨 관절이 과신전되지 않도록 주의하십시오.",
          "허리를 꺾어 범위를 만들지 않습니다."
        ]
      },
      {
        "id": "thoracic-06",
        "order": 6,
        "title": "무릎 볼 패드 압박 흉추 회전",
        "subtitle": "하체 고정 몸통 돌리기",
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": null,
        "imageAlt": "흉추 재활 동작 6. 무릎 볼 패드 압박 흉추 회전 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "의자에 앉아 양 무릎을 90도로 접고, 약간 고관절을 굴곡에 유지하면서, 무릎 사이에 폼롤러나 미니 볼을 끼웁니다.",
          "양손을 머리 뒤에 깍지 끼웁니다."
        ],
        "execution": [
          "무릎 사이의 폼롤러를 지그시 조여 골반을 단단하게 고정합니다.",
          "허리부터 목까지 위쪽으로 쭉 늘려 목, 흉추, 허리의 중립을 유지합니 다.",
          "흉추부터 회전할 때 과하게 회전하지 않고 자세가 무너지지 않을 정도로 돌립니다."
        ],
        "breathingTempo": [
          "흉추를 회전할 때 내쉬고(닫힘), 중립에 돌아올 때 가슴을 열면서 깊게 들이마십니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "굽었던 가슴 앞근육이 펴지고 등 뒤쪽이 쥐어짜 지듯 시원한 느낌",
          "yellow": "위쪽 무릎이 들리며 골반이 뒤로 넘어감",
          "yellowAction": "무릎 볼 압박력을 유지 할 것",
          "red": "허리 뒤쪽이 찌릿하게 비틀리는 느낌 (회전 각도 축소)"
        },
        "commonMistakes": [
          "팔만 억지로 뒤로 돌릴려고 어깨를 꺾지 마십시오. 몸통 흉곽 전체가 돌아가야 합니다.",
          "골반이 기울어지고 돌아가지 않도록 유지합니다."
        ]
      },
      {
        "id": "thoracic-07",
        "order": 7,
        "title": "누워서 팔 뻗기 흉추 신전 자극 (갈비뼈 들림 방지)",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": null,
        "imageAlt": "흉추 재활 동작 7. 누워서 팔 뻗기 흉추 신전 자극 (갈비뼈 들림 방지) 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "폼롤러를 날개뼈 아래쪽 등 뒤에 가로로 놓습니다.",
          "무릎을 세우고 양손으로 머리 뒤통수를 단단히 받쳐 목을 보호합니다."
        ],
        "execution": [
          "갈비뼈가 앞쪽으로 툭 튀어나오지 않도록 복압을 잡고, 만세 자세를 합니다.",
          "팔꿈치를 머리 뒤통수 쪽으로 천천히 내리면서 W자 모양을 합니다.",
          "이때 견갑은 후인 상태를 유지합니다.",
          "팔꿈치가 옆구리에 최대한 가깝게 가져 가려고 노력합니다."
        ],
        "breathingTempo": [
          "팔을 내릴 때 숨을 길게 내쉬어 갈비뼈를 조이고, 제자리로 올 때 들이 마십니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "등 뒤쪽이 단단하게 펴지고 복부에 은은한 긴장감 유지",
          "yellow": "팔이 내려갈 때 허리가 굴곡되거나 과신전되지 않습니다",
          "yellowAction": "움직임 범위나 밴드·무게 강도를 한 단계 낮춰 편안한 범위 안에서만 천천히 수행하세요.",
          "red": "어깨 관절 전면부의 찌릿한 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "견갑의 후인을 유지하면서 거상 하강은 자연스럽게 움직입니다."
        ]
      },
      {
        "id": "thoracic-08",
        "order": 8,
        "title": "폼롤러 축 흉추 신전 가슴 열기",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/thoracic/thoracic-08.webp",
        "imageWidth": 590,
        "imageHeight": 183,
        "imageAlt": "흉추 재활 동작 8. 폼롤러 축 흉추 신전 가슴 열기 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "폼롤러를 날개뼈 아래쪽 등 뒤에 가로로 놓습니다.",
          "무릎을 세우고 양손으로 머리 뒤통수를 단단히 받쳐 목을 보호합니다."
        ],
        "execution": [
          "엉덩이는 바닥에 붙인 채, 폼롤러를 가로축으로 삼아 가슴을 천장 쪽으로 부드럽게 젖혀 넘깁니다.",
          "굽었던 등뼈 마디마디가 펴지며 가슴이 시원하게 열리는 감각을 즐깁니 다."
        ],
        "breathingTempo": [
          "상체를 뒤로 젖히며 숨을 깊게 들이마시고, 완전히 젖힌 상태에서 3초 정지 후 내쉬며 살짝 올라옵니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "등이 시원하게 펴지고 가슴 앞쪽이 활짝 열리는 쾌감",
          "yellow": "손으로 목을 세게 꺾어 뒷목이 뻐근함",
          "yellowAction": "손은 머리를 받치기만 할 것",
          "red": "허리 뒤쪽이 꺾이며 나타나는 날카로운 통증 (폼롤러를 날개뼈 쪽으로 더 올릴 것)"
        },
        "commonMistakes": [
          "폼롤러를 허리(요추)에 두지 마십시오! 반드시 날개뼈가 있는 등 부위에만 위치시켜야 합니다.",
          "허리를 과하게 꺾어 보상하지 않습니다.",
          "목을 뒤로 꺾거나 손으로 머리를 세게 당기지 않습니다."
        ]
      },
      {
        "id": "thoracic-09",
        "order": 9,
        "title": "폼롤러 축 힙 브릿지 흉추 신전",
        "subtitle": "등뼈 가동성과 둔근 지지",
        "stage": "3단계 · 근력·안정화",
        "isCore": true,
        "image": null,
        "imageAlt": "흉추 재활 동작 9. 폼롤러 축 힙 브릿지 흉추 신전 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "등 뒤 날개뼈 아래에 폼롤러를 받치고 눕습니다.",
          "발바닥을 골반 너비로 바닥에 단단히 붙입니다.",
          "팔을 가슴에 포개어 두어도 됩니다."
        ],
        "execution": [
          "허리 중립 상태에서 호흡을 참으면서 배에 힘을 준 상태를 유지합니다.",
          "엉덩이를 바닥에서 들어 올려 어깨부터 무릎까지 일직선이 되도록 브릿 지를 만듭니다.",
          "엉덩이를 든 상태에서 폼롤러 위로 체중을 부드럽게 실으며 등뼈 전체의 뻣뻣함을 풀어냅니다."
        ],
        "breathingTempo": [
          "엉덩이를 올릴 때 숨을 내쉬며 둔근을 수축하고, 3초 유지 후 천천히 내립니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "엉덩이와 등 뒤쪽에 단단한 지지력이 생기는 느낌",
          "yellow": "햄스트링(허벅지 뒤쪽)에 쥐가 날 것 같음",
          "yellowAction": "발을 엉덩이 쪽으로 2cm 당길 것",
          "red": "허리가 꺾이며 찌릿한 요통 발생 (엉덩이 높이를 낮출 것)"
        },
        "commonMistakes": [
          "목을 뒤로 젖혀 시선으로 버티지 마십시오. 시선은 자연스럽게 무릎 쪽을 향합니다.",
          "허리만 꺾어 과하게 들리지 않도록 합니다.",
          "무릎이 내측으로 모이지 않도록 유지합니다."
        ]
      },
      {
        "id": "thoracic-10",
        "order": 10,
        "title": "옆으로 누워 흉곽 열기",
        "subtitle": "오픈북 흉추 회전 로테이션",
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/thoracic/thoracic-10.webp",
        "imageWidth": 634,
        "imageHeight": 649,
        "imageAlt": "흉추 재활 동작 10. 옆으로 누워 흉곽 열기 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "옆으로 누워 양 무릎을 90도로 접어 모으고, 양팔을 앞으로 나란히 뻗어 손바닥을 포갭니다.",
          "상방에 있는 다리의 고관절을 90도로 구부려 종아리가 폼롤러 위에 얹어 놓습니다."
        ],
        "execution": [
          "책을 펼치 듯 위의 팔을 반원 그리며 반대쪽 바닥을 향해 활짝 열어줍니 다.",
          "시선은 넘어가는 손끝을 따라가며 가슴과 등 전체가 시원하게 회전하는 것을 느낍니다."
        ],
        "breathingTempo": [
          "가슴을 열면서 숨을 천천히 들이마시고, 완전히 펼쳐진 상태에서 내쉬며 3초간 머뭅니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "날개뼈와 가슴, 옆구리 근육이 고르게 이완되는 쾌감",
          "yellow": "모아둔 무릎이 바닥에서 떨어져 따라감",
          "yellowAction": "양 무릎을 바닥에 강하게 밀착.",
          "red": "어깨 앞쪽이 찝히거나 걸리는 통증 (팔을 수평보다 살짝 아래로 내릴 것)"
        },
        "commonMistakes": [
          "골반과 다리가 뒤로 따라 돌아가지 않도록 철저히 고정하십시오.",
          "허리가 과회전 되지 않도록 주의합니다.",
          "경추가 과신전 되지 않도록 주의합니다.",
          "팔로 밀어내는 보상작용에 주의합니다."
        ]
      }
    ]
  },
  {
    "slug": "shoulder",
    "name": "어깨 셀프 재활 루틴",
    "shortName": "어깨",
    "bookChapter": "7-3. 어깨 재활",
    "status": "ready",
    "tagline": "견갑골 인지·오십견 기본재활부터 회전근개 외회전 안정화까지 13단계",
    "description": "오십견, 회전근개 손상, 충돌증후군 회복을 위해 견갑골 움직임 인지, 수동 가동성 확보, 전거근·하부승모근 협응, 덤벨·밴드 외회전 강화까지 13동작을 통증 신호등에 맞춰 안전하게 따라 합니다.",
    "estimatedMinutes": 18,
    "thumbnail": "/images/rehab-routine/shoulder/shoulder-01.webp",
    "thumbnailWidth": 633,
    "thumbnailHeight": 775,
    "relatedDiagnosisHref": "/diagnosis/shoulder/",
    "guideTitle": "어깨 재활에서 날개뼈(견갑골) 조절이 최우선인 이유",
    "guideIntro": "어깨 관절은 우리 몸에서 움직임 범위가 가장 넓은 대신 구조적으로 불안정합니다. 팔뼈를 받쳐주는 바닥인 날개뼈(견갑골)가 흔들리면 팔을 들 때마다 힘줄이 뼈 사이에 찝히는 충돌이 반복됩니다. 초기에는 수동 가동성과 견갑골 리듬을 먼저 회복하고, 통증 없는 각도가 확보된 뒤 회전근개 외회전 근력 강화로 넘어가야 안전합니다.",
    "stagesTable": [
      {
        "stage": "1단계<br/>견갑 인지·초기 가동성",
        "range": "동작 1-4",
        "goal": "견갑골 기본 움직임 인지, 오십견 기본재활, 라운드 숄더 교정",
        "mistake": "아픈 팔 힘으로 억지 거상하거나 어깨를 귀 쪽으로 으쓱 올리는 동작"
      },
      {
        "stage": "2단계<br/>상방회전·공간 확보",
        "range": "동작 5-9",
        "goal": "손바닥 뒤집기, 오버헤드 리듬, 가슴 열기, 회전근개 미세 조절, 벽 슬라이드",
        "mistake": "팔꿈치가 몸통에서 벌어지거나 허리를 젖혀 팔을 억지로 올리는 보상"
      },
      {
        "stage": "3단계<br/>회전근개·후면 강화",
        "range": "동작 10-13",
        "goal": "아령·밴드 외회전, 오버헤드 사이드 전환, 반 무릎 전방밀기",
        "mistake": "무거운 무게로 반동을 주거나 손목이 꺾인 채 당기는 자세"
      }
    ],
    "faqs": [
      {
        "q": "Q. 회전근개 봉합 수술 직후에도 13동작을 다 따라 해도 되나요?",
        "a": "아니요. 회전근개 봉합술 직후 6주간은 능동 근력 운동이 금지됩니다. 먼저 수술 후 재활 주차 계산기에서 현재 허용 단계를 확인하시고, 초기에는 주치의 지침에 따라 동작 2-3 같은 수동 범위 운동만 안전하게 시행하세요."
      },
      {
        "q": "Q. 팔을 옆이나 위로 올릴 때 어깨 앞쪽이 찝히는 느낌이 납니다.",
        "a": "충돌 증후군에 해당하는 노란불·빨간불 신호입니다. 팔을 올리는 높이를 통증이 없는 각도까지만 줄이고, 동작 1·5·9처럼 날개뼈 후인·하강과 전거근 활성화부터 먼저 다지는 편이 안전합니다."
      }
    ],
    "exercises": [
      {
        "id": "shoulder-01",
        "order": 1,
        "title": "견갑골 기본 움직임 인지",
        "subtitle": "견갑골 움직임을 알아두면 웨이트 트레이닝 및 스트레칭의 반은 이해할 수 있습니다.",
        "stage": "1단계 · 이완·가동성",
        "isCore": true,
        "image": "/images/rehab-routine/shoulder/shoulder-01.webp",
        "imageWidth": 633,
        "imageHeight": 775,
        "imageAlt": "어깨 재활 동작 1. 견갑골 기본 움직임 인지 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "방향별 5회씩 천천히 반복",
        "setup": [
          "거울 앞에 바르게 서거나 의자에 앉아 양 어깨의 높이를 맞춥니다."
        ],
        "execution": [
          "날개뼈를 ①위로 으쓱 올리기(거상) ②아래로 쑥 끌어내리기(하강) ③등 뒤로 모으기(후인) ④앞으로 넓게 벌리기(전인)를 차례대로 수행하며 날개뼈의 독립적 움직임을 인지합니다."
        ],
        "breathingTempo": [
          "각 움직임마다 숨을 내쉬며 3초간 멈추고 제자리로 돌아옵니다.",
          "권장 횟수: 방향별 5회씩 천천히 반복."
        ],
        "trafficLight": {
          "green": "날개뼈가 등판 위를 매끄럽게 미끄러지는 느낌",
          "yellow": "특정 방향에서 뚝뚝 소리가 나거나 뻐근함",
          "yellowAction": "움직임 범위를 절반으로 줄일 것",
          "red": "어깨 관절 내부의 날카로운 찌릿함 (즉시 중단)"
        },
        "commonMistakes": [
          "팔이나 허리를 비틀지 마십시오. 오직 등 뒤 날개뼈만 독립적으로 움직 여야 합니다."
        ]
      },
      {
        "id": "shoulder-02",
        "order": 2,
        "title": "오십견 기본재활 1",
        "subtitle": "수술 후 및 오십견 어깨 관절 범위 확보를 위한 기본 수동 재활 1",
        "stage": "1단계 · 이완·가동성",
        "isCore": false,
        "image": "/images/rehab-routine/shoulder/shoulder-02.webp",
        "imageWidth": 655,
        "imageHeight": 911,
        "imageAlt": "어깨 재활 동작 2. 오십견 기본재활 1 일러스트",
        "holdSeconds": 10,
        "holdLabel": "10초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "동작당 5-10회, 하루 2-3세트",
        "setup": [
          "아프지 않은 반대쪽 팔이나 수건·문틀을 이용해 아픈 어깨의 힘을 완전히 뺍니다.",
          "부드럽고, 천천히, 약간 아픈 정도까지만, 수동적이고 규칙적으로 시행합니다."
        ],
        "execution": [
          "일러스트 순서대로 수건 팔 들기, 바깥 회전, 누워서 양팔 만세·뒤통수 받치기, 문틀 잡고 몸통 돌리기, 팔 교차 스트레칭을 천천히 따라 합니다.",
          "아픈 팔 스스로 힘으로 들지 말고 건강한 팔이 아픈 팔을 움직여 준다고 생각하세요."
        ],
        "breathingTempo": [
          "각 스트레칭 끝 지점에서 숨을 편안히 내쉬며 10초간 유지합니다.",
          "권장 횟수: 동작당 5-10회, 하루 2-3세트."
        ],
        "trafficLight": {
          "green": "어깨 관절 주변이 뻐근하게 기분 좋게 늘어나는 느낌",
          "yellow": "뻐근함을 넘어 어깨가 움찔하며 힘이 들어감",
          "yellowAction": "당기는 각도를 5-10도 줄여 힘을 완전히 뺀 상태에서 천천히 유지하세요.",
          "red": "관절 깊숙이 찌릿하거나 찢어지는 날카로운 통증 또는 운동 후 2시간 이상 지속되는 통증"
        },
        "commonMistakes": [
          "아픈 팔에 힘을 주어 스스로 들어 올리지 마세요.",
          "반동을 주며 강하게 꺾지 않도록 주의합니다."
        ]
      },
      {
        "id": "shoulder-03",
        "order": 3,
        "title": "오십견 기본재활 2",
        "subtitle": "수술 후 및 오십견 어깨 관절 범위 확보를 위한 기본 수동 재활 2",
        "stage": "1단계 · 이완·가동성",
        "isCore": false,
        "image": "/images/rehab-routine/shoulder/shoulder-03.webp",
        "imageWidth": 655,
        "imageHeight": 911,
        "imageAlt": "어깨 재활 동작 3. 오십견 기본재활 2 일러스트",
        "holdSeconds": 10,
        "holdLabel": "10초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "동작당 5-10회, 하루 2-3세트",
        "setup": [
          "누운 자세, 의자에 앉아 테이블에 팔 올린 자세, 선 자세에서 막대나 수건을 준비합니다.",
          "어깨와 목의 긴장을 풀고 호흡을 고르게 유지합니다."
        ],
        "execution": [
          "일러스트 순서대로 팔 교차 스트레칭, 누워서 팔 안쪽 돌리기(슬리퍼 변형), 테이블 위 팔 뻗어 상체 숙이기, 등 뒤 수건 당기기, 누워서 막대 밀어 올리기를 시행합니다.",
          "양쪽을 번갈아 천천히 반복합니다."
        ],
        "breathingTempo": [
          "각 자세의 끝 지점에서 숨을 내쉬며 10초간 부드럽게 유지합니다.",
          "권장 횟수: 동작당 5-10회, 하루 2-3세트."
        ],
        "trafficLight": {
          "green": "굳어 있던 어깨 뒤쪽과 겨드랑이 주변이 부드럽게 열리는 느낌",
          "yellow": "등 뒤로 당길 때 어깨 앞쪽이 묵직하게 찝힘",
          "yellowAction": "당기는 높이를 낮추고 통증이 없는 편안한 각도까지만 유지하세요.",
          "red": "날카로운 찌름 통증이나 팔 저림 증상 발생"
        },
        "commonMistakes": [
          "아픈 쪽 어깨가 귀 쪽으로 으쓱 올라가지 않게 유지하세요.",
          "통증을 참아가며 억지로 끝까지 당기지 않습니다."
        ]
      },
      {
        "id": "shoulder-04",
        "order": 4,
        "title": "거북목·라운드 숄더 탈출 견갑 상방회전",
        "subtitle": "전거근·하부승모근 협응",
        "stage": "1단계 · 이완·가동성",
        "isCore": false,
        "image": "/images/rehab-routine/shoulder/shoulder-04.webp",
        "imageWidth": 640,
        "imageHeight": 905,
        "imageAlt": "어깨 재활 동작 4. 거북목·라운드 숄더 탈출 견갑 상방회전 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "바르게 서서 또는 그림처럼 매트에서 무릎 꿇고 앉아, 턱을 당기고 양손을 깍지 껴서 후두부에 댑니다."
        ],
        "execution": [
          "양 팔꿈치가 닿을 정도로 견갑이 양쪽으로 벌어지게 전인 시키면서, 턱을 가슴에 닿을 정도로 고개를 숙입니다.",
          "견갑을 후인하강 하면서 양 팔꿈치를 크게 뒤로 펼치면서 목을 바로 세 우고 턱을 수평으로 끌어당깁니다."
        ],
        "breathingTempo": [
          "숨을 내쉬며 양 팔꿈치를 붙이면서 숙이고, 3초 유지, 들이마시며 천천히 펼칩니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "등 뒤 날개뼈 안쪽에 기분 좋은 힘이 들어가는 느낌",
          "yellow": "목덜미 승모근이 먼저 긴장됨",
          "yellowAction": "팔 높이를 눈높이까지만 낮출 것",
          "red": "어깨 앞쪽 충돌 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "팔을 올리기 위해 목을 앞으로 내밀거나 등을 꺾지 마십시오.(운동 목표가 견갑임)",
          "견갑을 과하게 후인 고정하지 않도록 주의합니다. (견갑의 전인 후인이 자연스럽게 움직여야 합니다.)"
        ]
      },
      {
        "id": "shoulder-05",
        "order": 5,
        "title": "양팔 벌려 손바닥 뒤집기",
        "subtitle": "견갑골 후인 조절 및 가슴 전면 스트레칭",
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": "/images/rehab-routine/shoulder/shoulder-05.webp",
        "imageWidth": 640,
        "imageHeight": 904,
        "imageAlt": "어깨 재활 동작 5. 양팔 벌려 손바닥 뒤집기 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "바르게 서서 또는 그림처럼 무릎꿇고 앉아, 양팔을 양옆으로 어깨높이 만큼 쭉 뻗습니다."
        ],
        "execution": [
          "양팔을 양쪽으로 최대한 길게 밀어내면서, 한 손은 하늘을 향해, 다른 손은 바닥을 향해 교차로 손바닥을 회전하여 뒤집습니다.",
          "시선은 손바닥이 하늘을 향하는 쪽으로 고개를 돌려 바라봅니다.",
          "손이 회전하면서 견갑이 등판에서 자연스럽게 움직임을 감지합니다."
        ],
        "breathingTempo": [
          "손바닥을 뒤집을 때 숨을 내쉬고, 반대로 회전할 때 들이마십니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "팔 전체와 가슴 앞근육이 비틀어지며 시원하게 펴지는 느낌",
          "yellow": "어깨가 위로 솟아오름",
          "yellowAction": "팔 높이를 어깨보다 살짝 낮출 것",
          "red": "손가락 끝으로 찌릿한 저림 (즉시 중단)"
        },
        "commonMistakes": [
          "팔만 돌리지 말고 날개뼈의 회전이 손끝까지 전달되도록 집중하십시오.",
          "어깨가 으쓱되지 않도록 주의합니다.",
          "고개를 돌릴 때는 목을 앞으로 숙이지 않고 척추를 중심 축으로 축을 기준으로 돌립니다."
        ]
      },
      {
        "id": "shoulder-06",
        "order": 6,
        "title": "오버헤드 팔 올림 견갑골 상방회전 리듬 훈련",
        "subtitle": null,
        "stage": "2단계 · 정렬·조절",
        "isCore": true,
        "image": "/images/rehab-routine/shoulder/shoulder-06.webp",
        "imageWidth": 529,
        "imageHeight": 519,
        "imageAlt": "어깨 재활 동작 6. 오버헤드 팔 올림 견갑골 상방회전 리듬 훈련 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "바르게 서서 또는 그림처럼 앉아서 허리를 중립으로 목까지 바로 세웁니다.",
          "견갑이 전인 되지 않도록 후인하강 상태로 유지하면서 선서 자세를 합니다."
        ],
        "execution": [
          "팔을 머리 위로 천천히 들어 올릴 때, 날개뼈도 함께 자연스럽게 올라가는 리듬을 탑니다. (견갑의 자연스러운 상방회전이 이루어지도록 합니다.)",
          "제자리로 내릴 때도 팔꿈치가 완전히 내려올 때까지 날개뼈를 끝까지 천천히 하강시킵니다.",
          "견갑의 움직임이 좋아지면, 팔꿈치가 더 내려가서 W자 모양을 완성해도 됩니다."
        ],
        "breathingTempo": [
          "3초간 천천히 올리고, 3초간 버티며 내립니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "어깨 관절에 걸림 없이 부드럽게 끝까지 만세가 되는 느낌",
          "yellow": "60-120도 구간에서 뻐근한 걸림 발생",
          "yellowAction": "팔을 약간 대각선 앞 30도 방향으로 올릴 것",
          "red": "찌르는 듯한 날카로운 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "어깨를 '으쓱' 올려서 범위를 억지로 만들지 마십시오.",
          "팔을 올릴 때나 내릴 때 견갑도 자연스럽게 오르내리는 것을 느낍니다.",
          "팔을 더 높이 들기 위해 허리를 과하게 세우지 않도록 주의합니다."
        ]
      },
      {
        "id": "shoulder-07",
        "order": 7,
        "title": "팔꿈치 벌려 가슴 열기",
        "subtitle": "어깨 앞쪽 충돌 방지 공간 확보",
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": "/images/rehab-routine/shoulder/shoulder-07.webp",
        "imageWidth": 638,
        "imageHeight": 361,
        "imageAlt": "어깨 재활 동작 7. 팔꿈치 벌려 가슴 열기 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "네발 기기 자세를 합니다.",
          "한손은 바닥을 밀어내며 지탱합니다.",
          "다른 한손은 머리 뒤나 목 뒤에 가볍게 얹고 팔꿈치를 옆으로 벌립니다."
        ],
        "execution": [
          "흉추를 회전하면서 팔꿈치가 상방으로 뻗듯이 벌려, 바닥 손과 팔꿈치가 최대한 멀어지도록 양옆으로 최대한 활짝 벌려 가슴을 전면으로 개방합니다.",
          "날개뼈가 뒤에서 단단히 모이며 어깨 앞쪽 관절 공간이 넓어지는 것을 인지합니다."
        ],
        "breathingTempo": [
          "들이마시며 가슴을 활짝 열어 5초 유지, 내쉬며 팔꿈치를 제자리로 위 치합니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "가슴 앞 대흉근과 소흉근이 시원하게 늘어나는 감각",
          "yellow": "목에 과도한 힘이 들어감",
          "yellowAction": "손으로 머리를 누르지 말 것",
          "red": "어깨 관절 탈구 불안감이나 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "허리를 뒤로 활처럼 꺾어 보상하지 마십시오. 골반은 고정입니다.",
          "어깨를 억지로 고정하거나 힘으로 비틀지 않도록 주의합니다."
        ]
      },
      {
        "id": "shoulder-08",
        "order": 8,
        "title": "어깨 회전근개 내·외회전 미세 조절",
        "subtitle": "팔꿈치 90도 고정",
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": "/images/rehab-routine/shoulder/shoulder-08.webp",
        "imageWidth": 635,
        "imageHeight": 804,
        "imageAlt": "어깨 재활 동작 8. 어깨 회전근개 내·외회전 미세 조절 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회, 2-3세트",
        "setup": [
          "아픈 쪽 어깨가 아래로 향하도록, 옆으로 눕습니다.",
          "팔꿈치를 90도로 접어 어깨높이까지 올립니다."
        ],
        "execution": [
          "상방으로 세워진 전완부의 손목을 위쪽 손으로 잡고 다리 쪽 바닥으로 당겨 내립니다.",
          "어깨 깊은 곳에 위치한 회전근개 근육들이 정밀하게 늘어나면서 당기는 감각을 찾습니다."
        ],
        "breathingTempo": [
          "내쉬며 아래로 회전해 3초 멈추고, 들이마시며 제자리로 세웁니다.",
          "권장 횟수: 좌우 각 5-10회, 2-3세트."
        ],
        "trafficLight": {
          "green": "어깨 속 깊은 곳이 뻐근해지며 안정감이 생기는 느낌",
          "yellow": "팔꿈치 내측이 바닥에 눌려 찌릿함",
          "yellowAction": "침대에서 시행.",
          "red": "회전근개 파열 부위의 찌릿한 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "큰 힘이나 빠른 속도로 하지 마십시오. 절대 천천히 해야 합니다. 회전근개는 아주 작고 섬세한 근육입니다.",
          "약간 당기고 아플 정도까지 당기고 버팁니다.",
          "손목이 비틀어 지는 것이 아니고 어깨가 회전되도록 주의합니다."
        ]
      },
      {
        "id": "shoulder-09",
        "order": 9,
        "title": "벽 슬라이드 견갑골 컨트롤 (전거근 활성화)",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/shoulder/shoulder-09.webp",
        "imageWidth": 636,
        "imageHeight": 900,
        "imageAlt": "어깨 재활 동작 9. 벽 슬라이드 견갑골 컨트롤 (전거근 활성화) 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "벽을 마주 보고 서서 양 손바닥을 벽에 11자 어깨 넓이로 밀착합니다."
        ],
        "execution": [
          "손바닥으로 벽을 지그시 밀어내며 날개뼈를 벌린 상태에서, 허리를 중 립으로 유지한 채 엉덩이를 뒤로 빼면서 힙힌지로 고관절 굴곡하면서 가슴을 내립니다.",
          "벽을 밀수록 견갑이 위로 돌면서 안정적으로 붙는 감각을 느낍니다.",
          "등이 솟아나면서 견갑이 바깥으로 벌어지는 전인의 감각을 느낍니다.",
          "겨드랑이 아래 전거근이 늘어남을 느낍니다."
        ],
        "breathingTempo": [
          "숨을 내쉬며 가슴을 내리고, 끝 지점에서 3초 유지 후 천천히 내려옵니 다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "겨드랑이 아래와 날개뼈 주변이 뻐근하게 불타는 느낌",
          "yellow": "어깨가 들리며 승모근에 힘이 몰림",
          "yellowAction": "밀어 올리는 높이를 낮출 것",
          "red": "어깨 관절 위쪽의 날카로운 충돌 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "손바닥이 벽에서 떨어지지 않도록 벽을 계속 밀어내는 압력을 유지하십시오.",
          "허리를 꺾어 높이를 만들거나 어깨를 으쓱 올리지 않도록 주의합니다."
        ]
      },
      {
        "id": "shoulder-10",
        "order": 10,
        "title": "아령을 이용하여 어깨 외회전 및 후면 안정화",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/shoulder/shoulder-10.webp",
        "imageWidth": 636,
        "imageHeight": 896,
        "imageAlt": "어깨 재활 동작 10. 아령을 이용하여 어깨 외회전 및 후면 안정화 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "엎드린 자세에서 운동하는 쪽 팔꿈치 아래에 블럭을 댑니다.(선서 자세 위치에서)",
          "아령을 준비합니다."
        ],
        "execution": [
          "선서 자세에서 팔꿈치를 블럭에 고정한 채 아령을 잡고, 위로 들어 올립니다.",
          "견갑은 후인하강 위치를 유지하면서 어깨 후면 회전근개가 단단히 조여 지는 것을 인지합니다."
        ],
        "breathingTempo": [
          "숨을 내쉬며 아령을 들고 3초간 버티고, 들이마시며 제자리로 천천히 돌아옵니다 (신장성 수축).",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "어깨 뒤쪽 근육이 뻐근해지며 자세가 꼿꼿해지는 느낌",
          "yellow": "밴드가 너무 강해 손목이 꺾임",
          "yellowAction": "밴드 강도를 낮출 것",
          "red": "어깨 앞쪽으로 찌릿한 통증 번짐 (즉시 중단)"
        },
        "commonMistakes": [
          "견갑을 최대한 후인하강 상태를 유지합니다.",
          "아령의 무게는 무거울 필요가 없습니다."
        ]
      },
      {
        "id": "shoulder-11",
        "order": 11,
        "title": "탄력 밴드 어깨 외회전 및 후면 안정화",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/shoulder/shoulder-11.webp",
        "imageWidth": 633,
        "imageHeight": 900,
        "imageAlt": "어깨 재활 동작 11. 탄력 밴드 어깨 외회전 및 후면 안정화 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "견갑을 후인하강 상태를 유지합니다.",
          "손바닥을 상방으로 한 후 탄력 밴드를 어깨너비로 쥐고 팔꿈치를 90도로 구부립니다.",
          "팔꿈치를 옆구리에 붙입니다."
        ],
        "execution": [
          "팔꿈치를 옆구리에 붙인 채, 밴드의 저항을 이겨내며 양손을 바깥쪽으로 부드럽게 벌립니다.",
          "견갑 뒤쪽과 어깨 후면 회전근개가 단단히 조여지는 것을 인지합니다."
        ],
        "breathingTempo": [
          "숨을 내쉬며 밴드를 벌려 3초간 버티고, 들이마시며 밴드의 탄성에 끌려가지 않게 3초간 천천히 돌아옵니다 (신장성 수축).",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "어깨 뒤쪽 근육이 뻐근해지며 자세가 꼿꼿해지는 느낌",
          "yellow": "밴드가 너무 강해 손목이 꺾임",
          "yellowAction": "밴드 강도를 낮출 것",
          "red": "어깨 앞쪽으로 찌릿한 통증 번짐 (즉시 중단)"
        },
        "commonMistakes": [
          "밴드가 줄어들 때 손을 확 놓지 마십시오. 버티면서 천천히 돌아오는 것이 진짜 운동입니다.",
          "상박을 최대한 몸통에 붙임을 유지합니다. 어려우면 수건을 끼워 떨어지지 않도록 수건을 겨드랑이로 잡습니다. (벌어지면 삼각근이 개입합니 다.)",
          "견갑을 후인하상 상태로 유지하고, 팔꿈치가 과하게 뒤로 빼지 않습니 다.",
          "어깨를 으쓱하지 않도록 주의합니다."
        ]
      },
      {
        "id": "shoulder-12",
        "order": 12,
        "title": "무릎 앉아 밴드 오버헤드 사이드 전환 운동",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": true,
        "image": null,
        "imageAlt": "어깨 재활 동작 12. 무릎 앉아 밴드 오버헤드 사이드 전환 운동 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회, 2-3세트",
        "setup": [
          "무릎 꿇고 앉아, 견갑을 후인하강 상태를 유지합니다.",
          "팔을 W자 모양을 한 후에 목 뒤로 밴드를 탄력을 유지할 만큼 당깁니 다. 7. [실행 동작]",
          "탄력을 유지하면서 만세를 하고 버팁니다.",
          "다니 W자 자세로 돌아옵니다.",
          "팔을 좌우 옆으로 벌리면서 밴드를 당깁니다.",
          "견갑 뒤쪽과 어깨 후면 회전근개가 단단히 조여지는 것을 인지합니다. 8. [호흡 및 템포]",
          "숨을 내쉬며 팔을 좌우로 벌려 밴드를 3초간 버티고, 들이마시며 밴드의 탄성에 끌려가지 않게 3초간 천천히 W자로 돌아옵니다. (신장성 수축)",
          "숨을 내쉬며 만세 동작을 하면서 밴드를 3초간 버티고, 들이마시며 밴드의 탄성에 끌려가지 않게 3초간 천천히 W자로 돌아옵니다.(신장성 수축)",
          "권장 횟수: 5-10회 반복, 2-3세트. 9. [통증 신호등 자가진단]",
          "초록불: 어깨 뒤쪽 근육이 뻐근해지며 자세가 꼿꼿해지는 느낌.",
          "노란불: 밴드가 너무 강해 자세가 안나오면 밴드 강도를 낮출 것.",
          "빨간불: 어깨 앞쪽으로 찌릿한 통증 번짐 (즉시 중단). 10.[흔한 실수 및 주의사항 (NG)]",
          "밴드가 줄어들 때 힘을 확 놓지 마십시오. 버티면서 천천히 돌아오는 것이 진짜 운동입니다.",
          "견갑을 후인하강 상태로 유지합니다.",
          "어깨를 으쓱하지 않도록 주의합니다."
        ],
        "execution": [
          "일러스트를 참고하여 반동 없이 천천히 동작을 수행합니다."
        ],
        "breathingTempo": [
          "움직일 때 숨을 내쉬고 천천히 돌아오며 들이마십니다. 권장 횟수: 좌우 각 5-10회, 2-3세트."
        ],
        "trafficLight": {
          "green": "목표 근육에 적절한 자극이 들어오고 관절이 편안한 상태",
          "yellow": "관절 주변이 묵직하거나 다른 부위에 힘이 들어감",
          "yellowAction": "움직임 범위나 밴드·무게 강도를 한 단계 낮춰 편안한 범위 안에서만 천천히 수행하세요.",
          "red": "찌릿하거나 날카로운 통증, 걸림, 열감 발생"
        },
        "commonMistakes": [
          "반동을 쓰거나 통증을 참으며 무리하게 범위를 넘기지 마십시오."
        ]
      },
      {
        "id": "shoulder-13",
        "order": 13,
        "title": "반 무릎 지지 밴드 전방밀기 견갑 연동",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/shoulder/shoulder-13.webp",
        "imageWidth": 636,
        "imageHeight": 326,
        "imageAlt": "어깨 재활 동작 13. 반 무릎 지지 밴드 전방밀기 견갑 연동 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회, 2-3세트",
        "setup": [
          "반 무릎 런지 자세를 합니다.",
          "밴드는 앞쪽 기둥에 시선 높이로 묶습니다. 7. [실행 동작] 밴드의 탄력으로 견갑이 전인된 상태로 팔을 뻗어 밴드를 잡습니다. 천천히 밴드를 당기면서 견갑을 후인하강으로 이동 시키면서 선서 자세까지 당깁니다. i. 팔을 밀어낼 때 견갑이 앞으로 움직이며 안정적으로 따라가는 감각 ( 견갑이 전인되는 감각을 느끼기 ) ii. 팔을 머리 뒤쪽까지 당길 때 견갑이 뒤로 움직이며 안정적으로 따라 가는 감각 ( 견갑이 후인되는 감각을 느끼기 ) 8. [호흡 및 템포]",
          "숨을 내쉬며 밴드를 당기고, 3초 유지, 들이마시며 천천히 버티면서 제자리로 갑니다.",
          "권장 횟수: 5-10회 반복, 2-3세트. 9. [통증 신호등 자가진단]",
          "초록불: 등 뒤 날개뼈 안쪽에 기분 좋은 힘이 들어가는 느낌.",
          "노란불: 목덜미 승모근이 먼저 긴장됨 (팔 높이를 눈높이까지만 낮출 것).",
          "빨간불: 어깨 앞쪽 충돌 통증 (즉시 중단). 10.[흔한 실수 및 주의사항 (NG)]",
          "팔만 뻗고 어깨가 뒤에 남지 않도록 주의합니다.",
          "몸통이 흔들리거나 허리가 꺾이며 보상하지 않습니다.",
          "목이 앞으로 빠지지 않도록 당을 당겨 고정합니다."
        ],
        "execution": [
          "일러스트를 참고하여 반동 없이 천천히 동작을 수행합니다."
        ],
        "breathingTempo": [
          "움직일 때 숨을 내쉬고 천천히 돌아오며 들이마십니다. 권장 횟수: 좌우 각 5-10회, 2-3세트."
        ],
        "trafficLight": {
          "green": "목표 근육에 적절한 자극이 들어오고 관절이 편안한 상태",
          "yellow": "관절 주변이 묵직하거나 다른 부위에 힘이 들어감",
          "yellowAction": "움직임 범위나 밴드·무게 강도를 한 단계 낮춰 편안한 범위 안에서만 천천히 수행하세요.",
          "red": "찌릿하거나 날카로운 통증, 걸림, 열감 발생"
        },
        "commonMistakes": [
          "반동을 쓰거나 통증을 참으며 무리하게 범위를 넘기지 마십시오."
        ]
      }
    ]
  },
  {
    "slug": "waist",
    "name": "허리 셀프 재활 루틴",
    "shortName": "허리",
    "bookChapter": "7-4. 허리 재활",
    "status": "ready",
    "tagline": "척추 중립 인지부터 베어 포지션·데드버그 코어 안정화까지 10단계",
    "description": "허리 디스크와 만성 요통에서 허리를 꺾지 않고 복압과 심부 코어로 척추를 단단히 지지하는 네발기기, 플랭크, 베어 포지션, 데드버그 10동작 루틴입니다.",
    "estimatedMinutes": 15,
    "thumbnail": "/images/rehab-routine/waist/waist-01.webp",
    "thumbnailWidth": 639,
    "thumbnailHeight": 879,
    "relatedDiagnosisHref": "/diagnosis/waist/",
    "guideTitle": "허리 재활의 핵심은 유연성이 아니라 '흔들리지 않는 버팀'입니다",
    "guideIntro": "허리가 아플 때 허리를 둥글게 말거나 과하게 꺾는 스트레칭만 반복하면 오히려 디스크와 후관절 자극이 심해질 수 있습니다. 척추 중립 정렬을 유지한 상태에서 팔과 다리가 움직여도 허리가 흔들리지 않게 버티는 코어 안정화(데드버그, 베어 포지션, 하프 닐링)가 허리 재활의 핵심입니다.",
    "stagesTable": [
      {
        "stage": "1단계<br/>척추 중립·복압 인지",
        "range": "동작 1-3",
        "goal": "네발기기 굴곡·신전 조절, 싱글 레그 크런치, 플랭크 니 드라이브",
        "mistake": "허리가 바닥으로 처지거나 숨을 참아 얼굴에 힘만 들어가는 실수"
      },
      {
        "stage": "2단계<br/>체중 지지 코어 안정",
        "range": "동작 4-6",
        "goal": "무릎 리프트, 베어 포지션 싱글 암 터치, 보수볼 플랭크 터치",
        "mistake": "한 손을 뗄 때 골반이 좌우로 크게 기울어지는 회전 보상"
      },
      {
        "stage": "3단계<br/>사지 협응·고급 안정",
        "range": "동작 7-10",
        "goal": "덤벨·폼롤러 데드버그, 레그 폴드, 하프 닐링 덤벨 오버헤드",
        "mistake": "팔다리를 뻗을 때 허리가 바닥이나 폼롤러에서 붕 뜨는 자세"
      }
    ],
    "faqs": [
      {
        "q": "Q. 허리 디스크 급성기에도 플랭크나 보수볼 동작을 바로 해도 되나요?",
        "a": "다리 저림이나 엉치 방사통이 있는 급성기에는 무리한 플랭크·덤벨 동작을 피해야 합니다. 동작 1(부드러운 중립 인지)과 동작 7의 맨손 데드버그처럼 허리가 바닥에 지지된 동작부터 초록불 범위에서 시작하세요."
      },
      {
        "q": "Q. 보수볼이나 폼롤러가 없을 때는 어떻게 대체하나요?",
        "a": "보수볼 동작(동작 6)은 일반 바닥 플랭크 터치(동작 5)로 충분히 대체할 수 있고, 폼롤러 데드버그(동작 8-9)는 바닥에 등을 대고 하는 기본 데드버그(동작 7)로 먼저 정확도를 높이세요."
      }
    ],
    "exercises": [
      {
        "id": "waist-01",
        "order": 1,
        "title": "네발기기 척추 굴곡·신전 전환 조절",
        "subtitle": "캣카우 코브라 요추 중립 인지",
        "stage": "1단계 · 이완·가동성",
        "isCore": true,
        "image": "/images/rehab-routine/waist/waist-01.webp",
        "imageWidth": 639,
        "imageHeight": 879,
        "imageAlt": "허리 재활 동작 1. 네발기기 척추 굴곡·신전 전환 조절 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "매트에 어깨 아래 손목, 골반 아래 무릎이 오도록 네발기기 자세를 잡습니다."
        ],
        "execution": [
          "등 말기(Cat): 숨을 내쉬며 배꼽을 척추 쪽으로 당겨 등을 둥글게 말아 올립니다.",
          "등 펴기(Cow): 숨을 들이마시며 꼬리뼈부터 척추를 하나씩 펴내어 부드러운 중립 곡선을 만듭니다.",
          "Cow 동작에서 허벅지 앞부분부터 바닥에 닿기 시작해서 양 손바닥은 바닥을 밀면서 가슴을 정면으로 열고, 턱을 쭉 상방으로 밀어 올립니다."
        ],
        "breathingTempo": [
          "내쉬며 둥글게 5초, 들이마시며 펴서 5초 천천히 전환합니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "척추 마디마디가 부드럽게 풀리며 긴장이 완화되는 느낌",
          "yellow": "허리를 펼 때 아래쪽 요추가 과하게 꺾여 뻐근함",
          "yellowAction": "허리를 바닥으로 푹 꺼뜨리지 말고 수평 중립까지만 펼 것",
          "red": "엉덩이나 다리 쪽으로 찌릿한 신경 저림 발생 (즉시 중단)"
        },
        "commonMistakes": [
          "반동을 주어 허리를 꺾지 마십시오. 어깨를 으쓱이지 말고 손바닥으로 바닥을 밀어내야 합니다.",
          "등이 멀어지는 느낌으로 맙니다.",
          "목부터 배까지 멀어지면서 당기는 느낌을 느낍니다.",
          "어깨를 으쓱이며 상체 힘으로만 지지하지 않도록 주의합니다."
        ]
      },
      {
        "id": "waist-02",
        "order": 2,
        "title": "누운 자세 싱글 레그 크런치",
        "subtitle": null,
        "stage": "1단계 · 이완·가동성",
        "isCore": false,
        "image": "/images/rehab-routine/waist/waist-02.webp",
        "imageWidth": 633,
        "imageHeight": 421,
        "imageAlt": "허리 재활 동작 2. 누운 자세 싱글 레그 크런치 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 교대 총 5-10회, 2-3세트",
        "setup": [
          "매트에 등을 대고 누워 손깍지로 후두부에 위치한 후 무릎을 세웁니다.",
          "허리 뒤에 손바닥 하나가 겨우 들어갈 정도의 '중립 커브'를 만듭니다.",
          "처음에는 허리가 바닥에 닿을 정도로 붙여 골반의 후방경사를 만드는 느낌으로 준비."
        ],
        "execution": [
          "복부에 힘을 주어 허리가 바닥에서 절대 뜨지 않도록 고정한 상태에서, 한쪽 다리를 90도로 들어 올립니다.",
          "허리가 바닥을 지그시 누르는 복압을 유지한 채 반대 다리도 교대로 수 행합니다.",
          "이 동작이 익숙해지면, 한쪽 다리를 90도로 들어 올린 상태 유지하면서 반대쪽 팔꿈치를 올려진 무릎으로 다가갑니다."
        ],
        "breathingTempo": [
          "다리 올릴 때 숨을 내쉬어 복근을 조이며 팔꿈치를 이동하고, 내릴 때 들이마십니다.",
          "권장 횟수: 좌우 교대 총 5-10회, 2-3세트."
        ],
        "trafficLight": {
          "green": "아랫배 속근육에 단단한 긴장감이 들어오고 허리가 안정된 느낌",
          "yellow": "다리를 들 때 허리가 활처럼 휘어 바닥에서 뜸",
          "yellowAction": "다리를 덜 들고 복부에 집중.",
          "red": "요추 부위의 찌르는 디스크 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "골반을 억지로 말아 허리를 바닥에 짓누르지 말고, 복부에 힘을 주어 자연스럽게 고정되는 감각을 찾으십시오. i. 허리가 들뜨면 안됩니다. 전방경사 금지 ii. 일부러 후방경사하는 느낌이 아닌, 복부에 힘을 주면 그 만큼 골반이 딸려가는 감각을 느낍니다.",
          "팔꿈치를 이동하면서 상체를 들 때, 허리를 비틀어 올라오는 보상은 주의합니다.",
          "들린 다리를 과하게 흔들며 반동을 쓰지 않도록 주의합니다."
        ]
      },
      {
        "id": "waist-03",
        "order": 3,
        "title": "플랭크 니 드라이브",
        "subtitle": null,
        "stage": "1단계 · 이완·가동성",
        "isCore": false,
        "image": "/images/rehab-routine/waist/waist-03.webp",
        "imageWidth": 639,
        "imageHeight": 621,
        "imageAlt": "허리 재활 동작 3. 플랭크 니 드라이브 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "푸시업 자세를 합니다.(플랭크) 머리와 등 허리 및 엉덩이에서 뒤꿈치까지 일직선이 되도록 노력합니다."
        ],
        "execution": [
          "허리가 흔들리거나 처지지 않도록 복압을 단단히 유지한 상태에서, 한 쪽 무릎을 가슴 쪽으로 천천히 당겨옵니다.",
          "지지하는 팔과 다리로 바닥을 지탱하며 몸통의 회전을 억제합니다."
        ],
        "breathingTempo": [
          "무릎을 당길 때 숨을 내쉬고(3초), 제자리로 돌아올 때 들이마십니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "복부 중심 코어가 흔들림 없이 몸을 단단히 잡아주는 느낌",
          "yellow": "무릎을 당길 때 골반이 한쪽으로 크게 기우뚱함",
          "yellowAction": "당기는 범위를 절반으로 축소.",
          "red": "허리 관절의 찝힘 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "지지하는 발뒤꿈치가 들리거나 상체가 앞으로 쏠리지 않도록 주의하십시오.",
          "허리가 과신전 되지 않도록 중립을 유지합니다. (복부에 힘을 주어 유지)"
        ]
      },
      {
        "id": "waist-04",
        "order": 4,
        "title": "네발 기기 후 무릎 리프트",
        "subtitle": null,
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": "/images/rehab-routine/waist/waist-04.webp",
        "imageWidth": 633,
        "imageHeight": 484,
        "imageAlt": "허리 재활 동작 4. 네발 기기 후 무릎 리프트 일러스트",
        "holdSeconds": 4,
        "holdLabel": "3-5초간 천천히 유지",
        "recommendedSets": 3,
        "recommendedReps": "좌우 교대 총 5-10회, 2-3세트",
        "setup": [
          "네발기기 자세에서 척추와 골반을 흔들림 없는 수평으로 맞춥니다.",
          "손바닥은 바닥을 지지하면서 밀어내는 느낌으로 상체를 유지합니다.",
          "복부에 힘을 주어 골반을 지지합니다."
        ],
        "execution": [
          "몸통 위에 물컵을 올려놓았다고 상상하며, 컵이 쏟아지지 않도록 척추 중립을 유지합니다.",
          "손바닥으로 버티면서 양 무릎을 바닥에서 2cm 들어올립니다."
        ],
        "breathingTempo": [
          "팔다리를 뻗으며 숨을 내쉬고 끝 지점에서 3-5초 버틴 후, 들이마시며 돌아옵니다.",
          "권장 횟수: 좌우 교대 총 5-10회, 2-3세트."
        ],
        "trafficLight": {
          "green": "엉덩이와 등 코어 근육이 팽팽하게 지지하는 느낌",
          "yellow": "다리를 너무 높이 들어 허리가 아래로 꺾임",
          "yellowAction": "무릎을 띄우는 높이를 줄이기.",
          "red": "허리 통증이나 다리 저림 (즉시 중단)"
        },
        "commonMistakes": [
          "무릎을 높이 드는 운동이 아닙니다! 몸통의 흔들림을 막고 유지하는 것이 핵심입니다.",
          "무릎을 띄울 때 허리가 말리거나 꺾이는 보상을 주의합니다. (중립 유지)",
          "어깨에 힘을 과하게 실어 상체만으로 버티지 않도록 주의합니다."
        ]
      },
      {
        "id": "waist-05",
        "order": 5,
        "title": "베어 포지션 싱글 암 터치",
        "subtitle": null,
        "stage": "2단계 · 정렬·조절",
        "isCore": true,
        "image": "/images/rehab-routine/waist/waist-05.webp",
        "imageWidth": 633,
        "imageHeight": 542,
        "imageAlt": "허리 재활 동작 5. 베어 포지션 싱글 암 터치 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "매트에 어깨 아래 손목, 골반 아래 무릎이 오도록 네발기기 자세를 잡습니다.",
          "네발기기 자세에서 척추와 골반을 흔들림 없는 수평으로 맞춥니다."
        ],
        "execution": [
          "네발기기 무릎 리프트 자세를 합니다. (동작 4.)",
          "몸통이 흔들리지 않도록 유지하면서 한쪽 손으로 반대쪽 어깨를 터치합니다."
        ],
        "breathingTempo": [
          "내쉬며 반대쪽 어깨 터치 3초, 들이마시며 제자리로 3초 천천히 전환합니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "엉덩이와 등 코어 근육이 팽팽하게 지지하는 느낌",
          "yellow": "다리를 너무 높이 들어 허리가 아래로 꺾임",
          "yellowAction": "동작 4부터 다시 하기.",
          "red": "허리 통증이나 다리 저림 또는 어깨 통증 시 (즉시 중단)"
        },
        "commonMistakes": [
          "반동을 주어 허리를 꺾지 마십시오. 어깨를 으쓱이지 말고 손바닥으로 바닥을 밀어내야 합니다.(항신전)",
          "손을 바닥에서 떼는 순간 몸통이나 골반이 좌우로 흔들리는 보상 금지. (항회전)",
          "어깨로만 버티지 말고, 복부와 옆구리에 긴장 유지"
        ]
      },
      {
        "id": "waist-06",
        "order": 6,
        "title": "보수볼 싱글 암 플랭크 터치",
        "subtitle": null,
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": "/images/rehab-routine/waist/waist-06.webp",
        "imageWidth": 635,
        "imageHeight": 529,
        "imageAlt": "허리 재활 동작 6. 보수볼 싱글 암 플랭크 터치 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "5-10회 반복, 2-3세트",
        "setup": [
          "보수볼 위에 양손을 짚고, 푸시업 자세를 합니다.(플랭크)",
          "머리와 등 허리 및 엉덩이에서 뒷꿈치까지 일직선이 되도록 노력합니 다.",
          "흔들림이 많으면 발을 벌려 안정성을 높입니다."
        ],
        "execution": [
          "보수볼의 흔들림을 충분히 버티면서 안정화를 기다립니다.",
          "몸통이 흔들리지 않도록 유지하면서, 천천히 한쪽 손으로 반대쪽 어깨를 터치합니다."
        ],
        "breathingTempo": [
          "내쉬며 반대쪽 어깨 터치 3초, 들이마시며 제자리로 3초 천천히 전환합니다.",
          "권장 횟수: 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "엉덩이와 등 코어 근육이 팽팽하게 지지하는 느낌",
          "yellow": "흔들림으로 동작을 유지할 수 없음",
          "yellowAction": "동작 4부터 다시 하기.",
          "red": "허리 통증이나 다리 저림 또는 어깨 통증 시 (즉시 중단)"
        },
        "commonMistakes": [
          "손을 떼는 순간 골반이 회전하거나 허리가 꺾이지 않도록 주의합니다. (항회전, 항신전)",
          "보수볼 흔들림을 어깨, 팔 힘으로만 억제하지 않도록 주의합니다.",
          "흔들림이 너무 심하면, 다리 벌림의 폭을 넓혀 넘어지지 않도록 주의합니다."
        ]
      },
      {
        "id": "waist-07",
        "order": 7,
        "title": "덤벨 오버헤드 데드버그 자세",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/waist/waist-07.webp",
        "imageWidth": 636,
        "imageHeight": 457,
        "imageAlt": "허리 재활 동작 7. 덤벨 오버헤드 데드버그 자세 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 교대 총 5-10회, 2-3세트",
        "setup": [
          "매트에 등을 대고 누워 무릎을 90도 세웁니다.",
          "양팔을 앞으로 나란히 자세( 천장을 향해 뻣습니다.)",
          "허리 뒤에 손바닥 하나가 겨우 들어갈 정도의 '중립 커브'를 만듭니다.",
          "처음에는 허리가 바닥에 닿을 정도로 붙여 골반의 후방경사를 만드는 느낌으로 준비.",
          "양 다리를 들어올려 무릎을 90도로 구부립니다."
        ],
        "execution": [
          "한쪽 팔과 반대쪽 다리를 바닥쪽으로 뻗고 2-3초 유지후 제자리로 돌아옵니다.",
          "복부에 힘을 주어 허리가 바닥에서 절대 뜨지 않도록 유지합니다.",
          "허리가 바닥을 지그시 누르는 복압을 유지하면서 반대 부위도 교대로 수행합니다.",
          "상지, 하지 교차 움직임 속에서 체간 분리 컨트롤 감각을 느낍니다."
        ],
        "breathingTempo": [
          "다리를 올릴 때 숨을 내쉬어 복근을 조이고, 내릴 때 들이마십니다.",
          "권장 횟수: 좌우 교대 총 5-10회, 2-3세트."
        ],
        "trafficLight": {
          "green": "아랫배 속근육에 단단한 긴장감이 들어오고 허리가 안정된 느낌",
          "yellow": "다리를 들 때 허리가 활처럼 휘어 바닥에서 뜸",
          "yellowAction": "다리를 덜 들고 복부에 집중.",
          "red": "요추 부위의 찌르는 디스크 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "충분히 익숙해진 후에 아령이나 덤벨 또는 500ml 물통을 사용합니다.",
          "골반을 억지로 말아 허리를 바닥에 짓누르지 말고, 복부에 힘을 주어 자연스럽게 고정되는 감각을 찾으십시오.",
          "덤벨을 밀어 올릴 때 어깨, 팔 힘으로만 버티지 않고 체간을 이용하도록 노력합니다."
        ]
      },
      {
        "id": "waist-08",
        "order": 8,
        "title": "폼롤러 지지 오버헤드 데드버그 자세",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/waist/waist-08.webp",
        "imageWidth": 635,
        "imageHeight": 907,
        "imageAlt": "허리 재활 동작 8. 폼롤러 지지 오버헤드 데드버그 자세 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 교대 총 5-10회, 2-3세트",
        "setup": [
          "동작 7.의 데드버그 자세를 폼롤러 위에서 합니다.",
          "안정성을 위해서 양발은 바닥에 지지합니다."
        ],
        "execution": [
          "한쪽 팔과 반대쪽 다리를 바닥쪽으로 뻗고 2-3초 유지후 제자리로 돌아옵니다.",
          "복부에 힘을 주어 허리가 바닥에서 절대 뜨지 않도록 유지합니다.",
          "허리가 바닥을 지그시 누르는 복압을 유지하면서 반대 부위도 교대로 수행합니다.",
          "상지, 하지 교차 움직임 속에서 체간 분리 컨트롤 감각을 느낍니다."
        ],
        "breathingTempo": [
          "다리를 올릴 때 숨을 내쉬어 복근을 조이고, 내릴 때 들이마십니다.",
          "권장 횟수: 좌우 교대 총 5-10회, 2-3세트."
        ],
        "trafficLight": {
          "green": "아랫배 속근육에 단단한 긴장감이 들어오고 허리가 안정된 느낌",
          "yellow": "다리를 들 때 허리가 활처럼 휘어 바닥에서 뜸",
          "yellowAction": "다리를 덜 들고 복부에 집중.",
          "red": "요추 부위의 찌르는 디스크 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "골반을 억지로 말아 허리를 바닥에 짓누르지 말고, 복부에 힘을 주어 자연스럽게 고정되는 감각을 찾으십시오.",
          "폼롤러로 인한 좌우 흔들림을 버틸려고 노력해야 합니다.",
          "팔을 내릴 때 갈비뼈가 들리며 허리가 꺾이지 않도록 주의합니다."
        ]
      },
      {
        "id": "waist-09",
        "order": 9,
        "title": "폼롤러 레그 폴드",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": true,
        "image": "/images/rehab-routine/waist/waist-09.webp",
        "imageWidth": 639,
        "imageHeight": 892,
        "imageAlt": "허리 재활 동작 9. 폼롤러 레그 폴드 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 교대 총 5-10회, 2-3세트",
        "setup": [
          "매트에 등을 대고 누워 무릎을 세웁니다.",
          "폼롤러를 엉덩이 상부에 가로로 두고 팔은 앞으로 나란히 합니다.",
          "허리 중립커브를 유지하면서 복부에 힘을 주어 양 다리를 들어올려 무릎을 90도 구부립니다."
        ],
        "execution": [
          "복부에 힘을 주어 허리 중립 커브를 유지하면서 양쪽 다리를 내립니다."
        ],
        "breathingTempo": [
          "다리를 올릴 때 숨을 내쉬어 복근을 조이고, 내릴 때 들이마십니다.",
          "권장 횟수: 좌우 교대 총 5-10회, 2-3세트."
        ],
        "trafficLight": {
          "green": "아랫배 속근육에 단단한 긴장감이 들어오고 허리가 안정된 느낌",
          "yellow": "다리를 들 때 허리가 활처럼 휘어 바닥에서 뜸",
          "yellowAction": "다리를 덜 들고 복부에 집중.",
          "red": "요추 부위의 찌르는 디스크 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "허리가 말리거나 과신전 되지 않도록 허리 중립 자세를 유지합니다.",
          "다리를 내릴 때 허리가 뜨거나 과하게 말리지 않도록 주의합니다.",
          "폼롤러 압박에 의존하여 하체 만으로 버티지 않도록 주의합니다."
        ]
      },
      {
        "id": "waist-10",
        "order": 10,
        "title": "하프 닐링 덤벨 오버헤드",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/waist/waist-10.webp",
        "imageWidth": 636,
        "imageHeight": 910,
        "imageAlt": "허리 재활 동작 10. 하프 닐링 덤벨 오버헤드 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회, 2-3세트",
        "setup": [
          "한쪽 다리를 앞으로 내밀어 무릎을 90도로 세운 반 무릎(런지) 자세를 잡습니다.",
          "상체를 바로 세우고 턱을 살짝 잡아당겨 목을 지지한 후 견갑을 후인하 강을 유지합니다."
        ],
        "execution": [
          "앞쪽 다리의 반대쪽 손을 천천히 들면서 천장을 향해 팔을 뻗습니다.",
          "팔을 최대한 높게 뻗을 려고 노력합니다."
        ],
        "breathingTempo": [
          "내쉬며 들어 올리고 들이마시며 팔을 제자리로 내립니다.",
          "권장 횟수: 좌우 각 5-10회, 2-3세트."
        ],
        "trafficLight": {
          "green": "등과 옆구리 갈비뼈가 시원하게 늘어나며 호흡이 깊어지는 느낌",
          "yellow": "골반이 흔들리며 중심을 잃음",
          "yellowAction": "이전 운동으로 돌아가기.",
          "red": "허리 뒤쪽의 찌릿한 찝힘 통증, 어깨 통증 시 (회전 범위를 즉시 축소 또는 중단)"
        },
        "commonMistakes": [
          "허리 중립을 유지해야 하며, 흉추가 회전되지 않도록 주의합니다.",
          "충분히 익숙해진 후에 아령이나 덤벨 또는 500ml 물통을 사용합니다.",
          "덤벨을 밀어 올리면서 반대쪽 팔꿈치는 뒤를 밀어내는 느낌으로 버팁니 다.",
          "덤벨을 들 때 허리를 꺾어 밀어 올리지 않도록 주의합니다.",
          "앞, 뒤 다리 체중 분배가 무너지면서 골반이 돌아가지 않도록 주의합니 다."
        ]
      }
    ]
  },
  {
    "slug": "hip",
    "name": "고관절 셀프 재활 루틴",
    "shortName": "고관절",
    "bookChapter": "7-5. 고관절 재활",
    "status": "ready",
    "tagline": "힙 힌지·90/90 회전 가동성부터 중둔근 안정화·벗 윙크 교정까지 14단계",
    "description": "허리와 무릎 통증을 근본적으로 줄여주는 고관절 힌지 패턴, 내·외회전 가동성, 고관절 CARs, 중둔근 밴드 강화, 스쿼트 벗 윙크 교정까지 14동작을 통증 신호등에 맞춰 따라 합니다.",
    "estimatedMinutes": 20,
    "thumbnail": "/images/rehab-routine/hip/hip-01.webp",
    "thumbnailWidth": 642,
    "thumbnailHeight": 906,
    "relatedDiagnosisHref": "/diagnosis/hip/",
    "guideTitle": "고관절이 부드럽고 튼튼해야 허리와 무릎이 살아납니다",
    "guideIntro": "고관절은 골반과 다리를 잇는 3차원 구상 관절로, 굽힘·폄뿐 아니라 안쪽·바깥쪽 회전이 모두 원활해야 합니다. 고관절이 굳으면 앉았다 일어날 때 허리가 대신 말리고(벗 윙크), 걸을 때 무릎이 안쪽으로 무너집니다. 힙 힌지와 90/90 회전으로 가동성을 먼저 확보한 뒤 중둔근과 굴곡근 근력을 채워야 하체 전체 정렬이 바로 섭니다.",
    "stagesTable": [
      {
        "stage": "1단계<br/>힌지·회전 가동성",
        "range": "동작 1-6",
        "goal": "힙 힌지 인지, 니 드롭 릴리즈, 내·외회전, 90/90 스트레칭·로테이션",
        "mistake": "고관절 대신 허리를 구부리거나 골반이 뒤로 넘어가는 보상 자세"
      },
      {
        "stage": "2단계<br/>능동 조절·밴드 강화",
        "range": "동작 7-11",
        "goal": "고관절 CARs, 런지 리치, 밴드 힙 플렉션·어브덕션, 사이드 스텝",
        "mistake": "허리가 꺾이거나 반동으로 다리를 높이 차 올리는 동작"
      },
      {
        "stage": "3단계<br/>단측 균형·스쿼트 교정",
        "range": "동작 12-14",
        "goal": "싱글 레그 힙 힌지 로테이션, 폼롤러 오버 스텝, 스쿼트 벗 윙크 점검",
        "mistake": "지지 무릎이 안쪽으로 쏠리거나 하강 말기에 꼬리뼈가 말리는 실수"
      }
    ],
    "faqs": [
      {
        "q": "Q. 90/90 자세로 바닥에 앉기만 해도 고관절 앞쪽이 찝히고 불편합니다.",
        "a": "고관절 회전 가동성이 부족한 초기 단계에서 흔히 나타나는 노란불 신호입니다. 엉덩이 아래에 접은 방석이나 요가 블록을 깔아 골반 높이를 조금 올리면 훨씬 편안하게 시작할 수 있습니다."
      },
      {
        "q": "Q. 동작 14(스쿼트 벗 윙크)는 어떻게 활용하면 되나요?",
        "a": "거울 옆모습을 보며 스쿼트를 내려갈 때 엉덩이 꼬리뼈가 안으로 말리기 시작하는 깊이를 체크하고, 말리기 직전까지만 앉는 연습과 함께 동작 1-6의 고관절 가동성 루틴을 병행하세요."
      }
    ],
    "exercises": [
      {
        "id": "hip-01",
        "order": 1,
        "title": "고관절 힌지(Hip Hinge) 패턴 인지 훈련",
        "subtitle": null,
        "stage": "1단계 · 이완·가동성",
        "isCore": true,
        "image": "/images/rehab-routine/hip/hip-01.webp",
        "imageWidth": 642,
        "imageHeight": 906,
        "imageAlt": "고관절 재활 동작 1. 고관절 힌지(Hip Hinge) 패턴 인지 훈련 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "긴 막대기(봉)를 등 뒤에 대고, 뒤통수·등·꼬리뼈 3개 지점이 막대에 닿도록 손으로 잡습니다."
        ],
        "execution": [
          "무릎은 아주 살짝만 구부린 채, 문을 엉덩이로 닫는다는 느낌으로 엉덩 이를 뒤쪽 벽으로 깊게 밀어냅니다.",
          "막대 3개 지점이 떨어지지 않으면서 허벅지 뒤쪽 햄스트링이 팽팽하게 당겨지는 것을 확인합니다."
        ],
        "breathingTempo": [
          "엉덩이를 뒤로 밀며 숨을 들이마시고, 발바닥으로 바닥을 밀며 제자리로 올 때 내쉽니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "허벅지 뒤와 엉덩이에 강한 텐션이 걸리고 허리는 아무 느낌이 없는 상태",
          "yellow": "막대가 등이나 꼬리뼈에서 떨어짐",
          "yellowAction": "허리가 말리고 있다는 신호, 숙이는 각도를 줄일 것",
          "red": "허리 디스크 쪽 압박감 (즉시 중단)"
        },
        "commonMistakes": [
          "이것은 스쿼트(무릎 굽히기)가 아닙니다! 무릎은 최소화하고 고관절을 뒤로 접는 동작입니다."
        ]
      },
      {
        "id": "hip-02",
        "order": 2,
        "title": "수파인 니 드롭 로테이션 릴리즈",
        "subtitle": null,
        "stage": "1단계 · 이완·가동성",
        "isCore": false,
        "image": "/images/rehab-routine/hip/hip-02.webp",
        "imageWidth": 839,
        "imageHeight": 844,
        "imageAlt": "고관절 재활 동작 2. 수파인 니 드롭 로테이션 릴리즈 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회, 2-3세트",
        "setup": [
          "매트에 등을 대고 누워 무릎을 세웁니다.",
          "양손은 편하게 골반 옆에 내려 놓습니다."
        ],
        "execution": [
          "세워진 양 무릎을 한쪽 바닥으로 고관절을 회전하면서 내립니다.",
          "허리가 같이 돌아가지 않도록 지지하면서 시행합니다.",
          "양손으로 바닥을 지지하면서 몸통이 흔들리지 않도록 버팁니다."
        ],
        "breathingTempo": [
          "숨을 길게 내쉬며 무릎을 바닥으로 내리고, 들이 마시면서 제자리로 옵니다.",
          "권장 횟수: 좌우 각 5-10회, 2-3세트."
        ],
        "trafficLight": {
          "green": "고관절이 부드럽게 회전됨을 느낍니다",
          "yellow": "골반과 허리가 들썩거리면서 통증",
          "yellowAction": "회전 정도를 줄이기.",
          "red": "허리 및 사타구니와 무릎 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "무릎을 바닥으로 강제로 누르지 않도록 주의합니다.",
          "허리가 비틀리면서 회전 범위를 만들지 않도록 주의합니다.",
          "허리와 골반을 고정하고, 고관절의 회전 가동성에 집중해야 합니다."
        ]
      },
      {
        "id": "hip-03",
        "order": 3,
        "title": "사이드 라잉 고관절 외회전",
        "subtitle": null,
        "stage": "1단계 · 이완·가동성",
        "isCore": false,
        "image": "/images/rehab-routine/hip/hip-03.webp",
        "imageWidth": 838,
        "imageHeight": 775,
        "imageAlt": "고관절 재활 동작 3. 사이드 라잉 고관절 외회전 일러스트",
        "holdSeconds": 2,
        "holdLabel": "2초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회, 2-3세트",
        "setup": [
          "옆으로 누워 바닥 쪽 팔로 머리를 지지합니다.",
          "상방에 있는 다리는 쭉 펴고 옆으로 누워있는 자세를 유지합니다.",
          "바닥에 있는 다리는 고관절 90도, 무릎 90도 구부립니다."
        ],
        "execution": [
          "바닥에 구부러진 허벅지는 바닥에 닿은 상태로 발을 들어 올립니다.(외회전)",
          "발을 내릴 때 바닥을 살짝 터치한 후 바로 들어올립니다.",
          "엉덩이와 허벅지 내측에 단단한 수축이 걸리는 것을 인지합니다."
        ],
        "breathingTempo": [
          "발을 들면서 숨을 내쉬고 끝에서 2초 멈춤, 내리며 들이마십니다.",
          "권장 횟수: 좌우 각 5-10회, 2-3세트."
        ],
        "trafficLight": {
          "green": "엉덩이 옆쪽 주사 맞는 부위에 뻐근한 근육통 발생",
          "yellow": "골반이 뒤로 넘어가며 무릎이 열림",
          "yellowAction": "벌리는 각도를 30도로 줄이고 골반 고정.",
          "red": "고관절 앞쪽 사타구니 찝힘 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "골반을 뒤로 말리지 않도록 주의합니다.",
          "상방에 있는 다리가 버티기 어려우면, 상방 무릎을 세워 발바닥으로 버팁니다."
        ]
      },
      {
        "id": "hip-04",
        "order": 4,
        "title": "사이드 라잉 고관절 내회전",
        "subtitle": null,
        "stage": "1단계 · 이완·가동성",
        "isCore": false,
        "image": "/images/rehab-routine/hip/hip-04.webp",
        "imageWidth": 839,
        "imageHeight": 885,
        "imageAlt": "고관절 재활 동작 4. 사이드 라잉 고관절 내회전 일러스트",
        "holdSeconds": 2,
        "holdLabel": "2초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회, 2-3세트",
        "setup": [
          "옆으로 누워 바닥 쪽 팔로 머리를 지지합니다.",
          "바닥에 있는 다리는 쭉 펴고 옆으로 누워있는 자세를 유지합니다.",
          "상방에 있는 다리는 고관절 90도, 무릎 90도 구부립니다.",
          "상방의 구부러진 무릎의 아래에 블럭으로 높이를 맞춥니다(고관절 높이로)."
        ],
        "execution": [
          "무릎을 블럭에 위치하고 고정한 상태에서 발을 위로 들어 올립니다. (내회전)",
          "최대한 높게 들려고 합니다.",
          "내릴 때는 바닥에 수평선까지 내렸다가 다시 올립니다."
        ],
        "breathingTempo": [
          "발을 들면서 숨을 내쉬고 끝에서 2초 멈춤, 내리며 들이마십니다.",
          "권장 횟수: 좌우 각 5-10회, 2-3세트."
        ],
        "trafficLight": {
          "green": "엉덩이 옆쪽 주사 맞는 부위에 뻐근한 근육통 발생",
          "yellow": "골반이 뒤로 넘어가며 무릎이 열림",
          "yellowAction": "벌리는 각도를 30도로 줄이고 골반 고정.",
          "red": "고관절 앞쪽 사타구니 찝힘 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "골반을 뒤로 말리지 않도록 주의합니다.",
          "다리 높이를 반동이나 요추 움직임으로 만들지 않기."
        ]
      },
      {
        "id": "hip-05",
        "order": 5,
        "title": "90/90 린즈 스트레칭 ( 90/90 Leans Stretch)",
        "subtitle": null,
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": "/images/rehab-routine/hip/hip-05.webp",
        "imageWidth": 835,
        "imageHeight": 879,
        "imageAlt": "고관절 재활 동작 5. 90/90 린즈 스트레칭 ( 90/90 Leans Stretch) 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "매트에 앉아 앞다리는 밖으로 90도, 뒷다리는 안으로 90도가 되도록 바 닥에 접어 둡니다 (90/90 자세)."
        ],
        "execution": [
          "척추를 곧게 세운 상태에서, 앞쪽 다리의 고관절을 축으로 상체를 가슴부터 앞으로 지그시 기울입니다.",
          "앞다리 엉덩이 외회전근과 뒷다리 고관절 내회전 가동성을 동시에 확보합니다."
        ],
        "breathingTempo": [
          "상체를 숙이며 숨을 길게 내쉬어 5초 유지 후 올라옵니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "엉덩이 관절낭 전체가 시원하게 스트레칭되는 묵직한 감각",
          "yellow": "엉덩이가 바닥에서 너무 많이 뜸",
          "yellowAction": "손으로 바닥을 짚어 체중 분산.",
          "red": "무릎 안쪽 인대의 비틀림 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "등을 둥글게 말아 숙이지 말고, 허리를 꼿꼿이 세운 상태에서 고관절 접힘으로 숙여야 합니다. (허리는 중립을 유지하면서 힙힌지를 만들어 냅니 다.)",
          "무릎이 바닥에서 들리지 않도록 주의합니다."
        ]
      },
      {
        "id": "hip-06",
        "order": 6,
        "title": "시티드 90/90 힙 로테이션",
        "subtitle": null,
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": "/images/rehab-routine/hip/hip-06.webp",
        "imageWidth": 839,
        "imageHeight": 747,
        "imageAlt": "고관절 재활 동작 6. 시티드 90/90 힙 로테이션 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "매트에 앉아 앞다리는 밖으로 90도, 뒷다리는 안으로 90도가 되도록 바 닥에 접어 둡니다 (90/90 자세)."
        ],
        "execution": [
          "척추를 곧게 세운 상태에서, 발을 축으로, 외회전 된 다리는 내회전을, 내회전 된 다리는 외회전하면서 몸통을 회전합니다.",
          "앞다리 엉덩이 외회전근과 뒷다리 고관절 내회전 가동성을 동시에 확보합니다."
        ],
        "breathingTempo": [
          "상체를 숙이며 숨을 길게 내쉬어 5초 유지 후 올라옵니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "엉덩이 관절낭 전체가 시원하게 스트레칭되는 묵직한 감각",
          "yellow": "엉덩이가 바닥에서 너무 많이 뜸",
          "yellowAction": "손으로 바닥을 짚어 체중 분산.",
          "red": "무릎 안쪽 인대의 비틀림 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "허리를 회전하면서 대신 하지 않도록 주의합니다.",
          "무릎이 들리면서 반동을 사용하지 않습니다."
        ]
      },
      {
        "id": "hip-07",
        "order": 7,
        "title": "네발기기 자세 고관절 CARs",
        "subtitle": "Controlled Articular Rotations",
        "stage": "2단계 · 정렬·조절",
        "isCore": true,
        "image": "/images/rehab-routine/hip/hip-07.webp",
        "imageWidth": 631,
        "imageHeight": 860,
        "imageAlt": "고관절 재활 동작 7. 네발기기 자세 고관절 CARs 일러스트",
        "holdSeconds": 2,
        "holdLabel": "2초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회, 3세트",
        "setup": [
          "네발기기 자세에서 양손과 무릎으로 바닥을 단단히 지지합니다."
        ],
        "execution": [
          "한쪽 무릎을 90도로 접은 상태를 유지하며, 무릎을 바깥쪽으로 외전한 후, 발바닥으로 천장을 밀어 올리듯 다리를 펴면서 뒤쪽 위로 들어 올립니다.",
          "허리가 꺾이지 않는 범위 내에서 대둔근의 강력한 수축을 인지합니다."
        ],
        "breathingTempo": [
          "발바닥을 올리며 숨을 내쉬고 2초 정지, 내리며 들이마십니다.",
          "권장 횟수: 좌우 각 5-10회, 3세트."
        ],
        "trafficLight": {
          "green": "엉덩이 아래쪽과 중앙이 쥐어짜 지듯 단단해지는 느낌",
          "yellow": "다리를 올릴 때 허리가 아래로 푹 꺼짐",
          "yellowAction": "높이를 낮추고 복압 유지.",
          "red": "요추 부위의 찌릿한 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "골반이 한쪽으로 비틀려 열리지 않도록 양 골반 뼈가 항상 바닥을 수평으로 바라보게 하십시오.",
          "허리 과신전, 골반 회전 금지 ( 뒤틀리지 않고 견형을 잡을려고 유지해야 함)",
          "가동범위 확보보다 느린 컨트롤이 우선입니다."
        ]
      },
      {
        "id": "hip-08",
        "order": 8,
        "title": "런지 사이드 밴드 리치",
        "subtitle": "월드 그레이티스트 스트레칭 변형",
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": "/images/rehab-routine/hip/hip-08.webp",
        "imageWidth": 637,
        "imageHeight": 856,
        "imageAlt": "고관절 재활 동작 8. 런지 사이드 밴드 리치 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "양손은 어깨 넓이로 바닥을 지지하면서 깊은 런지 자세를 합니다.",
          "앞쪽 발은 손의 외측에 위치합니다."
        ],
        "execution": [
          "바닥을 짚은 팔로 지면을 강하게 밀어내며, 반대쪽 팔을 천장을 향해 수 직으로 곧게 뻗어 가슴과 흉추를 활짝 엽니다.",
          "시선은 천장으로 뻗은 손끝을 자연스럽게 따라갑니다."
        ],
        "breathingTempo": [
          "가슴을 열 때 숨을 깊게 들이마셔 폐 전체를 확장하고, 손을 바닥으로 내릴 때 길게 내쉽니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "앞쪽 고관절과 등 전체가 대각선으로 시원하게 열리는 감각",
          "yellow": "바닥 짚은 어깨가 으쓱 올라가 목이 묻힘",
          "yellowAction": "바닥을 더 강하게 밀어낼 것",
          "red": "손목 관절의 심한 압박 통증 (주먹을 쥐고 짚거나 의자 높이에서 수행)"
        },
        "commonMistakes": [
          "앞발 무릎이 바깥으로 무너지거나 시선만 억지로 위로 치켜뜨지 마십시오.",
          "골반이 전방으로 과도하게 말리지 않도록 주의합니다.",
          "요추가 꺾이지 않고 옆으로 중립을 유지하면서 길게 늘리도록 합니다."
        ]
      },
      {
        "id": "hip-09",
        "order": 9,
        "title": "고관절 밴드 힙 플렉션",
        "subtitle": null,
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": "/images/rehab-routine/hip/hip-09.webp",
        "imageWidth": 836,
        "imageHeight": 903,
        "imageAlt": "고관절 재활 동작 9. 고관절 밴드 힙 플렉션 일러스트",
        "holdSeconds": 8,
        "holdLabel": "5-10초간 천천히 유지",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "매트에 등을 대고 누워 밴드를 양발에 겁니다.",
          "허리 뒤에 손바닥 하나가 겨우 들어갈 정도의 '중립 커브'를 만듭니다.",
          "처음에는 허리가 바닥에 닿을 정도로 붙여 골반의 후방경사를 만드는 느낌으로 준비."
        ],
        "execution": [
          "한쪽 다리의 무릎을 구부리면서 허벅지를 배쪽으로 끌어 당기고, 이 때 발목을 세워 밴드의 탄력을 버팁니다.",
          "반대쪽 다리는 쭉 펴면서 힘을 주어, 밴드의 탄력 버팁니다.",
          "다리를 제자리로 내릴 때는 밴드의 탄력을 느끼면서 천천히 내립니다."
        ],
        "breathingTempo": [
          "숨을 길게 내쉬며 가슴 쪽으로 당겨 5-10초간 지그시 유지합니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "허벅지 깊은 속살에 힘이 들어가고, 사타구니 내부가 단단해지는 감각",
          "yellow": "쥐가 나는 느낌이나 뭉쳐서 안풀리는 감각",
          "yellowAction": "약한 밴드를 이용.",
          "red": "접힌 쪽 무릎이나 고관절 안쪽의 비틀림 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "허리가 바닥에서 둥글게 말려 올라오지 않도록 꼬리뼈는 바닥 쪽으로 지그시 눌러 두십시오. (척추 중립 유지하기)",
          "무릎을 당길 때 반동을 이용하지 않도록 주의합니다.",
          "턱을 당기며 고개가 살짝 들면 더 자극이 됩니다."
        ]
      },
      {
        "id": "hip-10",
        "order": 10,
        "title": "사이드 라잉 밴드 힙 어브덕션",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/hip/hip-10.webp",
        "imageWidth": 839,
        "imageHeight": 745,
        "imageAlt": "고관절 재활 동작 10. 사이드 라잉 밴드 힙 어브덕션 일러스트",
        "holdSeconds": 8,
        "holdLabel": "5-10초간 천천히 유지",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "옆으로 누워 바닥 쪽 팔로 머리를 지지합니다.",
          "밴드를 양쪽 무릎 슬개골 직상방에 겁니다.",
          "양 다리는 고관절이 살짝 굽힌 상태로 다리를 펴고 옆으로 눕습니다."
        ],
        "execution": [
          "상방 다리를 옆으로 벌리면서 올릴 수 있을만큼 올려서 버팁니다.",
          "반대쪽 다리는 밴드의 탄력에 딸려가지 않도록 바닥을 지지하면서 버팁니다.",
          "다리를 제자리로 내릴 때는 밴드의 탄력을 느끼면서 천천히 내립니다."
        ],
        "breathingTempo": [
          "숨을 길게 내쉬며 다리를 벌려 5-10초간 지그시 유지합니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "허벅지와 엉덩이 깊은 속살에 힘이 들어가는 감각",
          "yellow": "쥐가 나는 느낌이나 뭉쳐서 안풀리는 감각",
          "yellowAction": "약한 밴드를 이용.",
          "red": "허리 통증이나 다리로 찌릿하며 저림 (즉시 중단)"
        },
        "commonMistakes": [
          "다리를 들며 골반이 뒤로 말리지 않도록 버텨야 합니다.",
          "반동없이 천천히 올리고 천천히 내립니다."
        ]
      },
      {
        "id": "hip-11",
        "order": 11,
        "title": "힙힌지 프레스 아웃, 밴드 루프 사이드 스텝",
        "subtitle": "중둔근 측면 안정성",
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/hip/hip-11.webp",
        "imageWidth": 635,
        "imageHeight": 810,
        "imageAlt": "고관절 재활 동작 11. 힙힌지 프레스 아웃, 밴드 루프 사이드 스텝 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "탄력 밴드 링을 무릎 바로 위 허벅지나 발목에 겁니다.",
          "고관절과 무릎을 살짝 구부려 하프 스쿼트 자세를 잡습니다."
        ],
        "execution": [
          "무릎이 안쪽으로 모이지 않게 바깥으로 벌린 텐션을 유지하며, 게처럼 옆으로 한 걸음씩 조심스럽게 이동합니다.",
          "양쪽 엉덩이 측면 중둔근이 불타오르듯 자극되는 것을 느낍니다."
        ],
        "breathingTempo": [
          "이동할 때 자연스럽게 호흡하며, 천천히 통제된 속도로 10걸음 이동 후 반대로 돌아옵니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "엉덩이 양옆이 뻐근하고 타는 듯한 건강한 피로감",
          "yellow": "발만 벌어지고 무릎이 안으로 무너짐",
          "yellowAction": "밴드 장력을 약한 것으로 교체.",
          "red": "무릎 바깥쪽 관절 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "상체가 좌우로 뒤뚱거리지 않도록 상체는 정면을 단단히 고정하십시오.",
          "무릎을 벌리며 허리로 버티지 않도록 주의합니다.",
          "발의 힘으로 벌리는 것이 아니고, 무릎에서 대퇴 라인으로 밀어야 합니 다.",
          "발 아치가 무너지며 과내전 되지 않도록 주의합니다."
        ]
      },
      {
        "id": "hip-12",
        "order": 12,
        "title": "싱글 레그 힙 힌지 로테이션",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/hip/hip-12.webp",
        "imageWidth": 636,
        "imageHeight": 838,
        "imageAlt": "고관절 재활 동작 12. 싱글 레그 힙 힌지 로테이션 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "벽과 바깥쪽 무릎 내측에 폼롤러 위치해 폼롤러가 떨어지지 않도록 지지합니다.",
          "발 위치를 조정하여 무릎이 안쪽으로 무너지지 않고 고관절 무릎 발목이 일자가 되도록 유지합니다.",
          "서 있는 지지 다리는 하프 스쿼트 자세를 잡습니다."
        ],
        "execution": [
          "서 있는 지지 다리에 힘을 주고 폼롤러의 도움으로 균형을 잡고 체중을 버팁니다.",
          "가슴을 벽쪽을 바라보면서 골반을 열면서 고관절을 회전시킵니다.",
          "서 있는 지지측 엉덩이 중둔근에 엄청난 안정화 힘이 실리는 것을 인지합니다."
        ],
        "breathingTempo": [
          "몸을 돌리면서 숨을 내쉬고 3초 버틴 후 들이마시며 내립니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "서 있는 다리의 엉덩이가 단단한 기둥처럼 몸을 지탱하는 느낌",
          "yellow": "상체가 반대쪽으로 크게 기울어짐, 균형잡기 어려움",
          "yellowAction": "상체를 수 직으로 고정할 것, 다른 운동 먼저하기.",
          "red": "고관절 외측의 날카로운 점액낭염 통증, 다리 저림 (즉시 중단)"
        },
        "commonMistakes": [
          "허리가 굽거나 꺾이지 않도록 중립 정렬 유지해야 합니다",
          "골반이 열리며 회전되더라도 무릎이 안쪽으로 무너지지 않도록 주의합니다."
        ]
      },
      {
        "id": "hip-13",
        "order": 13,
        "title": "폼롤러 힙 플렉션 오버 스텝",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": true,
        "image": "/images/rehab-routine/hip/hip-13.webp",
        "imageWidth": 637,
        "imageHeight": 902,
        "imageAlt": "고관절 재활 동작 13. 폼롤러 힙 플렉션 오버 스텝 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "벽과 바깥쪽 무릎 내측에 폼롤러 위치해 폼롤러가 떨어지지 않도록 지지합니다.",
          "발 위치를 조정하여 무릎이 안쪽으로 무너지지 않고 고관절 무릎 발목이 일자가 되도록 유지합니다.",
          "서 있는 지지 다리는 하프 스쿼트 자세를 잡습니다."
        ],
        "execution": [
          "서 있는 지지 다리에 힘을 주고 폼롤러의 도움으로 균형을 잡고 체중을 버팁니다.",
          "안쪽 다리를 들어 올려 폼롤러를 넘어갑니다.",
          "서 있는 지지측 엉덩이 중둔근에 엄청난 안정화 힘이 실리는 것을 인지합니다."
        ],
        "breathingTempo": [
          "다리를 들며 숨을 내쉬고 3초 버틴 후 들이마시며 내립니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "서 있는 다리의 고관절 외측이 단단한 기둥처럼 몸을 지탱하는 느낌",
          "yellow": "상체가 반대쪽으로 크게 기울어짐",
          "yellowAction": "상체를 수직으로 고정할 것",
          "red": "고관절 외측의 날카로운 점액낭염 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "골반이 위로 딸려 올라가지 않도록 양쪽 골반의 수평선을 지키십시오.",
          "상체 반동 없이 천천히 컨트롤 하려고 노력합니다."
        ]
      },
      {
        "id": "hip-14",
        "order": 14,
        "title": "스쿼트 벗 윙크",
        "subtitle": "스쿼트 시 허리가 말리는 '벗 윙크' 원인 2가지 자가 점검",
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/hip/hip-14.webp",
        "imageWidth": 635,
        "imageHeight": 354,
        "imageAlt": "고관절 재활 동작 14. 스쿼트 벗 윙크 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "거울 보며 5-10회 자가 점검, 2세트",
        "setup": [
          "거울 옆모습이 보이도록 서서 양발을 어깨너비로 벌립니다.",
          "맨몸 스쿼트를 천천히 내려가며 허리와 골반(꼬리뼈)의 움직임을 관찰합니다."
        ],
        "execution": [
          "1) 고관절 굴곡 가동성 한계: 허벅지가 충분히 접히지 못해 깊은 위치에서 골반이 뒤로 말리는지 확인합니다.",
          "2) 골반-고관절 분리 조절 실패: 고관절 대신 허리(요추)가 먼저 굽어지며 하강 말기에 골반이 말리는지 확인하고, 말리기 직전 깊이까지만 앉는 연습을 합니다."
        ],
        "breathingTempo": [
          "내려갈 때 들이마시고 올라올 때 내쉬며 허리 중립을 유지합니다.",
          "권장 횟수: 거울 보며 5-10회 자가 점검, 2세트."
        ],
        "trafficLight": {
          "green": "허리 중립이 유지된 채 엉덩이와 허벅지에 고르게 힘이 들어가는 느낌",
          "yellow": "특정 깊이 아래로 내려가면 꼬리뼈가 살짝 말리기 시작함",
          "yellowAction": "골반이 말리기 직전 높이까지만 스쿼트 깊이를 조절하고 동작 1-6 고관절 가동성 루틴을 병행하세요.",
          "red": "스쿼트 하강 시 허리 중앙이나 고관절 앞쪽의 날카로운 통증"
        },
        "commonMistakes": [
          "허리가 말리는 깊이를 무시하고 무거운 중량으로 스쿼트하지 마십시오."
        ]
      }
    ]
  },
  {
    "slug": "knee",
    "name": "무릎 셀프 재활 루틴",
    "shortName": "무릎",
    "bookChapter": "7-6. 무릎 재활",
    "status": "ready",
    "tagline": "가동성 회복부터 경골 회전·햄스트링·협응 강화까지 6단계",
    "description": "무릎 수술 후 초기 회복이나 만성 무릎 통증 관리에서 가장 중요한 가동성, 정강이뼈(경골) 회전 분절, 허벅지 앞뒤 근력 협응을 통증 신호등에 맞춰 안전하게 따라 하는 6동작 루틴입니다.",
    "estimatedMinutes": 12,
    "thumbnail": "/images/rehab-routine/knee/knee-01.webp",
    "thumbnailWidth": 794,
    "thumbnailHeight": 489,
    "relatedDiagnosisHref": "/diagnosis/knee/",
    "guideTitle": "무릎 재활 운동, 왜 이 6단계 순서로 진행해야 할까요?",
    "guideIntro": "무릎이 아프거나 수술을 받은 뒤 가장 흔히 저지르는 실수는 관절이 아직 굳어 있는데 무리하게 스쿼트나 계단 오르기부터 시작하는 것입니다. 무릎을 펴고 구부리는 끝 각도에서는 정강이뼈(경골)가 미세하게 회전해야 연골판과 슬개골 압력이 분산됩니다. 수동·능동 가동성 회복(동작 1-2) 후 경골 회전 분절(동작 3-4)을 거쳐 햄스트링·고관절 협응 근력(동작 5-6)으로 넘어가야 안전합니다.",
    "stagesTable": [
      {
        "stage": "1단계<br/>가동성 회복",
        "range": "동작 1-2",
        "goal": "힐 슬라이드와 폼롤러 굴곡·신전으로 통증 없는 관절 각도 확보",
        "mistake": "뒤꿈치를 바닥에서 들거나 반동으로 다리를 튕기는 동작"
      },
      {
        "stage": "2단계<br/>회전 분절 조절",
        "range": "동작 3-4",
        "goal": "허벅지를 고정한 채 정강이뼈의 미세 회전과 앞허벅지 수축 회복",
        "mistake": "고관절과 허벅지까지 통째로 돌아가거나 끝에서 급하게 비트는 동작"
      },
      {
        "stage": "3단계<br/>근력·협응 강화",
        "range": "동작 5-6",
        "goal": "체중이 실린 상태에서 무릎 뒤쪽 지지력과 양측 협응 안정화",
        "mistake": "상체를 숙여 허리로 버티거나 지지 무릎을 뒤로 잠그는(Back-knee) 자세"
      }
    ],
    "faqs": [
      {
        "q": "Q. 무릎 수술 직후에도 6동작을 전부 따라 해도 되나요?",
        "a": "아니요. 반월상연골판 봉합술이나 십자인대 재건술 직후에는 굽힘 각도와 체중 부하 제한이 있습니다. 먼저 수술 후 재활 주차 계산기에서 현재 허용 단계를 확인하고 주치의 허락 범위 안에서 동작 1부터 천천히 시작하세요."
      },
      {
        "q": "Q. 탄력 밴드나 폼롤러가 집에 없으면 못 하나요?",
        "a": "동작 1은 긴 수건과 미끄러운 양말로 충분하며, 동작 4는 일반 의자만으로 바로 할 수 있습니다. 폼롤러 대신 단단하게 만 목욕 수건을 쓰거나 약한 재활 밴드 하나만 준비하시면 됩니다."
      }
    ],
    "exercises": [
      {
        "id": "knee-01",
        "order": 1,
        "title": "밴드나 수건을 이용한 수동적인 무릎 가동성 운동",
        "subtitle": "수술 후 초기 힐 슬라이드 (수동/능동 굴곡 가동성 인지)",
        "stage": "1단계 · 이완·가동성",
        "isCore": true,
        "image": "/images/rehab-routine/knee/knee-01.webp",
        "imageWidth": 794,
        "imageHeight": 489,
        "imageAlt": "무릎 재활 동작 1. 밴드나 수건을 이용한 수동적인 무릎 가동성 운동 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회, 2-3세트, 하루 2-3회",
        "setup": [
          "매트에 다리를 뻗고 앉거나 편안히 눕습니다.",
          "발바닥 아래에 수건을 깔거나 미끄러운 양말을 신습니다. 발바닥에 탄력 밴드를 걸어도 좋습니다."
        ],
        "execution": [
          "발뒤꿈치가 바닥에서 떨어지지 않게 매트를 쓸면서, 뒤꿈치를 엉덩이 쪽으로 천천히 미끄러뜨리며 무릎을 구부립니다.",
          "수술 초기라면 밴드나 수건을 양손으로 당겨 무릎이 부드럽게 굽혀지도록 수동적으로 보조합니다."
        ],
        "breathingTempo": [
          "뒤꿈치를 당기며 숨을 내쉬고, 가능한 최대 굴곡 각도에서 5초 머문 뒤 들이마시며 천천히 폅니다.",
          "권장 횟수: 좌우 각 5-10회, 2-3세트, 하루 2-3회."
        ],
        "trafficLight": {
          "green": "무릎 앞쪽 수술 흉터 주변이 뻐근하게 팽팽해지는 느낌 (정상 치유 반응)",
          "yellow": "무릎 내부 압력이 차오르는 묵직한 팽만감",
          "yellowAction": "각도를 5도 줄여서 수행.",
          "red": "수술 부위가 찢어지는 듯한 날카로운 비명 통증이나 관절 열감 발생 (즉시 중단)"
        },
        "commonMistakes": [
          "뒤꿈치를 공중으로 들어 올리지 마십시오. 무릎이 안쪽이나 바깥쪽으로 뒤틀리지 않고 정면을 바라보며 일직선으로 슬라이딩해야 합니다.",
          "허리가 과도하게 뜨지 않도록 허리 중립 정열을 유지합니다.",
          "무릎을 급하게 끌어당기지 않고 천천히 합니다."
        ]
      },
      {
        "id": "knee-02",
        "order": 2,
        "title": "폼롤러를 이용한 능동적인 무릎 가동성 운동",
        "subtitle": null,
        "stage": "1단계 · 이완·가동성",
        "isCore": false,
        "image": "/images/rehab-routine/knee/knee-02.webp",
        "imageWidth": 794,
        "imageHeight": 609,
        "imageAlt": "무릎 재활 동작 2. 폼롤러를 이용한 능동적인 무릎 가동성 운동 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "매트에 앉아 양 손을 엉덩이 뒤에 두고 체중을 지지합니다.",
          "반대쪽 무릎은 세우고, 운동하는 무릎 쪽 종아리에 폼롤러를 위치합니 다."
        ],
        "execution": [
          "무릎을 세우면서 폼롤러를 굴려 발뒤꿈치를 천천히 끌어당겨 무릎을 90도 이상 굴곡시킵니다.",
          "폼롤러를 굴리면서 무릎을 쭉 폅니다."
        ],
        "breathingTempo": [
          "당길 때 내쉬고, 펼 때 들이마시며 무릎이 폅니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "무릎 주변 근육이 팽팽해졌다가 앞쪽 허벅지가 단단해지는 감각",
          "yellow": "다리를 펼 때 슬개골 아래쪽이 묵직하게 당김",
          "yellowAction": "완전히 펴기 직전 까지만 펼 것",
          "red": "관절 속에서 뚝 소리와 함께 날카로운 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "반동을 주어 다리를 허공에 튕기지 마십시오. 속도를 통제하며 부드럽게 움직여야 합니다.",
          "무릎에 통증이 생기면 그 범위까지 관절 운동을 제한합니다."
        ]
      },
      {
        "id": "knee-03",
        "order": 3,
        "title": "밴드와 공을 이용한 경골의 외회전 운동",
        "subtitle": null,
        "stage": "2단계 · 정렬·조절",
        "isCore": true,
        "image": "/images/rehab-routine/knee/knee-03.webp",
        "imageWidth": 792,
        "imageHeight": 1122,
        "imageAlt": "무릎 재활 동작 3. 밴드와 공을 이용한 경골의 외회전 운동 일러스트",
        "holdSeconds": 2,
        "holdLabel": "2초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "바닥에 앉아 무릎을 세우고 양 무릎으로 공을 잡아 무릎을 고정합니다.",
          "양 발목에 밴드를 감고, 무릎 넓이 만큼 벌립니다.",
          "양손으로 대퇴부(허벅지)를 꽉 잡아 허벅지가 돌아가지 않도록 고정합니 다."
        ],
        "execution": [
          "허벅지는 절대 움직이지 않은 상태에서, 발 앞꿈치를 좌우로 돌려 정강 이뼈(경골)만 독립적으로 안쪽·바깥쪽으로 회전시킵니다.",
          "무릎 관절 내부의 미세한 회전 분절 가동성을 회복합니다."
        ],
        "breathingTempo": [
          "안쪽으로 돌릴 때 내쉬고, 바깥으로 돌릴 때 들이마시며 끝에서 2초 멈춥니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "정강이 주변 근육이 미세하게 조절되는 느낌",
          "yellow": "허벅지가 자꾸 따라 돌아감",
          "yellowAction": "손으로 허벅지를 더 단단히 고정.",
          "red": "무릎 반월상 연골판 부위의 날카로운 걸림 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "끝 지점에서 반동을 주거나 급하게 비틀지 마십시오. 매우 정밀하고 부드러운 움직임이어야 합니다.",
          "허리가 과신전 되지 않고 중립 정렬을 유지해야 합니다.",
          "고관절과 무릎은 고정하고 발목을 무릎 기준으로 외회전합니다."
        ]
      },
      {
        "id": "knee-04",
        "order": 4,
        "title": "의자 앉아 무릎 신전하면서 내회전",
        "subtitle": null,
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": "/images/rehab-routine/knee/knee-04.webp",
        "imageWidth": 793,
        "imageHeight": 1143,
        "imageAlt": "무릎 재활 동작 4. 의자 앉아 무릎 신전하면서 내회전 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "의자에 허리를 펴고 앉아 양발을 바닥에 놓습니다."
        ],
        "execution": [
          "아픈 다리의 발뒤꿈치를 의자 다리 쪽으로 천천히 끌어당겨 무릎을 90도 이상 굴곡시킵니다.",
          "무릎을 펴면서 10도 구부러진 곳에서 발목을 내회전합니다.",
          "이어서 다리를 앞쪽 허공으로 천천히 뻗어 무릎을 완전히 펴며 허벅지 앞쪽 근육을 수축합니다."
        ],
        "breathingTempo": [
          "당길 때 내쉬고, 펼 때 들이마시며 무릎이 완전히 펴진 상태에서 허벅지를 3초간 쥐어짭니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "무릎 주변 근육이 팽팽해졌다가 앞쪽 허벅지가 단단해지는 감각",
          "yellow": "다리를 펼 때 슬개골 아래쪽이 묵직하게 당김",
          "yellowAction": "완전히 펴기 직전 까지만 펼 것",
          "red": "관절 속에서 뚝 소리와 함께 날카로운 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "반동을 주어 다리를 허공에 튕기지 마십시오. 속도를 통제하며 부드럽게 움직여야 합니다.",
          "발목을 내회전 할 때, 고관절과 무릎이 회전되지 않도록 고정합니다."
        ]
      },
      {
        "id": "knee-05",
        "order": 5,
        "title": "밴드 이용한 햄스트링 수축 운동",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": true,
        "image": "/images/rehab-routine/knee/knee-05.webp",
        "imageWidth": 795,
        "imageHeight": 1090,
        "imageAlt": "무릎 재활 동작 5. 밴드 이용한 햄스트링 수축 운동 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "튼튼한 기둥에 밴드를 묶고, 밴드 고리를 무릎 뒤쪽에 겁니다.",
          "바르게 서서 체중을 실을 준비를 합니다."
        ],
        "execution": [
          "하프 스쿼트 자세에서 밴드가 무릎을 앞쪽으로 끌고 들어가려는 힘에 저항하여, 무릎을 펴서 버틸려고 노력합니다."
        ],
        "breathingTempo": [
          "무릎 정렬을 바르게 맞추며 숨을 내쉬고 5초간 버틴 후 힘을 뺍니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "엉덩이와 무릎 뒤쪽에 단단한 지지 기둥이 서는 느낌",
          "yellow": "밴드 저항에 밀려 무릎이 앞쪽으로 꺾임",
          "yellowAction": "밴드 장력을 약하게 조절.",
          "red": "무릎에 찌릿한 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "상체를 숙여 허리로 버티지 마십시오. 상체는 수직을 유지하고 다리 힘 으로만 버텨야 합니다."
        ]
      },
      {
        "id": "knee-06",
        "order": 6,
        "title": "밴드를 이용한 고관절 굴곡 운동",
        "subtitle": "양측 허벅지 근육의 협응력 강화",
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/knee/knee-06.webp",
        "imageWidth": 792,
        "imageHeight": 1096,
        "imageAlt": "무릎 재활 동작 6. 밴드를 이용한 고관절 굴곡 운동 일러스트",
        "holdSeconds": 8,
        "holdLabel": "5-10초간 천천히 유지",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "벽 옆에 서서 한쪽 어깨를 팔과 함께 지지하여 만약의 균형 상실에 대비합니다.",
          "허리는 과신전되지 않도록 중립을 유지합니다.",
          "발목에 밴드를 감습니다."
        ],
        "execution": [
          "디디고 있는 무릎은 락킹(완전히 펴서 뼈로 버티기)하지 말고 5도 정도 아주 미세하게 굽힙니다.",
          "발바닥 삼각대(엄지발가락 아래, 새끼발가락 아래, 뒤꿈치)로 지면을 단단히 움켜쥐며 무릎의 미세한 흔들림을 근육으로 통제합니다.",
          "한쪽 다리의 무릎을 구부리고 허벅지를 배쪽으로 끌어 당기면서 다리를 듭니다.",
          "다리를 제자리로 내릴 때는 밴드의 탄력을 느끼면서 천천히 내립니다."
        ],
        "breathingTempo": [
          "숨을 길게 내쉬며 가슴 쪽으로 당겨 5-10초간 지그시 유지합니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트"
        ],
        "trafficLight": {
          "green": "허벅지 깊은 속살에 힘이 들어가고, 사타구니 내부가 단단해지는 감각",
          "yellow": "쥐가 나는 느낌이나 뭉쳐서 안풀리는 감각",
          "yellowAction": "약한 밴드를 이용.",
          "red": "접힌 쪽 무릎이나 고관절 안쪽의 비틀림 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "무릎을 뒤로 튕겨서 뼈로 잠그는(Back-knee) 자세는 관절을 파괴하는 주범입니다. 반드시 살짝 굽혀 근육으로 버티십시오.",
          "무릎을 당길 때 반동을 이용하지 않도록 주의합니다."
        ]
      }
    ]
  },
  {
    "slug": "ankle",
    "name": "발목 셀프 재활 루틴",
    "shortName": "발목",
    "bookChapter": "7-7. 발목 재활",
    "status": "ready",
    "tagline": "발바닥 아치·발목 CARs부터 카프 레이즈·밴드 회내외 안정화까지 7단계",
    "description": "반복되는 발목 접질림(만성 발목 불안정성)과 아킬레스건·발바닥 통증을 예방하기 위해 발바닥 볼 컨트롤, 360도 발목 회전, 발목 전진 가동성, 밴드 안정화를 7동작으로 구성했습니다.",
    "estimatedMinutes": 12,
    "thumbnail": "/images/rehab-routine/ankle/ankle-01.webp",
    "thumbnailWidth": 635,
    "thumbnailHeight": 330,
    "relatedDiagnosisHref": "/diagnosis/ankle/",
    "guideTitle": "발목을 한 번 접질리면 왜 자꾸 같은 쪽을 또 접질릴까요?",
    "guideIntro": "발목 인대가 늘어난 뒤 통증만 가라앉았다고 재활을 멈추면, 발목이 어느 각도로 꺾이는지 뇌에 알려주는 고유수용감각과 종아리·비골근의 방어 반사가 약해진 채 남습니다. 발바닥 감각 깨우기(동작 1-2), 아킬레스건·발목 전진 가동성(동작 3-5), 안쪽·바깥쪽 밴드 안정화(동작 6-7)를 순서대로 채워야 재발을 막을 수 있습니다.",
    "stagesTable": [
      {
        "stage": "1단계<br/>감각·회전 가동성",
        "range": "동작 1-2",
        "goal": "발바닥 중족부 볼 컨트롤과 360도 능동 발목 회전(CARs)",
        "mistake": "발목 대신 무릎이나 정강이까지 함께 돌리는 보상 움직임"
      },
      {
        "stage": "2단계<br/>하중·전진 가동성",
        "range": "동작 3-5",
        "goal": "카프 레이즈와 스플릿·하프 닐링 발목 전진 컨트롤",
        "mistake": "발뒤꿈치가 바닥에서 들리거나 무릎이 엄지발가락 안쪽으로 무너지는 실수"
      },
      {
        "stage": "3단계<br/>밴드 회외·회내 안정",
        "range": "동작 6-7",
        "goal": "발목 안쪽·바깥쪽 저강도 밴드 저항으로 접질림 방어력 강화",
        "mistake": "밴드 탄력에 끌려가듯 급하게 돌아오거나 반동으로 당기는 동작"
      }
    ],
    "faqs": [
      {
        "q": "Q. 발목을 접질린 직후 붓고 멍이 들었을 때도 바로 시작해도 되나요?",
        "a": "초기 급성기(붓기·열감·체중 부하 시 찌릿한 통증)에는 보호와 안정이 우선입니다. 체중을 딛지 않는 동작 2(발목 CARs)도 통증이 없는 작은 범위에서만 시작하고, 붓기가 심하면 먼저 X-ray로 골절 여부를 확인하세요."
      },
      {
        "q": "Q. 발목 전진 운동을 할 때 발목 앞쪽이 찝히는 느낌이 듭니다.",
        "a": "발목 관절 앞쪽 공간이 좁아졌거나 힘줄이 자극받는 노란불 신호입니다. 무릎을 앞으로 미는 거리를 줄이고, 동작 1-2로 발바닥과 발목 회전을 먼저 충분히 풀어준 뒤 다시 시도하세요."
      }
    ],
    "exercises": [
      {
        "id": "ankle-01",
        "order": 1,
        "title": "발바닥 볼 컨트롤: 포워드 / 프레스",
        "subtitle": null,
        "stage": "1단계 · 이완·가동성",
        "isCore": true,
        "image": "/images/rehab-routine/ankle/ankle-01.webp",
        "imageWidth": 635,
        "imageHeight": 330,
        "imageAlt": "발목 재활 동작 1. 발바닥 볼 컨트롤: 포워드 / 프레스 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "볼을 발바닥 중족부 중심에 위치합니다."
        ],
        "execution": [
          "포워드: 중심부의 공 위치를 잘 조절하면서, 발목 배측 굴곡 방향되도록 움직입니다. (발등이 몸쪽으로 당겨지는 동작을 합니다.)",
          "프레스: 발목을 배측 굴곡 끝 범위에서 공을 짖누르듯이 밟습니다.",
          "종아리 근육과 정강이 근육에 힘이 들어가는 감각을 느낍니다."
        ],
        "breathingTempo": [
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "종아리 알 부위가 시원하게 당겨지는 정상적인 스트레칭 통증",
          "yellow": "볼에 의해 눌리는 부분의 통증",
          "yellowAction": "살살 밟거나 발목 가동성 운동 추가.",
          "red": "발바닥이나 아킬레스건 부위의 찌릿한 염증 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "포워드: 발가락을 들어 발등으로 굴리는 보상 금지 공이 안팎으로 쏠림 없이 중족부 중심 유지",
          "프레스: 공을 발가락으로 움켜쥐는 보상금지 발 안팎으로 쏠림 없이 중족부 균등 지지 유지"
        ]
      },
      {
        "id": "ankle-02",
        "order": 2,
        "title": "발목 360도 능동적 회전 가동성 운동: 발목 CARs",
        "subtitle": null,
        "stage": "1단계 · 이완·가동성",
        "isCore": false,
        "image": "/images/rehab-routine/ankle/ankle-02.webp",
        "imageWidth": 635,
        "imageHeight": 468,
        "imageAlt": "발목 재활 동작 2. 발목 360도 능동적 회전 가동성 운동: 발목 CARs 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "바닥이나 의자에 앉아 한쪽 다리를 반대쪽 무릎 위에 얹거나 다리를 공 중에 뻗습니다.",
          "무릎과 고관절이 흔들리지 않도록 양손으로 정강이를 가볍게 잡습니다."
        ],
        "execution": [
          "무릎은 고정한 채, 발끝으로 허공에 세상에서 가장 큰 원을 그린다는 느낌으로 발목을 360도 천천히 회전합니다.",
          "발목 안쪽, 바깥쪽, 앞쪽, 아킬레스건이 차례대로 늘어나고 수축하는 것을 확인합니다."
        ],
        "breathingTempo": [
          "원 한 바퀴를 5초에 걸쳐 아주 느리게 돌립니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "발목 주변 힘줄들이 뻐근하게 풀리며 관절에 기름칠이 되는 느낌",
          "yellow": "특정 지점에서 발목 앞쪽이 묵직하게 찝힘",
          "yellowAction": "그 지점에서는 원의 크기를 살짝 줄일 것",
          "red": "접질렸던 인대 부위의 날카로운 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "무릎이나 허벅지가 함께 돌아가면 안 됩니다. 오직 순수한 발목 관절만 회전해야 합니다."
        ]
      },
      {
        "id": "ankle-03",
        "order": 3,
        "title": "카프 레이즈",
        "subtitle": null,
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": "/images/rehab-routine/ankle/ankle-03.webp",
        "imageWidth": 634,
        "imageHeight": 444,
        "imageAlt": "발목 재활 동작 3. 카프 레이즈 일러스트",
        "holdSeconds": 4,
        "holdLabel": "3-4초간 천천히 유지",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "벽이나 튼튼한 의자를 손으로 살짝 잡고 양발을 골반 너비로 섭니다.",
          "계단 끝이나 낮은 턱에 발 앞쪽 절반만 걸치면 더욱 효과적입니다.",
          "익숙해지면 뒷짐을 지고 서서 합니다."
        ],
        "execution": [
          "올리기: 엄지발가락 아래 뼈로 바닥을 강하게 누르며 1초 만에 까치발을 높이 쭉 들어 올립니다.",
          "버티며 내리기(핵심): 뒤꿈치를 바닥으로 내릴 때 확 떨어지지 말고, 3-4초간 덜덜 떨리는 힘을 버티면서 천천히 내려옵니다 (신장성 수축).",
          "뒤꿈치가 바닥에 살짝 닿으면 힘을 풀지 말고 바로 들어 올립니다."
        ],
        "breathingTempo": [
          "올릴 때 내쉬고(1초), 내릴 때 들이마시며 천천히 버팁니다(3-4초).",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "종아리와 아킬레스건에 묵직한 펌핑감과 건강한 자극",
          "yellow": "발목이 바깥쪽으로 꺾이며 새끼발가락 쪽으로 체중이 쏠림",
          "yellowAction": "엄지발가락 쪽을 강하게 누를 것",
          "red": "아킬레스건에서 뚝 하는 통증이나 날카로운 찌릿함 (즉시 중단)"
        },
        "commonMistakes": [
          "내릴 때 쿵 떨어지면 아킬레스건에 충격이 고스란히 전달됩니다. 3초 동안 버티며 내려오는 신장성 수축이 진짜 재활입니다.",
          "발끝으로 튕기듯 올라가는 반동을 하지 않도록 주의합니다",
          "볼을 사용할 경우 볼 컨트롤이 중요합니다."
        ]
      },
      {
        "id": "ankle-04",
        "order": 4,
        "title": "스플릿 스탠드 발목 로딩 컨트롤",
        "subtitle": "반 무릎 서기 앞발 무릎 전진 (아킬레스건 및 족관절 가동성)",
        "stage": "2단계 · 정렬·조절",
        "isCore": true,
        "image": "/images/rehab-routine/ankle/ankle-04.webp",
        "imageWidth": 639,
        "imageHeight": 884,
        "imageAlt": "발목 재활 동작 4. 스플릿 스탠드 발목 로딩 컨트롤 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "반 무릎 런지 자세를 잡고 앞발을 바닥에 안정적으로 디딥니다.",
          "앞발 발가락 끝에서 벽까지 주먹 하나(약 10cm) 거리를 둡니다."
        ],
        "execution": [
          "앞발의 뒤꿈치가 바닥에서 절대 떨어지지 않는 한계선까지, 무릎을 두 번째 발가락 방향으로 앞쪽 벽을 향해 전진시킵니다.",
          "발목 뒷부분 아킬레스건과 종아리 깊은 속근육(가자미근)이 강력하게 늘 어나는 것을 확인합니다."
        ],
        "breathingTempo": [
          "무릎을 앞으로 밀며 숨을 내쉬고 끝 지점에서 5초 머문 뒤 돌아옵니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "발목 뒤쪽과 종아리가 시원하게 늘어나는 느낌",
          "yellow": "뒤꿈치가 바닥에서 들썩거림",
          "yellowAction": "무릎 전진 거리를 줄여 뒤꿈치를 완 벽히 붙일 것",
          "red": "발목 앞쪽의 날카로운 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "무릎이 엄지발가락 안쪽으로 무너지면 평발 변형을 유발합니다. 반드시 두 번째 발가락을 향해 곧게 전진하십시오.",
          "뒷꿈치가 급히 들리며 체중을 던지는 반동 금지",
          "앞발의 무릎과 발가락 끝이 주먹 하나 거리 이상이 확보되어야 합니다."
        ]
      },
      {
        "id": "ankle-05",
        "order": 5,
        "title": "하프 닐링 발목 전진 컨트롤",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/ankle/ankle-05.webp",
        "imageWidth": 634,
        "imageHeight": 896,
        "imageAlt": "발목 재활 동작 5. 하프 닐링 발목 전진 컨트롤 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "한발만 무릎을 꿇고 운동 할 발을 앞으로 세우는 하프 닐링 자세를 합니다.",
          "허리는 중립 정렬을 유지합니다."
        ],
        "execution": [
          "골반과 앞 무릎을 천천히 전진하면서 발목이 배측 굴곡 됨을 느낍니다.",
          "앞발의 뒤꿈치가 바닥에서 절대 떨어지지 않는 한계선까지, 무릎을 두 번째 발가락 방향으로 앞쪽 벽을 향해 전진시킵니다.",
          "발뒤꿈치는 바닥에 붙여둔 채, 발가락과 앞발 전체를 정강이 쪽으로 최대한 바짝 당겨 올립니다 (Dorsiflexion).",
          "최대로 발목 가동범위를 확인한 후에 앞 발을 까치발하면서 무릎을 들어 높게 들어 올립니다.",
          "종아리 근육의 장력을 느낍니다."
        ],
        "breathingTempo": [
          "무릎을 높게 들면서 숨을 내쉬고 5초간 버틴 뒤 천천히 내립니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "정강이 앞 근육이 뻐근해지며 발목 접힘 각도가 깊어지는 느낌",
          "yellow": "발목 앞쪽 뼈끼리 닿는 듯 묵직함",
          "yellowAction": "무릎 전진을 줄이기.",
          "red": "찌르는 듯한 앞 발목 충돌 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "무릎을 전진할 때, 뒤꿈치가 들리지 않도록 주의합니다.",
          "까치발 들 때, 무릎이 안쪽으로 무너지지 않도록 주의합니다."
        ]
      },
      {
        "id": "ankle-06",
        "order": 6,
        "title": "발목 안쪽/바깥쪽 회외·회내 저강도 안정화: 밴드 1",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": true,
        "image": "/images/rehab-routine/ankle/ankle-06.webp",
        "imageWidth": 635,
        "imageHeight": 877,
        "imageAlt": "발목 재활 동작 6. 발목 안쪽/바깥쪽 회외·회내 저강도 안정화: 밴드 1 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "의자에 앉아 맨발을 바닥에 둡니다.",
          "밴드를 양쪽 발등에 걸어 둡니다."
        ],
        "execution": [
          "무릎과 허벅지를 단단히 고정하고, 발목의 힘만으로 뒤꿈치를 축으로 외측으로 벌립니다.",
          "자주 접질리는 복사뼈 주변 인대와 비골근건이 스스로 균형을 잡는 힘을 키웁니다."
        ],
        "breathingTempo": [
          "방향을 바꿀 때마다 3초간 멈추어 근육의 수축을 인지합니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "복사뼈 주변 잔근육들이 부지런히 움직이는 감각",
          "yellow": "무릎이 좌우로 흔들림",
          "yellowAction": "무릎을 손으로 더 강하게 고정.",
          "red": "과거 인대 파열 부위의 찌릿한 불안정성 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "무릎, 허벅지 움직임 없이 순수한 발목 힘으로만 조절해야 합니다.",
          "반동 없이 느린 속도로 천천히 벌립니다."
        ]
      },
      {
        "id": "ankle-07",
        "order": 7,
        "title": "안쪽/바깥쪽 회외·회내 저강도 안정화: 밴드 2",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/ankle/ankle-07.webp",
        "imageWidth": 634,
        "imageHeight": 902,
        "imageAlt": "발목 재활 동작 7. 안쪽/바깥쪽 회외·회내 저강도 안정화: 밴드 2 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "의자에 앉아 운동할 발을 양반다리를 합니다.",
          "밴드를 바닥에 있는 발과 양반다리 쪽 발등에 겁니다."
        ],
        "execution": [
          "양반다리 쪽 고관절과 무릎이 움직이지 않도록 단단히 고정합니다.",
          "발목의 힘만으로 발바닥 안쪽 날을 들어 올렸다가(Inversion), 천천히 제자리로 내립니다. (Eversion).",
          "자주 접질리는 복사뼈 주변 인대와 비골근건이 스스로 균형을 잡는 힘을 키웁니다."
        ],
        "breathingTempo": [
          "방향을 바꿀 때마다 3초간 멈추어 근육의 수축을 인지합니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "복사뼈 주변 잔근육들이 부지런히 움직이는 감각",
          "yellow": "무릎이 좌우로 흔들림",
          "yellowAction": "무릎을 손으로 더 강하게 고정.",
          "red": "과거 인대 파열 부위의 찌릿한 불안정성 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "무릎, 허벅지 움직임 없이 순수한 발목 힘으로만 조절해야 합니다.",
          "반동 없이 느린 속도로 천천히 당깁니다."
        ]
      }
    ]
  },
  {
    "slug": "wrist",
    "name": "손목 셀프 재활 루틴",
    "shortName": "손목",
    "bookChapter": "7-8. 손목 재활",
    "status": "ready",
    "tagline": "신전근 스트레칭·체중 분산부터 덤벨·케틀벨 전완 회전 안정화까지 8단계",
    "description": "손목 건초염, 테니스·골프 엘보, 손목터널증후군 예방과 회복을 위해 신전근 신장성 스트레칭, 네발기기 하중 적응, 밴드·덤벨·케틀벨 회전 안정화 8동작을 통증 신호등에 맞춰 따라 합니다.",
    "estimatedMinutes": 12,
    "thumbnail": "/images/rehab-routine/wrist/wrist-01.webp",
    "thumbnailWidth": 635,
    "thumbnailHeight": 522,
    "relatedDiagnosisHref": "/diagnosis/wrist/",
    "guideTitle": "손목 통증은 손목만의 문제가 아니라 팔꿈치와 전완근의 협응 문제입니다",
    "guideIntro": "손목을 움직이는 근육 대부분은 팔꿈치 근처(전완)에서 시작해 손목과 손가락까지 이어집니다. 그래서 손목이 시큰거릴 때 아픈 부위만 주무르기보다, 신전근과 굴곡근의 유연성을 회복하고(동작 1-2), 아주 가벼운 무게로 천천히 버티는 신장성 수축과 전완 회전 조절력(동작 3-8)을 키워야 힘줄이 단단하게 재형성됩니다.",
    "stagesTable": [
      {
        "stage": "1단계<br/>이완·하중 적응",
        "range": "동작 1-2",
        "goal": "손목 굴곡 유지 팔꿈치 펴기와 네발기기 손바닥 체중 분산",
        "mistake": "손목이 아픈데 체중을 한꺼번에 실어 꺾는 무리한 자세"
      },
      {
        "stage": "2단계<br/>건초염 예방·신장성",
        "range": "동작 3-5",
        "goal": "밴드 회전 안정성, 덤벨 요측 편위, 손목 굴곡·신전 신장성 훈련",
        "mistake": "너무 무거운 덤벨을 들거나 내릴 때 툭 떨어뜨리는 실수"
      },
      {
        "stage": "3단계<br/>전완 회전·복합 강화",
        "range": "동작 6-8",
        "goal": "미니 원판·케틀벨 회내·회외 조절과 바이셉스·리버스 컬",
        "mistake": "팔꿈치가 몸통에서 들뜨거나 어깨 반동으로 무게를 돌리는 동작"
      }
    ],
    "faqs": [
      {
        "q": "Q. 덤벨이나 케틀벨이 없으면 어떻게 시작하나요?",
        "a": "처음에는 500ml 생수병에 물을 절반에서 가득 채워 덤벨 대용으로 사용하셔도 충분합니다. 손목 힘줄 재활은 무거운 중량보다 0.5-1kg의 가벼운 무게로 천천히 버티는 조절력이 훨씬 중요합니다."
      },
      {
        "q": "Q. 엄지손가락 쪽 손목(드퀘르뱅 건초염)이 찌릿할 때도 동작 4를 해도 되나요?",
        "a": "급성 염증으로 찌릿한 빨간불 통증이 올라오면 덤벨 요측 편위는 잠시 중단해야 합니다. 통증이 가라앉은 뒤 맨손 또는 아주 가벼운 무게로 초록불 범위에서만 재개하세요."
      }
    ],
    "exercises": [
      {
        "id": "wrist-01",
        "order": 1,
        "title": "손목 굴곡 유지 팔꿈치 펴기",
        "subtitle": "신전근 신장성 스트레칭",
        "stage": "1단계 · 이완·가동성",
        "isCore": true,
        "image": "/images/rehab-routine/wrist/wrist-01.webp",
        "imageWidth": 635,
        "imageHeight": 522,
        "imageAlt": "손목 재활 동작 1. 손목 굴곡 유지 팔꿈치 펴기 일러스트",
        "holdSeconds": 8,
        "holdLabel": "5-10초간 천천히 유지",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트, 하루 2-3회 수행",
        "setup": [
          "팔꿈치를 90도로 구부리고 손등이 위를 향하게 둡니다.",
          "반대쪽 손으로 아픈 쪽 손등을 감싸 쥐고 아래로 꺾어 굴곡시킵니다."
        ],
        "execution": [
          "손목을 꺾어 유지한 채, 팔꿈치를 앞쪽으로 서서히 쭉 펴냅니다.",
          "팔꿈치 바깥쪽부터 손등까지 이어지는 신전근 건(힘줄) 부위가 팽팽하게 늘어나는 것을 느낍니다. (테니스 엘보 핵심 스트레칭)"
        ],
        "breathingTempo": [
          "팔꿈치를 펴며 숨을 내쉬고 5-10초간 유지한 뒤 천천히 접어 돌아옵니 다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트, 하루 2-3회 수행."
        ],
        "trafficLight": {
          "green": "팔뚝 바깥쪽 힘줄이 뻐근하게 펴지는 시원한 느낌",
          "yellow": "팔꿈치 뼈 부위가 욱신거림",
          "yellowAction": "손목 꺾는 각도를 약간 풀어줄 것",
          "red": "손가락 쪽으로 전기가 통하듯 저림 (즉시 중단)"
        },
        "commonMistakes": [
          "어깨를 으쓱 올리지 마십시오. 통증이 심하게 나타날 정도로 손목을 과격하게 꺾지 마십시오."
        ]
      },
      {
        "id": "wrist-02",
        "order": 2,
        "title": "네발기기 손바닥 체중 지지 (손목 하중 분산 적응)",
        "subtitle": null,
        "stage": "1단계 · 이완·가동성",
        "isCore": false,
        "image": "/images/rehab-routine/wrist/wrist-02.webp",
        "imageWidth": 634,
        "imageHeight": 600,
        "imageAlt": "손목 재활 동작 2. 네발기기 손바닥 체중 지지 (손목 하중 분산 적응) 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트, 하루 2-3회 수행",
        "setup": [
          "매트에 네발기기 자세로 엎드립니다.",
          "손가락을 부채처럼 넓게 펴서 매트에 밀착시킵니다.",
          "익숙해지면 손가락을 머리쪽이 아닌 그림처럼 다리쪽으로 폅니다."
        ],
        "execution": [
          "손바닥 전체로 지면을 누르며, 상체 체중을 앞뒤·좌우로 아주 미세하게 (2-3cm) 이동시킵니다.",
          "손목 관절이 꺾여서 버티는 것이 아니라 손가락 끝부터 손바닥 전체로 하중이 고르게 분산되는 감각을 인지합니다."
        ],
        "breathingTempo": [
          "체중을 앞으로 실을 때 숨을 내쉬고 3초 유지, 뒤로 올 때 들이마십니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트, 하루 2-3회 수행."
        ],
        "trafficLight": {
          "green": "손바닥과 전완부에 단단한 압력이 실리는 안정감",
          "yellow": "손목 안쪽이 시큰거림",
          "yellowAction": "무릎 쪽으로 엉덩이를 당겨 손목에 실리는 체중을 줄일 것",
          "red": "손목 터널 신경 부위의 찌릿한 마비감 (즉시 중단)"
        },
        "commonMistakes": [
          "손목만 뒤로 꺾어 뼈로 버티지 마십시오. 손가락 열 개로 바닥을 움켜쥐 듯이 지지해야 합니다.",
          "체중을 이동하면서 전완부의 바닥쪽이 당기는 감각을 느끼기",
          "어깨를 으쓱하거나 체중을 한쪽으로 쏠리지 않도록 주의하기"
        ]
      },
      {
        "id": "wrist-03",
        "order": 3,
        "title": "탄력 밴드 저항 손목 회전 안정성 (주관절 지지력)",
        "subtitle": null,
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": "/images/rehab-routine/wrist/wrist-03.webp",
        "imageWidth": 633,
        "imageHeight": 874,
        "imageAlt": "손목 재활 동작 3. 탄력 밴드 저항 손목 회전 안정성 (주관절 지지력) 일러스트",
        "holdSeconds": 2,
        "holdLabel": "2초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "팔꿈치를 90도로 접어 옆구리에 붙이고, 탄력 밴드 끝을 손에 쥡니다."
        ],
        "execution": [
          "팔꿈치가 몸통에서 떨어지지 않게 고정한 채, 밴드의 저항을 버티며 손 바닥이 위를 향하게(회외), 또는 아래를 향하게(회내) 천천히 돌립니다.",
          "손목이 흔들리지 않고 힘이 팔꿈치 안팎 힘줄까지 균일하게 전달되는 지지력을 인지합니다.",
          "밴드를 반대 기둥에 걸면 반대 운동이 됩니다."
        ],
        "breathingTempo": [
          "밴드를 비틀며 내쉬고 2초 정지, 들이마시며 천천히 저항하며 복귀합니 다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "팔뚝 전체 근육이 단단하게 쥐어짜 지는 느낌",
          "yellow": "팔꿈치가 옆구리에서 떨어지며 어깨로 돌림",
          "yellowAction": "밴드 장력을 약하게 조절.",
          "red": "팔꿈치 안쪽/바깥쪽 뼈의 날카로운 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "손목을 꺾어서 반동으로 홱 돌리지 마십시오. 오직 전완의 회전이어야 합니다.",
          "팔꿈치가 들리거나 몸통을 틀어 보상하지 않도록 주의합니다. (다른 관절 고정)"
        ]
      },
      {
        "id": "wrist-04",
        "order": 4,
        "title": "덤벨 손목 요측 편위 (엄지손가락 쪽 건초염 예방)",
        "subtitle": null,
        "stage": "2단계 · 정렬·조절",
        "isCore": true,
        "image": "/images/rehab-routine/wrist/wrist-04.webp",
        "imageWidth": 636,
        "imageHeight": 911,
        "imageAlt": "손목 재활 동작 4. 덤벨 손목 요측 편위 (엄지손가락 쪽 건초염 예방) 일러스트",
        "holdSeconds": 2,
        "holdLabel": "2초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "의자에 앉아 팔뚝을 허벅지나 책상 위에 편안히 올려놓고 손목만 밖으로 빼냅니다.",
          "가벼운 덤벨(500g-1kg)이나 물병을 쥐고 엄지손가락이 하늘을 향하게 둡니다."
        ],
        "execution": [
          "팔뚝이 들리지 않게 고정한 채, 망치질하듯 손목을 위쪽(엄지손가락 방 향)으로 까딱 들어 올립니다 (Radial deviation).",
          "들어 올릴 때보다 내려놓을 때 3초간 버티며 천천히 내리는 것이 핵심입니다(신장성 수축)."
        ],
        "breathingTempo": [
          "올릴 때 내쉬고(1초), 내릴 때 들이마시며 버팁니다(3초).",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "손목 엄지 쪽 힘줄에 묵직한 수축감이 실리는 느낌",
          "yellow": "엄지 뿌리 쪽이 시큰거림",
          "yellowAction": "물병의 물을 반으로 비워 무게를 줄일 것",
          "red": "찌르는 듯한 드퀘르벵 건초염 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "손목을 꺾어서 반동으로 홱 돌리지 마십시오. 오직 전완의 회전이어야 합니다.",
          "팔꿈치가 들썩거리며 팔 전체로 덤벨을 들지 마십시오. 오직 손목 관절만 움직여야 합니다."
        ]
      },
      {
        "id": "wrist-05",
        "order": 5,
        "title": "덤벨 손목 굴곡 및 신전 신장성 수축 훈련",
        "subtitle": null,
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": "/images/rehab-routine/wrist/wrist-05.webp",
        "imageWidth": 635,
        "imageHeight": 634,
        "imageAlt": "손목 재활 동작 5. 덤벨 손목 굴곡 및 신전 신장성 수축 훈련 일러스트",
        "holdSeconds": 5,
        "holdLabel": "5초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "팔뚝을 책상에 대고 손바닥이 하늘을 향하게(굴곡 훈련) 또는 손등을 향하게(신전 훈련) 둡니다."
        ],
        "execution": [
          "손가락을 말아 덤벨을 위로 감아올린 뒤, 반대 손의 도움 없이 3-4초간 덜덜 떨리는 무게를 천천히 버티면서 손목을 아래로 늘어 뜨립니다 (신장성 수축).",
          "낡은 밧줄 같은 힘줄 세포를 튼튼하게 재배열하는 핵심 동작입니다."
        ],
        "breathingTempo": [
          "올릴 때 내쉬고, 버티며 내릴 때 숨을 길게 들이마십니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "팔뚝 근육이 팽팽하게 늘어나며 타오르는 느낌",
          "yellow": "내릴 때 버티지 못하고 툭 떨어짐",
          "yellowAction": "무게를 더 가벼운 것으로 교체.",
          "red": "팔꿈치 돌기 뼈 부위의 날카로운 찢어짐 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "반동으로 튕기듯이 올리지 마십시오. 힘줄 재활의 핵심은 '버티며 내려 가는 시간'입니다.",
          "마사지 볼의 위치는 팔꿈치 외과에서 4-5cm 하방에 위치합니다.",
          "올릴 때는 조금 빠르게, 내릴 때는 최대한 천천히 내립니다.",
          "손목이 꺾이거나 팔꿈치가 뜨지 않도록 주의합니다."
        ]
      },
      {
        "id": "wrist-06",
        "order": 6,
        "title": "미니 원판(케틀벨) 천천히 돌리기",
        "subtitle": "전완 회내·회외 조절력 강화",
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/wrist/wrist-06.webp",
        "imageWidth": 635,
        "imageHeight": 353,
        "imageAlt": "손목 재활 동작 6. 미니 원판(케틀벨) 천천히 돌리기 일러스트",
        "holdSeconds": 2,
        "holdLabel": "2초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "팔꿈치를 옆구리에 고정하고 가벼운 1kg 미니 원판이나 프라이팬 손잡이 또는 물통 한쪽 끝을 잡습니다."
        ],
        "execution": [
          "손목이 꺾이지 않게 중립을 유지하며, 원판을 자동차 핸들 돌리듯 좌우로 천천히 90도씩 회전시킵니다.",
          "회전할 때 팔꿈치 바깥쪽과 안쪽 근육이 번갈아 수축하며 관절을 지지 하는 것을 감지합니다."
        ],
        "breathingTempo": [
          "좌우 회전마다 2초씩 멈추며 통제된 속도로 움직입니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "전완부 전체가 뻐근해지며 손목의 덜렁거림이 사라지는 느낌",
          "yellow": "손목이 꺾여서 돌아감",
          "yellowAction": "원판의 가장자리를 짧게 잡아 저항을 줄일 것",
          "red": "팔꿈치 관절 안쪽의 찌릿한 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "어깨를 쓰거나 팔꿈치가 몸에서 떨어지지 않도록 철저히 고정하십시오.",
          "반동으로 빠르게 돌리지 않도록 주의합니다."
        ]
      },
      {
        "id": "wrist-07",
        "order": 7,
        "title": "케틀벨 팔꿈치 고정 전완 회전",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": true,
        "image": "/images/rehab-routine/wrist/wrist-07.webp",
        "imageWidth": 635,
        "imageHeight": 676,
        "imageAlt": "손목 재활 동작 7. 케틀벨 팔꿈치 고정 전완 회전 일러스트",
        "holdSeconds": 2,
        "holdLabel": "2초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "서있거나, 하프 닐링 자세를 합니다.",
          "반대쪽 손으로 상박을 잡아 어깨가 회전되지 않도록 고정합니다.",
          "케틀벨이나, 미니 원판 또는 물통을 잡습니다."
        ],
        "execution": [
          "손목이 꺾이지 않게 중립을 유지하며, 케틀벨 손잡이를 단단히 쥔 상태에서 회외 및 회내 (회전)을 합니다.",
          "회전할 때 팔꿈치 바깥쪽과 안쪽 근육이 번갈아 수축하며 관절을 지지 하는 것을 감지합니다."
        ],
        "breathingTempo": [
          "좌우 회전마다 2초씩 멈추며 통제된 속도로 움직입니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "전완부 전체가 뻐근해지며 손목의 덜렁거림이 사라지는 느낌",
          "yellow": "손목이 꺾여서 돌아감",
          "yellowAction": "원판의 가장자리를 짧게 잡아 저항을 줄일 것",
          "red": "팔꿈치 관절 안쪽의 찌릿한 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "어깨를 쓰거나 팔꿈치가 흔들리지 않도록 고정합니다.",
          "케틀벨을 급하게 돌리거나 반동을 사용하지 않도록 주의합니다."
        ]
      },
      {
        "id": "wrist-08",
        "order": 8,
        "title": "손목 방향 전환 바이셉스 & 리버스 컬",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/wrist/wrist-08.webp",
        "imageWidth": 635,
        "imageHeight": 906,
        "imageAlt": "손목 재활 동작 8. 손목 방향 전환 바이셉스 & 리버스 컬 일러스트",
        "holdSeconds": 2,
        "holdLabel": "2초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "양손에 가벼운 덤벨을 쥐고 차렷 자세로 섭니다.",
          "손등이 정면을 향하도록 덤벨을 쥡니다."
        ],
        "execution": [
          "올릴 때: 이두근을 수축하며 감아올립니다 (Biceps curl). 꿈치를 구부린 상태에서 손등이 정면을 향하도록 손목을 회전합니다.",
          "내릴 때(핵심): 손목을 회전하면서 팔뚝으로 버티며 처음 자세로 천천히 내립니다(Reverse curl)."
        ],
        "breathingTempo": [
          "올릴 때 내쉬고(1초), 손목을 돌려 내릴 때 들이마시며 버팁니다(3초).",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "이두근과 팔뚝 겉근육이 고르게 펌핑되는 느낌",
          "yellow": "팔꿈치가 몸통 앞뒤로 크게 흔들림",
          "yellowAction": "팔꿈치를 옆구리에 고정.",
          "red": "팔꿈치 바깥쪽 돌기 뼈 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "무게 욕심을 부리지 마십시오. 손목이 꺾이거나 어깨 반동을 쓰면 팔꿈치 힘줄에 독이 됩니다.",
          "손목을 꺾어 반동으로 돌리지 않도록 주의합니다."
        ]
      }
    ]
  },
  {
    "slug": "machine",
    "name": "기본 헬스 머신 안전 가이드",
    "shortName": "기본 헬스",
    "bookChapter": "7-9. 기본 헬스 머신",
    "status": "ready",
    "tagline": "관절을 다치지 않는 7대 기본 머신 세팅·호흡·신호등 체크",
    "description": "재활을 마치고 헬스장으로 복귀할 때 가장 많이 쓰는 숄더 프레스, 펙-덱 플라이, 시티드 로우, 랫 풀 다운, 레그 익스텐션, 레그 프레스, 레그 컬 7대 머신의 안전한 세팅과 통증 신호등 기준입니다.",
    "estimatedMinutes": 15,
    "thumbnail": "/images/rehab-routine/machine/machine-01.webp",
    "thumbnailWidth": 631,
    "thumbnailHeight": 347,
    "relatedDiagnosisHref": "/diagnosis/",
    "guideTitle": "헬스 머신에서 관절을 다치는 가장 흔한 이유는 '의자 세팅'입니다",
    "guideIntro": "프리웨이트보다 안전해 보이는 헬스 머신도 의자 높이나 패드 위치가 내 관절 축과 어긋나면 어깨 충돌과 무릎 앞쪽 통증을 바로 유발합니다. 무게를 올리기 전, 모든 머신에서 관절 정렬 세팅과 3초 천천히 버티기(신장성 통제), 그리고 초록·노랑·빨강 통증 신호등을 확인하는 습관이 평생 다치지 않는 운동의 시작입니다.",
    "stagesTable": [
      {
        "stage": "상체 밀기<br/>어깨·가슴",
        "range": "숄더 프레스<br/>펙-덱 플라이",
        "goal": "등받이 밀착과 팔꿈치 높이 세팅으로 어깨 전면 충돌 예방",
        "mistake": "손잡이가 너무 높거나 팔을 뒤로 과도하게 젖혀 어깨 앞이 찝히는 실수"
      },
      {
        "stage": "상체 당기기<br/>등·광배근",
        "range": "시티드 로우<br/>랫 풀 다운",
        "goal": "팔 힘이 아니라 날개뼈(견갑골) 후인·하강으로 등 근육 자극",
        "mistake": "어깨가 귀로 으쓱 올라가거나 상체를 뒤로 과하게 젖히는 반동"
      },
      {
        "stage": "하체 머신<br/>허벅지·무릎",
        "range": "레그 익스텐션<br/>레그 프레스·레그 컬",
        "goal": "무릎 정렬 유지와 끝 각도 락킹(뼈로 잠그기) 방지",
        "mistake": "레그 프레스에서 무릎을 완전히 펴 잠그거나 X자로 모이는 자세"
      }
    ],
    "faqs": [
      {
        "q": "Q. 재활 직후 헬스 머신 무게는 어느 정도로 시작해야 하나요?",
        "a": "10회를 천천히(내릴 때 3초 버티기) 수행했을 때 자세가 흐트러지지 않고 초록불 자극만 남는 가장 가벼운 무게부터 시작하세요. 2주 이상 통증 없이 안정되면 한 칸씩 올리는 편이 안전합니다."
      },
      {
        "q": "Q. 머신 운동 전에도 꼭 워밍업이 필요한가요?",
        "a": "네. 본 운동 전 5-10분 가벼운 유산소와 해당 관절의 가동성 루틴(7-1부터 7-8)을 2-3동작 먼저 진행해 관절액 순환을 높인 뒤 머신에 앉아야 힘줄 부상을 줄일 수 있습니다."
      }
    ],
    "exercises": [
      {
        "id": "machine-01",
        "order": 1,
        "title": "숄더 프레스",
        "subtitle": null,
        "stage": "1단계 · 이완·가동성",
        "isCore": true,
        "image": "/images/rehab-routine/machine/machine-01.webp",
        "imageWidth": 631,
        "imageHeight": 347,
        "imageAlt": "기본 헬스 재활 동작 1. 숄더 프레스 일러스트",
        "holdSeconds": 2,
        "holdLabel": "2초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "벤치에 앉아 어깨 넓이고 바를 잡습니다.",
          "머리·등·엉덩이를 등받이에 밀착하고(장비에 따라 등받이가 없는 것도 있음), 날개뼈를 등 뒤로 모아 아래로 내립니다 (견갑골 후인하강)."
        ],
        "execution": [
          "어깨가 솟아오르지 않게 고정한 상태에서, 발바닥으로 바닥을 누르며 손잡이를 위로 밀어냅니다.",
          "팔꿈치를 끝까지 다 펴서 관절을 잠그지 말고, 90-95%까지만 밀어 전면 삼각근의 수축을 유지합니다.",
          "돌아올 때 팔꿈치가 어깨 뒤로 너무 깊게 넘어가지 않는 지점까지만 버티며 돌아옵니다."
        ],
        "breathingTempo": [
          "밀 때 숨을 내쉬고(1초), 가슴으로 저항하며 돌아올 때 천천히 들이마십니다(3초).",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "전면 삼각근에 묵직한 펌핑감이 들어오는 상태",
          "yellow": "손잡이가 너무 높아 어깨 위쪽 승모근에 힘이 들어감",
          "yellowAction": "의자 높이 조정.",
          "red": "어깨 관절 앞쪽에서 뚝 소리와 함께 날카로운 찝힘 발생 (즉시 중단)"
        },
        "commonMistakes": [
          "손잡이를 밀 때 어깨가 앞으로 둥글게 말려 나가면 회전근개가 손상됩니다. 날개뼈는 항상 등받이에 붙어 있어야 합니다.",
          "견갑이 불안정하면 어깨 관절 손상이 생길 수 있으니 무게 증량보다는 견갑의 안정성에 집중해야 합니다.",
          "핸드 그립에 따라 운동 되는 근육의 위치가 조금씩 다릅니다."
        ]
      },
      {
        "id": "machine-02",
        "order": 2,
        "title": "펙-덱 플라이",
        "subtitle": null,
        "stage": "1단계 · 이완·가동성",
        "isCore": false,
        "image": "/images/rehab-routine/machine/machine-02.webp",
        "imageWidth": 633,
        "imageHeight": 478,
        "imageAlt": "기본 헬스 재활 동작 2. 펙-덱 플라이 일러스트",
        "holdSeconds": 2,
        "holdLabel": "2초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "의자에 앉아 팔꿈치 패드가 어깨선보다 약간 낮은 위치에 오도록 의자를 조절합니다.",
          "전완(팔뚝) 전체를 패드에 빈틈없이 밀착시킵니다."
        ],
        "execution": [
          "손이나 손목의 힘이 아닌, 양 팔꿈치를 가슴 앞으로 모은다는 느낌으로 패드를 안쪽으로 부드럽게 당겨옵니다.",
          "가슴 안쪽 골짜기가 조여지는 수축력을 인지합니다."
        ],
        "breathingTempo": [
          "모을 때 숨을 내쉬며 2초 정지, 팔을 벌리며 천천히 들이마십니다(3초).",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "앞가슴 근육 전체가 팽팽하게 모여지는 수축감",
          "yellow": "팔을 벌릴 때 어깨 앞쪽이 과하게 당김",
          "yellowAction": "기구의 시작 각도를 좁혀서 설정.",
          "red": "어깨 탈구 불안감이나 전면 관절낭 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "견갑골이 으쓱 올라가면 어깨 충돌이 발생합니다. 어깨를 내리고 가슴을 세운 상태를 철저히 유지하십시오.",
          "견갑을 최대한 후인 하강을 유지하려고 노력해야 합니다."
        ]
      },
      {
        "id": "machine-03",
        "order": 3,
        "title": "시티드 로우 (팔이 아닌 견갑골 당기는 등 운동)",
        "subtitle": null,
        "stage": "2단계 · 정렬·조절",
        "isCore": false,
        "image": "/images/rehab-routine/machine/machine-03.webp",
        "imageWidth": 636,
        "imageHeight": 885,
        "imageAlt": "기본 헬스 재활 동작 3. 시티드 로우 (팔이 아닌 견갑골 당기는 등 운동) 일러스트",
        "holdSeconds": 2,
        "holdLabel": "2초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "발판에 발을 단단히 대고 가슴 패드에 상체를 편안히 밀착합니다.",
          "팔을 앞으로 뻗어 손잡이를 가볍게 잡습니다."
        ],
        "execution": [
          "팔로 손잡이를 잡아당기지 마십시오! 먼저 날개뼈를 등 뒤로 모으면서 (견갑 후인), 팔꿈치가 옆구리를 스치듯 뒤로 부드럽게 당겨옵니다.",
          "등 중앙 능형근과 중부 승모근이 단단하게 쥐어짜 지는 것을 느낍니다."
        ],
        "breathingTempo": [
          "당기며 숨을 내쉬고(2초 멈춤), 팔이 앞으로 딸려갈 때 등 근육으로 버티며 들이마십니다(3초).",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "날개뼈 안쪽 등이 뻐근해지며 굽은 등이 펴지는 느낌",
          "yellow": "이두근(팔)에만 힘이 들어가고 등에는 자극이 없음",
          "yellowAction": "손가락에 힘을 빼고 팔꿈치로 당길 것",
          "red": "허리를 뒤로 젖히며 발생하는 허리 통증 (상체를 수직으로 고정)"
        },
        "commonMistakes": [
          "팔꿈치가 몸통 뒤로 너무 과하게 넘어가 어깨 앞쪽이 앞으로 툭 튀어나오는(전방 활주) 실수를 절대 범하지 마십시오",
          "당긴 후에 제자리로 돌아갈 때, 등 근육으로 버티면서 손잡이를 앞으로 밀어내는 감각을 느낍니다."
        ]
      },
      {
        "id": "machine-04",
        "order": 4,
        "title": "랫 풀 다운 (어깨 으쓱 방지 광배근 하강 당기기)",
        "subtitle": null,
        "stage": "2단계 · 정렬·조절",
        "isCore": true,
        "image": "/images/rehab-routine/machine/machine-04.webp",
        "imageWidth": 635,
        "imageHeight": 913,
        "imageAlt": "기본 헬스 재활 동작 4. 랫 풀 다운 (어깨 으쓱 방지 광배근 하강 당기기) 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "허벅지 패드가 다리를 단단히 누르도록 조절하여 몸이 들썩이지 않게 세팅합니다.",
          "바를 어깨너비보다 주먹 한두 개 넓게 오버핸드 그립으로 잡습니다."
        ],
        "execution": [
          "가슴을 쇄골 쪽으로 살짝 들어 올린 상태에서, 어깨뼈를 먼저 아래로 끌어내리고(견갑골 하강), 바를 쇄골 위쪽 가슴 상부까지만 부드럽게 당겨옵니다.",
          "겨드랑이 아래 광배근이 단단히 접히는 것을 인지합니다."
        ],
        "breathingTempo": [
          "바를 당기며 숨을 내쉬고, 바가 천장으로 돌아갈 때 광배근이 늘어나는 것을 3초간 버티며 들이마십니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "겨드랑이 아래 날개 같은 등 근육에 묵직한 수축이 걸리는 느낌",
          "yellow": "바를 목 뒤로 당김",
          "yellowAction": "목 디스크에 치명적이므로 절대 금지, 반드시 가슴 앞으로 당길 것",
          "red": "어깨 관절 위쪽의 찌릿한 통증 (즉시 중단)"
        },
        "commonMistakes": [
          "팔 힘으로 바를 턱 밑까지 억지로 잡아끌지 마십시오. 등 근육이 수축하는 범위까지만 당겨야 합니다."
        ]
      },
      {
        "id": "machine-05",
        "order": 5,
        "title": "레그 익스텐션",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/machine/machine-05.webp",
        "imageWidth": 633,
        "imageHeight": 734,
        "imageAlt": "기본 헬스 재활 동작 5. 레그 익스텐션 일러스트",
        "holdSeconds": 2,
        "holdLabel": "2초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "엉덩이를 등받이에 바짝 붙이고 앉습니다.",
          "롤러 패드의 위치가 발목을 90도로 꺾었을 때 발목 관절을 방해하지 않는 정강이 맨 아랫부분에 오도록 맞춥니다.",
          "무릎의 회전축과 기계의 회전축이 정확히 일치하는지 확인합니다."
        ],
        "execution": [
          "무릎에 힘을 주어 다리를 차올리지 마십시오! 허벅지 맨 위쪽, 사타구니 속을 쥐어짠다는 느낌으로 다리를 천천히 들어 올립니다.",
          "허벅지 윗부분에 힘이 들어가면 무릎이 살짝 들리는데, 그 높이를 유지 한다는 느낌으로 수평까지 폅니다.",
          "내릴 때는 최대한 천천히 무게를 버티면서 내립니다. (신장성 수축 운동)"
        ],
        "breathingTempo": [
          "들어 올릴 때 숨을 내쉬고 끝에서 2초간 허벅지를 쥐어짠 뒤, 내릴 때 무게에 끌려가지 않고 3초간 버티며 들이마십니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "허벅지 앞쪽 대퇴사두근 중앙과 상단이 터질 듯이 불타는 자극",
          "yellow": "슬개골(무릎 뚜껑뼈) 주변에 마찰감이나 묵직함",
          "yellowAction": "수평까지 다 펴지 말고 80도까지만 펼 것",
          "red": "무릎 내부 관절면의 날카로운 통증 (전방십자인대 수술 환자는 초기 절대 금기, 즉시 중단)"
        },
        "commonMistakes": [
          "반동으로 패드를 뻥 차올리지 마십시오. 지그시 밀어 올려야 합니다."
        ]
      },
      {
        "id": "machine-06",
        "order": 6,
        "title": "레그 프레스",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": true,
        "image": "/images/rehab-routine/machine/machine-06.webp",
        "imageWidth": 634,
        "imageHeight": 378,
        "imageAlt": "기본 헬스 재활 동작 6. 레그 프레스 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "머신에 앉아 머리·등·엉덩이를 등판에 빈틈없이 밀착합니다.",
          "발판 중앙에 양발을 어깨너비로 벌리고, 발끝을 바깥쪽으로 15도 벌려 무릎 방향과 맞춥니다."
        ],
        "execution": [
          "무릎이 90도가 될 때까지 서서히 무게를 받으며 내렸다가, 발뒤꿈치로 발판을 강하게 밀어 올립니다. 무릎을 끝까지 다 펴서 '딸깍' 잠그지 말고, 90-95%까지만 펴서 근육의 긴장을 유지합니다.",
          "원 레그 프레스(재활 추천): 양측 근력 차이가 심한 환자는 한쪽 다리로만 가벼운 무게를 밀어내는 편측 훈련이 훨씬 유용합니다."
        ],
        "breathingTempo": [
          "밀어낼 때(또는 당길 때) 숨을 내쉬고, 무게를 버티며 돌아올 때 3초간 천천히 들이마십니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "허벅지 앞뒤와 엉덩이 전체에 고르게 체중이 실리는 묵직함",
          "yellow": "무릎 안쪽이 X자로 모이며 흔들림",
          "yellowAction": "발판에서 발을 살짝 넓히고 무릎을 바깥으로 벌릴 것",
          "red": "무릎 뼈 속에서 찌릿한 압박 통증이나 허리가 등판에서 떨어지며 요통 발생 (즉시 중단)"
        },
        "commonMistakes": [
          "무릎을 끝까지 펴서 뼈로 잠그는(Locking) 행위는 절대 금기입니다! 고중량이 관절에 실려 부상을 일으킵니다. 반드시 살짝 굽혀 허벅지 근육으로 버티십시오.",
          "발판의 발 포지션에 따라 목표로 하는 근육이 달라질 수 있습니다."
        ]
      },
      {
        "id": "machine-07",
        "order": 7,
        "title": "레그 컬",
        "subtitle": null,
        "stage": "3단계 · 근력·안정화",
        "isCore": false,
        "image": "/images/rehab-routine/machine/machine-07.webp",
        "imageWidth": 632,
        "imageHeight": 519,
        "imageAlt": "기본 헬스 재활 동작 7. 레그 컬 일러스트",
        "holdSeconds": 3,
        "holdLabel": "3초간 천천히 버티기",
        "recommendedSets": 3,
        "recommendedReps": "좌우 각 5-10회 반복, 2-3세트",
        "setup": [
          "머신에 엎드려 복부와 허벅지 앞을 바닥에 빈틈없이 밀착합니다.",
          "손잡이를 단단히 잡습니다."
        ],
        "execution": [
          "엎드려 발목 뒤에 롤러 패드를 걸고, 엉덩이가 바닥에서 뜨지 않도록 복압을 잡은 채, 뒤꿈치를 엉덩이 쪽으로 천천히 당겨 허벅지 뒷근육을 수축합니다."
        ],
        "breathingTempo": [
          "밀어낼 때(또는 당길 때) 숨을 내쉬고, 무게를 버티며 돌아올 때 3초간 천천히 들이마십니다.",
          "권장 횟수: 좌우 각 5-10회 반복, 2-3세트."
        ],
        "trafficLight": {
          "green": "허벅지 앞뒤와 엉덩이 전체에 고르게 체중이 실리는 묵직함",
          "yellow": "무릎 안쪽이 X자로 모이며 흔들림",
          "yellowAction": "발판에서 발을 살짝 넓히고 무릎을 바깥으로 벌릴 것",
          "red": "무릎 뼈 속에서 찌릿한 압박 통증이나 허리가 등판에서 떨어지며 요통 발생 (즉시 중단)"
        },
        "commonMistakes": [
          "무릎을 끝까지 펴서 뼈로 잠그는(Locking) 행위는 절대 금기입니다! 고중량이 관절에 실려 부상을 일으킵니다. 반드시 살짝 굽혀 허벅지 근육으로 버티십시오.",
          "엉덩이가 들리지 않도록 주의합니다.",
          "허리가 과신전 되지 않도록 중립 정렬을 유지해야 합니다."
        ]
      }
    ]
  }
];

export function getRehabRoutinePart(slug: string): RehabRoutinePart | undefined {
  return REHAB_ROUTINE_PARTS.find((part) => part.slug === slug);
}

export function getReadyRehabRoutineParts(): RehabRoutinePart[] {
  return REHAB_ROUTINE_PARTS.filter((part) => part.status === "ready");
}

export interface RoutineLinkInfo {
  href: string;
  label: string;
  shortLabel: string;
  description: string;
  exerciseCount: number;
}

const BODY_PART_TO_ROUTINE: Record<string, { slug: string; customLabel?: string; customDesc?: string }> = {
  neck: { slug: "neck" },
  waist: { slug: "waist" },
  shoulder: { slug: "shoulder" },
  elbow: {
    slug: "wrist",
    customLabel: "팔꿈치·손목 셀프 재활 루틴 따라하기",
    customDesc:
      "팔꿈치 통증은 전완·손목 근육과 직접 이어져 있습니다. 일러스트, 버티기 타이머, 통증 신호등으로 손목·전완 8동작을 안전하게 따라 해 보세요.",
  },
  wrist: { slug: "wrist" },
  hip: { slug: "hip" },
  knee: { slug: "knee" },
  ankle: { slug: "ankle" },
};

export function getRoutineLinkForBodyPart(partSlug: string): RoutineLinkInfo {
  const mapped = BODY_PART_TO_ROUTINE[partSlug];
  if (mapped) {
    const part = getRehabRoutinePart(mapped.slug);
    if (part) {
      return {
        href: `/tools/rehab-routine/${part.slug}/`,
        label: mapped.customLabel ?? `${part.name} 따라하기`,
        shortLabel: `${part.shortName} 재활 루틴 (${part.exercises.length}동작)`,
        description:
          mapped.customDesc ??
          `일러스트, 버티기 타이머, 초록·노랑·빨강 통증 신호등 자가 체크로 ${part.shortName} ${part.exercises.length}동작을 집에서 안전하게 따라 해 보세요.`,
        exerciseCount: part.exercises.length,
      };
    }
  }
  return {
    href: "/tools/rehab-routine/",
    label: "전신 9개 관절 셀프 재활 루틴 보기",
    shortLabel: "셀프 재활 루틴 (85동작)",
    description:
      "목, 흉추, 어깨, 허리, 고관절, 무릎, 발목, 손목, 기본 헬스 머신까지 통증 신호등에 맞춰 안전하게 따라 하는 셀프 재활 루틴입니다.",
    exerciseCount: 85,
  };
}

# AI Agent Behavior Rules

<!-- BEGIN:syntax-check-rule -->
- 코드를 작성하거나 수정한 후에는 **반드시 문법 오류(Syntax Error)**가 없는지 자체 검토를 수행하세요.
- Node.js 스크립트의 경우 터미널에서 `node -c 파일명.js` 명령어를, 프론트엔드 코드의 경우 `npm run lint` 등을 사용하여 구문이 올바른지 확인해야 합니다.
- **배포 전 애드센스·분량·문구 중복률 품질 게이트 필수 통과**: 웹사이트를 커밋·배포하기 전에는 반드시 `npm run build && npm run gate:out`을 실행하여 모든 글자 수(공백 제외 2,000자 이상 · 신규 자동 발행 공백 포함 최소 3,000자 이상)·문구 중복률(5-gram 15% 미만, H2/H3 소제목 100% 중복 0건, 반복 문단 20% 이하)·금지 표현·미완성 문구·깨진 링크·필수 정책 파일 검증이 통과(`PASS`)된 경우에만 배포를 진행하세요. 통과하지 못하면 수정 제안 항목을 먼저 해결하고 재검증한 뒤 배포합니다.
- 재검토 과정에서 오류가 발견되지 않은 것이 완벽히 확인된 후에만 다음 작업(커밋, 배포, 다음 명령어 실행 등)을 진행하세요.
<!-- END:syntax-check-rule -->

<!-- BEGIN:naver-blog-image-rule -->
- **Naver Blog Image Extraction Rule**: When fetching and extracting content from Naver Blogs to create markdown posts, ALWAYS exclude thumbnail or blurred preview images. Specifically, DO NOT include image URLs that contain `type=w80_blur`, `type=s1`, or `blogpfthumb`. Only include the high-resolution original images (e.g., URLs ending with `type=w773` or similar large versions) to prevent duplicate or blurred images in the generated posts.
<!-- END:naver-blog-image-rule -->

<!-- BEGIN:markdown-formatting-rule -->
- **Markdown Formatting Rule**: 모든 글 작성 시 강조를 위해 글자 양옆에 물결표(~)를 사용하지 마세요. (예: 4~5kg 처럼 숫자의 범위를 나타낼 때 물결표를 쓰면 마크다운 파서가 취소선으로 잘못 인식할 수 있습니다. 대신 4-5kg 처럼 하이픈을 사용하세요). 강조를 할 때는 마크다운의 굵게(bold) 처리 외에도, 바닥 밑줄을 위한 `<u>밑줄</u>` 태그나 노란색 형광펜 하이라이트를 위한 `<mark>강조</mark>` HTML 태그를 적극 활용하여 가독성을 높이세요. 또한 직접 작성하거나 사용자가 제공한 마크다운(`.md`) 파일을 변환·포스팅할 때, `**` 바로 안쪽에 따옴표나 HTML 태그가 붙고 바깥쪽에 한글 조사가 이어져 화면에 `**` 기호가 그대로 노출되지 않도록 `<strong>...</strong>` 태그로 수정한 뒤, 배포 전 미변환 `**` 기호 잔존 여부를 반드시 점검하고 배포하세요.
<!-- END:markdown-formatting-rule -->

<!-- BEGIN:table-mobile-readability-rule -->
- **Table Mobile Readability Rule**: 마크다운 표(Table)를 작성할 때는 항상 모바일(스마트폰) 화면의 가독성을 최우선으로 고려하세요. 특히 표의 제목 열(왼쪽 항목) 글자가 길어서 본문 열을 비좁게 만들거나 가로 스크롤이 생길 우려가 있다면, 억지로 한 줄에 맞추려 하지 마세요. 대신 `<br/>` 태그를 적극 활용하여 '두 줄'로 명확하고 일관성 있게(예: '수술 후<br/>3일째', '수술 후<br/>6~12주') 줄바꿈하여 시각적 통일감과 모바일 가독성을 동시에 확보해야 합니다. 또한, 특정 행의 글자 수 차이로 인해 기준 열의 너비가 들쭉날쭉해지는 것을 방지하기 위해, 절대 줄바꿈이 일어나면 안 되는 텍스트(예: 6~12주)에는 `<span style="white-space: nowrap;">...</span>` 태그를 적용하여 모든 열과 행이 일관된 크기를 유지하도록 기본 설정하세요.
<!-- END:table-mobile-readability-rule -->

<!-- BEGIN:briefing-title-rule -->
- **Briefing Title Rule**: '니숄더이야기' (무릎 이야기, 어깨 이야기 등) 브리핑 섹션에 추가되는 모든 공식 브리핑 블로그 글은 반드시 제목의 접두사로 `[센터장 브리핑]`이라는 말머리를 통일성 있게 추가하여야 합니다.
<!-- END:briefing-title-rule -->

<!-- BEGIN:subscription-stability-rule -->
- **Subscription Stability Rule**: 구독(Newsletter Subscription)과 관련된 기능은 병원의 신뢰도와 직결되므로 안정성을 최우선으로 해야 합니다. 웹사이트를 업데이트하거나 배포, 리빌드(Rebuild)를 진행할 때마다, 반드시 구독 관련 폼이나 데이터 저장 로직(KV 연동 등)이 정상적으로 동작하는지 최우선으로 사전 점검(체크)해야 합니다.
<!-- END:subscription-stability-rule -->

<!-- BEGIN:user-manual-distinction-rule -->
- **User Manual vs Disease Guidelines/Rehab Blog Rule**:
  - `재활 블로그 자동 작성` (Rehab Blog): Automated by `deploy.yml` (generate-blog-post.js). Currently STOPPED (no cron schedule).
  - `질환 가이드라인 자동 보강` (Disease Guidelines): Automated by `disease-guideline.yml` (update-disease-content.js). Updates `data.json`.
  - `우리 몸 사용 설명서` (User Manual):
    - 매주 월요일 새벽(04:27 KST)에 `user-manual-auto.yml` (scripts/generate-user-manual.js)을 통해 3개 챕터(Chapter 1. 스포츠 부상 예방, Chapter 2. 일상 속 바른 자세, Chapter 3. 생애주기별 관리)가 자동 작성 및 배포됩니다.
    - **중요**: 웹페이지의 30가지 질병 데이터(`data.json`)에 국한되지 않으며, 오로지 각 챕터의 일반론적 대주제와 다양한 관절 부위 풀(어깨, 무릎, 팔꿈치, 허리, 골반, 발목 등)을 바탕으로 새롭고 다변화된 주제로 제작됩니다.
    - **주제 및 부위 쿨다운 & 전체 사이트 저빈도 우선 원칙 (영구 기본 설정)**:
      1. **전체 사이트 통합 빈도 분석 (`니숄더이야기`·`재활 블로그` 포함)**: 자동 생성 스크립트(`scripts/generate-user-manual.js`)는 `사용 설명서`뿐 아니라 `니숄더이야기(브리핑)`와 `재활 블로그`까지 사이트 전체 포스트의 부위별 누적 편수와 최근 3주 발행 이력을 통합 집계합니다.
      2. **저빈도 부위 최우선 생성 & 고빈도 억제**: `니숄더이야기`에서 무릎·어깨를 자주 다루는 특성을 반영하여, 최근 3주 내 니숄더이야기·재활 블로그에서 다룬 부위나 누적 편수가 많은 고빈도 부위(무릎·어깨·허리 등)는 자동 생성 우선순위를 낮추고, **누적 편수가 적은 저빈도 부위(손목, 고관절, 발목, 팔꿈치, 목 등)를 최우선으로 선정**합니다. 같은 주차 3개 챕터 간에도 신체 부위가 서로 겹치지 않습니다.
      3. **재활 내용 차별화**: 쿨다운을 거친 후 이전에 다룬 관절 부위를 다시 다룰 때는, **재활의 내용, 타겟 세부 구조물, 손상 기전, 운동 처방(신장성 수축, 고유수용성 감각, 가동성 등)이 완전히 다른 새로운 주제와 실천 요령**으로 접근하여 콘텐츠의 독창성과 가치를 극대화합니다.
  - `원장님 브리핑` (Briefing):
    - 원장님께서 직접 위 '우리 몸 사용 설명서'의 내용을 바탕으로 재가공하여 `[센터장 브리핑]` 말머리를 달고 직접 작성 및 발행하는 공식 칼럼입니다.
  - `주간 뉴스레터` (Weekly Newsletter):
    - 매주 화요일 아침(08:00 KST)에 `newsletter.yml`을 통해 월요일에 배포된 최신 사용설명서 3편을 담아 네이버/핫메일/지메일 완벽 호환 인라인 테이블 템플릿으로 자동 발송됩니다.
<!-- END:user-manual-distinction-rule -->

<!-- BEGIN:weekly-schedule-management-rule -->
- **Weekly Schedule Management & Automatic Troubleshooting Rule (월요일 설명서 배포 & 화요일 주간뉴스 발송 기본 원칙)**:
  1. **매주 월요일 - 우리 몸 사용 설명서 (User Manual)**:
     - 3개 챕터(Chapter 1. 스포츠 부상 예방, Chapter 2. 일상 속 바른 자세, Chapter 3. 생애주기별 관리)가 부위 및 주제 쿨다운(중복 방지) 원칙에 따라 정상 작성 및 배포되었는지 주의 깊게 확인 및 관리합니다.
     - **배포 미완료 시 조치**: 만약 월요일 정기 배포가 완료되지 않았거나 일부 챕터가 누락된 경우, **반드시 미배포된 원인을 즉시 추적·분석하여 오류를 수정한 뒤 완벽히 보강 및 배포하는 것을 기본값**으로 합니다.
  2. **매주 화요일 - 주간 뉴스레터 발송 (Weekly Newsletter)**:
     - 월요일에 배포된 최신 3개 챕터 사용설명서가 담긴 주간 뉴스레터가 구독자들에게 정상 발송되었는지 주의 깊게 관리합니다.
     - **발송 미완료 시 조치**: 만약 화요일 발송이 실행되지 않았거나 발송 실패 오류가 발생한 경우, **반드시 그 원인을 정밀 진단하여 스크립트/템플릿/키 설정 오류를 수정한 후 즉시 정상 발송되도록 조치하는 것을 기본값**으로 합니다.
  3. **요일별 보고·카테고리 분리 원칙 (Cross-Day Topic Mixing Prohibition)**:
     - 각 요일의 보고 체계와 콘텐츠 카테고리는 독립적으로 운영됩니다. (월: 사용 설명서 Ch.1-3 / 화: 주간 뉴스레터 / 수 19:00: Chapter 4 매주 보고 / 목: 원장님 직접 작성 `[센터장 브리핑]`)
     - **교차 권유 금지**: 다른 요일·다른 카테고리의 주제를 먼저 권하거나 앞당겨 작성하자고 제안하지 않으며, 같은 보고 체계 내에서 예정된 일정만 안내·진행합니다. (수요일 보고 항목은 수요일 정기 일정에 진행)
<!-- END:weekly-schedule-management-rule -->

<!-- BEGIN:title-plain-text-rule -->
- **Title Plain Text Rule**: 모든 글(블로그, 브리핑, 우리 몸 사용 설명서 등)의 프론트매터 제목(`title`)에는 `<mark>`, `<u>`, `<b>`, `**`, `~~` 등의 HTML 태그나 마크다운 서식 기호를 절대 포함하지 마세요. 제목은 반드시 순수 텍스트(Plain Text)로만 작성해야 합니다.
<!-- END:title-plain-text-rule -->

<!-- BEGIN:thumbnail-uniqueness-policy -->
- **Thumbnail Unmistakable Quality & Strict Topic Match Rule (표준 3D 의료 일러스트 스타일 기본 설정 및 괴기 이미지 원천 차단 원칙)**:
  1. **표준 3D 의료 일러스트 스타일 (11월 초 v2 기준 영구 기본 설정)**: 웹사이트의 모든 신규 썸네일 및 의료 일러스트를 제작하거나 배정할 때는 반드시 아래의 통일된 프리미엄 스타일(`2026-11-02-chapter1-core-shield-v2.jpg`, `2026-11-02-chapter3-growth-plate-v2.jpg` 기준)을 기본 설정으로 따릅니다.
     - **비율 및 배경**: 16:9 와이드 구도, 밝고 쾌적한 현대식 정형외과·재활 클리닉 배경 (왼쪽 소프트 파스텔 민트/화이트 벽면과 오른쪽 따뜻한 우드 슬랫·자연광이 어우러진 얕은 심도 보케 스튜디오 분위기).
     - **모형 및 표현**: 실사 인물·피부 노출·혈액/괴기 요소·글자(영어 라벨 포함) 없이, 뼈만 단조롭게 그리지 않고 매끄럽고 정교한 의학 교과서 스타일의 **고화질 3D 해부학 뼈(아이보리)·연골(반투명 아이스블루)·인대(ligament)와 힘줄(tendon)·반투명 근육(muscle) 섬유 다발·섬세한 말초신경(nerve) 경로**를 부위 특성에 맞게 균형 있게 표현.
     - **강조 포인트**: 해당 글의 핵심 부위(연골, 디스크, 인대, 성장판 등)에 **은은하게 빛나는 하늘색(시안/블루) 발광 에너지**와 반투명 프로스트 글래스 의료 아이콘을 조화롭게 배치.
     - **주제 부합성 및 직관성**: 독자가 썸네일만 보아도 어떤 관절·부위·질환을 다루는 글인지 한눈에 명확히 이해할 수 있어야 합니다.
  2. **12개 주제 × 7장(총 84장) 고정 3D 썸네일 풀 & 자동 순환 배정 (괴기 이미지 원천 차단)**:
     - 외부 무료 AI 생성기(Pollinations 등)의 실시간 생성은 영구 중단하고, 사전에 표준 3D 스타일로 제작·검수된 **12개 주제별 7장 고정 풀(`/images/thumbnails/{topic}/{topic}_01.jpg` ~ `{topic}_07.jpg`, 총 84장)**에서 **가장 적게 사용된(최소 사용·최장 미사용) 이미지를 순서대로 순환(Round-Robin) 자동 배정**합니다.
     - 12개 공식 주제 폴더:
       - 관절 질환군 9개: `neck`(목), `waist`(허리), `shoulder`(어깨), `elbow`(팔꿈치), `wrist`(손목), `hip`(고관절), `knee`(무릎), `ankle`(발목), `systemic`(전신)
       - 우리 몸 사용 설명서 3개 챕터: `chapter1`(스포츠 부상 예방), `chapter2`(일상 속 바른 자세), `chapter3`(생애주기별 관리)
     - 해당 주제 폴더에 아직 파일이 없는 경우에만 기존 단일 기본 썸네일(`/images/thumbnails/thumb_*.jpg`)로 안전 폴백합니다.
  3. **수동 포스팅 보호**: 원장님이 직접 작성하신 `[센터장 브리핑]` 등 수동 지정된 썸네일은 고유성을 보호하여 절대 임의 변경하지 않습니다.
  4. **재활 운동 설명 전용 모델 (영구 기본 설정)**: 재활 운동·자세 교정·동작 비교 설명 이미지를 새로 생성할 때는 반드시 공식 전용 재활 모델 레퍼런스(`/images/rehab-model-reference.jpg`: 매끈한 흰색 근육질 마네킹, 검은색 스포츠 선글라스, 검은색 압박 반바지 착용, 맨발)를 일관되게 사용합니다.
<!-- END:thumbnail-uniqueness-policy -->

<!-- BEGIN:writing-naturalization-and-length-rule -->
- **Writing Naturalization & Length Standard (배포 전 AI 분위기 어구 필수 점검·수정 및 3,000자 실전 밀도 기준 - 영구 기본 설정)**:
  0. **배포 전 AI 분위기 어구 필수 점검 및 자동 수정 (Pre-Publish Mandatory AI-Tone Scrubbing)**:
     - 모든 글(원장님이 업로드하신 초안 문서·구글 독스·브리핑·블로그·사용 설명서 등 출처 불문)을 포스팅하거나 배포하기 **직전**에는, 별도의 지시가 없더라도 **항상 본문 전체에서 AI가 작성한 듯한 분위기 어구·상투적 표현을 전수 점검하고 발견 즉시 자연스러운 문장으로 수정한 뒤 포스팅·배포하는 것을 기본 설정(Default)**으로 한다.
  1. **분량 기준**: 자동 생성(Chapter 1-3) 및 수동/격주 보고(Chapter 4)·브리핑 블로그 글 모두 **공백 포함 2,800-3,500자(약 3,000자 기준, 상한선 엄수)**를 표준으로 한다. 분량을 채우기 위한 반복·수식어 늘여쓰기를 금지한다.
  2. **AI 티 제거 (전역 글쓰기 자연화 규칙 v2.0 + humanizer 통합 기본 적용)**:
     - 모든 글 작성·편집 시 별도 지시가 없어도 전역 `GEMINI.md`의 자연화 규칙(v2.0)과 `humanizer` 스킬(40가지 패턴 기준)을 기본(Default)으로 적용한다.
     - 인사·예고로 시작 금지 ("안녕하세요", "베스트셀러", "오늘도 유용한 정보를 가지고 찾아왔습니다", "~에 대해 알아보겠습니다", "오늘은 ~을 정리해 드리겠습니다" 등). 첫 문장부터 독자의 통증·고민과 핵심 결론으로 바로 시작한다.
     - 부풀린 꾸밈말·감탄사 금지 ("그야말로", "진정한", "완벽한", "혁신적인", "전 세계 최고 권위", "상당히 인상적이었습니다", "충격적인 반전", "결과는 놀라웠습니다", "뜨거운 열정", "삶의 활력소", "든든한 방패", "사랑하는 독자 여러분").
     - 결론 버릇("결론적으로", "요약하자면", "한마디로", "마치며:", "~여정에 늘 함께하겠습니다" 등 장황한 응원 마무리), 긴 대시(—) 연결, 문장 끝 장식 이모지, 뭐든 셋씩 나열하기, 기계적 말투("~라고 할 수 있습니다", "~하는 것이 중요합니다"), 뻔한 반전을 쓰지 않는다.
     - 번역투 조사·피동 남발("~에 대해", "~을 통해", "~에 있어서", "~되어진다", "~에 의해", "~할 수 있다" 반복)과 영어식 쉼표·명사화(`~의 〇〇화`)·복수형(`-들`)·지시어 남발을 피하고, 동사·형용사를 살려 능동형으로 간결하게 쓴다.
     - 단어 나열 시 가운뎃점(·) 대신 쉼표(,)를 쓰되 불필요한 쉼표는 빼며, 한 문장에 한 가지 사실만 짧게 쓰면서 문장 길이에 변화를 주어 단조로운 리듬을 피한다.
     - 작성·교정 후에는 의미 보존 6항(수치·날짜·고유명사, 인과관계 방향, 부정 표현, 직접 인용, 핵심 주장, 격식 수준)을 자체 점검한다. 확인되지 않은 경험·숫자·감정을 지어내지 않는다.
  3. **5단 실전 구조 및 내부 링크**:
     - (1) 핵심 결론 3줄 요약 → (2) 해부학적 원인과 흔히 하는 실수 → (3) 실전 운동·관리법(자세·횟수·오류·중단 기준) → (4) 상황별 비교표 또는 자가 체크 기준표 → (5) 진료실 질문·실제 존재하는 내부 링크 1-2개·짧은 면책 조항 순으로 구성한다.
  4. **문구 중복률 필수 자동 검수 기준 (영구 기본 설정)**:
     - 모든 자동 작성 글(`scripts/generate-user-manual.js`, `scripts/generate-blog-post.js` 등)과 신규 시리즈·도구 페이지는 작성·저장·배포 단계에서 반드시 **기존 전체 글 및 같은 회차 초안들과의 5-gram 문구 중복률 15% 미만, H2/H3 소제목(3개 이상) 100% 일치 0건, 반복 문단 비율 20% 이하**를 자동 검수한다.
     - 자동 작성 도중 위 기준을 초과하면 저장하지 않고 중복된 표현 목록을 피드백으로 넣어 즉시 재작성하며, `npm run gate:out`(`scripts/adsense-gate.js`) 및 `scripts/verify-adsense-hardened.py`에서도 기준 초과 시 배포를 자동 차단한다.
<!-- END:writing-naturalization-and-length-rule -->

<!-- BEGIN:post-deploy-indexing-rule -->
- **Post-Deploy Indexing Request Rule (배포 후 색인 요청 기준 - 영구 기본 설정)**:
  1. **월요일 자동 배포 (`우리 몸 사용 설명서` Chapter 1-3)**:
     - 매주 월요일 새벽 자동 발행되는 글은 `sitemap.xml` 자동 갱신에 맡기고, 별도 색인 요청 없이 자연 색인을 기다린다.
  2. **Chapter 4 (`진단·치료 팩트체크`) 및 `[센터장 브리핑]` 포스트**:
     - 원장님 검수를 거쳐 배포가 완료되는 즉시(HTTP 200 확인 후), 검색 노출 속도를 높이기 위해 **구글 서치 콘솔(Google Search Console) 색인 생성 요청** 및 **네이버 서치어드바이저 웹 페이지 수집 요청**을 진행한다.
     - 에이전트는 해당 글 배포 직후, 원장님이 바로 복사해 색인 요청을 진행할 수 있도록 **배포된 정확한 글 URL**, **구글 서치 콘솔 URL 검사 링크**, **네이버 서치어드바이저 링크**를 함께 보고하거나(원장님 요청 시 브라우저 대리 클릭 진행), 2분 내 확인 가능하도록 안내한다.
<!-- END:post-deploy-indexing-rule -->

<!-- BEGIN:obsidian-briefing-sync-rule -->
- **Obsidian Final Archive Sync Rule (브리핑 포스팅 시 옵시디언 최종본 자동 동시 저장 - 영구 기본 설정)**:
  - 원장님이 제공하신 브리핑 자료(`[센터장 브리핑]` 포함)를 우리 웹사이트(`src/content/posts/{slug}.md`)에 변환·포스팅·업로드할 때는, 별도 지시가 없더라도 **항상 변환된 최종 마크다운 원고를 옵시디언 `web page 최종본` 폴더(`/Users/hyungjuncho/Library/Mobile Documents/iCloud~md~obsidian/Documents/Obsidian/영구 노트/my_webpage/최종본/{slug}_rev.md`)에도 함께 저장하는 것을 영구 기본 설정(Default)**으로 한다.
<!-- END:obsidian-briefing-sync-rule -->


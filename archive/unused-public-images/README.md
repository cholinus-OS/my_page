# 미사용 이미지 보관함 (archive/unused-public-images)

`public/images/` 폴더 안에 있던 미사용 이미지 6장을 정적 빌드(`out/`) 자동 포함에서 제외하기 위해 이곳으로 옮겨 보관합니다.

## 보관 파일 목록
- `images/capital_courses_map.jpg`
- `images/test-pollination-knee.jpg`
- `images/thumbnails/2026-08-08-chapter-1-sports-prehab.jpg`
- `images/thumbnails/2026-08-08-chapter-2-daily-posture.jpg`
- `images/thumbnails/2026-08-08-chapter-3-lifecycle-management.jpg`
- `images/thumbnails/2026-08-17-chapter1-injury-prevention.jpg`

## 추후 다시 사용하는 방법
원하는 이미지를 `public/images/`(또는 `public/images/thumbnails/`)로 복사한 뒤 마크다운이나 컴포넌트에서 `/images/파일명` 경로로 바로 연결할 수 있습니다.
예시:
```bash
cp archive/unused-public-images/images/thumbnails/2026-08-08-chapter-1-sports-prehab.jpg public/images/thumbnails/
```

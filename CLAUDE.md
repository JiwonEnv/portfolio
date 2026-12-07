# 포트폴리오 사이트 작업 안내 (AI용)

이지원(3D Environment Artist)의 포트폴리오 사이트입니다.
- 사이트: https://jiwonenv.github.io/portfolio/
- 배포: `main` 브랜치에 푸시하면 GitHub Pages가 자동으로 배포합니다 (빌드 도구 없음, 순수 HTML/CSS/JS).
- 자료 출처: 노션 포트폴리오 https://leejiwon.notion.site/3b110d86fdd580a982d1da7cafaaef46 , GitHub https://github.com/JiwonEnv

## 파일 구조

| 파일 | 역할 |
|---|---|
| `index.html` | 메인: 대표 이미지, 작업 그리드, About, 경력, 연락처 |
| `project.html` | 프로젝트 상세 (`project.html?id=<id>`), 내용은 JS가 그림 |
| `resume.html` | 이력 전체 보기. 프로젝트 목록은 tags를 보고 Unreal / Unity / 기타로 자동 분류 |
| `projects-data.js` | **모든 프로젝트 내용** (`projects` 배열). 대부분의 수정은 여기서만 합니다 |
| `projects.js` | 그리드·상세 페이지·라이트박스 렌더링 |
| `style.css` | 전체 스타일 (다크 테마, 포인트 색 `--accent: #e8a54b`) |
| `images/<id>/` | 프로젝트별 이미지 |
| `documents/` | 입사지원서 PDF |

## 새 프로젝트 추가 방법

1. 노션 페이지와 GitHub 레포에서 내용과 이미지를 확인합니다.
   - 노션 이미지는 서명 URL(S3)이 5분 만에 만료되므로 공개 주소 형식을 씁니다:
     `https://leejiwon.notion.site/image/attachment%3A{fileId}%3A{name}?table=block&id={blockId}&spaceId=bd5cb9f6-7a86-4095-a95c-b54b00322d5a&width=2400&cache=v2`
   - GitHub LFS 이미지는 `media.githubusercontent.com` 주소로 받습니다.
2. 이미지를 `images/<id>/` 에 `00.jpg, 01.jpg …` 로 저장합니다.
   - 긴 변 최대 2000px, JPEG 품질 84.
   - `00.jpg` 가 상세 페이지 대표 이미지.
   - 그리드용 `thumb.jpg` (가로 900px) 를 따로 만듭니다.
3. `projects-data.js` 의 `projects` 배열에 항목을 추가합니다. 기존 항목 형식을 그대로 따릅니다.
   - 배열 순서 = 메인 그리드 순서. **첫 번째 항목은 2×2 큰 카드**로 보입니다.
   - 필수: `id`(= 이미지 폴더 이름), `title`, `subtitle`, `tags`, `status`, `role`, `period`, `team`, `engine`, `tools`, `summary`, `images`, `links`
   - `tags`: `Unreal` / `Unity` / `Tech Art` / `Team` / `2D` 중에서 고릅니다 (필터 버튼과 이력 페이지 분류에 쓰임).
   - `status`: 진행 중이면 `"진행 중"`, 아니면 `""`.
   - 선택:
     - `captions`: images와 같은 순서의 설명
     - `sections`: 케이스 스터디. `{ title, body, points[], image }`
     - `stats`: `{ value, label }`
     - `video`: 유튜브 embed 주소
     - `grid: true`: 이미지 위주 작업용 타일 갤러리
   - 노션 링크는 `NOTION("<페이지 id>")` 헬퍼를 씁니다.
   - 짧은 반복 영상(GIF 대신): `images/<id>/` 에 `.mp4` 로 넣고 `images` 나 `sections[].image` 에 파일 이름을 씁니다. 소리 없이 자동 반복 재생되고, 라이트박스에서도 재생됩니다.
     - GIF는 MP4로 바꿔서 넣습니다 (보통 1/5~1/10 크기). ffmpeg가 없으면 `python -m pip install --user imageio-ffmpeg` 후 `imageio_ffmpeg.get_ffmpeg_exe()` 경로를 씁니다.
     - 변환: `ffmpeg -i in.gif -movflags +faststart -pix_fmt yuv420p -c:v libx264 -crf 20 -an out.mp4`
     - 파일 하나는 1MB 안팎으로 유지합니다. 길거나 큰 영상(턴테이블 등)은 유튜브에 올리고 `video` 에 embed 주소를 넣습니다.
   - `sections[].image` 를 `["a.mp4", "b.mp4"]` 처럼 배열로 주면 나란히 놓입니다.
4. 로컬에서 확인합니다: `python -m http.server 8765` 로 띄워서 데스크톱과 모바일 폭에서 메인 그리드, 상세 페이지, 이력 페이지를 봅니다. 콘솔 에러가 없어야 합니다.
5. 사용자가 확인하면 커밋하고 `main` 에 푸시합니다.

## 작업 원칙

- 사용자가 확인하기 전에는 커밋·푸시하지 않습니다. 추가할 이미지와 설명을 먼저 보여줍니다.
- 한국어 문장은 노션 원문을 바탕으로 쓰고, 내용을 지어내지 않습니다.
- About과 소개 문구는 "스타일라이즈드"로만 한정하지 않습니다. PBR 사실적 환경도 다룬다는 점을 유지합니다.
- VR·XR 회사 경력은 "약 1년"으로 표기합니다 (연속 근무가 아님).
- 이력 페이지의 프로젝트 목록에는 날짜를 넣지 않습니다 (형식이 제각각이라서).
- 이미지 용량을 가볍게 유지합니다 (원본 그대로 올리지 않음).

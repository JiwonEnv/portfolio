/*
================================
프로젝트 데이터
================================

프로젝트 하나 = 아래 목록의 { ... } 하나입니다.
배열 순서가 메인 그리드에 보이는 순서입니다.

id        : 주소에 쓰이는 이름 (project.html?id=이 값). images/폴더 이름과 같게 둡니다.
images    : images/<id>/ 안의 파일 이름. 첫 번째가 대표 이미지입니다.
            썸네일은 images/<id>/thumb.jpg 를 씁니다.
tags      : 필터 버튼에 쓰입니다. Unreal / Unity / Tech Art / Team / 2D
status    : 진행 중인 프로젝트면 "진행 중" 같은 문구를 넣습니다. 없으면 "".
sections  : 케이스 스터디 영역. { title, body, points[], image } 순서대로 보입니다.
            image 는 파일 하나 또는 ["a.mp4", "b.mp4"] 처럼 배열 (배열이면 나란히 놓임).
영상      : images 나 sections 의 image 에 .mp4 / .webm 파일을 쓰면 소리 없이 자동 반복 재생됩니다.
            긴 영상은 유튜브에 올리고 video 에 embed 주소를 넣습니다.
*/

const NOTION = (id) => `https://leejiwon.notion.site/${id}`;

const projects = [
    {
        id: "grimoire",
        title: "Grimoire: Once Upon a Crime",
        subtitle: "Unity 6 URP · 2.5D 횡스크롤 액션 · 10인 팀 프로젝트",
        tags: ["Unity", "Team", "Tech Art"],
        status: "",
        role: "Environment Artist · Art Lead",
        period: "2026.05 – 2026.08",
        team: "10인 (기획 1 · 아트 4 · 개발 5) / 배경 단독 담당",
        engine: "Unity 6 URP",
        tools: ["Blender", "3ds Max", "ZBrush", "Substance Designer", "Substance Painter", "Photoshop", "Shader Graph", "C#"],
        summary:
            "동화 『빨간 모자』를 현대 범죄 도시로 재해석한 스타일라이즈드 2.5D 액션 플랫포머입니다. 주거·배수로·갱단·보스 4개 구역의 공간 설계부터 에셋 제작, 셰이더와 환경 시스템 구축, Unity 씬 통합까지 배경 전체를 맡았습니다.",
        images: ["00.jpg", "01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg"],
        captions: [
            "보스 구역 · 늑대 실루엣으로 보스 공간의 정체성을 강조",
            "갱단 구역 · 컨테이너·감시탑·경고 표지로 점유 영역 표현",
            "주거 구역 · 모듈 조합과 데이터 프리셋으로 만든 건물들",
            "배수로 구역 · 버텍스 애니메이션 수면과 Vertex Color 지반",
            "주거 구역 거리",
            "갱단 구역 입구",
            "Building Generator로 생성한 건물 바리에이션"
        ],
        links: [
            { label: "Notion", url: NOTION("3b110d86fdd580beb48dfb734d112f3a") },
            { label: "GitHub", url: "https://github.com/JiwonEnv/Grimoire" },
            { label: "Project Site", url: "https://jes79.github.io/project-grimoire/#world" }
        ],
        sections: [
            {
                title: "핵심 과제",
                points: [
                    "고정 카메라 횡스크롤 시점에서 플레이 동선과 주요 구조물의 가독성 확보",
                    "정해진 기간 안에 4개 환경 구역 제작",
                    "모듈·공유 재질로 에셋 재사용성과 관리 효율 확보",
                    "1920×1080 / 60 FPS를 유지하면서 포트폴리오 수준의 비주얼 완성"
                ]
            },
            {
                title: "Building Generator · 데이터 기반 건물 생성",
                body:
                    "반복되는 도시 건물을 하나씩 만들지 않고, Core(로비·중간층·옥상)와 Attachment 모듈을 규격화한 뒤 ScriptableObject 프리셋과 Seed로 조립합니다. 형태(BuildingStyleSO)와 재질(BuildingMaterialStyleSO)을 분리하고, Material Property Block으로 공유 머티리얼을 유지한 채 건물별 색상·오염·노이즈·창문 점등을 바꿉니다.",
                image: "07.jpg"
            },
            {
                title: "머티리얼 세트와 셰이더",
                body:
                    "넓은 면은 Substance Designer 타일, 금속 프레임은 Trim Sheet, 간판·데칼은 Atlas, 보스 타워 같은 고유 에셋은 Unique Texture로 역할을 나눴습니다. BuildingLit 셰이더는 기본 색상·오염·노이즈·림라이트를 단계별로 합성하고 ORM 채널 패킹으로 PBR 속성을 관리합니다.",
                image: "09.jpg"
            },
            {
                title: "공유 머티리얼 세트",
                body: "표면 5종과 유리·발광 4종을 공용 머티리얼로 묶고, 건물별 차이는 인스턴스 값으로만 바꿔 머티리얼 복제를 줄였습니다.",
                image: "08.jpg"
            },
            {
                title: "배수로 · 흐르는 수면과 지반 페인팅",
                body:
                    "200m 수면을 48m 모듈 4개로 나눠 반복·컬링할 수 있게 하고, 월드 좌표 기반 RiverFlow 함수로 모듈 경계의 흐름 단절을 없앴습니다. 지반은 Vertex Color R·G·B 채널에 균열·오염·물웅덩이를 직접 페인팅해 반복 타일의 단조로움을 줄였습니다.",
            },
            {
                title: "모듈 키트와 제작 파이프라인",
                body: "Reference → Blockout → Module / High → Bake → Texture → Shader → Unity → Lighting → Optimization",
                image: "10.jpg"
            }
        ]
    },

    {
        id: "gothic-chapel",
        title: "Ruined Gothic Chapel",
        subtitle: "Unreal Engine 5.6 · 개인 환경 아트",
        tags: ["Unreal"],
        status: "",
        role: "Environment Artist (개인)",
        period: "2026.09 – 2026.10",
        team: "개인 프로젝트",
        engine: "Unreal Engine 5.6",
        tools: ["Unreal Engine 5", "Tripo 3D", "Blender", "Nanite", "GPT (MCP·CLI)"],
        summary:
            "서쪽부터 무너져 내린 13–14세기 영국 고딕 예배당입니다. AI 3D 생성 도구 3종을 같은 기준으로 비교해 Tripo를 고르고, 건축 모듈과 소품 30종을 만들어 UE5에서 조립·룩 개발·최적화까지 진행했습니다.",
        images: ["00.jpg", "01.jpg", "02.jpg"],
        captions: [
            "최종 화면 · 짙은 먹구름과 금빛 석양",
            "초기 모듈 배치 단계",
            "Tripo로 생성한 건축 모듈과 소품·잔해 30종"
        ],
        links: [
            { label: "Notion", url: NOTION("3bf10d86fdd5802fa5fbcad42e4baf42") },
            { label: "GitHub", url: "https://github.com/JiwonEnv/Unreal-Engine-5-Ruined-Gothic-Chapel-Environment" }
        ],
        stats: [
            { value: "30 / 30", label: "에셋 생성 성공 (재생성 0회)" },
            { value: "107", label: "배치 인스턴스" },
            { value: "-26%", label: "드로우콜 561 → 413" },
            { value: "-93%", label: "원경 나무 LOD3 삼각형" }
        ],
        sections: [
            {
                title: "구조 규칙",
                body:
                    "내부 벽부 기둥, 리브 볼트의 시작점, 외부 버트레스를 같은 Bay 경계 축에 정렬했습니다. 붕괴가 랜덤 장식이 아니라 실제 구조가 무너진 결과로 보이도록 서쪽 붕괴 → 중앙 부분 파손 → 동쪽 제단 보존 순서로 조립했습니다."
            },
            {
                title: "AI 도구 비교와 역할 분담",
                body:
                    "같은 입력 이미지와 100점 기준으로 Tripo 80 / Meshy 76 / VARCO 58점을 매겨 접합면이 가장 평평한 Tripo를 정상형 구조 모듈에 썼습니다. 건축 규격·모듈 분할·파손 위치·피벗 기준은 직접 정하고, AI는 초기 형태 생성과 임포트·배치 반복에 활용했습니다."
            },
            {
                title: "나나이트와 LOD",
                body:
                    "돌·목재·건축 모듈 25종에 Nanite를 적용하고(원본 형태 유지), 원경 나무는 LOD 4단계로 나눠 마지막 단계에서 74,226 → 5,196 tri로 줄였습니다. 같은 카메라 220프레임 중앙값 기준 드로우콜이 561에서 413으로 줄었습니다.",
                image: "03.jpg"
            },
            {
                title: "배운 점",
                body:
                    "하늘 상단 왜곡을 고치려 하늘을 교체하자 원래 분위기가 사라졌습니다. 원래 컨셉으로 돌아가 왜곡만 수정했고, 문제가 해결됐는지와 함께 장면의 인상이 유지되는지도 확인해야 한다는 점을 배웠습니다."
            }
        ]
    },

    {
        id: "ai-env-pipeline",
        title: "AI-Assisted Environment Pipeline",
        subtitle: "Unity 6.3 URP · 사이버펑크 배경 아트 기술 템플릿",
        tags: ["Unity", "Tech Art"],
        status: "",
        role: "기획 · 프로그래밍 · 배경 아트 · 테크니컬 아트",
        period: "2026",
        team: "개인 프로젝트",
        engine: "Unity 6.3 URP",
        tools: ["Unity", "Shader Graph", "C#", "ScriptableObject", "Decal", "Substance Painter"],
        summary:
            "Unity 6.3 URP에서 배경 아트 제작에 반복해서 쓰이는 기능(건물 생성, Shader Graph, Decal, Vertex Animation, AI 활용 파이프라인)을 직접 구축하고 검증한 기술 템플릿입니다. 언제 어떤 기술을 고르는지, 장단점과 관리 방법까지 함께 기록했습니다.",
        images: ["00.jpg", "01.jpg", "02.jpg", "03.jpg", "04.jpg"],
        captions: [
            "기술 템플릿 테스트 씬 · 간판·데칼·건물",
            "BuildingTest · SignTest",
            "건물 생성 SampleScene 전체",
            "1층 로비 · 쇼윈도",
            "Main Camera 뷰"
        ],
        links: [
            { label: "Notion", url: NOTION("5fd10d86fdd5820fa7e10188633f2eda") },
            { label: "GitHub", url: "https://github.com/JiwonEnv/Unity-AI-Assisted-Environment-Pipeline" }
        ],
        sections: [
            {
                title: "목표",
                body:
                    "개별 기능을 하나씩 구현하는 데서 끝나지 않고, 이후 모든 환경 프로젝트에서 다시 쓸 수 있는 기술 기반을 만드는 것이 목표입니다. 여기서 만든 건물 생성기와 셰이더 구조는 Grimoire 팀 프로젝트의 주거 구역 제작에 그대로 이어졌습니다."
            }
        ]
    },

    {
        id: "procedural-level",
        title: "UE5 Procedural Level Generation",
        subtitle: "Unreal Engine 5.8 · C++ 런타임 플러그인 · 기술 템플릿",
        tags: ["Unreal", "Tech Art"],
        status: "",
        role: "기획 · 프로그래밍 · 레벨 설계",
        period: "2026.11 –",
        team: "개인 프로젝트",
        engine: "Unreal Engine 5.8",
        tools: ["C++", "Unreal Engine 5", "Python (Editor Test)", "Multiplayer Replication"],
        summary:
            "미리 만든 방 모듈을 시드에 따라 매번 다른 순서와 연결로 이어 붙이는 모듈 조립형 절차적 맵 생성기입니다. “방은 손으로, 연결은 규칙으로.” 문 소켓 규격, 겹침 검사, 결과 검증, 멀티플레이 시드 동기화까지 재사용 가능한 플러그인으로 정리했습니다.",
        images: ["00.jpg", "01.jpg", "02.jpg", "03.jpg"],
        captions: [
            "seed 535117761",
            "seed 2037773057",
            "seed 1873600385",
            "seed 1040415745 · 모두 같은 방 모듈 8종, 시드만 다릅니다"
        ],
        links: [
            { label: "GitHub", url: "https://github.com/JiwonEnv/UE5-Procedural-Level-Generation" },
            { label: "Wiki", url: "https://github.com/JiwonEnv/UE5-Procedural-Level-Generation/wiki" },
            { label: "Notion", url: NOTION("40d10d86fdd580c7989cd03419467050") }
        ],
        sections: [
            {
                title: "주요 기능",
                points: [
                    "시드 재현 · 같은 시드는 어느 컴퓨터에서든 같은 맵",
                    "문 소켓 연결 · 위치·방향·폭이 맞는 문끼리만 연결, 고리 동선 생성",
                    "흐름 고정 · 시작·허브·끝 방은 고정하고 그 사이만 랜덤",
                    "결과 검증 · 역할별 개수, 겹침, 양방향 문, 도달 가능성, 막다른 통로 검사",
                    "멀티플레이 · 서버는 시드 하나만 복제하고 모두가 같은 맵을 생성",
                    "자동 검사 · 에디터 200시드 검사와 게임 실행 자가 검사"
                ]
            },
            {
                title: "생성 흐름",
                body: "시드 → 시작 방 → 허브 연결 → 빈 문에 방·통로 붙이기 (겹치면 재시도) → 끝 방 → 막다른 통로 정리 → 검증 통과 시 그레이박스 빌드 → 내비메시·콘텐츠 배치"
            }
        ]
    },

    {
        id: "dreamcore",
        title: "Dream Movers · Oil Pastel Dreamcore",
        subtitle: "1–4인 협동 게임 · UE5 → Unity 6.3 URP 이전 중",
        tags: ["Unity", "Unreal", "Tech Art"],
        status: "진행 중",
        role: "기획 · 프로그래밍 · 배경 아트 · 테크니컬 아트",
        period: "2026.11 –",
        team: "개인 프로젝트",
        engine: "Unreal Engine 5 → Unity 6.3 URP",
        tools: ["HLSL", "Unity URP", "Netcode for GameObjects", "Tripo 3D", "C#"],
        summary:
            "AI로 생성한 서로 다른 에셋을 셰이더 하나로 한 화풍에 묶을 수 있는지 실험하는 프로젝트입니다. 오일 파스텔·색연필 풀스크린 셰이더를 입히고, 꿈이 깨질수록 색이 빠지고 연필 스케치만 남는 연출을 실제 협동 플레이 안에서 검증합니다.",
        images: ["00.jpg", "01.jpg", "02.jpg"],
        captions: [
            "테스트 맵 전체 (UE5 버전)",
            "뒷방 · 종이 질감과 연필 외곽선",
            "1인칭 실로 잡기"
        ],
        links: [
            { label: "GitHub", url: "https://github.com/JiwonEnv/Unity6-Dreamcore-MultiGame" },
            { label: "Notion", url: NOTION("40d10d86fdd580ddb95de75d2a4f088c") }
        ],
        sections: [
            {
                title: "오일 파스텔 포스트 프로세스 (5단계)",
                points: [
                    "Kuwahara 필터 · 색을 붓 터치 크기의 덩어리로 뭉개 유화처럼",
                    "종이 결 위의 안료 · 절차적 종이 질감과 표면 방향 해칭",
                    "연필 외곽선 · 깊이·노멀 차이로 선을 긋고 약간 흔들리게",
                    "별 모양 반짝임 · 유리·황동처럼 밝고 매끈한 픽셀에만 4각 별",
                    "꿈 붕괴 · Collapse 값이 오를수록 채도가 빠지고 스케치만 남음"
                ]
            },
            {
                title: "환경 계획",
                body:
                    "첫 꿈은 드림코어 + 빈티지 골동품 + 봉제 인형 컨셉의 골동품 저택(방 7개)입니다. 벽·바닥·계단·선반은 직접 모델링하고, 소품은 Tripo로 생성한 뒤 3천 tri 이하로 리토폴로지합니다. 맵은 Procedural Level Generation 플러그인으로 판마다 새로 조립됩니다."
            }
        ]
    },

    {
        id: "vr-smart-city",
        title: "VR Smart City · 지하철 혼잡도 안내",
        subtitle: "Unity 6 URP · VR · 4인 팀 프로젝트",
        tags: ["Unity", "Team"],
        status: "",
        role: "Project Lead · Game Designer · Environment Artist",
        period: "2026.04 – 2026.05",
        team: "4인 (기획·아트 1 · 아트 1 · 개발 2)",
        engine: "Unity 6000.3",
        tools: ["Blender", "Procreate", "Illustrator", "Shader Graph", "URP Decal", "Miro"],
        summary:
            "지하철 이용자가 승강장과 출구의 혼잡 정보를 VR 공간에서 미리 확인하는 스마트 시티 콘텐츠입니다. 주 무대인 지하철 공간의 환경 모델링·텍스처·씬 구성을 맡았고, Trim Sheet를 처음 적용해 반복 에셋의 관리 효율을 높였습니다.",
        images: ["00.jpg", "01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"],
        captions: [
            "직접 모델링한 지하철 승강장",
            "혼잡도에 따라 바뀌는 홀로그램 안내 (Shader Graph)",
            "벽·바닥 모듈과 출입구 구조",
            "승강장 주요 에셋",
            "Trim Sheet · Base / Metallic / Normal",
            "Decal Projector로 배치한 광고 그래픽"
        ],
        links: [
            { label: "Notion", url: NOTION("3b110d86fdd580abacb6e6fb553d3184") },
            { label: "GitHub", url: "https://github.com/JiwonEnv/Unity-VR-Smart-City" }
        ],
        sections: [
            {
                title: "환경 제작",
                points: [
                    "벽·바닥·천장·기둥·승강장 구조물을 반복 조립 가능한 모듈로 직접 모델링",
                    "Procreate로 붉은·흰·푸른 타일 텍스처와 노멀 표현 제작",
                    "경계석·점자 블록·금속 패널·몰딩을 하나의 Trim Sheet로 공유",
                    "역명·광고 그래픽은 URP Decal Projector로 분리해 배치"
                ]
            },
            {
                title: "홀로그램 혼잡도 표시",
                body:
                    "지하철 미도착 시 ‘대기’(파랑), 도착 후 탑승구 혼잡도에 따라 ‘원활’(초록)·‘보통’(주황)·‘혼잡’(분홍)으로 바뀌는 홀로그램을 Shader Graph로 만들었습니다. 어두운 지하 공간에서도 배경과 분리되도록 Emission과 움직이는 패턴을 썼습니다."
            }
        ]
    },

    {
        id: "extraction-shooter",
        title: "Escape From Nyankov",
        subtitle: "Unity 6 · 쿼터뷰 익스트랙션 슈터 · 4인 팀 프로젝트",
        tags: ["Unity", "Team"],
        status: "",
        role: "Project Lead · Game Designer · Environment Artist",
        period: "2026.02 – 2026.03",
        team: "4인 (기획·아트 1 · 아트 1 · 개발 2)",
        engine: "Unity 6000.3",
        tools: ["Unity Terrain", "Blender", "Miro"],
        summary:
            "크래프팅과 구간 해금 구조를 결합한 싱글 플레이 쿼터뷰 슈터입니다. 팀장으로 일정과 방향을 관리하면서 게임·레벨 기획과 Unity 전체 환경 제작을 맡아, 플레이 가능한 3D 환경을 처음부터 끝까지 구축했습니다.",
        video: "https://www.youtube.com/embed/8myXD72H0c0",
        images: ["00.jpg", "01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"],
        captions: [
            "2단계 도로 캠프",
            "1단계 숲 캠프",
            "인게임 탑 뷰",
            "인게임 화면",
            "벙커 허브",
            "직접 모델링한 로우폴리 구조물"
        ],
        links: [
            { label: "Notion", url: NOTION("3b110d86fdd5801f88c5ed511cecbd8e") },
            { label: "GitHub", url: "https://github.com/JiwonEnv/Unity-3D-Top-Down-Shooter-Production" },
            { label: "Video", url: "https://youtu.be/8myXD72H0c0" }
        ],
        sections: [
            {
                title: "레벨 구조",
                body:
                    "벙커 허브(안전 구역) → 1단계 숲 캠프 → 다리 복구 → 2단계 도로 캠프 → 탈출. 구역 해금은 메뉴의 숫자가 아니라 파손된 다리가 복구되는 실제 환경 변화로 표현했습니다."
            },
            {
                title: "Terrain 기반 야외 환경",
                points: [
                    "밝은 흙·어두운 흙 Terrain Layer로 풀과 흙길의 경계를 자연스럽게 연결",
                    "이동 경로는 식생을 줄여 동선이 읽히게, 가장자리는 밀도를 높여 시야 차폐",
                    "초기 레벨을 플레이 테스트로 반복 수정해 이동·전투·보상 공간을 구분"
                ]
            },
            {
                title: "회고",
                body:
                    "에디터와 빌드의 포스트 프로세싱·조명 차이, 외부 에셋으로 인한 용량 증가, 직접 만든 모델의 텍스처 부족을 한계로 정리했고, 이후 프로젝트에서 직접 텍스처를 제작하고 중간 빌드로 화면을 검증하는 방식으로 개선했습니다."
            }
        ]
    },

    {
        id: "pixel-art",
        title: "3D Pixel Art Lab",
        subtitle: "Unity 6 URP · 3D 픽셀 배경 기술 연구",
        tags: ["Unity", "Tech Art"],
        status: "",
        role: "테크니컬 아트 · 배경",
        period: "2026.11",
        team: "개인 프로젝트",
        engine: "Unity 6 URP 17.3",
        tools: ["HLSL", "C# RenderGraph Feature", "URP"],
        summary:
            "3D 장면을 저해상도 픽셀 버퍼에 그려 디테일한 배경과 도트 캐릭터를 섞는 기술 연구입니다. 픽셀화·눈 쌓임·비에 젖음·웅덩이 반사·안개 같은 배경 기술을 하나씩 구현하고, 언제 쓰고 어떻게 관리하는지 기록했습니다.",
        images: ["00.jpg", "01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"],
        captions: ["밤 등불", "반실사 숲", "웅덩이 · 반사", "노을 3색", "날씨", "탐험 씬"],
        links: [
            { label: "GitHub", url: "https://github.com/JiwonEnv/Unity6-3D-Pixel-Art-Lab" },
            { label: "Wiki", url: "https://github.com/JiwonEnv/Unity6-3D-Pixel-Art-Lab/wiki" },
            { label: "Notion", url: NOTION("41310d86fdd580a7af9fd1f146aa43a1") }
        ],
        sections: [
            {
                title: "구현한 기술",
                points: [
                    "픽셀 카메라 · 360p 버퍼 + 정수 배율 확대, 텍셀 격자 스냅, 서브픽셀 스크롤 보정",
                    "툰 조명 · 광원마다 4단 밴드, 색으로 표현한 그림자",
                    "선화 · 물체 ID 버퍼로 물체 경계 > 깊이 > 법선 순 1픽셀 선",
                    "날씨 · 젖음과 마름, 4단계 눈 쌓임과 사라지는 발자국",
                    "웅덩이 · 차오르는 웅덩이, 빗방울 파문, 평면 반사",
                    "생활 조명 · 낮밤 등불, 계단식 일렁임, 가까운 4개만 그림자"
                ]
            }
        ]
    },

    {
        id: "jelly-lab",
        title: "Stylized Jelly Lab",
        subtitle: "Unreal Engine 5.8 · 머티리얼 연구",
        tags: ["Unreal", "Tech Art"],
        status: "",
        role: "테크니컬 아트",
        period: "2026",
        team: "개인 프로젝트",
        engine: "Unreal Engine 5.8",
        tools: ["Material Graph", "Substance Painter", "HLSL", "Python"],
        summary:
            "스타일라이즈드 젤리 머티리얼과 셰이딩, 말랑한 변형 표현, Substance Painter 연동 파이프라인을 실험한 연구입니다. 아래 결과는 모두 같은 마스터 머티리얼에서 슬라이더 값만 바꾼 것입니다.",
        images: ["00.jpg", "01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg"],
        grid: true,
        captions: ["⑦ 통합", "① 단색", "② 두께", "③ 투과", "④ 다색 빛", "⑤ 그림체", "⑥ 붓질 + 유화", "⑧ 속 글리터"],
        links: [
            { label: "GitHub", url: "https://github.com/JiwonEnv/UE5-Stylized-Jelly-Lab" },
            { label: "Wiki", url: "https://github.com/JiwonEnv/UE5-Stylized-Jelly-Lab/wiki" }
        ],
        sections: [
            {
                title: "머티리얼 기능",
                points: [
                    "두께 흡수색 · 얇은 곳은 밝고 투명, 두꺼운 곳은 진하고 탁하게 (Painter 두께 맵)",
                    "Thin Translucent 투과 · 뒤 배경이 젤리 색으로 물들어 비침",
                    "다색 빛 · 3색 그라데이션, 2색 림 라이트, 박막 무지개빛",
                    "그림체 · 셀 3톤, 붓 자국 단위 색 면, Kuwahara 유화 필터 (스텐실로 젤리에만)",
                    "게임용 경량판 · 노드 20개 · 파라미터 9개"
                ]
            }
        ]
    },

    {
        id: "unity-jelly-lab",
        title: "Jelly Shader Lab · Unity",
        subtitle: "Unity 6 URP · HLSL 스타일라이즈드 젤리 셰이더 연구",
        tags: ["Unity", "Tech Art"],
        status: "",
        role: "테크니컬 아트",
        period: "2026.11",
        team: "개인 프로젝트",
        engine: "Unity 6 (6000.3.9f1) · URP 17.3 Forward+",
        tools: ["HLSL", "C#", "URP", "Custom ShaderGUI", "ScriptableObject", "Git LFS"],
        summary:
            "셰이더 그래프 없이 HLSL로 직접 작성한 스타일라이즈드 젤리 셰이더를 v1부터 Final까지 다듬은 연구입니다. 두께 흡수, 투과, Oklab 색, 속 글리터, 글래스모피즘, 툰 셰이딩 등 효과 10개를 레이어로 쌓고, C# 스프링 기반의 말랑한 정점 변형을 실험했습니다.",
        images: ["00.jpg", "01.jpg", "02.jpg", "06.jpg"],
        captions: [
            "StylizedJellyURP_Final · Pink Bunny",
            "같은 머티리얼에서 효과를 하나씩 켠 순서 · 전부 끔 → 그라디언트 → 두께 흡수 → 투과 → 툰 → 유리 비침 → 속 글리터 → 림·아웃라인",
            "머티리얼 하나 + 색 세트 파일 하나로 만든 6가지 색 (JellyColorPalette · MaterialPropertyBlock)",
            "출렁임 포즈 · 기본 / 착지 squash / 점프 stretch / 흔들림 / 충돌 덴트"
        ],
        links: [
            { label: "GitHub", url: "https://github.com/JiwonEnv/Unity6-Jelly-Lab" },
            { label: "셰이더 가이드", url: "https://github.com/JiwonEnv/Unity6-Jelly-Lab/blob/main/Docs/JellyShaderGuide.ko.md" },
            { label: "개발 노트", url: "https://github.com/JiwonEnv/Unity6-Jelly-Lab/blob/main/Docs/%EA%B0%9C%EB%B0%9C%EB%85%B8%ED%8A%B8.ko.md" }
        ],
        sections: [
            {
                title: "효과 레이어 구조",
                body: "한 패스의 프래그먼트 셰이더 안에서 효과 10개가 순서대로 쌓입니다. 모든 레이어는 머티리얼 토글로 켜고 끌 수 있고, 버전별 셰이더와 머티리얼을 남겨 JellyStudio에서 바로 비교합니다.",
                image: "03.jpg",
                points: [
                    "몸통: Oklab 그라디언트 · 두께 흡수",
                    "빛: 표면 반사 · 서브서피스 투과 · 툰 셰이딩 (표면 직접광만 계단으로)",
                    "속: 글래스모피즘 · 내부 굴절 · 6개 깊이의 속 글리터",
                    "가장자리: 듀얼 림 · 픽셀 단위 인버티드 헐 아웃라인"
                ]
            },
            {
                title: "두께 맵 없이 두께 표현",
                body: "시선 각도(N·V)와 높이로 두께를 추정하고 Beer–Lambert 지수 곡선으로 흡수색을 계산합니다. 지수를 그대로 노출하지 않고 '얇은 가장자리 폭' 파라미터로 바꿔 조절을 예측 가능하게 만들었습니다.",
                image: "04.jpg"
            },
            {
                title: "속 글리터 · 고정 하이라이트",
                body: "반짝이를 표면에 찍으면 스티커처럼 붙어 보여서, 몸 안 6개 깊이의 3D 셀에 랜덤 기울기의 거울 조각을 배치했습니다. 깊이마다 시차가 생기고 깊을수록 흡수로 흐려집니다. 하이라이트는 카메라에 붙은 가상 광원을 써서 조명을 모두 꺼도 일러스트처럼 같은 자리에 남습니다.",
                image: ["glitter.mp4", "highlight.mp4"]
            },
            {
                title: "Oklab으로 색 섞기",
                body: "RGB 보간은 중간이 회색으로 빠지고, HSV 색상환 회전은 두 색이 거의 반대일 때 몸을 가로지르는 경계선이 생겼습니다. v7부터 Oklab 직선 보간과 채도 보정으로 바꿔, 새 색 세트를 만들 때 셰이더를 의식하지 않아도 되게 했습니다.",
                image: "05.jpg"
            },
            {
                title: "출렁임 · 정점 변형",
                body: "소프트바디 대신 역할을 나눴습니다. 충돌은 캡슐, 출렁임은 C# 감쇠 스프링 몇 개, 모양은 GPU 정점 셰이더가 맡습니다. ShadowCaster·DepthOnly 패스도 직접 작성해 그림자와 외곽선까지 같은 모양으로 변형됩니다.",
                image: "landing.mp4",
                points: [
                    "부피 보존 squash·stretch, 착지 퍼짐, 충돌 덴트",
                    "기울기를 높이의 제곱만큼 줘서 막대처럼 기울지 않고 휘어지게",
                    "런타임에는 머티리얼 복사본과 MaterialPropertyBlock을 써서 에셋 값 보존"
                ]
            }
        ]
    },

    {
        id: "platformer-2d",
        title: "2D Platformer Stage",
        subtitle: "Unity 2D · Vertical Slice · 개인 프로젝트",
        tags: ["Unity", "2D"],
        status: "",
        role: "기획 · 2D 아트 · 레벨 · 프로그래밍",
        period: "2026.02",
        team: "개인 프로젝트",
        engine: "Unity 2022.3 URP",
        tools: ["Photoshop", "Tilemap", "Animator", "C#"],
        summary:
            "Silksong에서 영감을 받아 한 스테이지를 기획하고, 2D 이미지 소스부터 레벨 구성, 전투·적·체크포인트·리스폰·장면 전환까지 Unity에서 직접 구현한 Vertical Slice입니다.",
        video: "https://www.youtube.com/embed/ahu0SdznyfA",
        images: ["00.jpg", "01.jpg", "02.jpg", "03.jpg"],
        captions: ["스테이지 화면", "전경·중경·배경 레이어", "환경 애니메이션", "직접 그린 배경 오브젝트·캐릭터 스프라이트"],
        links: [
            { label: "Notion", url: NOTION("49310d86fdd583b5a0da0151f9e70c9f") },
            { label: "GitHub", url: "https://github.com/JiwonEnv/Unity-2D-Platformer-Stage-Production" },
            { label: "Video", url: "https://youtu.be/ahu0SdznyfA" }
        ],
        sections: [
            {
                title: "제작 방식",
                points: [
                    "대형 배경·환경 프랍·지형 타일·캐릭터 프레임을 용도별 Sprite로 분리",
                    "64타일 TileSet 2종으로 지면·발판 조립, Floor 프리팹 Variant로 빠른 변형",
                    "Sorting Order·크기·명도·선명도로 평면 이미지 안에 깊이 표현",
                    "안개·빛줄기·반딧불 등 환경 애니메이션으로 분위기 보강"
                ]
            }
        ]
    },

    {
        id: "hati-undercity",
        title: "HATI : Undercity",
        subtitle: "Unreal Engine 5.8 · 레벨 디자인 · 3인칭 액션 어드벤처",
        tags: ["Unreal"],
        status: "진행 중 · 기획·레퍼런스 단계",
        role: "기획 · 레벨 디자인 · 배경 · 테크니컬 아트",
        period: "2026.11 – 2027.04 (예정)",
        team: "개인 프로젝트",
        engine: "Unreal Engine 5.8",
        tools: ["Unreal Engine 5", "PCG Biome Core", "Python"],
        summary:
            "자체 기획 『HATI – 남겨진 자들의 기록』을 바탕으로, 23세기 거대 셸터 도시의 최하층을 블록아웃 → 플레이테스트 → 아트 패스 순서로 만드는 레벨 디자인 프로젝트입니다.",
        images: ["00.jpg"],
        captions: ["셸터 바깥 PCG Biome 테스트 · 약 16,700개 자동 배치"],
        links: [
            { label: "GitHub", url: "https://github.com/JiwonEnv/UE5-HATI-Undercity-LevelDesign" },
            { label: "Notion", url: NOTION("42310d86fdd5808685f6f84480ed99f4") }
        ],
        sections: [
            {
                title: "블록아웃 규칙",
                body:
                    "모든 블록아웃 머티리얼은 월드 좌표 그리드(큰 칸 1m, 작은 칸 25cm)이고, 색으로 의미를 나눕니다. 바닥·벽·주 동선·엄폐물·오르기 구간·위험 지역·상호작용·접근 불가 구역을 색만 보고 읽을 수 있게 했습니다. 스케일 짐(L_Dev_ScaleGym)에서 엄폐 높이·점프 간격·경사·계단 기준을 직접 걸어 보며 정했습니다."
            },
            {
                title: "PCG Biome Core 테스트",
                body:
                    "Epic의 PCG Biome Core를 오염 구역·폐기물 적치장 같은 ‘환경 구역 클러터’ 도구로 쓸 수 있는지 시험했습니다. 메시 바닥에서는 Get Landscape Data 때문에 0개가 생성되는 원인을 확인했고, 랜드스케이프 기반 실외 테스트에서는 약 16,700개 생성에 성공했습니다."
            }
        ]
    },

    {
        id: "substance-materials",
        title: "Substance Designer Materials",
        subtitle: "Substance 3D Designer · 절차적 재질",
        tags: ["Tech Art"],
        status: "",
        role: "머티리얼 아트",
        period: "2026",
        team: "개인 작업",
        engine: "Substance 3D Designer 16",
        tools: ["Substance Designer"],
        summary:
            "게임 환경용 스타일라이즈드 절차적 재질 모음입니다. 재질마다 .sbs 원본, 내보낸 텍스처, 미리보기를 정리해 GitHub로 관리합니다.",
        images: ["00.jpg", "01.jpg"],
        grid: true,
        captions: [
            "flagstone_floor_a · Voronoi, Flood Fill, Bevel, Slope Blur, Curvature",
            "stone_brick_wall_a · Tile Generator, Flood Fill, Bevel, Slope Blur, Directional Warp"
        ],
        links: [{ label: "GitHub", url: "https://github.com/JiwonEnv/substance-designer-materials" }],
        sections: []
    }
];

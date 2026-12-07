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
                body: "반복되는 도시 건물을 하나씩 만들지 않고, Core(로비·중간층·옥상)와 Attachment 모듈을 규격화한 뒤 ScriptableObject 프리셋과 Seed로 조립합니다. 형태(BuildingStyleSO)와 재질(BuildingMaterialStyleSO)을 분리하고, Material Property Block으로 공유 머티리얼을 유지한 채 건물별 색상·오염·노이즈·창문 점등을 바꿉니다.",
                image: "07.jpg"
            },
            {
                title: "머티리얼 세트와 셰이더",
                body: "넓은 면은 Substance Designer 타일, 금속 프레임은 Trim Sheet, 간판·데칼은 Atlas, 보스 타워 같은 고유 에셋은 Unique Texture로 역할을 나눴습니다. BuildingLit 셰이더는 기본 색상·오염·노이즈·림라이트를 단계별로 합성하고 ORM 채널 패킹으로 PBR 속성을 관리합니다.",
                image: "09.jpg"
            },
            {
                title: "공유 머티리얼 세트",
                body: "표면 5종과 유리·발광 4종을 공용 머티리얼로 묶고, 건물별 차이는 인스턴스 값으로만 바꿔 머티리얼 복제를 줄였습니다.",
                image: "08.jpg"
            },
            {
                title: "배수로 · 흐르는 수면과 지반 페인팅",
                body: "200m 수면을 48m 모듈 4개로 나눠 반복·컬링할 수 있게 하고, 월드 좌표 기반 RiverFlow 함수로 모듈 경계의 흐름 단절을 없앴습니다. 지반은 Vertex Color R·G·B 채널에 균열·오염·물웅덩이를 직접 페인팅해 반복 타일의 단조로움을 줄였습니다."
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
        stats: [
            { value: "30 / 30", label: "에셋 생성 성공 (재생성 0회)" },
            { value: "107", label: "배치 인스턴스" },
            { value: "-26%", label: "드로우콜 561 → 413" },
            { value: "-93%", label: "원경 나무 LOD3 삼각형" }
        ],
        images: ["00.jpg", "01.jpg", "02.jpg", "04.jpg", "c3.jpg"],
        captions: ["최종 화면 · 짙은 먹구름과 금빛 석양", "초기 모듈 배치 단계", "Tripo로 생성한 건축 모듈과 소품·잔해 30종", "원경 나무 LOD0 · 74,226 tri", "원경 나무 LOD3 · 5,196 tri"],
        links: [
            { label: "Notion", url: NOTION("3bf10d86fdd5802fa5fbcad42e4baf42") },
            { label: "GitHub", url: "https://github.com/JiwonEnv/Unreal-Engine-5-Ruined-Gothic-Chapel-Environment" }
        ],
        sections: [
            {
                title: "목표와 역할 분담",
                body: "“GPT를 제작 도구와 연결하면 3D 환경 작업을 어디까지 진행할 수 있을까?”에서 출발했습니다. 모듈 설계·도안 기준·컨셉 판단·검수는 제가 맡고, Tripo 생성 요청·파일 정리·임포트·배치·나나이트/LOD 설정은 MCP·CLI로 연결한 GPT가 맡았습니다."
            },
            {
                title: "구조 규칙과 모듈 분할",
                body: "1 Bay = 4 × 6m, 3 Bay 단일 본당(내부 6 × 12m)으로 규격을 정했습니다. 벽부 기둥·리브 볼트 시작점·버트레스를 같은 Bay 축에 맞춰, 서쪽 붕괴 → 중앙 부분 파손 → 동쪽 제단 보존 순서가 실제 구조 붕괴로 읽히게 했습니다.",
                points: ["건축 모듈 22종 + 소품·잔해 8종", "도안마다 개별 에셋으로 만들어 조합·반복 배치", "Blender에서 cm 단위 크기·방향·바닥 중앙 피벗 보정, 벽 높이는 블록아웃 규격 5.5m"]
            },
            {
                title: "AI 도구 비교와 생성",
                body: "같은 입력 이미지와 100점 기준(접합성 → 구조 정확도 → 수정 편의성 → 형태 → 재질)으로 Tripo 80 / Meshy 76 / VARCO 58점을 매겼습니다. 접합면이 가장 평평한 Tripo를 골랐고, 30개 요청을 미리 검증해 30/30을 재생성 없이 생성했습니다(총 900크레딧)."
            },
            {
                title: "분위기를 지키는 수정",
                body: "하늘 상단 왜곡을 고치려 하늘을 교체하자 먹구름과 금빛 석양이라는 원래 인상이 사라졌습니다(왼쪽). 원래 컨셉으로 돌아가 왜곡만 수정했습니다(오른쪽). 바닥 안개·흐르는 안개·낙엽은 MPC_ChapelWind 하나로 같은 바람 방향을 따르게 묶었습니다.",
                image: ["c1.jpg", "c2.jpg"]
            },
            {
                title: "나나이트와 LOD",
                body: "돌·목재·건축 모듈 25종에 Nanite를 적용하고(Keep Triangle Percent 100%로 원본 형태 유지), 원경 나무는 LOD 4단계로 나눠 마지막 단계에서 74,226 → 5,196 tri로 줄였습니다. 같은 카메라 220프레임 중앙값 기준 드로우콜은 561 → 413입니다. FPS 개선율과 GPU 메모리는 아직 확정하지 않았습니다.",
                image: "03.jpg"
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
        period: "2026.07 – 2026.08",
        team: "개인 프로젝트",
        engine: "Unity 6.3 URP",
        tools: ["Unity 6.3 URP", "Shader Graph", "HLSL Custom Function", "C#", "ScriptableObject", "VFX Graph", "3ds Max", "Blender"],
        summary:
            "Unity 6.3 URP에서 사이버펑크 도시 배경에 반복해서 쓰이는 기능을 직접 만들고 검증한 기술 템플릿입니다. 모듈 건물 생성기, 버텍스 컬러 도로 셰이더, 아틀라스 데칼, 전신주·하천 버텍스 애니메이션, 번개·VFX까지 단계별로 만들고, 실제 맵에서 렌더링 병목을 측정해 줄였습니다.",
        stats: [
            { value: "−79%", label: "Batches 10,585 → 2,265 · 건물 그룹만 껐을 때 (병목 특정)" },
            { value: "−5,164", label: "Batches · Decal Screen Space 전환" },
            { value: "−3,226", label: "Batches · SSAO Off (동일 조건 비교)" },
            { value: "3", label: "버텍스 컬러 마스크 · 균열·오염·웅덩이" }
        ],
        images: ["00.jpg", "01.jpg", "02.jpg", "03.jpg", "04.jpg"],
        captions: ["기술 템플릿 테스트 씬 · 간판·데칼·건물", "BuildingTest · SignTest", "건물 생성 SampleScene 전체", "1층 로비 · 쇼윈도", "Main Camera 뷰"],
        links: [
            { label: "Notion", url: NOTION("5fd10d86fdd5820fa7e10188633f2eda") },
            { label: "GitHub", url: "https://github.com/JiwonEnv/Unity-AI-Assisted-Environment-Pipeline" }
        ],
        sections: [
            {
                title: "목표 · 범위",
                body: "기능을 하나씩 구현하는 데서 끝내지 않고, 어떤 상황에서 어떤 기술을 고르는지, 장단점과 관리 방법까지 기록해 이후 환경 프로젝트에서 다시 쓸 기술 기반을 만드는 것이 목표입니다. 단계마다 목적·사용법·트러블슈팅을 재현 가이드로 남겼습니다.",
                points: [
                    "STEP 3 · 모듈 건물 생성기 + 건물 셰이더 4종",
                    "STEP 4 · 버텍스 컬러 도로 손상 셰이더",
                    "STEP 6 · 아틀라스 데칼 시스템",
                    "STEP 7 · 하천 흐름, 전신주·케이블 자동 배치 (버텍스 애니메이션)",
                    "STEP 8–10 · Light Beam 설계, 번개 섬광, VFX Graph (비·바닥 불)"
                ]
            },
            {
                title: "모듈 건물 생성기",
                body: "건물을 하나씩 만들면 재질·창문 점등·간판까지 반복 작업이 늘어납니다. 형태(BuildingStyleSO)와 재질(BuildingMaterialStyleSO)을 데이터로 나누고, BuildingGenerator가 Lobby·Middle·Roof와 부착물을 조립하게 했습니다. 폭·층수·주거/상업 타입·시드만 바꾸면 다른 건물이 나옵니다.",
                points: [
                    "일반 모듈은 MaterialPropertyBlock으로 색·Dirt·Noise·Tiling 적용",
                    "창문·쇼윈도·간판은 인스턴스 머티리얼로 발광, 창문마다 다른 불빛과 점등 패턴",
                    "셰이더 4종 · BuildingLit · WindowLit · GlassEmission · SignEmission",
                    "모듈 규격·피벗 규칙 표준화 (건물 폭 3m 배수)"
                ],
                image: "c2.jpg"
            },
            {
                title: "버텍스 컬러 도로 손상",
                body: "균열·오염·물웅덩이 위치를 마스크 텍스처 없이 3ds Max에서 버텍스 컬러 R·G·B에 칠하고, RoadDamageLit 셰이더가 채널별 Threshold로 효과를 켭니다. 버텍스 컬러는 위치만 정하고 모양은 노이즈·텍스처가 맡아 그리드 경계가 드러나지 않게 했습니다.",
                points: [
                    "10m × 10m 모듈, 20 × 20 분할 (약 0.5m 간격)",
                    "웅덩이가 바닥 전체에 생김 → PuddleThreshold 0을 0.57로",
                    "칠한 색이 덮이는 문제 → 백업 → Collapse All → Export 순서 확정",
                    "웅덩이는 Metallic 0, Smoothness와 Reflection Probe로 젖은 표면"
                ]
            },
            {
                title: "반복 배치 도구",
                body: "전신주와 전선은 간격을 바꿀 때마다 길이·처짐을 다시 맞춰야 했습니다. PoleLineGenerator가 개수나 전체 길이만으로 전신주를 놓고, 케이블은 두 앵커의 월드 좌표를 셰이더에 넘겨 처짐과 바람 흔들림을 계산합니다. 같은 시드면 같은 처짐이 재현됩니다.",
                points: [
                    "데칼 · 아틀라스 한 칸을 번호로 선택, 같은 조합은 머티리얼 캐시 공유",
                    "하천 200m × 48m를 모듈로 나누고 월드 좌표 흐름으로 이음새 단절 방지",
                    "크기·속도가 다른 노멀맵 2장을 합성해 메쉬 분할 없이 잔물결"
                ],
                image: "c3.jpg"
            },
            {
                title: "렌더링 병목 찾기",
                body: "번개와 야간 조명을 넣은 실제 게임 맵에서 FPS가 11.9까지 떨어졌습니다. Stats·Profiler·Frame Debugger로 그룹을 하나씩 꺼 보며 원인을 좁혔고, 건물 생성기가 만든 세분화된 Renderer 약 3,000개가 그림자·Depth Normal·불투명 패스를 반복 통과하는 구조가 병목임을 확인했습니다.",
                points: [
                    "Building 그룹만 끄면 Batches 10,585 → 2,265",
                    "창문 유리 Cast Shadows Off (원본 프리팹 수정)",
                    "Decal Screen Space 전환 · Batches −5,164, SetPass −2,543",
                    "SSAO Off · Batches −3,226, SetPass −1,604",
                    "한 번에 하나씩 바꾸고 같은 카메라 위치에서 전후 비교"
                ]
            },
            {
                title: "결과 · 남은 과제",
                body: "건물 생성기와 셰이더 구조는 Grimoire 팀 프로젝트의 주거 구역 제작에 이어졌습니다. 남은 과제는 건물 한 채 단위의 Renderer 통합, 원거리 LOD와 구역별 컬링, 같은 조건의 Development Build 재측정입니다."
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
        stats: [
            { value: "200", label: "에디터 시드 검사 전부 통과 (약 17초)" },
            { value: "0", label: "생성 실패 (시드 1–200)" },
            { value: "7–16", label: "한 맵의 모듈 수" },
            { value: "8", label: "샘플 방 모듈 (고정 3 · 방 틀 2 · 통로 3)" }
        ],
        images: ["00.jpg", "01.jpg", "02.jpg", "03.jpg"],
        captions: ["seed 535117761", "seed 2037773057", "seed 1873600385", "seed 1040415745 · 모두 같은 방 모듈 8종, 시드만 다릅니다"],
        links: [
            { label: "GitHub", url: "https://github.com/JiwonEnv/UE5-Procedural-Level-Generation" },
            { label: "Wiki", url: "https://github.com/JiwonEnv/UE5-Procedural-Level-Generation/wiki" },
            { label: "Notion", url: NOTION("40d10d86fdd580c7989cd03419467050") }
        ],
        sections: [
            {
                title: "목표",
                body: "방 모듈 규격, 생성 알고리즘, 런타임 내비메시, 멀티플레이 동기화를 직접 구현하면서, 각 기능을 언제 고르고 어떻게 관리하는지까지 기록했습니다. 결과물은 게임 코드에 의존하지 않는 플러그인 하나(ProcLevelGen)이고, 첫 적용 프로젝트는 꿈 수거반입니다."
            },
            {
                title: "모듈 규격 · 어떤 방이든 맞물리게",
                body: "규격 문서 하나를 단일 기준으로 두고, 이 규칙을 지킨 방은 어떤 순서로 붙여도 맞물리게 했습니다. 방 사이 벽이 두 겹이 되거나 틈이 생기던 문제는 모듈마다 벽을 풋프린트 안쪽으로 절반(10cm)만 짓도록 해서 해결했습니다.",
                points: [
                    "피벗: 풋프린트 정중앙 · 바닥 윗면(Z=0), 90° 단위 회전",
                    "50cm 그리드, 풋프린트는 100cm 배수",
                    "문 소켓 폭 150 / 300, 위치가 같고 마주 보며 폭이 같을 때만 연결",
                    "스폰 포인트·소품이 풋프린트 밖이면 경고"
                ]
            },
            {
                title: "생성 흐름과 흐름 고정",
                body: "시드 → 시작 방(원점) → 허브 → 빈 문에 방·통로 붙이기(겹치면 버리고 재시도) → 끝 방 → 막다른 통로 정리 → 검증 → 그레이박스 빌드 순서입니다. 끝 방은 문 연결 수 기준 BFS로 시작에서 가장 먼 문에 붙여, 연출 순서를 지키면서 판마다 동선이 달라지게 했습니다.",
                image: "c1.jpg"
            },
            {
                title: "멀티플레이 · 길찾기",
                body: "서버는 시드 하나만 복제하고 모든 컴퓨터가 같은 맵을 짓습니다. 조립 안의 무작위 선택은 모두 시드의 FRandomStream만 쓰고, 서버와 클라이언트 맵이 다르면 레이아웃 해시로 비교합니다. 생성 뒤에는 모든 방에 내비메시가 생겼는지 확인합니다.",
                points: [
                    "실패 시 파생 시드로 최대 16회, 서버는 다른 시드로 재시도",
                    "헤드리스 에디터로 만든 테스트 맵에 내비 데이터가 없던 문제 수정",
                    "seed 1040415745로 서버·클라이언트가 같은 8개 모듈을 짓는 것 확인"
                ],
                image: "c2.jpg"
            },
            {
                title: "세 겹 검증",
                body: "조합마다 깨질 수 있어 사람이 몇 판 돌려 보는 것으로는 부족하다고 봤습니다. 생성 직후 검증(역할 수·겹침·양방향 문·도달 가능성·막다른 통로), 에디터 200시드 검사, 게임 실행 자가 검사(-plgselftest)를 두고, 일부러 실패하는 테스트 키트로 실패 처리도 확인합니다."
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
        tools: ["HLSL", "Unity URP", "Netcode for GameObjects", "Unreal Engine 5.8 (C++)", "Steamworks (Facepunch)", "Tripo 3D", "C#"],
        summary:
            "AI로 생성한 서로 다른 에셋을 셰이더 하나로 한 화풍에 묶을 수 있는지 실험하는 프로젝트입니다. 오일 파스텔·색연필 풀스크린 셰이더를 입히고, 꿈이 깨질수록 색이 빠지고 연필 스케치만 남는 연출을 실제 협동 플레이 안에서 검증합니다.",
        images: ["00.jpg", "01.jpg", "02.jpg"],
        captions: ["테스트 맵 전체 (UE5 버전)", "뒷방 · 종이 질감과 연필 외곽선", "1인칭 실로 잡기"],
        links: [
            { label: "GitHub", url: "https://github.com/JiwonEnv/Unity6-Dreamcore-MultiGame" },
            { label: "Notion", url: NOTION("40d10d86fdd580ddb95de75d2a4f088c") }
        ],
        sections: [
            {
                title: "핵심 질문",
                body: "Tripo로 생성한 소품·캐릭터는 에셋마다 텍스처 품질과 스타일이 다르고 이음새가 드러납니다. 이를 오일 파스텔·색연필 포스트 프로세스 하나로 묶을 수 있는지, 렌더 이미지가 아니라 실제 협동 플레이 안에서 확인합니다.",
                points: ["셰이더 하나로 서로 다른 AI 에셋을 한 화풍으로 묶을 수 있을까", "종이 질감과 그레인이 이음새를 얼마나 가려 줄까", "게임 상태(꿈 안정도)를 화풍 변화로 보여 줄 수 있을까"]
            },
            {
                title: "오일 파스텔 포스트 프로세스 (5단계)",
                body: "UE5 버전은 HLSL 파일 하나에 다섯 단계를 넣고, Python 스크립트가 이를 머티리얼 Custom 노드에 붙여 넣고 파라미터를 연결합니다. 셰이더를 고칠 땐 HLSL만 수정하고 스크립트를 다시 실행합니다. Unity에서는 URP Full Screen Pass Renderer Feature로 다시 구현합니다.",
                points: [
                    "Kuwahara 필터 · 색을 붓 터치 크기의 덩어리로 뭉개 유화처럼",
                    "종이 결 위의 안료 · 절차적 종이 질감과 표면 방향 해칭",
                    "연필 외곽선 · 깊이·노멀 차이로 선을 긋고 약간 흔들리게",
                    "별 모양 반짝임 · 유리·황동처럼 밝고 매끈한 픽셀에만 4각 별",
                    "꿈 붕괴 · Collapse 값이 오를수록 채도가 빠지고 스케치만 남음"
                ]
            },
            {
                title: "꿈 붕괴 = 화풍 변화",
                body: "골동품은 꿈꾸는 사람의 기억 조각이라, 납품할수록 꿈 안정도가 떨어지고 그 결과가 Collapse 값으로 화면에 나타납니다.",
                points: [
                    "안정 (100–50%) · 채도 높은 파스텔, 강한 블룸, 별 반짝임",
                    "뒤척임 (50–25%) · 색이 바래고 외곽선 흔들림 증가, 방이 기울어짐",
                    "붕괴 직전 (25–0%) · 채도 거의 0, 종이와 연필 스케치만 남음"
                ]
            },
            {
                title: "환경 계획",
                body: "첫 꿈은 드림코어 + 빈티지 골동품 + 봉제 인형 컨셉의 골동품 저택(방 7개)입니다. 벽·바닥·계단·선반은 직접 모델링하고, 소품은 Tripo로 생성한 뒤 3천 tri 이하로 리토폴로지합니다. 맵은 Procedural Level Generation 플러그인으로 판마다 새로 조립됩니다."
            },
            {
                title: "검증 · Unity 이전",
                body: "UE5로 기술 검증까지 진행한 뒤 Unity 6.3 URP로 옮기고 있습니다. 레벨 생성기와 게임플레이·멀티플레이는 이전을 마쳤고, 오일 파스텔 셰이더는 아직입니다. 큐브로도 재미있는지부터 확인한 뒤에 Tripo 크레딧을 씁니다.",
                points: [
                    "같은 시드에서 UE5와 같은 맵 생성",
                    "혼자 못 드는 25kg 골동품을 둘이 함께 드는지 두 프로세스로 점검",
                    "물리는 서버가 계산, 클라이언트는 잡기·놓기와 시선만 전송",
                    "PlayMode 테스트 3종 + 자가 테스트로 한 라운드·메뉴·몬스터 자동 검증"
                ],
                image: "c1.jpg"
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
            "지하철 이용자가 승강장과 출구의 혼잡 정보를 VR 공간에서 미리 확인하는 스마트 시티 콘텐츠입니다. 팀장으로서 사용자 동선을 기획하고, 주 무대인 지하철 공간의 모델링·텍스처·Decal·홀로그램 셰이더를 직접 제작했습니다. Trim Sheet를 처음 적용해 반복 에셋의 관리 효율을 높였습니다.",
        stats: [
            { value: "4주", label: "제작 기간 (2026.04.06 – 05.04)" },
            { value: "4", label: "혼잡 상태 · 대기 / 원활 / 보통 / 혼잡" },
            { value: "1920×1080", label: "목표 해상도 · 60 FPS" }
        ],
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
                title: "담당 · 동선 기획과 지하철 환경",
                body: "4인 팀(기획·아트 1 · 아트 1 · 개발 2)에서 팀장과 배경 아트를 맡았습니다. 집에서 안내를 받고 역으로 이동해 역·출구 정보를 확인한 뒤 탑승구별 혼잡도를 비교하는 흐름을 Miro로 정리하고, 이를 기준으로 안내 패널과 이동 지점을 배치했습니다.",
                points: ["직접 제작: 벽·바닥·천장·기둥, 승강장 구조물, LED 패널, 의자·자판기 등 일부 소품, 홀로그램 셰이더, Decal", "기존 에셋 활용: 집, 엔딩 씬, NPC, 일부 소품"],
                image: "c1.jpg"
            },
            {
                title: "Tiling Texture와 Trim Sheet 나눠 쓰기",
                body: "넓은 면적에 반복되는 구조는 용도에 따라 두 방식으로 나눴습니다. 벽 타일은 비슷한 색을 겹치고 얼룩·변색을 더해 사용감을 냈고, 줄눈과 굴곡은 Normal Map으로 조명에 반응하게 했습니다. 길게 반복되는 경계석·점자 블록·금속 패널·몰딩은 Trim Sheet 하나에 모아 UV만 옮겨 공유했습니다.",
                points: ["붉은·흰·푸른 벽 타일 3종 · Base / Metallic / Normal", "바닥 기본 타일은 Tiling Texture, 반복 횟수로 공간 크기에 맞춤"],
                image: "c2.jpg"
            },
            {
                title: "Decal로 분리한 광고·역명 그래픽",
                body: "광고와 역명 안내 그래픽은 Procreate·Illustrator로 만든 뒤 벽 텍스처에 합치지 않고 URP Decal Projector로 따로 붙였습니다. 텍스처를 다시 굽지 않고도 공간 구성에 맞춰 위치와 크기를 조정할 수 있습니다."
            },
            {
                title: "홀로그램 혼잡도 표시",
                body: "멀리서도 도착 여부와 혼잡 상태가 읽히도록 Shader Graph로 홀로그램을 만들었습니다. 미도착 시 '대기'(파랑), 도착 후에는 탑승구 혼잡도에 따라 '원활'(초록)·'보통'(주황)·'혼잡'(분홍)으로 바뀝니다. 어두운 지하에서 배경과 분리되도록 Emission과 움직이는 패턴을 써서 실시간 정보로 보이게 했습니다."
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
        stats: [
            { value: "4", label: "구역 · 벙커 / 숲 캠프 / 도로 캠프 / 탈출" },
            { value: "7", label: "진행 단계 · 벙커 진입 → 탈출" },
            { value: "4인", label: "팀 · 팀장 / 기획 / 환경 담당" }
        ],
        video: "https://www.youtube.com/embed/8myXD72H0c0",
        images: ["00.jpg", "01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"],
        captions: ["2단계 도로 캠프", "1단계 숲 캠프", "인게임 탑 뷰", "인게임 화면", "벙커 허브", "직접 모델링한 로우폴리 구조물"],
        links: [
            { label: "Notion", url: NOTION("3b110d86fdd5801f88c5ed511cecbd8e") },
            { label: "GitHub", url: "https://github.com/JiwonEnv/Unity-3D-Top-Down-Shooter-Production" },
            { label: "Video", url: "https://youtu.be/8myXD72H0c0" }
        ],
        sections: [
            {
                title: "담당 · 팀장, 기획, 환경 전체",
                body: "4인 팀(기획·아트 1 · 아트 1 · 개발 2)에서 팀장으로 일정과 협업을 관리하고, 게임 시스템·레벨 기획과 Unity 환경 제작을 맡았습니다. UI·캐릭터 모델링은 다른 아트 팀원이, 프로그래밍은 개발 2명이 담당했습니다. 짧은 기간을 고려해 기존 에셋을 레벨 목적에 맞게 선별·배치하고, 진행에 필요한 구조물과 상호작용 오브젝트는 Blender로 직접 만들었습니다."
            },
            {
                title: "자원이 월드 변화로 이어지는 진행 구조",
                body: "탐색·전투로 모은 자원을 벙커로 가져와 작업대와 열쇠 가공기를 건설하고, 아이템을 제작해 다리를 복구하면 2단계 지역이 열립니다. 설비가 해금될 때마다 다음 행동이 드러나서 퀘스트 목록 없이도 진행 방향을 알 수 있게 했습니다. 아이템 속성·능력치·보상 확률은 밸런스 표로 수치화했습니다.",
                points: ["벙커 진입 → 숲 캠프 탐색 → 작업대 건설 → 다리 복구", "→ 도로 캠프 해금 → 탈출 열쇠 제작 → 탈출"],
                image: "c1.jpg"
            },
            {
                title: "플레이 테스트로 고친 레벨",
                body: "초기 레벨은 오브젝트와 적을 빈 공간에 따로 놓아서 전투 구역의 목적과 이동 흐름이 잘 보이지 않았습니다. 플레이 테스트를 반복하며 이동 경로·전투 공간·보상 위치를 나누고, 나무·바위·건축물로 경계와 진행 방향을 잡았습니다. 숲 캠프는 위험도가 낮은 학습 구역으로, 도로 캠프는 도로와 구조물을 랜드마크로 삼은 상위 구역으로 구분했습니다."
            },
            {
                title: "Terrain으로 읽히는 동선 만들기",
                body: "Unity Terrain으로 높낮이·이동 영역·수변 경계를 만들었습니다. 식생 근처에는 어두운 흙, 흙길에는 밝은 흙 Layer를 섞어 지면이 단조롭지 않게 했습니다. 이동 경로는 식생을 줄여 길이 보이게, 가장자리는 밀도를 높여 자연스러운 경계와 시야 차폐를 만들었습니다.",
                image: "c2.jpg"
            },
            {
                title: "회고 · 이후 프로젝트에서 바꾼 것",
                body: "에디터와 최종 빌드에서 포스트 프로세싱과 조명 밝기가 다르게 나왔고, 외부 에셋 때문에 용량과 관리 부담이 커졌으며, 직접 만든 모델은 베이스 컬러만 넣었습니다. 이후에는 씬별 Volume·Lighting과 품질별 URP 설정을 중간 빌드로 검증하고, 외부 에셋을 줄이고 텍스처를 직접 제작했습니다.",
                image: "c3.jpg"
            }
        ]
    },

    {
        id: "pixel-art",
        title: "3D Pixel Art Lab",
        subtitle: "Unity 6 URP · 3D 픽셀 배경 기술 연구",
        tags: ["Unity", "Tech Art"],
        status: "",
        role: "기획 · 프로그래밍 · 배경 · 테크니컬 아트",
        period: "2026.11.01 – 11.10",
        team: "개인 프로젝트",
        engine: "Unity 6 URP 17.3",
        tools: ["HLSL", "C# RenderGraph Feature", "URP"],
        summary:
            "3D 장면을 저해상도 픽셀 버퍼에 그려 디테일한 배경과 도트 캐릭터를 섞는 기술 연구입니다. 픽셀화·눈 쌓임·비에 젖음·웅덩이 반사·안개 같은 배경 기술을 하나씩 구현하고, 언제 쓰고 어떻게 관리하는지 기록했습니다.",
        stats: [
            { value: "13", label: "구현한 배경 기술" },
            { value: "11", label: "기술별 테스트 씬 · 프리미티브만 사용" },
            { value: "13", label: "자동 검증 통과 · 켜고 끈 화면 비교" },
            { value: "360p", label: "픽셀 버퍼 → 정수 배율 확대" }
        ],
        images: ["00.jpg", "01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"],
        captions: ["밤 등불", "반실사 숲", "웅덩이 · 반사", "노을 3색", "날씨", "탐험 씬"],
        links: [
            { label: "GitHub", url: "https://github.com/JiwonEnv/Unity6-3D-Pixel-Art-Lab" },
            { label: "Wiki", url: "https://github.com/JiwonEnv/Unity6-3D-Pixel-Art-Lab/wiki" },
            { label: "Notion", url: NOTION("41310d86fdd580a7af9fd1f146aa43a1") }
        ],
        sections: [
            {
                title: "목표 · 선택 기준",
                body: "3D 장면을 약 640×360 버퍼에 그리고 정수 배율로 키워, 매 프레임 같은 픽셀이 같은 자리에 또렷하게 찍히게 하는 것이 목표입니다. 손 도트 2D와 일반 3D 사이에서 언제 이 방식을 고르는지까지 정리했습니다.",
                points: [
                    "선택 · 도트 그림체를 유지하면서 시점·시간대·날씨가 바뀌어야 할 때",
                    "선택 · 배경 볼륨이 커서 장면마다 손 도트를 그리기 어려울 때",
                    "비선택 · 한 장면의 도트 완성도가 최우선이거나 카메라가 자유롭게 확대·회전할 때"
                ],
                image: "c1.jpg"
            },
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
            },
            {
                title: "렌더 파이프라인 결정",
                body: "PC 프로젝트지만 HDRP 대신 URP에 직접 만든 렌더러 기능을 붙였습니다. HDRP는 조명을 엔진 내부에서 합쳐 광원별 툰 제어가 어렵고, 볼류메트릭이 시간 누적이라 픽셀 버퍼에서 잔상이 남습니다. 대신 픽셀 버퍼 해상도에서 계산하므로 빛줄기 같은 효과도 가볍습니다."
            },
            {
                title: "재사용 구조 · 자동 검증",
                body: "얼마나(EnvironmentState), 어떻게(스타일 SO), 어디에(머티리얼 값)를 나누고, 기술마다 HLSL 모듈 하나로 정리했습니다. 어셈블리 참조를 안쪽으로만 두어 Runtime 폴더만 복사해도 컴파일됩니다.",
                points: [
                    "머티리얼 단위 기능은 shader_feature_local 키워드, 렌더러별 값은 MaterialPropertyBlock",
                    "프리미티브만 쓴 테스트 씬 11개로 숨은 예제 의존 2개를 찾아 설정으로 분리",
                    "구조를 바꿀 때마다 조명 캡처 평균 밝기 비교로 회귀 확인"
                ],
                image: "c2.jpg"
            },
            {
                title: "문제 → 해결",
                points: [
                    "카메라 이동 시 픽셀 흔들림 → 텍셀 격자 스냅, 남은 소수점은 확대할 때 반영",
                    "툰 단계화로 횃불의 약한 빛이 사라짐 → 표면 방향만 단계화, 거리 감쇠 유지",
                    "등불이 모두 같은 박자로 일렁임 → 시드를 로컬 위치에서 월드 위치로",
                    "노을에 빛줄기가 없음 → 달 감쇠를 밤에만 적용",
                    "높이 안개가 하얗게 뜸 → 색을 linear로 전달"
                ],
                image: "c3.jpg"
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
        period: "2026.11.05 – 11.07",
        team: "개인 프로젝트",
        engine: "Unreal Engine 5.8.4",
        tools: ["Material Graph", "Substance 3D Painter", "HLSL", "Python"],
        summary:
            "스타일라이즈드 젤리 머티리얼과 셰이딩, Substance Painter 연동 파이프라인을 3일 동안 v0부터 v11까지 고쳐 나간 연구입니다. 아래 결과는 모두 같은 마스터 머티리얼에서 슬라이더 값만 바꾼 것입니다.",
        stats: [
            { value: "441", label: "마스터 머티리얼 노드 (파라미터 65개)" },
            { value: "8", label: "머티리얼 인스턴스 프리셋" },
            { value: "20", label: "게임용 경량판 노드 (파라미터 9개)" },
            { value: "12", label: "머티리얼 버전 (v0 → v11)" }
        ],
        images: ["00.jpg", "01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg"],
        grid: true,
        captions: ["⑦ 통합", "① 단색", "② 두께", "③ 투과", "④ 다색 빛", "⑤ 그림체", "⑥ 붓질 + 유화", "⑧ 속 글리터"],
        links: [
            { label: "GitHub", url: "https://github.com/JiwonEnv/UE5-Stylized-Jelly-Lab" },
            { label: "Wiki", url: "https://github.com/JiwonEnv/UE5-Stylized-Jelly-Lab/wiki" }
        ],
        sections: [
            {
                title: "젤리는 4층으로",
                body: "색 → 두께 → 투명 → 반짝임 4층을 쌓고, 림·그라데이션·붓질·별은 모두 ‘효과 자리(0~1 마스크) × 색 → 더하기’라는 같은 방식으로 얹었습니다. 441개 노드도 Texture Sample·Multiply·Add·Lerp·Power 다섯 가지의 반복입니다.",
                image: "c1.jpg"
            },
            {
                title: "플라스틱처럼 보이던 문제 · 두께",
                body: "첫 결과(단색 + 투명도)가 플라스틱처럼 보인 원인은 두께 정보가 없었기 때문이었습니다. Painter의 Thickness 베이크가 비어 있어 메시 형태(SDF)에서 두께를 직접 계산했고, Mask.R에 담아 두꺼울수록 색이 진해지게 했습니다."
            },
            {
                title: "창백함과 각진 실루엣",
                body: "일반 반투명에서는 젤리가 창백하고 뿌옇게 보였습니다. 셰이딩 모델을 Thin Translucent로 바꿔 뒤 배경이 젤리 색으로 물들게 했습니다.",
                points: [
                    "반투명 + Nanite로 거친 대체 메시가 쓰여 각져 보임 → Nanite 끔",
                    "모래 같은 표면 → Painter의 빈 Normal 메시 맵 제거 후 재출력",
                    "빨강이 회색빛으로 바램 → 투과 0.45 · 불투명도 0.85로 복구"
                ]
            },
            {
                title: "그림체와 유화 필터",
                body: "셀 3톤과 붓 자국 단위 색 면에 Kuwahara 유화 필터(HLSL Custom 노드 포스트 프로세스)를 더하고, 커스텀 스텐실로 젤리에만 걸었습니다. 계산값이 범위를 벗어나 생긴 초록 NaN 얼룩은 Saturate로 막고, 눈·코가 뭉개지지 않게 필터 반경을 6에서 4로 줄였습니다.",
                image: "c2.jpg"
            },
            {
                title: "비용 측정과 게임용 경량판",
                body: "빈 Thin Translucent 머티리얼이 이미 픽셀 셰이더 명령어 1,897개라는 기준을 먼저 쟀습니다. 마스터(2,455)에서 젤리 효과가 더한 몫은 약 560(+30%), 게임용 경량판(1,921)은 +24입니다. 정적 추정치라서 실제 비용은 stat gpu·ProfileGPU·Shader Complexity로 판단합니다."
            }
        ]
    },

    {
        id: "unity-jelly-lab",
        title: "Jelly Shader Lab · Unity",
        subtitle: "Unity 6 URP · HLSL 스타일라이즈드 젤리 셰이더 연구",
        tags: ["Unity", "Tech Art"],
        status: "",
        role: "테크니컬 아트 · 프로그래밍",
        period: "2026.11.13 – 11.17",
        team: "개인 프로젝트",
        engine: "Unity 6 (6000.3.9f1) · URP 17.3 Forward+",
        tools: ["HLSL", "C#", "URP", "Custom ShaderGUI", "ScriptableObject", "Git LFS"],
        summary:
            "말랑하고 반투명하며 속에 반짝이가 떠 있는 젤리 캐릭터 셰이더를 셰이더 그래프 없이 HLSL로 직접 작성한 개인 연구입니다. 효과 10개를 레이어로 쌓은 셰이더를 v1부터 Final까지 12개 버전으로 고쳐 나갔고, v10에서는 C# 스프링과 GPU 정점 변형으로 출렁이는 몸을 실험했습니다. 원칙은 '진짜처럼'보다 '그럴듯하게'입니다.",
        stats: [
            { value: "10", label: "효과 레이어 · 토글로 켜고 끔" },
            { value: "12", label: "셰이더 버전 (v1 → v10, Final)" },
            { value: "~850", label: "Final 셰이더 HLSL 줄 수" },
            { value: "6", label: "색 세트 · 머티리얼 1개로" }
        ],
        images: ["00.jpg", "01.jpg", "06.jpg"],
        captions: [
            "StylizedJellyURP_Final · Pink Bunny",
            "모든 토글을 끈 상태에서 하나씩 켠 순서 · 전부 끔 → 그라디언트 → 두께 흡수 → 투과 → 툰 → 유리 비침 → 속 글리터 → 림·아웃라인",
            "출렁임 포즈 (v10) · 값을 직접 넣어 렌더 · 기본 / 착지 squash / 점프 stretch / 흔들림 / 충돌 덴트"
        ],
        links: [
            { label: "Notion", url: NOTION("42f10d86fdd58119b4ece80161da32ad") },
            { label: "GitHub", url: "https://github.com/JiwonEnv/Unity6-Jelly-Lab" },
            {
                label: "셰이더 가이드",
                url: "https://github.com/JiwonEnv/Unity6-Jelly-Lab/blob/main/Docs/JellyShaderGuide.ko.md"
            },
            {
                label: "개발 노트",
                url: "https://github.com/JiwonEnv/Unity6-Jelly-Lab/blob/main/Docs/%EA%B0%9C%EB%B0%9C%EB%85%B8%ED%8A%B8.ko.md"
            }
        ],
        sections: [
            {
                title: "결과 · 턴테이블과 색 세트",
                body: "가장자리는 얇아서 밝게 비치고 가운데는 두꺼워서 색이 진합니다. 반짝이는 몸 안 여러 깊이에서 시차를 두고 반짝이고, 하이라이트는 카메라에 고정돼 조명이 바뀌어도 같은 자리에 있습니다. 색 세트는 Base·Top·Absorption 세 색만 가진 ScriptableObject 팔레트로, MaterialPropertyBlock을 써서 머티리얼 하나를 공유하면서 캐릭터마다 다른 색을 냅니다.",
                image: ["turntable.mp4", "02.jpg"]
            },
            {
                title: "효과 레이어 구조",
                body: "ForwardLit 패스 하나에서 효과 9개를 계산하고 아웃라인은 별도 패스로 그립니다. 몸통 색과 두께가 먼저 정해져야 빛이 그 색으로 물들기 때문에 이 순서로 쌓았고, 반짝이와 림은 맨 마지막에 더해 어떤 레이어에도 가려지지 않게 했습니다.",
                image: "03.jpg",
                points: [
                    "몸통: Oklab 그라디언트 · 두께 흡수",
                    "빛: 표면 반사 · 서브서피스 투과 · 툰 셰이딩",
                    "속: 글래스모피즘 · 내부 굴절 · 6개 깊이의 속 글리터",
                    "가장자리: 듀얼 림 · 픽셀 단위 인버티드 헐 아웃라인",
                    "알파 블렌딩 없이 Opaque Texture를 읽는 가짜 투명 → 정렬 문제 없음",
                    "버전마다 셰이더·머티리얼을 남겨 4방향 룩뎁 스튜디오에서 나란히 비교"
                ]
            },
            {
                title: "두께 맵 없이 두께 표현",
                body: "레이마칭이나 두께 맵 대신 시선 각도(N·V)와 높이, 두 단서로 두께를 추정하고 Beer–Lambert 지수 곡선으로 흡수색을 계산합니다. 지수를 그대로 노출하면 결과를 예측하기 어려워서, 아티스트가 고르는 값을 '얇은 가장자리 폭'으로 바꾸고 셰이더가 지수를 역산하게 했습니다. Final은 Screen 블렌드, 밀도 0.5.",
                image: "04.jpg"
            },
            {
                title: "서브서피스 투과",
                body: "역광과 시선 산란(Fast SSS) 중 큰 값을 써서 역광에서 몸 전체가 은은하게 빛납니다. 투과 색은 라이트 색에서 출발해 몸통 색으로 옮겨 가게 해서 파란 라이트를 비춰도 핑크 젤리로 빛나고, 자기 그림자 때문에 생기던 줄무늬는 투과광에 거리 감쇠만 쓰는 것으로 해결했습니다.",
                image: "07.jpg"
            },
            {
                title: "Oklab으로 색 섞기",
                body: "가장 오래 붙잡은 문제입니다. RGB 보간은 보색 사이가 회색으로 빠지고, HSV 색상환 회전은 두 색이 거의 정반대일 때 도는 방향이 뒤집혀 몸을 가로지르는 경계선이 생겼습니다. v7부터 Oklab 직선 보간에 채도 보정을 더해, 어떤 두 색을 골라도 매끄럽게 섞이도록 했습니다.",
                image: "05.jpg"
            },
            {
                title: "속 글리터 · 고정 하이라이트",
                body: "반짝이를 표면에 찍으면 스티커처럼 붙어 보여서, 몸 안 6개 깊이의 3D 셀에 랜덤 기울기의 거울 조각을 배치했습니다. 깊이마다 시차가 생기고 깊을수록 흡수로 흐려집니다. 하이라이트와 Fixed Glitter는 카메라에 붙은 가상 광원을 써서 조명을 모두 꺼도 일러스트처럼 같은 자리에 남습니다.",
                image: ["glitter.mp4", "highlight.mp4"]
            },
            {
                title: "툰 셰이딩 · 캐릭터답게",
                body: "조명 전체를 계단으로 만들면 투과·반짝이·유리까지 계단이 되어 플라스틱처럼 보였습니다. 그래서 표면에 닿는 직접광만 계단으로 만들고 젤리 효과는 그대로 두었습니다. 까만 외곽선은 젤리를 단단해 보이게 해서, 2.4px 얇은 선을 젤리 색 쪽으로 섞어 씁니다.",
                image: "08.jpg"
            },
            {
                title: "출렁임 · 정점 변형 (v10 실험)",
                body: "소프트바디 대신 역할을 나눴습니다. 충돌은 캡슐, 출렁임은 C# 감쇠 스프링 몇 개, 모양은 GPU 정점 셰이더가 맡습니다. ShadowCaster·DepthOnly 패스도 직접 작성해 그림자와 외곽선까지 같은 모양으로 변형됩니다. Final 셰이더와 합치는 것은 남은 작업입니다.",
                image: "landing.mp4",
                points: [
                    "부피 보존 squash·stretch (키 × 폭² = 1), 착지 퍼짐, 충돌 덴트",
                    "기울기를 높이의 제곱만큼 줘서 막대처럼 기울지 않고 휘어지게",
                    "런타임에는 머티리얼 복사본과 MaterialPropertyBlock을 써서 에셋 값 보존",
                    "영상은 플레이 녹화가 아니라 같은 벡터에 값을 직접 넣어 렌더한 것"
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
            "Hollow Knight: Silksong에서 영감을 받아 2주 동안 한 스테이지를 혼자 완성한 Vertical Slice입니다. 직접 그린 2D 소스를 타일·프랍·레이어로 나눠 레벨을 구성하고, 전투·적·체크포인트·리스폰·장면 전환까지 Unity C#으로 직접 구현했습니다.",
        stats: [
            { value: "2주", label: "제작 기간 (2026.02.09 – 02.23)" },
            { value: "2 × 64", label: "TileSet 2종 · 각 64타일" },
            { value: "21", label: "직접 작성한 C# 스크립트" }
        ],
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
                title: "목표 · 그림이 플레이 공간으로 작동하게",
                body: "배경 한 장을 그리는 데서 끝내지 않고, 2D 아트가 실제 플레이 공간으로 작동하는 과정을 한 스테이지 안에서 끝까지 해 보는 것이 목표였습니다. 청색·보라색 동굴 환경에 따뜻한 색의 지형을 대비시키고, 기획·2D 아트·레벨·프로그래밍을 모두 혼자 맡았습니다.",
                image: "c1.jpg"
            },
            {
                title: "타일과 프리팹으로 조립한 레벨",
                body: "대형 배경, 반복용 환경 프랍, 지형 타일, 캐릭터 프레임을 용도별 Sprite로 나눴습니다. 64타일 TileSet 두 개를 Ground·Platform Tilemap에 적용하고 TilemapCollider2D로 충돌을 잡았습니다. Floor 프리팹과 Variant를 여러 개 만들어 비슷한 발판을 빠르게 변형하고 스테이지 수정 효율을 확보했습니다."
            },
            {
                title: "깊이와 가독성 함께 잡기",
                body: "전경·중경·배경의 Sorting Order를 세분화하고, 가까운 전경에는 큰 실루엣과 Blur 소스를, 원경에는 낮은 대비를 겹쳐 깊이와 시선 집중을 조절했습니다. 복잡한 동굴 배경 위에서도 캐릭터·적의 외곽선과 발판 경계가 묻히지 않도록 전경 장식과 플레이 영역의 밀도를 분리했습니다.",
                points: ["안개·연기·빛줄기·반딧불·수증기·물방울로 정적인 배경에 움직임 추가", "Idle·Walk·Jump 스프라이트 시퀀스 + Animator"],
                image: "c3.jpg"
            },
            {
                title: "플레이 시스템과 화면 연출",
                body: "근접 공격, 순찰·추적하는 적, 파괴 오브젝트, 체크포인트, 위험 구간 리스폰, 포털 장면 전환을 C#으로 구현했습니다. 카메라는 SmoothDamp로 따라가고, 피격 시 Camera Shake와 Time Scale 제어로 타격감을 더했으며, 스테이지 전환은 UI 알파 페이드로 연결했습니다.",
                image: "c4.jpg"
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
                title: "무대 · 셸터 도시 하층",
                body: "인구와 공기, 빛을 수직으로 관리하는 셸터 도시에서 상층이 버린 것이 내려오는 최하층(지면 접촉 구역)이 무대입니다. 통일된 설계 없이 도시 기능이 남은 잔해들의 집합체라는 설정을 공간 규칙으로 옮기고, 3개 씬으로 나눠 진행합니다.",
                points: ["공기의 계급화 · 녹색 독성 안개", "항상 젖은 환경 · 녹과 침식", "생존 논리로 붙은 건물, 사다리·임시 브리지·배관 위 보행로", "소음과 연기로 막힌 먼 시야"]
            },
            {
                title: "블록아웃 규칙",
                body: "모든 블록아웃 머티리얼은 월드 좌표 그리드(큰 칸 1m, 작은 칸 25cm)이고 색으로 의미를 나눕니다. 바닥·벽·주 동선·엄폐물·오르기 구간·위험 지역·상호작용·접근 불가 구역을 색만 보고 읽을 수 있게 했습니다.",
                points: [
                    "스케일 짐에서 UE 마네킹(키 약 180cm)으로 직접 걸어 보며 기준 확정",
                    "엄폐 높이 100(낮은) / 150(높은)",
                    "점프로 오를 수 있는 높이 25–150, 점프 간격 150–500",
                    "걸을 수 있는 경사 한계 약 44°"
                ]
            },
            {
                title: "PCG Biome Core 테스트",
                body: "Epic의 PCG Biome Core를 오염 구역·폐기물 적치장 같은 ‘환경 구역 클러터’ 도구로 쓸 수 있는지 시험했습니다. 메시 바닥에서는 샘플 그래프가 랜드스케이프에서만 점을 뽑아 0개가 생성되는 원인을 확인했고, 랜드스케이프 기반 실외 맵에서는 약 16,700개를 생성했습니다.",
                points: ["황무지·죽은 숲·잔해 지대 3구역 + 도로 제외 스플라인 + 게이트 제외 볼륨", "테스트 맵은 Python 스크립트로 다시 만들 수 있음", "플레이테스트 전까지 씬 레벨에는 넣지 않음"]
            },
            {
                title: "작업 기반 정리",
                body: "템플릿 에셋 171개를 _Template으로 옮겨 최상위에는 HATI/와 _Template/만 남기고, 리다이렉터 0개와 맵 5개 누락 에셋 없음을 확인했습니다. 작업은 브랜치 → PR 흐름으로 진행하며, 실외 맵의 자동 노출 경고는 맵별 PPV로 정리하고 있습니다(진행 중)."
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
        period: "2026.11",
        team: "개인 작업",
        engine: "Substance 3D Designer 16",
        tools: ["Substance Designer"],
        summary:
            "게임 환경용 스타일라이즈드 절차적 재질 모음입니다. 참고 이미지를 분석해 노드 조합으로 옮기고, 재질마다 .sbs 원본·미리보기와 함께 노드 흐름, 마스크, 문제와 해결을 기록합니다.",
        stats: [
            { value: "2", label: "완성 재질 · 밧줄 재질 작업 중" },
            { value: "7", label: "출력 맵 · Base·Normal·Height·Roughness·Metallic·AO·Curvature" },
            { value: "16bit", label: "높이 계열 노드" }
        ],
        images: ["00.jpg", "01.jpg"],
        grid: true,
        captions: [
            "flagstone_floor_a · Voronoi, Flood Fill, Bevel, Slope Blur, Curvature",
            "stone_brick_wall_a · Tile Generator, Flood Fill, Bevel, Slope Blur, Directional Warp"
        ],
        links: [
            { label: "GitHub", url: "https://github.com/JiwonEnv/substance-designer-materials" },
            { label: "Notion · 판석", url: NOTION("41c10d86fdd5811c8177f6dea5da0a52") },
            { label: "Notion · 돌벽돌", url: NOTION("41c10d86fdd581f9b3c2fa5fa2da7207") }
        ],
        sections: [
            {
                title: "제작 원칙",
                body: "모든 재질을 형태 → 조각마다 다르게 → 높이 → 변형·손상 → 디테일 합치기 → 마스크로 칠하기 순서로 쌓습니다. 큰 것부터 작은 것 순서로 넣고, 높이 계열은 16비트로, Roughness는 단색을 쓰지 않습니다.",
                points: [
                    "형태 · Voronoi(불규칙 돌), Tile Generator(벽돌)",
                    "개별화 · Flood Fill로 조각마다 높이·색·기울기",
                    "손상 · Slope Blur, Directional Warp",
                    "합치기 · 표면 결은 Multiply, 줄눈 흙은 Max",
                    "칠하기 · Curvature로 모서리 밝게, 틈 어둡게"
                ]
            },
            {
                title: "flagstone_floor_a · 판석 바닥",
                body: "게임 바닥 캡처를 분석해 특징마다 만들 노드를 정했습니다. 불규칙한 다각형 돌은 Voronoi Edge, 돌마다 다른 높이·톤은 Flood Fill 랜덤, 젖은 얼룩은 큰 노이즈 마스크로 색은 어둡게, Roughness는 낮게 만들었습니다.",
                points: [
                    "Voronoi 마스크를 모든 단계의 기준으로",
                    "돌마다 65–100% 높이, Bevel -0.04로 둥근 모서리",
                    "Slope Blur로 자로 그은 모서리를 깨진 돌로",
                    "젖은 얼룩 · 색 55% 어둡게, Roughness 0.8 → 0.3"
                ],
                image: "c2.jpg"
            },
            {
                title: "stone_brick_wall_a · 돌벽돌 벽",
                body: "기본 벽돌과 모서리가 깎이거나 금 간 변형 3종을 만들어 Tile Generator(9×9, 엇갈림 0.5)가 랜덤으로 쌓게 했습니다. 벽돌마다 기울기를 주고 Slope Blur로 모서리를 침식시켰으며, 그래프를 9개 프레임으로 나누고 조절용 프레임 3개를 남겨 값만 바꿔 변형할 수 있게 했습니다.",
                image: "c3.jpg"
            },
            {
                title: "문제 → 해결",
                points: [
                    "돌 표면 사선 줄무늬 · 8비트 기울기 계단, 16비트로도 남아 기울기 효과를 끔",
                    "Bevel이 하얗게 번짐 · Distance 양수 → -0.04",
                    "Slope Blur 연결 오류 · 흑백 입력에 컬러 노드 → Grayscale 버전으로",
                    "줄눈이 사라짐 · Slope Blur 강도 4 → 1.5",
                    "Curvature로 회색으로 바램 · 범위를 좁히고 강도 45%로"
                ],
                image: "c4.jpg"
            }
        ]
    }
];

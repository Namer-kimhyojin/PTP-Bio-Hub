# PTP Bio Open-Lab

GitHub Pages용 Next.js·TypeScript 사이트입니다. 분야별 장비 검색, 최대 3종의 사양 비교, 관심 장비 저장, 이용 안내 및 로그인 없는 이용 신청을 제공합니다. 관심 장비는 방문자가 사용 중인 브라우저에 저장합니다.

## 화면 디자인

[GetDesign의 IBM 디자인 참고 자료](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/ibm/DESIGN.md)에서 4px 간격 체계, 얇은 경계선, 단일 강조색 원칙을 참고했습니다. 화면에는 남색과 밝은 회색을 중심으로 Pretendard Variable을 사용합니다. 서비스 심볼은 열린 원과 잎을 모티프로 하며, 재단 서명은 하단 운영기관에 표시합니다.

## 로컬 실행

Node.js 24 환경에서 `npm ci` 후 `npm run dev`를 실행합니다. `npm run build`가 정적 배포 파일을 `out/`에 생성합니다. 두 명령 모두 장비 DB를 먼저 만듭니다.

## 장비 데이터

[data/equipment.json](data/equipment.json)에서 공개 장비명, 활용 분야, 이미지 경로, 사양을 수정합니다. `npm run db:build`가 `public/equipment.sqlite`를 생성합니다. Next.js는 빌드할 때 이 SQLite DB를 읽어 장비 목록과 상세 페이지를 만들고, 브라우저는 공개 장비 데이터에서 검색합니다. 배포된 SQLite 파일도 방문자가 내려받을 수 있습니다.

현재 장비 4종과 사양은 테스트 데이터이며, 이미지는 AI로 생성한 예시입니다. 운영 시 검증된 장비 정보와 실제 사진으로 교체하고 화면의 예시 표시를 수정하세요. 개인정보나 내부 문서를 장비 DB에 포함하지 마세요.

## 신청 메일 연결

1. 기관에서 사용을 승인한 Formspree 계정에 폼을 만들고, 폼의 이메일 알림에 담당자 수신 주소를 등록·확인합니다.
2. 로컬에서는 `.env.example`을 참고해 `.env.local`에 `NEXT_PUBLIC_FORMSPREE_FORM_ID`를 설정합니다. 배포용 값은 GitHub 저장소의 **Settings → Secrets and variables → Actions → Variables**에서 같은 이름으로 등록합니다. 전체 URL 대신 Formspree 주소 `https://formspree.io/f/폼ID`의 마지막 폼 ID를 입력합니다. 이 ID는 공개 값이며 API 키는 필요하지 않습니다.
3. 실서비스에서 사용하는 도메인을 폼의 허용 도메인으로 설정하고 이용 가능한 스팸 차단 옵션을 적용합니다. 신청 수집 항목, Formspree 이용 조건, 보유 기간, 담당 부서 연락처를 기관 운영 기준과 대조해 개인정보 안내 문구를 확정합니다.
4. 테스트 신청을 제출하고 Formspree 수신 기록과 담당자 메일함을 확인합니다. 신청 시 사이트에 개인정보가 저장되는 대신 폼 서비스가 입력값을 처리하고 이메일로 알려줍니다. 페이지의 접수 화면은 Formspree가 요청을 수락했음을 나타냅니다.

폼 ID가 없으면 입력 화면에 연결 대기 상태가 표시되고 제출 버튼이 비활성화됩니다.

## 공동연구 제안 수신함

1. Formspree에 **공동연구 제안 전용 폼**을 별도로 생성합니다. 수신함의 목록·본문 열람은 Formspree에 로그인하고 해당 프로젝트 접근 권한을 받은 운영 담당자만 할 수 있도록 멤버 및 이메일 알림 대상을 설정합니다.
2. GitHub Actions의 저장소 변수 `NEXT_PUBLIC_PROPOSAL_FORMSPREE_FORM_ID`에 전용 폼 ID를 등록하고 사이트를 다시 배포합니다. 장비 이용 신청과 같은 ID를 사용하면 제안 제출 버튼이 비활성화됩니다.
3. 공개 페이지는 제출 요청만 보냅니다. 목록·본문 조회 링크, 관리 API 키, 개인 정보는 정적 빌드에 포함되지 않습니다. 테스트 제안이 전용 수신함에 들어오고 비인가 계정에서는 목록을 열람할 수 없는지 확인합니다.

## GitHub Pages 배포

저장소 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 설정합니다. `main`에 변경 사항을 푸시하거나 **Deploy to GitHub Pages** 워크플로를 실행하면 정적 파일이 배포됩니다. 워크플로가 Pages의 저장소 경로를 읽어 하위 경로 링크와 이미지를 설정합니다.

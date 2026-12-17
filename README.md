# CNC Mate

> **처음 배우는 CNC, 현장까지 함께.**  
> 한국폴리텍대학 기계계열 신입생 및 CNC 초보 실습생을 위한 **CNC 산업현장 실습 교육 웹 애플리케이션**

---

## 1. 프로젝트 소개

**CNC Mate**는 실제 CNC 장비(현대위아 CNC 선반, 두산 MCT 밀링) 앞에서 PC, 태블릿, 스마트폰으로 실행하여 단계별 조작 안내, 개념적 3D 가상 기계 애니메이션, 실무 관리 교육(안전·공구·소재 고정·칩·절삭열·치수), 돌발 상황 대응, 마무리 및 품질 검사 교육을 하나의 작업 흐름으로 학습할 수 있는 디지털 실습 교재입니다.

> **중요 안전 및 미검증 안내**  
> 본 애플리케이션은 교육용 디지털 교재 및 개념 시각화 도구입니다. 실제 CNC 장비와 연결되거나 장비를 제어하지 않으며, 조작 패널 예시와 미검증 작업 절차는 학교 보유 장비·컨트롤러 모델 및 담당 지도자 확인 전까지 실제 조작용 안내로 사용할 수 없습니다. 실제 작업 시에는 반드시 지도자의 감독과 학교 안전규정, 실제 장비 매뉴얼을 따르십시오.

---

## 2. 지원 장비 및 교육 흐름

- **지원 장비**: 현대위아 CNC 선반 / 두산 MCT 밀링
- **교육 진행 순서 (14단계)**:
  1. 장비 선택
  2. 안전교육 (9대 산업안전 수칙 + 자체 제작 SVG 일러스트)
  3. 공구 관리 교육 (선반 1·3·5·7번 / 밀링 1~7번, 정상·마모·파손 비교)
  4. 공작물 치수 확인 및 소재 선택 (6종 소재: AL6061, S45C, SUS304, 황동, FC250, SKD11)
  5. 기본 장비 조작 및 원점 설정 *(공작물 물림 시 소재 고정 관리 자동 안내, 전체 작업 순서 연속 미리보기 선택 가능)*
  6. USB 프로그램 불러오기
  7. 칩 배출 관리 교육 *(소재별 맞춤 안내)*
  8. 절삭열 관리 교육 *(소재별 맞춤 안내 + 선택적 탄소강 단순 열팽창 계산기)*
  9. 치수 관리 교육 *(소재별 맞춤 검사 포인트)*
  10. 가공 시작 전 안전 확인 (8대 최종 체크리스트)
  11. MEMORY 모드 및 가공 안내
  12. 줄질 및 마무리 (정지 상태 버 제거 애니메이션)
  13. 품질 검사 (버니어캘리퍼스, 마이크로미터, 게이지 블록, 공차 판정 계산기)
  14. 실습 완료 (학습 요약 및 재실습)

*(모든 실습 화면 및 전체 작업 순서 미리보기 상단에서 `! 돌발 상황` 버튼을 통해 12가지 돌발 상황 대응 매뉴얼을 언제든 열람하고 기존 단계로 복귀할 수 있습니다.)*

---

## 3. 기술 스택

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS
- **3D Visualization**: Three.js, React Three Fiber (`@react-three/fiber`), React Three Drei (`@react-three/drei`)
- **Icons**: Lucide Icons (`lucide-react`)
- **Persistence**: 브라우저 LocalStorage (별도 백엔드 서버·회원가입·DB·유료 AI API 미사용)

---

## 4. 로컬 실행 방법

### 사전 요구사항
- Node.js LTS (권장 v20 이상) 및 npm

### 설치 및 개발 서버 실행
```bash
# 1. 의존성 설치
npm install

# 2. 개발 서버 실행 (기본 포트: http://localhost:5173)
npm run dev
```

### 타입 검사 및 빌드 결과물 미리보기
```bash
# TypeScript 정적 타입 검사
npm run typecheck

# 프로덕션 빌드 후 로컬 미리보기 (http://localhost:4173)
npm run build
npm run preview
```

---

## 5. 프로덕션 빌드 방법

```bash
npm run build
```

- `tsc --noEmit` 타입 검사를 통과한 뒤 `vite build`가 실행되어 `dist/` 폴더에 정적 파일(`index.html`, `assets/*`)이 생성됩니다.
- [vite.config.ts](./vite.config.ts)에 `base: './'` 상대 경로 설정과 `three` / `react-three` 청크 분리가 적용되어 있어 루트 경로뿐 아니라 하위 경로(`/cnc-mate/` 등)에도 그대로 배포할 수 있습니다.

---

## 6. 정적 웹 호스팅 배포 방법

CNC Mate는 백엔드 서버나 환경 변수(API 키)가 필요 없는 순수 정적 웹 애플리케이션입니다. `npm run build`로 생성된 **`dist/` 폴더 전체**를 업로드하면 즉시 서비스할 수 있습니다.

1. **GitHub Pages (권장 · 자동 배포 워크플로 포함)**
   - [.github/workflows/deploy.yml](./.github/workflows/deploy.yml) 워크플로가 포함되어 있어 `main`(또는 `master`) 브랜치에 푸시하거나 GitHub Actions에서 수동 실행하면 자동으로 `npm run build` 후 `dist/`를 GitHub Pages에 배포합니다.
   - `vite.config.ts`의 `base: './'` 설정과 `public/.nojekyll` 파일을 통해 저장소 하위 경로(`https://<아이디>.github.io/<저장소이름>/`)에서도 CSS·JS·SVG·3D 에셋이 정상 로드됩니다.
   - 저장소 **Settings → Pages → Source**에서 **`GitHub Actions`**를 선택해 두면 공개 URL이 생성됩니다.
2. **Netlify / Vercel / Cloudflare Pages**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - 별도 서버리스 함수나 환경 변수 설정 없이 즉시 배포 가능합니다.
3. **학교 실습실 내부 웹 서버 (Nginx / Apache / IIS)**
   - `dist/` 폴더 내부 파일(`index.html`, `assets/`)을 웹 루트 또는 지정 하위 디렉터리에 복사하면 동작합니다.

---

## 7. 실제 장비 사진 교체 및 절차 검증 안내

- 현재 조작 패널은 임시 교육용 SVG 이미지([lathe-panel-temp.svg](./public/assets/panels/lathe-panel-temp.svg), [milling-panel-temp.svg](./public/assets/panels/milling-panel-temp.svg))를 사용 중입니다.
- 실제 학교 장비 사진 확보 시 `public/assets/panels/`에 사진을 추가하고, [lathePanelMap.ts](./src/data/panelMappings/lathePanelMap.ts) 및 [millingPanelMap.ts](./src/data/panelMappings/millingPanelMap.ts)의 `imageSrc`, `isTemporaryExample`, 버튼별 상대 좌표(%)를 수정하면 강조 UI가 그대로 동작합니다.
- 실제 장비 모델, 컨트롤러, 아큐센터 규격 및 미검증 작업 절차 확인 목록은 [VERIFICATION_REQUIRED.md](./VERIFICATION_REQUIRED.md)에 기록되어 있습니다.

---

## 8. 프로젝트 문서 안내

- [PROJECT_SPEC.md](./PROJECT_SPEC.md) — 전체 기능·UI·데이터·제한사항 기준 명세서
- [DEVELOPMENT_PLAN.md](./DEVELOPMENT_PLAN.md) — 폴더 구조, 데이터 스키마 및 7단계 개발 계획
- [VERIFICATION_REQUIRED.md](./VERIFICATION_REQUIRED.md) — 실제 장비·컨트롤러·패널 사진 확인 필요 항목 추적표
- [PROGRESS.md](./PROGRESS.md) — 전체 개발 진행 현황 및 최종 검수 보고

# VAN 공식 컨퍼런스/포럼 웹사이트

`https://www.vanconf.com`을 공식 도메인으로 사용하는 VAN 공식 컨퍼런스/포럼 정적 웹사이트입니다. 현재 HOME은 `VAN Conference 2026`을 중심으로 구성되어 있으며, ABOUT VAN / APPLICATION / PARTNERS / ARCHIVE / CONTACT / PRIVACY는 향후 행사 변경 후에도 계속 사용할 수 있는 상시 페이지입니다.

## 1. 사이트 구조

- 정적 사이트 생성기: Eleventy(11ty)
- 템플릿: `src/_includes/`
- 한국어 데이터: `src/_data/ko/`
- 영어 데이터: `src/_data/en/`
- 공통 사이트 설정: `src/_data/site.json`
- 빌드 결과물: `_site/`
- 한국어 URL: `/`
- 영어 URL: `/en/`
- 페이지별 JavaScript: `src/assets/js/navigation.js`, `conference.js`, `archive.js`, `application.js`, `contact.js`, `modal.js`, `consent.js`

주요 페이지:

- `/`, `/en/`
- `/conference/2026/`, `/en/conference/2026/`
- `/about/`, `/application/`, `/partners/`, `/archive/`, `/contact/`, `/privacy/`
- `/en/about/`, `/en/application/`, `/en/partners/`, `/en/archive/`, `/en/contact/`, `/en/privacy/`
- `/archive/{slug}/`, `/en/archive/{slug}/`

## 2. 로컬 실행 방법

사용 환경:

- Node.js: `v22.23.1`
- npm: `10.9.8`

```bash
npm install
npm run dev
```

## 3. 빌드 방법

```bash
npm run build
```

빌드 결과는 `_site/`에 생성됩니다. `_site/CNAME`에는 `www.vanconf.com`이 포함됩니다.

## 4. GitHub Pages 배포 및 도메인 연결

`.github/workflows/deploy.yml`은 `main` 브랜치 push 시 다음 순서로 실행됩니다.

1. Node 설치
2. `npm ci`
3. `npm run build`
4. `_site`를 GitHub Pages artifact로 업로드
5. GitHub Pages에 배포

GitHub 저장소에서 확인할 항목:

- Settings → Pages → Source를 GitHub Actions로 설정
- Custom domain에 `www.vanconf.com` 입력
- Enforce HTTPS 활성화

DNS 예시:

- `www.vanconf.com` → GitHub Pages 제공 도메인으로 CNAME 설정
- apex 도메인(`vanconf.com`)을 사용할 경우 GitHub Pages 안내에 따라 A 레코드 또는 리다이렉트 설정

## 5. 인물 정보 교체 위치

- Speakers / VVIP / Alumni: `src/_data/ko/content.json`, `src/_data/en/content.json`의 `conference.speakers`, `conference.guests`, `conference.alumni`
- Representative Team: `about.team`

각 항목은 `name`, `organization`, `position` 구조를 사용합니다.

## 6. 이미지 교체 위치

- placeholder 이미지: `src/assets/images/`
- Portrait placeholder: `portrait-placeholder.svg`
- Venue placeholder: `venue-placeholder.svg`
- Archive 대표 이미지: `archive-*.svg`
- Open Graph 이미지: `og-placeholder.svg`

## 7. Partner 로고 교체 위치

- 로고 이미지 asset: `src/assets/images/logo-placeholder.svg`
- 파트너 이름/분류 데이터: `src/_data/ko/content.json`, `src/_data/en/content.json`의 `partnersPage.categories`, `conference.sponsors`, `conference.partners`, `conference.supporting`, `conference.media`

실제 로고가 준비되면 데이터 구조에 `logo` 경로를 추가하고 `src/_includes/partials/cards.njk`의 `logoCard`를 확장하면 됩니다.

## 8. Application backend 연결 위치

`src/assets/js/forms.js`의 `submitApplication(payload)` 함수가 현재 mock success를 반환합니다. 실제 API가 준비되면 이 함수 내부만 교체하면 됩니다.

현재 Application 페이지는 다음 flow를 지원합니다.

- Individual Application: 기본 정보 → 참가 정보 → 관심 프로그램 / Networking → 확인 및 동의
- Group Application: 단체 정보 → 담당자 → 참가 규모 → 참가 목적 → 확인
- VAN Recruiting: 지원자 정보 → 관심 분야 → 경험 / 자기소개 → Portfolio / Link → 확인

`/application/?type=individual`, `/application/?type=group`, `/application/?type=recruiting` query parameter로 특정 flow를 바로 열 수 있습니다.

## 9. Contact backend 연결 위치

`src/assets/js/forms.js`의 `submitContact(payload)` 함수가 현재 mock success를 반환합니다. 실제 문의 API가 준비되면 이 함수 내부만 교체하면 됩니다.

Contact 페이지는 `/contact/?type=sponsorship`처럼 query parameter를 받아 Inquiry Type을 자동 선택합니다. 지원 alias는 `conference`, `forum`, `sponsorship`, `invitation`, `partnership`, `media`, `general`입니다.

## 10. 애널리틱스 스크립트 연결 위치

`src/assets/js/consent.js`의 다음 블록 안에 GA4 등 분석 스크립트 로드를 연결합니다.

```js
if (hasAnalyticsConsent()) {
  /* 여기에 분석 스크립트 로드 */
}
```

## 11. 개인정보처리방침 법무 검토

`/privacy/`, `/en/privacy/` 문구는 초안입니다. 실제 배포 전 법무 검토가 필요합니다. 템플릿 상단에도 HTML 주석으로 같은 안내를 남겼습니다.

## 12. 2027년 새로운 컨퍼런스로 HOME 교체 방법

1. `src/_data/ko/content.json`, `src/_data/en/content.json`의 `conference` 객체를 2027 행사 정보로 교체합니다.
2. 새 상세 URL이 필요하면 `src/conference/2026/`, `src/en/conference/2026/` 구조를 복제해 `/conference/2027/`로 만듭니다.
3. `src/_includes/pages/home.njk`의 CTA 링크가 새 상세 페이지를 가리키도록 수정합니다.
4. `src/sitemap.njk`에 새 URL을 추가합니다.
5. Archive에 2027 게시물을 추가하려면 `src/_data/ko/archive.json`, `src/_data/en/archive.json`에 항목을 추가합니다.

## 13. Archive 추가 방법

`src/_data/ko/archive.json`, `src/_data/en/archive.json`의 `items` 배열에 다음 필드를 가진 항목을 추가합니다.

- `slug`
- `category`
- `date`
- `title`
- `excerpt`
- `image`
- `body`

빌드 시 `/archive/{slug}/`, `/en/archive/{slug}/` 상세 페이지가 자동 생성됩니다.

## 14. 현재 구현된 주요 인터랙션

- sticky header 및 transparent → solid transition
- desktop dropdown navigation
- mobile hamburger open / outside click / ESC close
- current page active state
- conference sub-navigation 및 scroll spy
- program accordion detail
- speaker / VVIP / alumni tabs
- speaker profile modal
- sponsors / partners tabs
- archive category filter
- archive title / excerpt search
- application multi-step flow
- application validation 및 mock success
- contact type card selection
- contact query parameter 자동 선택
- contact validation 및 mock success
- KR / EN 대응 URL 이동
- cookie consent banner
- back-to-top button
- restrained reveal animation

## 15. 운영자가 교체해야 하는 실제 정보

- 실제 연사 / VVIP / Alumni 이름, 소속, 직책, 사진
- 실제 Representative Team 정보
- 실제 Sponsor / Partner / Supporting Organization / Media Partner 로고와 명칭
- 숙명여자대학교 눈꽃광장홀의 최종 교통 안내 및 지도 링크
- 실제 SNS URL
- 실제 Application / Contact backend endpoint
- 개인정보처리방침 최종 법무 검토 문구

## 16. 구현 중 임의로 결정한 사항

- 실제 연사, VVIP, Alumni, Representative Team 데이터가 없어 자연스러운 placeholder 이름과 역할을 사용했습니다.
- 실제 파트너 로고가 없어 generic logo placeholder를 사용했습니다.
- 공식 SNS URL은 placeholder 성격의 VAN 계정 URL로 작성했습니다.
- 문의 이메일은 `contact@vanconf.com`으로 설정했습니다.
- 2026 프로그램 세부 시간표는 sample content로 구성했습니다.
- 신청/문의 form은 backend 없이 validation과 mock success state까지만 구현했습니다.
- 개인정보처리방침은 표준 항목 중심의 초안으로 작성했습니다.
- GitHub Actions는 GitHub Pages 공식 artifact/deploy-pages 흐름을 사용했습니다.

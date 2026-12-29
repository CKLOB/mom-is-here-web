# mom-is-here-web

엄마왔다 소개·약관 사이트. Vite + React + TypeScript + React Router.

```bash
npm install
npm run dev      # 개발 서버
npm run build    # 타입 검사 + 빌드 (dist/)
```

## 페이지

| 경로 | 내용 |
| --- | --- |
| `/` | 소개 |
| `/terms` `/privacy` `/ai-notice` | 약관 (문구는 `src/content/legal.ts`, 출시 전 법무 검토 필요) |
| `/jp` | 부스용 일본어 소개 화면. 9초마다 자동으로 넘어가고, 클릭·방향키로도 넘긴다 |
| `/v` | 부스용 홍보 영상 무한 반복 (`public/ommawatda-film.mp4`) |

## 초대 링크 (유니버설 링크)

`vercel.json`이 아래 경로를 API 서버로 넘긴다. 서버가 코드 검증과 AASA/assetlinks 내용을 책임지므로 웹에 따로 복사하지 않는다.

- `/.well-known/apple-app-site-association`, `/.well-known/assetlinks.json`
- `/invite/:code`

그 외 경로는 SPA(`index.html`)로 간다. 도메인이 정해지면 서버 `APP_LINK_BASE_URL`에 이 사이트 주소를 넣는다.

## 배포 (Vercel)

Framework Preset: Vite, Build `npm run build`, Output `dist`.

## 출시 전 TODO

- Google Play 버튼 링크 (`index.html`, 출시 후)
- 개인정보 위탁 업체·책임자 문의처 (`src/content/legal.ts`)

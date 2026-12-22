# 차이나 비즈니스 취업센터 공식 웹사이트

한국외국어대학교 차이나비즈니스센터의 공식 웹사이트입니다. Next.js App Router, TypeScript, Tailwind CSS로 구성했으며, 공개 페이지와 관리자 CRUD가 서버 저장소에서 동작합니다.

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다. 첫 요청 시 한국어 샘플 데이터와 샘플 PDF가 자동으로 준비됩니다.

관리자 화면은 `/admin`입니다. 게시한 앱에서는 로그인한 소유자만 사용할 수 있습니다. 이 컴퓨터의 미리보기에서는 확인용 가상 사용자로 관리자 화면이 열립니다.

## 구조

- `src/app` — 공개 페이지, 관리자 화면, API
- `src/lib/repositories` — 데이터 접근 계층
- `src/lib/auth` — 로그인한 소유자만 관리자 화면과 API를 쓰게 하는 확인 계층
- `src/lib/db.ts` — 로컬 PGlite / 게시 환경 Postgres
- `migrations` — 스키마

데이터 접근과 인증을 분리해 두었으므로, 이후 Supabase로 저장소와 Auth를 교체할 수 있습니다.

## Vercel + Supabase 이전

1. Supabase 프로젝트를 만들고 Postgres 연결 문자열을 Vercel 환경 변수 `DATABASE_URL`에 넣습니다.
2. `migrations/001_init.sql`을 Supabase에 적용합니다.
3. `src/lib/auth`를 Supabase Auth 세션 검증으로 교체합니다. 관리자 화면과 API는 `getAdminSession` / `requireAdminRequest`만 바라보면 됩니다. 게시 앱의 소유자 확인은 그 전까지 `cursor/identity.ts`가 담당합니다.
4. 첨부파일은 현재 DB `bytea`에 저장됩니다. 운영에서는 Supabase Storage 버킷으로 `src/lib/repositories/files.ts`만 바꾸면 됩니다.
5. Vercel에 저장소를 연결하고, 카페24/가비아 `.kr` 도메인의 DNS를 Vercel로 연결합니다.

공개 화면에는 이메일, 전화번호, 개인·기관 연락처를 넣지 않습니다. 구성원 페이지와 시드 데이터는 운영진 5명만 포함합니다.

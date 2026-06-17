# 뵤듀 (BYODYU) 💛

피카츄(뵤)와 가나디(듀), 둘만의 브리핑 아지트.
Next.js로 만든 비공개 커플 사이트예요. 아래 순서만 그대로 따라 하면 바로 배포됩니다.

## 들어있는 기능
- **인트로** — 가나디가 하이파이브하며 잠깐 나타났다 사라져요 (사이트 첫 로드 시).
- **상단 D-Day 배너** — 2024.03.04부터 함께한 날을 자동 계산. 다음 기념일까지 D-카운트다운.
- **편지함** — 손편지처럼 쓰고 보내기, 우표 선택, 예약 발송, 읽음/안읽음, 보관·삭제.
- **위클리 브리핑** — 뵤·듀 각자 한 줄 + 이번 주 할 일 체크리스트 (매주 자동으로 새 주차 시작).
- **먼슬리** — 달력에 일정 추가, 매달 기념일(💛)·처음 만난 날(🎉) 표시.

## 폰트 (모두 Google Fonts)
- 제목: **Bagel Fat One**
- 본문: **Moirai One**
- 편지: **Song Myung**

`app/layout.js`의 `<link>` 한 줄로 불러오므로, 깃헙/Vercel 어디서든 막히지 않아요.

## 데이터는 어디에 저장되나요?
편지·일정·체크리스트는 **보는 사람의 브라우저(localStorage)** 에 저장됩니다.
- 같은 기기·같은 브라우저에서는 계속 유지돼요.
- 다만 **두 사람의 서로 다른 기기 사이에서는 동기화되지 않습니다.** (한 기기를 함께 쓰거나, 각자 자기 기록용으로 쓰기 좋아요.)
- 두 기기 실시간 공유가 필요해지면 나중에 Supabase 같은 DB로 확장할 수 있어요 (맨 아래 참고).

---

# 🚀 배포하기 (GitHub → Vercel)

## 0. 준비물 — Node.js 설치
1. https://nodejs.org 에서 **LTS 버전**을 받아 설치하세요.
2. 터미널(맥: 터미널 / 윈도우: PowerShell)에서 확인:
   ```bash
   node -v   # v18 이상이면 OK
   npm -v
   ```

## 1. 코드 준비
받은 `byodyu` 폴더의 압축을 풀고, 터미널에서 그 폴더로 들어갑니다.
```bash
cd 경로/byodyu
```

## 2. (선택) 내 컴퓨터에서 미리 보기
```bash
npm install      # 처음 한 번만. 라이브러리 설치 (1~2분)
npm run dev      # 개발 서버 실행
```
브라우저에서 **http://localhost:3000** 접속 → 가나디 인트로와 사이트가 보이면 성공!
끄려면 터미널에서 `Ctrl + C`.

## 3. GitHub에 올리기
> 깃헙에서 **새 빈 저장소**를 먼저 하나 만드세요. (이름 예: `byodyu`, README 추가 옵션은 **체크 해제**)

만들면 깃헙이 저장소 주소를 알려줘요 (예: `https://github.com/내아이디/byodyu.git`).
그다음 `byodyu` 폴더 안에서:
```bash
git init
git add .
git commit -m "first commit: byodyu site"
git branch -M main
git remote add origin https://github.com/내아이디/byodyu.git   # ← 본인 주소로 교체
git push -u origin main
```
> `node_modules`와 `.next` 폴더는 `.gitignore`에 걸려 있어 자동으로 안 올라갑니다. 정상이에요.

깃 명령이 익숙하지 않다면, **GitHub Desktop** 앱으로 폴더를 추가하고 "Publish repository"를 눌러도 됩니다.

## 4. Vercel에서 배포
1. https://vercel.com 에 GitHub 계정으로 로그인.
2. **Add New… → Project** 클릭.
3. 방금 올린 `byodyu` 저장소를 **Import**.
4. 설정 화면이 나오면 — **아무것도 건드릴 필요 없어요.**
   - Framework Preset: `Next.js` (자동 인식됨)
   - Build Command / Output: 자동 (그대로 두기)
   - 환경 변수(Environment Variables): **없음** (추가 안 함)
5. **Deploy** 클릭 → 1~2분 기다리면 `https://byodyu-xxxx.vercel.app` 주소가 생깁니다. 끝! 🎉

## 5. 이후 수정하기
코드를 고친 뒤 깃헙에 다시 push 하면 Vercel이 **자동으로 다시 배포**합니다.
```bash
git add .
git commit -m "수정 내용"
git push
```

---

# 🎨 커스터마이징

| 바꾸고 싶은 것 | 어디서 |
|---|---|
| 처음 만난 날, 두 사람 애칭, 사이트 이름 | `lib/config.js` |
| 가나디 인트로 그림 | `public/ganadi-highfive.png` 파일을 교체 (같은 이름 권장) |
| 폰트 | `app/layout.js`의 Google Fonts `<link>` + `app/globals.css`의 `--font-*` 변수 |
| 색상 (옐로우·크림·코랄 등) | `app/globals.css` 맨 위 `:root` 변수 |

예) 처음 만난 날을 바꾸려면 `lib/config.js`:
```js
export const START_DATE = "2024-03-04";  // 여기만 수정
```

---

# 🛠 참고 / 문제 해결
- 빌드 로그에 `Failed to minify the stylesheet for fonts.googleapis.com` 같은 **경고**가 보여도 무시해도 됩니다 — 폰트는 정상적으로 표시돼요.
- 인트로를 매번 안 보고 싶다면 `components/Intro.js`에서 노출 시간을 줄이거나 컴포넌트를 빼면 됩니다.
- (확장) 두 기기 간 실시간 공유가 필요하면: Supabase 프로젝트를 만들고 `letters`/`weekly`/`monthly` 테이블을 둔 뒤, `lib/storage.js`의 읽기/쓰기를 Supabase 호출로 바꾸면 됩니다. 로그인은 Supabase Auth로 두 사람만 허용.

## 폴더 구조
```
byodyu/
├─ app/
│  ├─ layout.js          전체 골격(폰트·D-Day·메뉴·인트로)
│  ├─ globals.css        디자인 전체(색·폰트·컴포넌트 스타일)
│  ├─ page.js            홈
│  ├─ letters/page.js    편지함
│  ├─ weekly/page.js     위클리 브리핑
│  └─ monthly/page.js    먼슬리(달력)
├─ components/
│  ├─ Intro.js           가나디 하이파이브 인트로
│  ├─ DdayBanner.js      상단 D-Day 배너
│  └─ Nav.js             메뉴 탭
├─ lib/
│  ├─ config.js          ⭐ 날짜·이름 설정
│  ├─ date.js            D-Day·주차·달력 계산
│  └─ storage.js         localStorage 저장 도우미
├─ public/
│  └─ ganadi-highfive.png  인트로 그림
├─ package.json
├─ next.config.mjs
└─ .gitignore
```

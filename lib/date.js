import { START_DATE } from "./config";

// 시:분:초를 0으로 맞춘 날짜 (날짜 단위 계산용)
function atMidnight(d) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

const DAY = 1000 * 60 * 60 * 24;

// 만난 날을 1일째로 세는 함수 → 오늘이 D+며칠인지
export function getDday(today = new Date()) {
  const start = atMidnight(START_DATE);
  const now = atMidnight(today);
  const diff = Math.floor((now - start) / DAY);
  return diff + 1; // 만난 날 = 1일
}

// 두 날짜 사이 남은 일수 (target - today)
function daysUntil(target, today = new Date()) {
  return Math.round((atMidnight(target) - atMidnight(today)) / DAY);
}

// 다가오는 기념일 중 가장 가까운 것 하나 반환
export function getNextMilestone(today = new Date()) {
  const start = atMidnight(START_DATE);
  const dday = getDday(today);
  const candidates = [];

  // 1) 다음 100일 단위 (100, 200, 300 …)
  const nextHundred = (Math.floor(dday / 100) + 1) * 100;
  const hundredDate = new Date(start.getTime() + (nextHundred - 1) * DAY);
  candidates.push({ label: `${nextHundred}일`, date: hundredDate });

  // 2) 다음 한 달 기념일 (매달 시작일과 같은 날짜)
  const startDay = start.getDate();
  const m = new Date(today);
  m.setHours(0, 0, 0, 0);
  m.setDate(startDay);
  if (m <= atMidnight(today)) m.setMonth(m.getMonth() + 1);
  const months =
    (m.getFullYear() - start.getFullYear()) * 12 +
    (m.getMonth() - start.getMonth());
  candidates.push({ label: `${months}개월`, date: m });

  // 3) 다음 1주년 단위
  const anniv = new Date(start);
  anniv.setFullYear(today.getFullYear());
  if (atMidnight(anniv) <= atMidnight(today)) anniv.setFullYear(anniv.getFullYear() + 1);
  const years = anniv.getFullYear() - start.getFullYear();
  candidates.push({ label: `${years}주년`, date: anniv });

  candidates.sort((a, b) => a.date - b.date);
  const best = candidates[0];
  return { label: best.label, dDay: daysUntil(best.date, today), date: best.date };
}

// 이번 주(월~일) 범위와 라벨
export function getWeekInfo(today = new Date()) {
  const d = atMidnight(today);
  const day = (d.getDay() + 6) % 7; // 월=0 … 일=6
  const monday = new Date(d.getTime() - day * DAY);
  const sunday = new Date(monday.getTime() + 6 * DAY);
  // 몇째 주인지 (해당 월에서 월요일 기준)
  const weekOfMonth = Math.ceil((monday.getDate() + 6) / 7);
  const key = `${monday.getFullYear()}-${String(monday.getMonth() + 1).padStart(2, "0")}-${String(monday.getDate()).padStart(2, "0")}`;
  return {
    monday,
    sunday,
    key, // localStorage 저장 키로 쓰는 그 주의 식별자
    label: `${monday.getMonth() + 1}월 ${weekOfMonth}주차`,
    range: `${monday.getMonth() + 1}.${monday.getDate()} ~ ${sunday.getMonth() + 1}.${sunday.getDate()}`,
  };
}

// 달력 그리드용: 해당 월의 6주 x 7일 날짜 배열
export function getCalendarDays(year, month) {
  const first = new Date(year, month, 1);
  const startOffset = (first.getDay() + 6) % 7; // 월요일 시작
  const gridStart = new Date(year, month, 1 - startOffset);
  const days = [];
  for (let i = 0; i < 42; i++) {
    const d = new Date(gridStart.getTime() + i * DAY);
    days.push(d);
  }
  return days;
}

export function dateKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export const START_DAY = new Date(START_DATE).getDate();
export const START_MONTH = new Date(START_DATE).getMonth();

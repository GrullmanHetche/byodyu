"use client";

import { useState } from "react";
import { useLocalStorage } from "../../lib/storage";
import { getCalendarDays, dateKey, START_DAY, START_MONTH } from "../../lib/date";

const DOW = ["월", "화", "수", "목", "금", "토", "일"];

export default function MonthlyPage() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth()); // 0~11
  const [events, setEvents] = useLocalStorage("byodyu:monthly", {}); // { "YYYY-MM-DD": ["약속", ...] }
  const [selected, setSelected] = useState(dateKey(today));
  const [text, setText] = useState("");

  const days = getCalendarDays(year, month);
  const todayKey = dateKey(today);

  function move(delta) {
    let m = month + delta;
    let y = year;
    if (m < 0) { m = 11; y--; }
    if (m > 11) { m = 0; y++; }
    setMonth(m); setYear(y);
  }

  function annivEmoji(d) {
    if (d.getMonth() === START_MONTH && d.getDate() === START_DAY) return "🎉"; // 그 날(연 기념일)
    if (d.getDate() === START_DAY) return "💛"; // 매달 기념일
    return null;
  }

  function addEvent() {
    const t = text.trim();
    if (!t) return;
    setEvents((e) => ({ ...e, [selected]: [...(e[selected] || []), t] }));
    setText("");
  }
  function delEvent(i) {
    setEvents((e) => ({ ...e, [selected]: e[selected].filter((_, idx) => idx !== i) }));
  }

  const selectedEvents = events[selected] || [];

  return (
    <main className="page">
      <h1 className="page-title">먼슬리</h1>
      <p className="page-sub">이번 달 약속과 기념일을 한눈에. 💛 매달 기념일 · 🎉 처음 만난 날</p>

      <div className="card">
        <div className="cal-head">
          <button onClick={() => move(-1)} aria-label="이전 달">‹</button>
          <h2>{year}년 {month + 1}월</h2>
          <button onClick={() => move(1)} aria-label="다음 달">›</button>
        </div>

        <div className="cal-grid">
          {DOW.map((d) => <div key={d} className="cal-dow">{d}</div>)}
          {days.map((d) => {
            const key = dateKey(d);
            const inMonth = d.getMonth() === month;
            const emoji = annivEmoji(d);
            const has = (events[key] || []).length > 0;
            const cls = [
              "cal-cell",
              inMonth ? "" : "dim",
              key === todayKey ? "today" : "",
              key === selected ? "selected" : "",
            ].join(" ").trim();
            return (
              <div key={key} className={cls} onClick={() => setSelected(key)}>
                <span className="num">{d.getDate()}</span>
                {emoji && <span className="anniv">{emoji}</span>}
                {has && <span className="dot" />}
              </div>
            );
          })}
        </div>
      </div>

      {/* 선택한 날짜 패널 */}
      <div className="card day-panel">
        <h3 style={{ fontSize: 20, marginBottom: 12 }}>{selected.replaceAll("-", ".")}</h3>
        {selectedEvents.length === 0 && (
          <p style={{ color: "var(--muted)", marginBottom: 12 }}>이 날의 일정이 아직 없어요.</p>
        )}
        {selectedEvents.map((ev, i) => (
          <div key={i} className="event-chip">
            <span>{ev}</span>
            <button onClick={() => delEvent(i)} aria-label="삭제">×</button>
          </div>
        ))}
        <div className="row-add">
          <input type="text" value={text} placeholder="일정 추가 (예: 100일 기념일 🍰)"
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addEvent()} />
          <button className="btn" onClick={addEvent}>추가</button>
        </div>
      </div>
    </main>
  );
}

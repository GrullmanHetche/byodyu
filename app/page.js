"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readLocal } from "../lib/storage";
import { getWeekInfo } from "../lib/date";
import { SITE_NAME, NAME_A, NAME_B } from "../lib/config";

export default function Home() {
  const [unread, setUnread] = useState(0);
  const [progress, setProgress] = useState({ done: 0, total: 0 });

  useEffect(() => {
    // 안 읽은 편지 수
    const letters = readLocal("byodyu:letters", []);
    setUnread(letters.filter((l) => !l.read && l.status !== "scheduled").length);

    // 이번 주 할 일 진행도
    const wk = getWeekInfo();
    const week = readLocal(`byodyu:weekly:${wk.key}`, { todos: [] });
    const todos = week.todos || [];
    setProgress({ done: todos.filter((t) => t.done).length, total: todos.length });
  }, []);

  return (
    <main className="page">
      <section className="hero">
        <h1>
          <span className="y">{NAME_A}</span>
          {NAME_B}
        </h1>
        <p>이번 주도, 하이파이브. 우리 둘만의 브리핑 아지트에 온 걸 환영해요.</p>
      </section>

      <div className="home-grid">
        <Link href="/letters" className="card tile">
          {unread > 0 && <span className="badge">안 읽음 {unread}</span>}
          <span className="emoji">💌</span>
          <h3>편지함</h3>
          <span>손편지처럼 한 통씩, 마음을 적어 보내요</span>
        </Link>

        <Link href="/weekly" className="card tile">
          {progress.total > 0 && (
            <span className="badge">
              {progress.done}/{progress.total} 완료
            </span>
          )}
          <span className="emoji">📋</span>
          <h3>위클리 브리핑</h3>
          <span>이번 주 뭐 할지 한 줄씩, 함께 채워요</span>
        </Link>

        <Link href="/monthly" className="card tile">
          <span className="emoji">📅</span>
          <h3>먼슬리</h3>
          <span>이번 달 약속과 기념일을 한눈에</span>
        </Link>

        <div className="card tile">
          <span className="emoji">⚡🐾</span>
          <h3>오늘의 우리</h3>
          <span>상단 배너에서 우리가 함께한 날을 확인해요</span>
        </div>
      </div>

      <div className="corner">오늘도 하이파이브! — {SITE_NAME}</div>
    </main>
  );
}

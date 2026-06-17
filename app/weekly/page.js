"use client";

import { useState } from "react";
import { useLocalStorage } from "../../lib/storage";
import { getWeekInfo } from "../../lib/date";
import { NAME_A, NAME_B } from "../../lib/config";

export default function WeeklyPage() {
  const wk = getWeekInfo();
  const [data, setData] = useLocalStorage(`byodyu:weekly:${wk.key}`, {
    oneA: "",
    oneB: "",
    todos: [],
  });
  const [newTodo, setNewTodo] = useState("");

  const todos = data.todos || [];
  const done = todos.filter((t) => t.done).length;
  const pct = todos.length ? Math.round((done / todos.length) * 100) : 0;

  function addTodo() {
    const text = newTodo.trim();
    if (!text) return;
    setData((d) => ({ ...d, todos: [...(d.todos || []), { id: Date.now().toString(), text, done: false }] }));
    setNewTodo("");
  }
  function toggle(id) {
    setData((d) => ({ ...d, todos: d.todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) }));
  }
  function del(id) {
    setData((d) => ({ ...d, todos: d.todos.filter((t) => t.id !== id) }));
  }

  return (
    <main className="page">
      <h1 className="page-title">위클리 브리핑</h1>
      <p className="page-sub">{wk.label} · {wk.range} — 이번 주, 우리 뭐 할까?</p>

      {/* 각자 한 줄 */}
      <div className="oneliner-row">
        <div className="card oneliner a">
          <span className="who">{NAME_A}의 한 줄</span>
          <input type="text" value={data.oneA} placeholder="이번 주 바람을 한 줄로…"
            onChange={(e) => setData((d) => ({ ...d, oneA: e.target.value }))} />
        </div>
        <div className="card oneliner b">
          <span className="who">{NAME_B}의 한 줄</span>
          <input type="text" value={data.oneB} placeholder="이번 주 바람을 한 줄로…"
            onChange={(e) => setData((d) => ({ ...d, oneB: e.target.value }))} />
        </div>
      </div>

      {/* 이번 주 할 일 */}
      <div className="card" style={{ marginTop: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <h3 style={{ fontSize: 22 }}>이번 주 할 일</h3>
          <span style={{ color: "var(--ink-soft)", fontSize: 14 }}>{done}/{todos.length} 완료</span>
        </div>
        <div className="progress"><i style={{ width: `${pct}%` }} /></div>

        <div style={{ marginTop: 14 }}>
          {todos.length === 0 && <p className="empty" style={{ padding: "20px 0" }}>함께 할 일을 적어볼까요?</p>}
          {todos.map((t) => (
            <div key={t.id} className={`todo ${t.done ? "done" : ""}`}>
              <button className={`check ${t.done ? "on" : ""}`} onClick={() => toggle(t.id)} aria-label="완료 표시">
                {t.done ? "✓" : ""}
              </button>
              <span className="txt">{t.text}</span>
              <button className="del" onClick={() => del(t.id)} aria-label="삭제">×</button>
            </div>
          ))}
        </div>

        <div className="row-add">
          <input type="text" value={newTodo} placeholder="할 일 추가 (예: 한강 데이트)"
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()} />
          <button className="btn" onClick={addTodo}>추가</button>
        </div>
      </div>

      <p style={{ color: "var(--muted)", fontSize: 13, marginTop: 14, textAlign: "center" }}>
        매주 새 브리핑이 자동으로 시작돼요. 지난 주 기록은 그대로 보관됩니다.
      </p>
    </main>
  );
}

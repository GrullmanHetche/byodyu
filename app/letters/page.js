"use client";

import { useState } from "react";
import { useLocalStorage } from "../../lib/storage";
import { NAME_A, NAME_B } from "../../lib/config";
import { dateKey } from "../../lib/date";

const STAMPS = ["⚡", "🐾", "💛", "💌", "✨", "🍀"];

function isScheduled(letter) {
  if (!letter.deliverAt) return false;
  return letter.deliverAt > dateKey(new Date()); // 도착 예정일이 오늘 이후면 예약 상태
}

export default function LettersPage() {
  const [letters, setLetters] = useLocalStorage("byodyu:letters", []);
  const [writing, setWriting] = useState(false);
  const [reading, setReading] = useState(null);

  // 작성 폼 상태
  const [from, setFrom] = useState(NAME_A);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [stamp, setStamp] = useState(STAMPS[0]);
  const [deliverAt, setDeliverAt] = useState("");

  const to = from === NAME_A ? NAME_B : NAME_A;

  function resetForm() {
    setFrom(NAME_A);
    setTitle("");
    setBody("");
    setStamp(STAMPS[0]);
    setDeliverAt("");
  }

  function send() {
    if (!title.trim() || !body.trim()) return;
    const letter = {
      id: Date.now().toString(),
      from,
      to,
      title: title.trim(),
      body: body.trim(),
      stamp,
      createdAt: new Date().toISOString(),
      deliverAt: deliverAt || null,
      read: false,
    };
    setLetters((prev) => [letter, ...prev]);
    resetForm();
    setWriting(false);
  }

  function openLetter(letter) {
    if (isScheduled(letter)) {
      setReading(letter); // 예약 편지는 잠긴 상태로 열림
      return;
    }
    if (!letter.read) {
      setLetters((prev) => prev.map((l) => (l.id === letter.id ? { ...l, read: true } : l)));
    }
    setReading({ ...letter, read: true });
  }

  function remove(id) {
    if (!confirm("이 편지를 지울까요?")) return;
    setLetters((prev) => prev.filter((l) => l.id !== id));
    setReading(null);
  }

  return (
    <main className="page">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <h1 className="page-title">편지함</h1>
          <p className="page-sub">손편지처럼 한 통씩, 마음을 적어 보내요.</p>
        </div>
        <button className="btn" onClick={() => setWriting(true)}>＋ 편지 쓰기</button>
      </div>

      {letters.length === 0 ? (
        <div className="card empty">아직 편지가 없어요.<br />첫 편지를 써서 보내볼까요? 💌</div>
      ) : (
        <div className="letter-list">
          {letters.map((l) => {
            const scheduled = isScheduled(l);
            return (
              <div key={l.id} className="card letter-item" onClick={() => openLetter(l)}>
                <div className="stamp">{l.stamp}</div>
                <div className="letter-meta">
                  <div className="t">{l.title}</div>
                  <div className="s">
                    From {l.from} → To {l.to} ·{" "}
                    {scheduled ? `${l.deliverAt} 도착 예정` : new Date(l.createdAt).toLocaleDateString("ko-KR")}
                  </div>
                </div>
                <span className={`tag ${scheduled ? "scheduled" : l.read ? "read" : "unread"}`}>
                  {scheduled ? "예약" : l.read ? "읽음" : "안 읽음"}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* 편지 쓰기 모달 */}
      {writing && (
        <div className="modal-backdrop" onClick={() => setWriting(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h2>편지 쓰기</h2>
              <button className="x" onClick={() => setWriting(false)}>×</button>
            </div>

            <div className="field">
              <label>보내는 사람</label>
              <div className="toggle-group">
                <button className={from === NAME_A ? "on" : ""} onClick={() => setFrom(NAME_A)}>{NAME_A}</button>
                <button className={from === NAME_B ? "on" : ""} onClick={() => setFrom(NAME_B)}>{NAME_B}</button>
              </div>
              <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 6 }}>받는 사람: {to}</p>
            </div>

            <div className="field">
              <label>제목</label>
              <input type="text" value={title} maxLength={40}
                placeholder="예: 이번 주 고마웠어" onChange={(e) => setTitle(e.target.value)} />
            </div>

            <div className="field">
              <label>편지 내용</label>
              <textarea className="paper-sheet" rows={6} value={body}
                placeholder="여기에 마음을 적어요…" onChange={(e) => setBody(e.target.value)} />
            </div>

            <div className="field">
              <label>우표 고르기</label>
              <div className="stamp-pick">
                {STAMPS.map((s) => (
                  <button key={s} className={stamp === s ? "on" : ""} onClick={() => setStamp(s)}>{s}</button>
                ))}
              </div>
            </div>

            <div className="field">
              <label>예약 발송 (선택) — 비워두면 바로 도착해요</label>
              <input type="date" value={deliverAt} min={dateKey(new Date())}
                onChange={(e) => setDeliverAt(e.target.value)} />
            </div>

            <div className="modal-actions">
              <button className="btn ghost" onClick={() => setWriting(false)}>취소</button>
              <button className="btn coral" onClick={send} disabled={!title.trim() || !body.trim()}>보내기</button>
            </div>
          </div>
        </div>
      )}

      {/* 편지 읽기 모달 */}
      {reading && (
        <div className="modal-backdrop" onClick={() => setReading(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h2>{reading.stamp} {reading.title}</h2>
              <button className="x" onClick={() => setReading(null)}>×</button>
            </div>
            <p className="read-from">From <b>{reading.from}</b> → To <b>{reading.to}</b></p>

            {isScheduled(reading) ? (
              <div className="lock-note">🔒 아직 도착 전이에요.<br />{reading.deliverAt}에 열어볼 수 있어요.</div>
            ) : (
              <div className="paper-sheet">{reading.body}</div>
            )}

            <div className="modal-actions">
              <button className="btn ghost" onClick={() => remove(reading.id)}>편지 지우기</button>
              <button className="btn" onClick={() => setReading(null)}>닫기</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import { getDday, getNextMilestone } from "../lib/date";
import { START_DATE, NAME_A, NAME_B } from "../lib/config";

export default function DdayBanner() {
  // 서버/클라이언트 첫 렌더가 어긋나지 않도록, 값은 마운트 후 계산
  const [info, setInfo] = useState(null);

  useEffect(() => {
    const update = () => setInfo({ dday: getDday(), next: getNextMilestone() });
    update();
    // 자정을 넘겨도 자동 갱신되도록 1분마다 확인
    const id = setInterval(update, 60 * 1000);
    return () => clearInterval(id);
  }, []);

  const since = START_DATE.replaceAll("-", ".");

  return (
    <div className="dday">
      <span className="dday-couple">
        <b>{NAME_A}</b> &amp; <b>{NAME_B}</b>
      </span>
      <span className="dday-count">D+{info ? info.dday : "···"}</span>
      <span className="dday-since">since {since}</span>
      {info && (
        <span className="dday-next">
          {info.next.label}까지 <b>D-{info.next.dDay}</b>
        </span>
      )}
    </div>
  );
}

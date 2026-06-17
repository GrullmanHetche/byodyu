"use client";

import { useEffect, useState } from "react";

// 사이트 진입 시 가나디가 하이파이브하며 잠깐 나타났다 사라지는 인트로.
// 앱이 처음 로드될 때 한 번만 재생됩니다(페이지 이동 시에는 다시 안 뜸).
export default function Intro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 2200); // 애니메이션 길이와 동일
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;

  return (
    <div className="intro" aria-hidden="true">
      {/* public/ganadi-highfive.png */}
      <img src="/ganadi-highfive.png" alt="가나디 하이파이브" />
    </div>
  );
}

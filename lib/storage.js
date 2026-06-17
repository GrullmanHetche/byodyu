"use client";

import { useState, useEffect, useCallback } from "react";

// localStorage를 React state처럼 쓰는 훅.
// 브라우저에만 저장되므로, 같은 브라우저에서 본 내용이 유지됩니다.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  const [loaded, setLoaded] = useState(false);

  // 처음 마운트될 때 저장된 값 읽기 (서버에서는 실행 안 됨)
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw != null) setValue(JSON.parse(raw));
    } catch (e) {
      console.warn("localStorage 읽기 실패:", e);
    }
    setLoaded(true);
  }, [key]);

  // 값이 바뀌면 저장
  const update = useCallback(
    (next) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? next(prev) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch (e) {
          console.warn("localStorage 저장 실패:", e);
        }
        return resolved;
      });
    },
    [key]
  );

  return [value, update, loaded];
}

// 페이지를 거치지 않고 한 번만 읽고 싶을 때 (예: 홈에서 개수 세기)
export function readLocal(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw != null ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

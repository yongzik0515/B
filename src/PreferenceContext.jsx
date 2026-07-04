// src/PreferenceContext.jsx
import React, { createContext, useState } from "react";

// 1. Context 생성
export const PreferenceContext = createContext();

// 2. Provider 컴포넌트 생성 (데이터를 관리하고 나눠주는 역할)
export const PreferenceProvider = ({ children }) => {
  // 백엔드에 보낼 JSON 구조와 동일하게 초기 상태 셋팅
  const [preferences, setPreferences] = useState({
    category: [],
    dislike: [],
    spicy: "", // 단일 선택인 경우 문자열(String)로 처리 (배열이 필요하면 []로 변경)
    salty: "",
    sweet: "",
    greasy: "",
  });

  // 특정 항목의 데이터를 업데이트하는 함수
  const updatePreference = (key, value) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <PreferenceContext.Provider value={{ preferences, updatePreference }}>
      {children}
    </PreferenceContext.Provider>
  );
};

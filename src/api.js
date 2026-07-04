import axios from "axios";

const BASE_URL = "http://localhost:8080/users/preferences";

// 통신 기본 설정
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// 사용자 선호 입력
// greasy.jsx에서 최종 완성된 JSON을 백엔드로 보냄
export const postPreferences = async (preferencesData) => {
  const response = await apiClient.post("/preferences", preferencesData);
  return response.data;
};

// 추천 식당 생성
//데이터를 보낸 직후, 결과값을 계산해서 달라고 요청할 때
export const postRecommendations = async (requestData) => {
  // 백엔드 명세에 따라 데이터를 비워서 보낼지, 특정 값을 넣을지
  const response = await apiClient.post("/recommendations", requestData);
  return response.data;
};

// 사용자 선호 수정
export const putPreferences = async (preferenceId, updateData) => {
  const response = await apiClient.put(
    `/preferences/${preferenceId}`,
    updateData,
  );
  return response.data;
};

// 사용자 선호 조회
export const getPreferences = async (preferenceId) => {
  const response = await apiClient.get(`/preferences/${preferenceId}`);
  return response.data;
};

// 개별 식당 상세 조회
export const getRestaurantDetail = async (restaurantId) => {
  const response = await apiClient.get(`/restaurants/${restaurantId}`);
  return response.data;
};

// 숙소 이름 입력
export const postHotelName = async (hotelName) => {
  const response = await apiClient.post("/users/hotelName", {
    name: hotelName,
  });
  return response.data;
};

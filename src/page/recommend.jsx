import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom"; // 1. 라우터 훅 불러오기

const Recommend = () => {
  const navigate = useNavigate(); // 2. navigate 초기화

  // 추천 식당 임시 데이터 배열
  const recommendedRestaurants = [
    {
      id: 1,
      name: "식당 이름",
      address: "서울시 강남구 테헤란로 123",
      category: "한식",
    },
    {
      id: 2,
      name: "식당 이름",
      address: "서울시 강남구 역삼로 45",
      category: "일식",
    },
    {
      id: 3,
      name: "식당 이름",
      address: "서울시 강남구 선릉로 78",
      category: "양식",
    },
  ];

  // 3. 홈으로 돌아가는 함수
  const handleHomeClick = () => {
    navigate("/"); // 메인 화면(Home) 경로로 이동
  };

  return (
    <Container>
      <Header>식당 리스트</Header>

      <ContentArea>
        {recommendedRestaurants.map((restaurant) => (
          <RestaurantItem key={restaurant.id}>
            <ItemLabel>
              사용자님의 입맛과 가장 맞는 식당 {restaurant.id}
            </ItemLabel>
            <Card>
              <ImagePlaceholder />
              <InfoArea>
                <RestaurantName>{restaurant.name}</RestaurantName>
                <RestaurantDetail>{restaurant.address}</RestaurantDetail>
                <RestaurantDetail>{restaurant.category}</RestaurantDetail>
              </InfoArea>
            </Card>
          </RestaurantItem>
        ))}
      </ContentArea>

      {/* 4. 하단 홈으로 돌아가기 버튼 영역 추가 */}
      <BottomArea>
        <HomeButton onClick={handleHomeClick}>처음으로 돌아가기</HomeButton>
      </BottomArea>
    </Container>
  );
};

export default Recommend;

// --- Styled Components ---

const Container = styled.div`
  height: 100vh; /* 브라우저 창 세로에 맞춤 */
  aspect-ratio: 393 / 852; /* 아이폰 비율 강제 고정 */
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  position: relative;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.05);
  overflow: hidden; /* 바깥쪽 스크롤 방지 */
`;

const Header = styled.header`
  width: 100%;
  padding: 20px 0;
  text-align: center;
  font-size: 18px;
  font-weight: 700;
  color: #1a1f27;
  border-bottom: 1px solid #f0f2f5;
  flex-shrink: 0;
`;

const ContentArea = styled.div`
  flex: 1;
  padding: 24px 20px;
  overflow-y: auto;
  min-height: 0;

  /* 스크롤바 숨기기 */
  &::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none;
  scrollbar-width: none;
`;

const RestaurantItem = styled.div`
  margin-bottom: 24px;
`;

const ItemLabel = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #8c949f;
  margin-bottom: 8px;
`;

const Card = styled.div`
  display: flex;
  padding: 16px;
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
`;

const ImagePlaceholder = styled.div`
  width: 80px;
  height: 80px;
  background-color: #d9d9d9;
  border-radius: 8px;
  margin-right: 16px;
  flex-shrink: 0;
`;

const InfoArea = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const RestaurantName = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: #1a1f27;
  margin-bottom: 8px;
`;

const RestaurantDetail = styled.div`
  font-size: 14px;
  color: #8c949f;
  margin-bottom: 4px;

  &:last-child {
    margin-bottom: 0;
  }
`;

const BottomArea = styled.div`
  padding: 12px 20px 40px 20px;
  background-color: #ffffff;
  border-top: 1px solid #f0f2f5; /* 시각적 분리를 위해 미세한 선 추가 */
  flex-shrink: 0;
`;

const HomeButton = styled.button`
  width: 100%;
  padding: 18px 0;
  background-color: #ef5e15;
  color: #ffffff;
  font-size: 18px;
  font-weight: 700;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:active {
    background-color: #d65413;
  }
`;

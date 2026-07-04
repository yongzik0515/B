import React, { useState, useContext } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { PreferenceContext } from "../PreferenceContext";
import { postPreferences, postRecommendations } from "../api"; // api.js에서 함수 불러오기

const Greasy = () => {
  const navigate = useNavigate();
  // 모아둔 전체 데이터(preferences)도 함께 꺼내옵니다.
  const { preferences, updatePreference } = useContext(PreferenceContext);

  const [selectedOption, setSelectedOption] = useState("");

  const greasyOptions = [
    "담백한 거 선호",
    "상관없음",
    "기름지고 진한 거 좋아함",
  ];

  const handleOptionClick = (option) => {
    setSelectedOption(option);
  };

  const handleNextClick = async () => {
    if (!selectedOption) {
      alert("기름기 선호도를 선택해 주세요!");
      return;
    }

    // 1. Context 바구니 업데이트 (선택 사항)
    updatePreference("greasy", selectedOption);

    // 2. 백엔드로 보낼 최종 JSON 데이터 조립
    const finalUserData = {
      preferences: {
        ...preferences,
        greasy: selectedOption, // 마지막 질문의 선택값 추가
      },
    };

    console.log("JSON 데이터:\n", JSON.stringify(finalUserData, null, 2));

    try {
      // 백엔드로 선호도 데이터를 전송
      await postPreferences(finalUserData);

      // 추천 식당 생성 API를 호출하여 결과 데이터를 받아
      const recommendResult = await postRecommendations();

      // 성공 시 백엔드에서 받은 실제 추천 데이터를 들고 결과 페이지로 이동.
      navigate("/recommend", { state: { result: recommendResult } });
    } catch (error) {
      console.error("API 통신 중 에러 발생:", error);
      alert(
        "서버 통신에 실패했습니다. 백엔드 서버가 켜져 있는지 확인해 주세요.",
      );
    }
  };

  const handleBackClick = () => {
    navigate(-1);
  };

  return (
    <Container>
      <Header>
        <BackButton onClick={handleBackClick}>&#10094;</BackButton>
        <ProgressBar>
          <ProgressSegment $active={true} />
          <ProgressSegment $active={true} />
          <ProgressSegment $active={true} />
          <ProgressSegment $active={true} />
          <ProgressSegment $active={true} />
          <ProgressSegment $active={true} />
        </ProgressBar>
      </Header>

      <ContentArea>
        <QuestionTitle>질문 6. 기름기 선호</QuestionTitle>

        <OptionsList>
          {greasyOptions.map((option, index) => {
            const isSelected = selectedOption === option;

            return (
              <OptionCard
                key={index}
                onClick={() => handleOptionClick(option)}
                $isSelected={isSelected}
              >
                <OptionText>{option}</OptionText>
                <RadioCircle $isSelected={isSelected} />
              </OptionCard>
            );
          })}
        </OptionsList>
      </ContentArea>

      <BottomArea>
        {/* 마지막 페이지이므로 버튼 텍스트를 '결과 보기'로 변경했습니다 */}
        <NextButton onClick={handleNextClick}>결과 보기</NextButton>
      </BottomArea>
    </Container>
  );
};

export default Greasy;

// --- Styled Components ---

const Container = styled.div`
  height: 100vh;
  aspect-ratio: 393 / 852;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  position: relative;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.05);
  overflow: hidden;
`;

const Header = styled.header`
  display: flex;
  align-items: center;
  padding: 20px;
  background-color: #ffffff;
  flex-shrink: 0;
`;

const BackButton = styled.button`
  background: none;
  border: none;
  font-size: 20px;
  font-weight: bold;
  color: #1a1f27;
  cursor: pointer;
  padding: 0;
  margin-right: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const ProgressBar = styled.div`
  flex: 1;
  display: flex;
  gap: 8px;
`;

const ProgressSegment = styled.div`
  flex: 1;
  height: 3px;
  border-radius: 2px;
  background-color: ${(props) => (props.$active ? "#ef5e15" : "#e5e7eb")};
`;

const ContentArea = styled.div`
  flex: 1;
  padding: 10px 20px 20px 20px;
  overflow-y: auto;
  min-height: 0;

  &::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none;
  scrollbar-width: none;
`;

const QuestionTitle = styled.h2`
  font-size: 22px;
  font-weight: 800;
  color: #1a1f27;
  margin-top: 0;
  margin-bottom: 24px;
  letter-spacing: -0.5px;
`;

const OptionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const OptionCard = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 20px;
  border: 1px solid ${(props) => (props.$isSelected ? "#ef5e15" : "#e5e7eb")};
  border-radius: 12px;
  background-color: ${(props) => (props.$isSelected ? "#fff6f2" : "#ffffff")};
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
`;

const OptionText = styled.span`
  font-size: 16px;
  color: #1a1f27;
  font-weight: 500;
`;

const RadioCircle = styled.div`
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 2px solid ${(props) => (props.$isSelected ? "#ef5e15" : "#d1d6db")};
  background-color: ${(props) =>
    props.$isSelected ? "#ef5e15" : "transparent"};
`;

const BottomArea = styled.div`
  padding: 12px 20px 40px 20px;
  background-color: #ffffff;
  flex-shrink: 0;
`;

const NextButton = styled.button`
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

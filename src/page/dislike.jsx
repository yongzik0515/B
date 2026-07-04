import React, { useState, useContext } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { PreferenceContext } from "../PreferenceContext";

const Dislike = () => {
  const navigate = useNavigate();
  const { updatePreference } = useContext(PreferenceContext);

  // 다중 선택을 위해 배열([])로 상태 초기화
  const [selectedOptions, setSelectedOptions] = useState([]);

  // 기피 음식 선택지 데이터 배열
  const dislikeOptions = [
    "고수",
    "오이",
    "날것/회",
    "내장/곱창",
    "향 강한 향신료",
    "비린 해산물",
    "매운 음식",
    "기타(주관식)",
  ];

  const handleOptionClick = (option) => {
    setSelectedOptions((prev) => {
      // 이미 선택된 항목이면 배열에서 제거
      if (prev.includes(option)) {
        return prev.filter((item) => item !== option);
      }
      // 선택되지 않은 항목이면 배열에 추가
      else {
        return [...prev, option];
      }
    });
  };

  const handleNextClick = () => {
    // 바구니에 배열 형태로 데이터 저장 후 다음 페이지(spicy)로 이동
    updatePreference("dislike", selectedOptions);
    navigate("/spicy");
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
          <ProgressSegment $active={false} />
          <ProgressSegment $active={false} />
          <ProgressSegment $active={false} />
          <ProgressSegment $active={false} />
        </ProgressBar>
      </Header>

      <ContentArea>
        <QuestionTitle>질문 2. 피하고 싶은 음식 (다중 선택 가능)</QuestionTitle>

        <OptionsList>
          {dislikeOptions.map((option, index) => {
            const isSelected = selectedOptions.includes(option);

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
        <NextButton onClick={handleNextClick}>다음</NextButton>
      </BottomArea>
    </Container>
  );
};

export default Dislike;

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

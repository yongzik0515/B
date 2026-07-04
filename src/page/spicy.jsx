import React, { useState, useContext } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { PreferenceContext } from "../PreferenceContext";

const Spicy = () => {
  const navigate = useNavigate();
  const { updatePreference } = useContext(PreferenceContext);

  // 단일 선택을 위한 state 설정
  const [selectedOption, setSelectedOption] = useState("");

  const spicyOptions = [
    "안 매운 거",
    "약간 매운 정도",
    "꽤 매운 거",
    "아주 매운 거(마라·불닭류)",
  ];

  const handleOptionClick = (option) => {
    setSelectedOption(option);
  };

  const handleNextClick = () => {
    // 아무것도 선택하지 않고 다음을 누르는 것 방지
    if (!selectedOption) {
      alert("맵기 정도를 선택해 주세요!");
      return;
    }

    // 바구니에 선택값 저장 후 다음 페이지로 이동
    updatePreference("spicy", selectedOption);
    navigate("/salty");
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
          <ProgressSegment $active={false} />
          <ProgressSegment $active={false} />
          <ProgressSegment $active={false} />
        </ProgressBar>
      </Header>

      <ContentArea>
        <QuestionTitle>질문 3. 맵기 선호</QuestionTitle>

        <OptionsList>
          {spicyOptions.map((option, index) => {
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
        <NextButton onClick={handleNextClick}>다음</NextButton>
      </BottomArea>
    </Container>
  );
};

export default Spicy;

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

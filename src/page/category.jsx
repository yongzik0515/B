import React, { useState, useContext } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { PreferenceContext } from "../PreferenceContext";

const Category = () => {
  const navigate = useNavigate();
  const { updatePreference } = useContext(PreferenceContext);

  // 다중 선택을 위해 배열로 상태 초기화
  const [selectedOptions, setSelectedOptions] = useState([]);

  const foodOptions = [
    "한식",
    "중식",
    "일식",
    "양식(파스타·스테이크)",
    "동남아(태국·베트남)",
    "멕시칸",
    "분식",
    "카페/디저트",
    "기타(주관식)",
  ];

  // 옵션 클릭 시 실행되는 함수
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
    // 하나도 선택하지 않았을 때의 예외 처리
    if (selectedOptions.length === 0) {
      alert("최소 하나 이상의 항목을 선택해 주세요!");
      return;
    }

    // 바구니에 배열 형태로 데이터 저장 후 다음 페이지로 이동
    updatePreference("category", selectedOptions);
    navigate("/dislike");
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
          <ProgressSegment $active={false} />
          <ProgressSegment $active={false} />
          <ProgressSegment $active={false} />
          <ProgressSegment $active={false} />
          <ProgressSegment $active={false} />
        </ProgressBar>
      </Header>

      <ContentArea>
        <QuestionTitle>질문 1. 좋아하는 음식 종류</QuestionTitle>

        <OptionsList>
          {foodOptions.map((option, index) => {
            // 현재 옵션이 selectedOptions 배열 안에 들어있는지 확인
            const isSelected = selectedOptions.includes(option);

            return (
              <OptionCard
                key={index}
                onClick={() => handleOptionClick(option)}
                $isSelected={isSelected} // $ 기호 사용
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

export default Category;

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
  padding: 24px 20px;
  background-color: #ffffff;
  flex-shrink: 0;
`;

const BackButton = styled.button`
  background: none;
  border: none;
  font-size: 24px;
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
  height: 4px;
  display: flex;
  gap: 6px;
`;

const ProgressSegment = styled.div`
  flex: 1;
  height: 3px;
  border-radius: 2px;
  background-color: ${(props) => (props.$active ? "#ef5e15" : "#e5e7eb")};
`;

const ContentArea = styled.div`
  flex: 1;
  padding: 30px 20px 20px 20px;
  overflow-y: auto;
  min-height: 0;

  &::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none;
  scrollbar-width: none;
`;

const QuestionTitle = styled.h2`
  font-size: 24px;
  font-weight: 800;
  color: #1a1f27;
  margin: 0 0 32px 0;
  letter-spacing: -0.8px;
`;

const OptionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

// $isSelected props를 받아 배경색과 테두리색 변경
const OptionCard = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 22px 20px;
  border: 1px solid ${(props) => (props.$isSelected ? "#ef5e15" : "#e5e7eb")};
  border-radius: 16px;
  background-color: ${(props) => (props.$isSelected ? "#fff6f2" : "#ffffff")};
  cursor: pointer;
  transition: all 0.2s ease;
  flex-shrink: 0;
`;

const OptionText = styled.span`
  font-size: 17px;
  color: #1a1f27;
  font-weight: 500;
`;

// $isSelected props를 받아 원형 체크 버튼 스타일 변경
const RadioCircle = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid ${(props) => (props.$isSelected ? "#ef5e15" : "#d1d6db")};
  background-color: transparent;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;

  &::after {
    content: "";
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background-color: ${(props) =>
      props.$isSelected ? "#ef5e15" : "transparent"};
  }
`;

const BottomArea = styled.div`
  padding: 12px 20px 40px 20px;
  background-color: #ffffff;
  flex-shrink: 0;
`;

const NextButton = styled.button`
  width: 100%;
  padding: 20px 0;
  background-color: #ef5e15;
  color: #ffffff;
  font-size: 18px;
  font-weight: 700;
  border: none;
  border-radius: 14px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:active {
    background-color: #d65413;
  }
`;

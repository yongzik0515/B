import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

const Location = () => {
  const navigate = useNavigate();

  // 3. 다음 페이지
  const handleNextClick = () => {
    navigate("/category");
  };

  return (
    <Container>
      <Header>숙소 리스트</Header>

      <ContentArea>
        <SectionLabel>저장된 숙소</SectionLabel>
        <CurrentLabel>현재 숙소</CurrentLabel>

        <AccommodationCard>
          <ImageWrapper>
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
              alt="숙소"
            />
          </ImageWrapper>
          <InfoArea>
            <AccommodationName>숙소 이름</AccommodationName>
            <AccommodationAddress>숙소 주소</AccommodationAddress>
          </InfoArea>
        </AccommodationCard>

        <AddButton>+ 새 숙소 추가</AddButton>
      </ContentArea>

      <BottomArea>
        <NextButton onClick={handleNextClick}>다음</NextButton>
      </BottomArea>
    </Container>
  );
};

export default Location;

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
`;

const SectionLabel = styled.div`
  font-size: 15px;
  font-weight: 500;
  color: #8c949f;
  margin-bottom: 16px;
`;

const CurrentLabel = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #ef5e15;
  margin-bottom: 12px;
`;

const AccommodationCard = styled.div`
  display: flex;
  align-items: center;
  padding: 16px;
  background-color: #fff6f2;
  border: 1px solid #f9c2a6;
  border-radius: 12px;
  margin-bottom: 20px;
`;

const ImageWrapper = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 12px;
  overflow: hidden;
  margin-right: 16px;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const InfoArea = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const AccommodationName = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: #1a1f27;
  margin-bottom: 6px;
`;

const AccommodationAddress = styled.div`
  font-size: 14px;
  color: #8c949f;
`;

const AddButton = styled.button`
  width: 100%;
  padding: 20px 0;
  background-color: transparent;
  color: #8c949f;
  font-size: 16px;
  font-weight: 500;
  border: 1px dashed #d1d6db;
  border-radius: 12px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #f8f9fa;
  }
`;

const BottomArea = styled.div`
  padding: 0 20px 40px 20px;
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

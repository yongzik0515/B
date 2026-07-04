import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom"; // 1. useNavigate 불러오기

const Home = () => {
  const navigate = useNavigate(); // 2. navigate 함수 초기화

  // 3. 버튼 클릭 시 실행될 이동 함수
  const handleStartClick = () => {
    navigate("/location");
  };

  return (
    <Container>
      <ContentArea>
        <TitleWrapper>
          <Title>입맛 맞춤 맛집</Title>
          <Cursor />
        </TitleWrapper>
        <Links>
          <LinkButton>로그인</LinkButton>
          <Divider>|</Divider>
          <LinkButton>회원가입</LinkButton>
        </Links>
      </ContentArea>

      <BottomArea>
        {/* 4. onClick 이벤트에 이동 함수 연결 */}
        <StartButton onClick={handleStartClick}>시작하기</StartButton>
      </BottomArea>
    </Container>
  );
};

export default Home;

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

const ContentArea = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-bottom: 80px;
`;

const TitleWrapper = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 24px;
`;

const Title = styled.h1`
  font-size: 36px;
  font-weight: 800;
  color: #1a1f27;
  letter-spacing: -0.5px;
  margin: 0;
`;

const Cursor = styled.div`
  width: 2px;
  height: 38px;
  background-color: #1a1f27;
  margin-left: 4px;

  /* 깜빡이는 커서 효과가 필요하다면 주석을 해제하세요 */
  /* animation: blink 1s step-end infinite;
  @keyframes blink {
    50% { opacity: 0; }
  } 
  */
`;

const Links = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  color: #9299a4;
  font-size: 15px;
`;

const LinkButton = styled.span`
  cursor: pointer;
  transition: color 0.2s ease-in-out;

  &:hover {
    color: #1a1f27;
  }
`;

const Divider = styled.span`
  color: #d1d6db;
  font-size: 14px;
  margin-bottom: 2px;
`;

const BottomArea = styled.div`
  padding: 0 20px 40px 20px;
`;

const StartButton = styled.button`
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

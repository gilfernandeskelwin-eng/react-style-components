import styled, { keyframes } from 'styled-components';

// animações (Keyframes)
const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
`;

// componentes estilizados
const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  width: 100vw;
  background-color: #1a1a1a;
`;

const Spinner = styled.div`
  width: 50px;
  height: 50px;
  border: 5px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  border-top-color: #ff4757; /* Cor diferente para marcar o Styled Components */
  animation: ${spin} 1s linear infinite;
`;

const LoadingText = styled.h1`
  color: white;
  margin-top: 20px;
  letter-spacing: 2px;
  font-family: sans-serif;
  animation: ${pulse} 1.5s infinite ease-in-out;
`;

// componente final usa as "tags" dos componentes estilizados
function Loader() {
  return (
    <Container>
      <Spinner />
      <LoadingText>Styled Components...</LoadingText>
    </Container>
  );
}

export default Loader;
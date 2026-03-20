import { useState, useEffect } from 'react';
import styled from 'styled-components';
import Loader from './components/Loader';

const MainContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
`;

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <MainContainer>
      <h1>Conectado com Sucesso!</h1>
    </MainContainer>
  );
}

export default App;
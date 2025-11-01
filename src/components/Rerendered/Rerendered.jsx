import React, { useEffect, useState} from 'react';
import styled from 'styled-components';

  function Rerendered() {
    const [count, setCount] = useState(0);
    
    useEffect(() => {
      console.log("Component Re-rendered");
    })

    return (
      <Wrapper>
        <Button onClick={() => {setCount(count + 1)}}>Plus 1</Button>
      </Wrapper>
    );
  }

  const Wrapper = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100vw;
    min-height: 100vh;
  `;

  const Button = styled.button`
    background-color: hsl(180deg 100% 40%);
    font-size: 1rem;
    font-weight: 500;
  `;

export default Rerendered;
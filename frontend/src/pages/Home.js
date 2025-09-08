import styled from "styled-components";
 
const Container = styled.div`
  text-align: center;
  margin-top: 50px;
`;
 
const Title = styled.h1`
  color: purple;
  font-size: 2rem;
`;
 
const Button = styled.button`
  background: purple;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
 
  &:hover {
    background: indigo;
  }
`;
 
export default function Home() {
  return (
    <Container>
      <Title>Banking App</Title>
      <Button>Create Account</Button>
    </Container>
  );
}
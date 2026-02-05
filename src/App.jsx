import { useState } from 'react'
import reactLogo from '/im.jpg'
import viteLogo from '/vite.svg'
import styled from "styled-components";
import 'bootstrap/dist/css/bootstrap.min.css';

const Page = styled.div`
  min-height: 100vh;
  background-color: #9bbee1;
  color: blue;
  padding: 40px;
  font-family: Arial, sans-serif;
`;

const Page1 = styled.div`
  min-height: 100vh;
  background-color: #f0f4f8;
  color: black;
  padding: 40px;
  font-family: Arial, sans-serif;
`;

const USSR = styled.div`
  min-height: 100vh;
  background-color: #5d7791;
  color: black;
  padding: 40px;
  font-family: Arial, sans-serif;
`;



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Page>
        <h1>This is styled component - for div with special Styles</h1>
        <button className="btn btn-primary">Primary</button>
                    <button className="btn btn-secondary">Secondary</button>
                    <button className="btn btn-success">Success</button>
                    <button className="btn btn-danger">Danger</button>
                    <button className="btn btn-warning">Warning</button>
                    <button className="btn btn-info">Info</button>
                    <button className="btn btn-light">Light</button>
                    <button className="btn btn-dark">Dark</button>

                    <button className="btn btn-outline-primary">Primary</button>
                    <button className="btn btn-outline-success">Success</button>
                    <button className="btn btn-outline-danger">Danger</button>
      </Page>
      <br></br>
      <Page1>
        <h1>This is styled component - for div with special Styles</h1>
        <button className="btn btn-primary">Primary</button>
                    <button className="btn btn-secondary">Secondary</button>
                    <button className="btn btn-success">Success</button>
                    <button className="btn btn-danger">Danger</button>
                    <button className="btn btn-warning">Warning</button>
                    <button className="btn btn-info">Info</button>
                    <button className="btn btn-light">Light</button>
                    <button className="btn btn-dark">Dark</button>

                    <button className="btn btn-outline-primary">Primary</button>
                    <button className="btn btn-outline-success">Success</button>
                    <button className="btn btn-outline-danger">Danger</button>
      </Page1>
    </>
  )
}

export default App

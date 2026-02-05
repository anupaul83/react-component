import React from 'react';
import './App.css';
import { ThemeProvider } from 'styled-components';
import PrimaryTheme from './primaryTheme';
import Accordion from './components/accordion/accordion';

function App() {

  const data = [
    {
      id : "12d",
      heading : "Name",
      content : "Anu Paul"
    },
    {
      id : "ff5",
      heading : "Designation",
      content : "Front-End Developer"
    },
    {
      id : "5tf",
      heading : "Location",
      content : "Chennai"
    },
    {
      id : "543r",
      heading : "Details",
      content : "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam, quidem laudantium odio dignissimos hic, incidunt repudiandae, qui iste minus quasi at sit non labore exercitationem quam expedita error soluta asperiores?"
    }
  ]
  return (
    <ThemeProvider theme={PrimaryTheme}>
      <Accordion items={data} shape={'normal'} fill={'dark'} stroke={'none'} spacing={'normal'} font={'normal'}/>
    </ThemeProvider>
    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.tsx</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>
  );
}

export default App;

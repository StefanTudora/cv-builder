// import { useState } from 'react'

import './App.css';
import CvPage from "./cv-page/CvPage.jsx";
import CvConfigurator from './cv-configurator/CvConfigurator.jsx';
import Header from './header-component/Header.jsx';

function App() {

  return (
    <div className="app-root">
      <Header />
      <div>
        <CvConfigurator />
        <CvPage />
      </div>
    </div>
  );
}

export default App;

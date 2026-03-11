
// import React from "react";
// import Facilities from "./components/Facilities";

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import "./App.css";
import Slider from './components/Slider';
import Counter from './components/Counter';
import Services from './components/Services';
import Property from './components/Property';
import OurAnimities from './components/OurAnimities';

function App() {
  return (<>
    {/* // <div className="App">
    //   <h2>Building Facilities</h2>
    //   <Facilities />
    // </div><br></br> */}




    <div>
      <Slider/>
    </div>
    <br/>
    <div>
      <Counter/>
    </div><br/>
    <div>
      <Services/>
    </div>
    <div>
      <Property/>
    </div><br/>
    <div>
      <OurAnimities/>
    </div>
     </>
  );
}

export default App;
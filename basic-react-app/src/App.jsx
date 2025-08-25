import "./App.css";
import Title from "./Title.jsx";

import Productlist from "./Productlist.jsx";
import ActivityComp from "./ActivityComp.jsx";


//component name in camelcase
function App() {
  
  return (
    //fragment to avoid extra no
    //js is used onside vurly brackets
    <>
      <Title/>
      <Productlist/>
      <ActivityComp username="nupur" colour="blue"/>
      <ActivityComp username="nupur" colour="yellow"/>

      <ActivityComp username="nupur" colour="pink"/>
      
    </>
  )
      
  
}

export default App;

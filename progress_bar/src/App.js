
import './App.css';
import * as React from 'react';
const ProgressBar = ({progress})=>{

   const [animatedProgress, setAnimatedProgress] = React.useState(0);

   React.useEffect(()=>{
    setTimeout(()=>setAnimatedProgress(progress),100)
   },[progress])

  return <div class="outer">
    <div class="inner"
      style={{transform:`translateX(${animatedProgress-100}%)`}} 
      role="progressbar" 
      aria-valuenow={animatedProgress} 
      aria-valuemax="100" 
      aria-valuemin={0}
     >
      {animatedProgress}%
    </div>
  </div>
  }

function App() {
   
  return (
    <div className="App">
      <h1>Progress Bar</h1>
      <ProgressBar progress={70}/>  
    </div>
  );
}

export default App;

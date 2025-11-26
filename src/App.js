import logo from './logo.svg';
import './App.css';
import Button from './Button';
function App() {
  const handleClick = ()=>{
    alert('Button was clicked');
  };
  return (
    <div className="App">
      <h1>Reusable Button component</h1>
      <Button label = "Click me" onclick={handleClick}/>
      <Button label="Submit" onclick={()=>alert('Submit button clicked')}/>
      <Button label="Cancel" onclick={()=>alert('Cancel button clicked')}/>

      
    </div>
  );
}

export default App;

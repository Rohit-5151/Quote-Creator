import logo from './logo.svg';
import './App.css';
import axios from 'axios';
import { useEffect, useState } from 'react';

function App() {
  const [data, setData] = useState('')  
  const [loading, setLoading] = useState(true)

  const fetchAdvice = async()=>
  {
    axios.get('https://api.adviceslip.com/advice')
                .then((response)=>{
                  setData(response.data.slip.advice)
                  setLoading(false)
                })
                .catch((error)=>{
                    console.log(error);
                })
  }

  // const fetchAdvice = async()=> {
  //   const url = 'https://api.adviceslip.com/advice'
  //   let res = await fetch(url);
  //   res = await res.json();
  //   console.log(res.slip.advice);
  //   setLoading(false);
  //   setData(res.slip.advice);
  // }

  useEffect(()=>{
      fetchAdvice();
  },[])

  return (
    <div className="App">
      <div className="card">
        {
          loading ? "Loading the quote..." : <h1>{data}</h1>
        }
        
      </div>
      <button onClick={()=>{
        setLoading(true)
        setTimeout(()=>{
          fetchAdvice();
      },2000)
      }}><span>Get Quote</span></button>
    </div>
  );
}

export default App;

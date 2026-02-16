import { useState } from 'react'
import './App.css'


// Lesson 3 exercises
// 3a: create a button the text " clicked ) times", display "Clicked in the consile.

function MyButton(){
  const [count, setCount] = useState(0);
  function handleClick(){
    console.log("Clicked");
    setCount(count + 1);
  }
  return(
    <button style={{
      border: '1px solid white',
      borderRadius: 5,
      padding : 10,
      fontSize: 16,
      cursor: 'pointer',
      fontWeight: 'bold',
    }}
    onClick={handleClick}>Clicked {count} times</button>  
  )
}

export default function ClickCounter(){
  return(
    <MyButton/>
  )
}
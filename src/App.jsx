import { useCallback, useState, useEffect ,useRef} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() { 
  
  const [length, setLength] = useState(6);
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  const passwordGenerator = useCallback(()=>{   // callback=> memoization ka concept hogya hai or use cache  me bhi rkh lia hai
     let pass = ""
     let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

     if(numberAllowed) str+= "0123456789"
     if(charAllowed) str+= "~!@#$%^&*(){}-_+"

     for (let i = 1; i <= length; i++) {
     let char  = Math.floor(Math.random()*str.length + 1)

     pass += str.charAt(char)
     }

     setPassword(pass)
     
  },[numberAllowed,length,charAllowed,setPassword])

// ab apne password ko screen pr dikhan e k liye useffect use krenge
useEffect(() => {
 passwordGenerator()
}, [length,numberAllowed,charAllowed,passwordGenerator])

// ab useRef use krna hoga kyunki jab click krenge to use kese pta lagega ki kya select krna so, thats why we using this hook which can give reference between click button and input data
const passwordRef = useRef(null)

const copyPassword = useCallback(()=>{
  passwordRef.current?.select()
  // passwordRef.current?.setSelectionRange(0,3)  this is used for selecting a specific range 
  window.navigator.clipboard.writeText(password)
},[password]) 


  return (
    <>
        <div className='bg-gray-800 mx-auto max-w-127  h-[160px] rounded '> 
          <h1 className='text-white sha text-center text-2xl mt-6  my-2 py-1'>
            Password Generator
          </h1>
          <input  
          className=' bg-white text-orange-500 outline-none shadow w-[355px] h-[35px] rounded-l-lg border border-white my-5 ml-10 ' 
          type="text"
          value={password} 
          placeholder='Password'
          ref={passwordRef}
          
           />

          <button 
          onClick={copyPassword}
          className='bg-blue-600 rounded-r-lg h-[35px] w-[55px] cursor-pointer text-white text-lg '>copy</button>
          <br />

         <input
          className='mx-5'
          type="range"
          value={length}
          min={6}
          max={99}
          onChange={(e)=>{(setLength(e.target.value))}}
          

         />
         <label className='text-orange-400' htmlFor="">Length: {length}</label>

          <input 
          className='gap-x-1 mx-2'
          type="checkbox"
          defaultChecked= {numberAllowed}
          onChange={()=>{setNumberAllowed((prev)=> !prev)}}
            />
            <label className='text-orange-400 mx-2'>Numbers</label>

          <input 
          className='gap-x-1'
          type="checkbox"
          defaultChecked= {charAllowed}
          onChange={()=>{setCharAllowed((prev)=> !prev)}}
            />
            <label className='text-orange-400 mx-1'>Characters</label>
        </div>
    </> 
  )
}

export default App

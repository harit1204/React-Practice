import { useCallback, useState, useEffect, useRef } from "react";

export default function App() {
  const [pass, setPass] = useState("");
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [length, setLength] = useState(8)
  const [specialAllowed, setSpecialAllowed] = useState(false)
  const [copied, setCopied] = useState(false);

  const passRef = useRef(null)
  const hideTimer = useRef(null);

  const copyClipboard = useCallback(() => {
    passRef.current?.select();
    passRef.current?.setSelectionRange(0,999);
    window.navigator.clipboard.writeText(pass)

    setCopied(true); 
    if (hideTimer.current) clearTimeout(hideTimer.current); 
    hideTimer.current = setTimeout(() => setCopied(false), 1200); 

  }, [pass])

  const passGen = useCallback(() => {
    let data = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) data += "1234567890"
    if(specialAllowed) data+= "!@#$%^&*()"

    let password = "";
    for(let i=1; i<=length; i++){
      password += data.charAt(Math.floor(Math.random() * data.length));
    }

    setPass(password);
  }, [numberAllowed, specialAllowed, length])

  useEffect(() => {
    passGen()
  }, [length, numberAllowed, specialAllowed])

  return (
    
    <div className="flex flex-col items-center justify-center h-screen gap-4 bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">Password Generator</h1>
      {copied && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-3 left-1/2 -translate-x-1/2 z-50
                     bg-green-700 text-white px-3 py-1.5 rounded-full
                     text-sm shadow transition-opacity"
        >
          ✓ Password copied
        </div>
      )}
      <div>
        <input 
            type="text" 
            value={pass}
            readOnly
            className="w-80 p-2 border border-gray-400 rounded-full text-center text-lg"
            placeholder="Click generate to get a password"
            ref = {passRef}
        />
        <button  
            // className='rounded-full ml-3 outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
            onClick={copyClipboard}
            className="ml-3 px-3 py-1 rounded-full text-white bg-green-600 hover:bg-green-700 active:scale-90 transition-transform"
        >
          Copy Password
        </button>
      </div>

      <div>
        <input 
          placeholder="Length of password"
          type="range" 
          value = {length}
          min = '8'
          max = '21'
          step = '1'
          onChange={(e)=>{setLength(Number(e.target.value))}}
          className='cursor-pointer mr-3'
        />
        <label>Length: {length}</label>
      </div>   
      <div>
        <input 
          className="size-4"
          type = "checkbox"
          defaultChecked = {numberAllowed}
          id = 'numberInput'
          onChange={() => {
            setNumberAllowed((prev) => !prev);
          }}
         />
        <label className="ml-3 text-xl" htmlFor="numberInput">Include Numbers</label>
      </div>
      <div>
        <input 
          className="size-4"
          type = "checkbox"
          defaultChecked = {specialAllowed}
          id = 'specialInput'
          onChange={() => {
            setSpecialAllowed((prev) => !prev);
          }}
         />
        <label className="ml-3 text-xl" htmlFor="specialInput">Include Special chars</label>
      </div>
    </div>
  );
}

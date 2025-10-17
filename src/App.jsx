import { useState , useCallback , useEffect , useRef} from "react"
function App() {
 let [lenght , setlenght] = useState(8);
 let [Addnumber , setAddnum] = useState(false);
 let [spchar, setspchar] = useState(false);
 let [displaypassword , setdisplaypassword] = useState("");
 //UseRef 
 let Copyref = useRef(null);
// Callback function
const PasswordGen = useCallback(() => {
 let FinalPassword = "";
 let Str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
 if(Addnumber){
  Str += "0123456789";
 }
 if(spchar){
  Str += "~!@#%^&*(){}|?";
 }
 
 for(let i = 1 ; i <= lenght ; i++){
  let Genpass = Math.floor(Math.random() * Str.length + 1);
  FinalPassword += Str[Genpass];
 }
 setdisplaypassword(FinalPassword);
 },[lenght,Addnumber,spchar]);


 //UseEffect
useEffect(() => {
PasswordGen()
},[lenght,Addnumber,spchar,PasswordGen])

const copyAction = useCallback(() => {
window.navigator.clipboard.writeText(displaypassword);
Copyref.current.select();
},[displaypassword])
  return (
    <>
      <div className="border-0 m-2 h-80 flex justify-center items-center flex-col gap-1">
        <h1 className="text-center text-3xl font-bold p-2">Password Genrater</h1>
        <div className="border-0 w-200 h-20 flex justify-center items-center">
           <input type="text" className="w-150 h-15 border-0 p-5 rounded-b-sm
           outline-0" placeholder="Password Genrater" readOnly value={displaypassword} ref={Copyref}></input><button className="border-0 w-20 h-15 m-1 rounded-2x1 cursor-pointer bg-blue-300 font-bold text-amber-50 rounded-2xl" onClick={copyAction}>Copy</button>
        </div>
        <div className="border-0 w-200 h-15 flex justify-evenly items-center">
          <input type="range" className="cursor-pointer" min={8} max={100} value={lenght} onChange={(e) => setlenght(e.target.value)}/><p>length :{lenght}</p>
          <div className="border-0 h-10 w-50 flex justify-evenly items-center">
               <input type="checkbox" className="cursor-pointer" defaultChecked={Addnumber} onChange={() => {
                  setAddnum((p) => !p);
               }}/><label>Number</label>
              <input type="checkbox" className="cursor-pointer" defaultChecked={spchar} onChange={() => {
                   setspchar((p) => !p);
              }}/><label>Character</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App

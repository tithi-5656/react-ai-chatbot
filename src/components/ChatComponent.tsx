import React from "react";
import { LuBot, LuSendHorizontal } from "react-icons/lu";

const ChatComponent = () => {
     const [input, setInput] = React.useState("");
     const handleInput =(e) =>{
        setInput(e.target.value)
     }
     const handleSend = () =>{

     }
return(
  <>
    <div className="max-w-lg bg-white shadow-md rounded-lg overflow-hidden">
       <h2 className="p-4 Text-center h-150 bg-blue">React + AI ChatBot <LuBot size={25} /></h2>
       
       <div className=""></>
       <div className="flex items-center p-4 bg-gray-50">
        <input type="text" value={input} className="flex-1 p-2 border" onChange={handleInput}/>
        <button className="p-2"  onClick={handleSend}><LuSendHorizontal size={25}></LuSendHorizontal></button>
        </div> 
    </div>
  </>
)

}

export default ChatComponent;
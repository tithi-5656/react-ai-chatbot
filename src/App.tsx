import React from "react";
import ChatComponent from "./components/ChatComponent";

const App = () => {
return(
  <>
  <div className="max-w-lg mt-20 mx-auto bg-white shadow-md rounded-lg overflow-hidden">
    Good Morning
    <div className="max-w-lg bg-white shadow-md rounded-lg overflow-hidden">
       <h1>hello...</h1> 
       <ChatComponent />
    </div>
  </div>
  </>
)

}

export default App;
import { useState } from "react";
function App(){
    const[title,setTitle]=useState(0);
    return(
        <input
        type="text"
        placeholder="Enter title"
        on
        />
    )
}
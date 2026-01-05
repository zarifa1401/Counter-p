import { useState } from "react";
export default function ThemeToggle(){
    const [dark, setDark]= useState(false);
    return(
        <div
        style={{background: dark ? "#111" : "#f5f5f5",
            color: dark ? "#fff" : "#000",
            padding: 20
        }}
        >
            <h2>{dark ? "Dark Mode" : "Light Mode"}</h2>
            <button onClick={()=>setDark(d=>!d)}>Toggle Theme</button>

        </div>
    )
}
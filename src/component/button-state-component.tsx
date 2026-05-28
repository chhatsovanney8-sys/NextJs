"use client"
import { useState } from "react";


export default function ButtonStateComponent(){
    let count = 0;
    function handClick(){
        count = count+1;
        console.log("Count with nomal variable "+count);
    }
    let [stateCount,setStateCount] = useState<number>(0)
    function stateHandleClick(){
        stateCount = stateCount + 1;
        setStateCount(stateCount)
    }
    return (
        <>
        <button className="bg-purple-500 px-10 py-10 m-3" onClick={handClick}>
            Count : {count}
        </button>

        <button className="bg-amber-500 py-4 px-4 m-5" onClick={stateHandleClick}>
            Count : {count}
        </button>
        </>
    )

}

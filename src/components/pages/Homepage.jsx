
import { useState } from "react";
import { SearchBar } from "@/components/SearchBar";
import './Homepage.css'

export function HomePage() {

const [input, setInput] = useState("");

    return <>
        <SearchBar 
            setInput = {setInput}
            input = {input}
        />
        <div className="section">
            <h4>ABN holders must keep their details up to date as part of their ongoing obligations. <span className="link">Update your ABN details</span></h4>
        </div>
    </>
}
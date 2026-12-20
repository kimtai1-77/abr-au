
import { useState } from "react";
import { SearchBar } from "@/components/SearchBar";
import { featureNotBuilt } from "@/utils/alertPopups";
import Button from "@/components/ui/Button";
import './Homepage.css'

export function HomePage() {

const [input, setInput] = useState("");

    return <>
        <div className="section">
            <SearchBar
                setInput = {setInput}
                input = {input}
            />
        </div>
        <div className="section">
            <div className="section-abn">
                <h4>ABN holders must keep their details up to date as part of their ongoing obligations. 
                    <span className="link" 
                        onClick={() => {featureNotBuilt()}}
                    >
                    Update your ABN details
                    </span>
                </h4>
            </div>
        </div>
        <div className="section">
            <div className="home-main-wrapper">
                <div className="home-main-cont">
                    <div className="home-grid-upper">
                        <div className="home-upper-card">
                            <div className="subgrid-title">
                                <h3>Business, Super funds & Charities</h3>
                            </div>
                            
                            <div className="subgrid-main">
                                <div className="subgrid-main-item">
                                    <a href=""><p>Can you get an ABN</p></a>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 -960 960 960"
                                        >
                                        <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/>
                                    </svg>
                                </div>
                                <div className="subgrid-main-item">
                                    <a href=""><p>Apply for an ABN</p></a>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 -960 960 960"
                                        >
                                        <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/>
                                    </svg>
                                </div>
                                <div className="subgrid-main-item">
                                    <a href=""><p>Update your ABN details</p></a>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 -960 960 960"
                                        >
                                        <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/>
                                    </svg>
                                </div>
                                <div className="subgrid-main-item">
                                    <a href=""><p>Cancel your ABN</p></a>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 -960 960 960"
                                        >
                                        <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/>
                                    </svg>
                                </div>
                                <div className="subgrid-main-item">
                                    <a href=""><p>Resume my application</p></a>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 -960 960 960"
                                        >
                                        <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/>
                                    </svg>
                                </div>
                                <div className="subgrid-main-item">
                                    <a href="http://abn.pathwise.systems/">
                                        <p>Check ABN details using ABN Lookup</p>
                                    </a>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 -960 960 960"
                                        >
                                        <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/>
                                    </svg>
                                </div>
                            </div>
                            
                            <div className="subgrid-lower">
                                <Button className="main"
                                    onClick={() => {featureNotBuilt()}}>
                                    More for Business
                                </Button>
                            </div>
                        </div>

                        <div className="home-upper-card">
                            <div className="subgrid-title">
                                <h3>Tax professionals</h3>
                            </div>
                            
                            <div className="subgrid-main">
                                <div className="subgrid-main-item">
                                    <a href=""><p>Access tax professional services</p></a>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 -960 960 960"
                                        >
                                        <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/>
                                    </svg>
                                </div>
                                <div className="subgrid-main-item">
                                    <a href=""><p>Apply for an ABN</p></a>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 -960 960 960"
                                        >
                                        <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/>
                                    </svg>
                                </div>
                                <div className="subgrid-main-item">
                                    <a href=""><p>Update ABN details</p></a>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 -960 960 960"
                                        >
                                        <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/>
                                    </svg>
                                </div>
                                <div className="subgrid-main-item">
                                    <a href=""><p>Cancel your client's ABN</p></a>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 -960 960 960"
                                        >
                                        <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/>
                                    </svg>
                                </div>
                                <div className="subgrid-main-item">
                                    <a href=""><p>Resume an ABN application</p></a>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 -960 960 960"
                                        >
                                        <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/>
                                    </svg>
                                </div>
                                <div className="subgrid-main-item">
                                    <a href="http://abn.pathwise.systems/">
                                        <p>ABN cancellation program</p>
                                    </a>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 -960 960 960"
                                        >
                                        <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/>
                                    </svg>
                                </div>
                            </div>
                            
                            <div className="subgrid-lower">
                                <Button className="main"
                                    onClick={() => {featureNotBuilt()}}>
                                    More for Tax professionals
                                </Button>
                            </div>
                        </div>

                        <div className="home-upper-card">
                            <div className="subgrid-title">
                                <h3>Government agencies</h3>
                            </div>
                            
                            <div className="subgrid-main">
                                <div className="subgrid-main-item">
                                    <a href=""><p>Use ABR data in disaster situations</p></a>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 -960 960 960"
                                        >
                                        <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/>
                                    </svg>
                                </div>
                                <div className="subgrid-main-item">
                                    <a href=""><p>Access ABR information with ABR Explorer</p></a>
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 -960 960 960"
                                        >
                                        <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/>
                                    </svg>
                                </div>
                            </div>
                            
                            <div className="subgrid-lower">
                                <Button className="main"
                                    onClick={() => {featureNotBuilt()}}>
                                    More for Government
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="home-grid-mid">

                    </div>

                    <div className="home-grid-lower">

                    </div>
                </div>
                <div className="home-sidebar">
                    Stuff
                </div>

            </div>
        </div>
    </>
}
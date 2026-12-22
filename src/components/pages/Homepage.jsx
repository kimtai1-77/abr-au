
import { useState } from "react";
import { SearchBar } from "@/components/SearchBar";
import { featureNotBuilt } from "@/utils/alertPopups";
import bussinessImg from '@/assets/images/de-abr-dark.jpeg';
import nfpImg from '@/assets/images/np-img-dark.jpeg';
import myID from '@/assets/images/my-id-dark.jpeg'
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
        <div className="section abn">
            <div className="section-abn">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" aria-hidden="true" focusable="false">
                    <path d="M440-280h80v-240h-80v240Zm68.5-331.5Q520-623 520-640t-11.5-28.5Q497-680 480-680t-28.5 11.5Q440-657 440-640t11.5 28.5Q463-600 480-600t28.5-11.5ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z" />
                </svg>
                <p>ABN holders must keep their details up to date as part of their ongoing obligations. 
                    <span className="link" 
                        onClick={() => {featureNotBuilt()}}
                    >
                    Update your ABN details
                    </span>
                </p>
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
                        <h2>Have you been contacted about your ABN?</h2>
                        <p>We may contact you for an ABN entitlement review or because we have identified your ABN as potentially inactive.</p>
                        <a href="" className="link">Click here if you have been contacted</a>
                    </div>

                    <div className="home-grid-lower">
                        <div className="home-lower-card">
                            <div className="lower-card-top">
                                <img src={bussinessImg} alt="Business" />
                            </div>
                            <div className="lower-card-header">
                                <a href="">
                                    <h3>Manage your authorisations</h3>
                                </a>
                            </div>
                            <div className="lower-card-text">
                                <p>
                                    To access online services on behalf of a business you must be authorised. Watch our short video on how to connect with myID and RAM.
                                </p>
                            </div>
                        </div>

                        <div className="home-lower-card">
                            <div className="lower-card-top">
                                <img src={nfpImg} alt="not-for-profit image" />
                            </div>
                            <div className="lower-card-header">
                                <a href="">
                                    <h3>How to lodge the NFP self review return</h3>
                                </a>
                            </div>
                            <div className="lower-card-text">
                                <p>
                                    Watch our webinar on how to prepare and lodge the annual not-for-profit (NFP) self-review return.
                                </p>
                            </div>
                        </div>

                        <div className="home-lower-card">
                            <div className="lower-card-top">
                                <img src={myID} alt="Business" />
                            </div>
                            <div className="lower-card-header">
                                <a href="" className="link">
                                    <h3>myGovID is now myID</h3>
                                </a>
                            </div>
                            <div className="lower-card-text">
                                <p>
                                    The Australian Government’s Digital ID app is now known as myID. Find out about the change.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="home-sidebar">
                    <div className="sidebar-card">
                        <div className="sidebar-card-title">
                            <h3>Online services</h3>
                        </div>
                        <div className="sidebar-card-text">
                            <p>For secure and flexible access to ABR services, use your Digital ID such as <span className="link">my ID and Relationship Authorisation Manager</span></p>
                        </div>
                    </div>
                    <div className="sidebar-card">
                        <div className="sidebar-card-title">
                            <h3>Quick links</h3>
                        </div>
                        <div className="sidebar-card-text">
                            <a href="" className="link">ABR news</a>
                            <a href="" className="link">Accessing our online services with your Digital ID and RAM</a>
                            <a href="" className="link">Resume an application</a>
                            <a href="" className="link">Check an ABN in ABN lookup</a>
                            <a href="" className="link">Systems maintenance and issues</a>
                            <a href="" className="link">Communication to ABN holders</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
}
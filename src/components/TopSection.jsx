
import abrLogo from '@/assets/logos/logo-abr-green-nt-600.png'
import './TopSection.css'

export function TopSection() {
    return <>
        <div className="top-cont">
            <div className="top-upper">
                <img src={abrLogo} alt="ABR Logo" />
            </div>
            <div className="top-lower">
                <div className="top-lower-item">
                    <a href="" className="top-links">
                        <svg xmlns="http://www.w3.org/2000/svg" 
                            viewBox="0 0 24 24"
                            >
                            <path d="M11.1,19h1.75V17.75Q14.1,17.52 15,16.77t0.9-2.22q0-1.05-0.6-1.92T12.9,11.1q-1.5-0.5-2.07-0.88T10.25,9.2t0.46-1.03T12.05,7.8q0.8,0 1.25,0.39t0.65,0.96l1.6-0.65q-0.28-0.88-1.01-1.53T12.9,6.25V5H11.15V6.25Q9.9,6.52 9.2,7.35T8.5,9.2q0,1.18 0.69,1.9t2.16,1.25q1.57,0.57 2.19,1.03t0.61,1.17q0,0.83-0.59,1.21t-1.41,0.39t-1.46-0.51T9.75,14.1L8.1,14.75q0.35,1.2 1.09,1.94q0.74,0.74 1.91,1.01V19ZM12,22q-2.07,0-3.9-0.79q-1.82-0.79-3.17-2.14Q3.58,17.73 2.79,15.9T2,12Q2,9.92 2.79,8.1Q3.58,6.27 4.93,4.93Q6.28,3.57 8.1,2.79Q9.93,2 12,2t3.9,0.79t3.17,2.14q1.35,1.35 2.14,3.17Q22,9.92 22,12t-0.79,3.9t-2.14,3.17q-1.35,1.35-3.17,2.14T12,22Zm0-2q3.35,0 5.68-2.32T20,12T17.68,6.32T12,4T6.33,6.32T4,12t2.33,5.68T12,20Zm0-8Z"/>
                        </svg>
                        <h3>For Business, Super funds and Charities</h3>
                    </a>
                </div>

                <div className="top-lower-item">
                    <a href="" className="top-links">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#CCCCCC"><path d="M8,18H9.5V16h2V14.5h-2v-2H8v2H6V16H8v2Zm5-0.75h5v-1.5H13v1.5Zm0-2.5h5v-1.5H13v1.5Zm1.1-3.8l1.4-1.4l1.4,1.4L17.95,9.9l-1.4-1.45l1.4-1.4L16.9,6L15.5,7.4L14.1,6L13.05,7.05l1.4,1.4L13.05,9.9l1.05,1.05ZM6.25,9.2h5V7.7h-5V9.2ZM5,21q-0.83,0-1.41-0.59T3,19V5Q3,4.17 3.59,3.59T5,3H19q0.83,0 1.41,0.59T21,5V19q0,0.82-0.59,1.41T19,21H5Zm0-2H19V5H5V19ZM5,5V19V5Z"/>
                        </svg>
                        <h3>For Tax Professionals</h3></a>
                </div>

                <div className="top-lower-item">
                    <a href="" className="top-links">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#CCCCCC"><path d="M5,17V10H7v7H5Zm6,0V10h2v7H11ZM2,21V19H22v2H2Zm15-4V10h2v7H17ZM2,8V6L12,1L22,6V8H2ZM6.45,6H12h5.55H6.45Zm0,0h11.1L12,3.25L6.45,6Z"/>
                        </svg>
                        <h3>For Government agencies</h3></a>
                </div>
            </div>
        </div>
    </>
}
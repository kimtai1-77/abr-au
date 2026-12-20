
import abrLogo from '@/assets/logos/logo-abr-nt-400.png'
import './TopSection.css'

export function TopSection() {
    return <>
        <div className="top-cont">
            <div className="top-upper">
                <img src={abrLogo} alt="ABR Logo" />
            </div>
            <div className="top-lower">
                <a href="" className="top-links business">For Business, Super funds and Charities</a>
                <a href="" className="top-links tax">For Tax Professionals</a>
                <a href="" className="top-links govt">For Government agencies</a>
            </div>
        </div>
    </>
}
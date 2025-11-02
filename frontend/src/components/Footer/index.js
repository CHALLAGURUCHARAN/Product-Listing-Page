import { CiInstagram } from "react-icons/ci";
import { CiLinkedin } from "react-icons/ci";
import './index.css'
const Footer=()=>{
    return(
        <div className="footer-section">
            <div className="upper">
                <div className="signup">
                    <h1>Be the first to know</h1>
                    <p>signup for update from metta muse</p>
                    <div className="user-details">
                        <input placeholder="Enter your email"/>
                        <button>Subscribe</button>
                    </div>
                </div>
                <div className="contact-details">
                    <h1>Contact us</h1>
                    <p>+442211335360</p>
                    <p>customercare@mettamuse</p>
                    <h1>Currency</h1>
                    <h1>USD</h1>
                    <p>transaction will be completed in euros and Currency reference is available on hover</p>
                </div>
            </div>
            <hr/>
            <div className="end-details">
                <div className="muse">
                    <h1>metta muse</h1>
                    <p>About Us</p>
                    <p>Stories</p>
                    <p>Artisans</p>
                    <p>Boutiques</p>
                    <p>Contact Us</p>
                    <p>Eu Compliances Docs</p>
                </div>
                <div className="terms">
                    <h1>Quick links</h1>
                    <p>Order & Shopping</p>
                    <p>Join/Login as seller</p>
                    <p>payment and pricing</p>
                    <p>return&refunds</p>
                    <p>FAQ's</p>
                    <p>Privacy Policy</p>
                    <p>Terms and Conditions</p>
                </div>
                <div className="marketing">
                    <h1>Follow</h1>
                    <div className="accounts">
                        <CiInstagram color="white" size="40px"/>
                        <CiLinkedin color="white" size="40px"/>
                    </div>
                    <h1>metta muse accepts</h1>
                    
                </div>
            </div>
        </div>
    )
}
export default Footer
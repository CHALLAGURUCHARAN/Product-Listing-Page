import { SiCircle } from "react-icons/si";
import { CiSearch } from "react-icons/ci";
import { IoHeartOutline } from "react-icons/io5";
import { LiaShoppingBagSolid } from "react-icons/lia"
import { CiUser } from "react-icons/ci";
import './index.css'
const Header=()=>{
    return(
        <nav className="nav-container">
            <div className="logo-container">
                <SiCircle size="50px"/>
                <h1>LOGO</h1>
                <div className="icons-contianer">
                    <CiSearch />
                    <IoHeartOutline />
                    <LiaShoppingBagSolid />
                    <CiUser />
                    <select>
                        <option><b>ENG</b></option>
                    </select>
                </div>
            </div>
            <div className="options-container">
                <h5><b>SHOP</b></h5>
                <h5><b>SKILLS</b></h5>
                <h5><b>STORIES</b></h5>
                <h5><b>ABOUT</b></h5>
                <h5><b>CONTACT US</b></h5>
            </div>
            <hr/>
        </nav>
    )
}
export default Header
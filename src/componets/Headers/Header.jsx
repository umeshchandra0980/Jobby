import { Link, useNavigate } from "react-router-dom"
import "./header.css"
import Cookies from "js-cookie"

export default function Header() {
  const navigate = useNavigate()

    const onLogout = () => {
     Cookies.remove('jwt_token')
     console.log(Cookies)
     navigate("/login",{replace:true})

        
    }
  return (
    <div className="main">
        <div>
      <img  src="https://assets.ccbp.in/frontend/react-js/logo-img.png" alt="logo"/>
      </div>
      <div className="small-con">
        <Link  to="/"  ><span className="p">Home</span></Link>
        <Link to="/jobs"><span  className="p"> Jobs</span></Link>
      </div>
  <button onClick={onLogout}>Logout</button>
    </div>
  )
}

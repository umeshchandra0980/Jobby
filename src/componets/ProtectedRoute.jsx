import Cookies from "js-cookie"
import { Navigate } from "react-router-dom"

export default function ProtectedRoute({children}) {

    const jwttoken = Cookies.get("jwt_token")
    if (jwttoken === undefined){
        return <Navigate to="/login" replace  />
    }
    return children
}

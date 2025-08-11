import {Navigate} from 'react-router'
import {useEffect, useState} from 'react'
import './Login.css'
import { useNavigate } from 'react-router'

import Cookies from 'js-cookie'

const Login = () => {
  const [state, setState] = useState({
    username: '',
    password: '',
    showSubmitError: false,
    errorMsg: '',
  })

  const navigate = useNavigate()
  const onChangeUsername = event => {
    setState(prevState => ({...prevState, username: event.target.value}))
  }

  const onChangePassword = event => {
    setState(prevState => ({...prevState, password: event.target.value}))
  }

  const onSubmitFailure = errorMsg => {
    setState(prevState => ({...prevState, showSubmitError: true, errorMsg}))
  }
  const onSubmitSuccess = (data) => {
    const jwt_token = data.jwt_token
     Cookies.set('jwt_token', jwt_token, {expires: 30});
    
     navigate('/', {replace: true})
     alert("Login Succuful welcome user")
  }

  const submitForm = async event => {
    event.preventDefault()
    const {username, password} = state
    const userDetails = {
      username: username,
      password: password
    };
    
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()
    console.log(data)
    if (response.ok === true) {
      onSubmitSuccess(data)
   
    } else {
      onSubmitFailure(data.error_msg)
    }
  }
  const authtication = () => {
  const  token = Cookies.get('jwt_token') 
      if (token !==  undefined) {
      navigate("/")
      }
      
  }


  

 useEffect(authtication,[])
  const renderPasswordField = () => {
    const {passWord} = state

    return (
      <>
        <label className="input-label" htmlFor="password">
          PASSWORD
        </label>
        <input
          type="password"
          id="password"
          className="password-input-field"
          value={passWord}
          onChange={onChangePassword}
          placeholder="Password"
        />
      </>
    )
  }

  const renderUsernameField = () => {
    const {userName} = state

    return (
      <>
        <label className="input-label" htmlFor="username">
          USERNAME
        </label>
        <input
          type="text"
          id="username"
          className="username-input-field"
          value={userName}
          onChange={onChangeUsername}
          placeholder="Username"
        />
      </>
    )
  }

  return (
    <div className="login-form-container">
      <form className="form-container" onSubmit={submitForm}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          className="login-website-logo-desktop-img"
          alt="website logo"
        />
        <div className="input-container">{renderUsernameField()}</div>
        <div className="input-container">{renderPasswordField()}</div>
        <button type="submit" className="login-button">
          Login
        </button>
        {state.showSubmitError && (
          <p className="error-message">*{state.errorMsg}</p>
        )}
      </form>
    </div>
  )
}

export default Login

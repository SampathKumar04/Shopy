import { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [email,Setemail]=useState("")
  const [password,Setpassword]=useState("")
  const navigate=useNavigate()
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const passwordValid = /^(?=.*[@#%$])[A-Za-z\d@#%$]{6,}$/.test(password)

  function login(e){
    e.preventDefault()
    if (!emailValid || !passwordValid) {
      toast.error("Use a valid email and a 6+ character password containing @, #, %, or $.")
      return
    }
    axios.get("http://localhost:3000/user")
    .then(x=>{
      let a=x.data
      let result=a.find((x)=>{
        return (x.email===email && x.password===password)
      })
      if(result){
        toast.success("Login success",{autoClose:800,});
        localStorage.setItem("userID",result.id)
        localStorage.setItem("isLoggedIn", "true")
        localStorage.setItem("username",result.name)
        localStorage.setItem("useremail",result.email)
        localStorage.setItem("usermobile",result.mobile)
        localStorage.setItem("userRole", result.role || "customer")
        navigate('/dashboard')
      }else{
        toast.error("Invalid Credentials")
      }
    })
    .catch((err)=>toast.error("Login Failed..."))
  }

  return (
    
    <div className="form-container">
        <form onSubmit={login}>
            <h2>Login </h2>
            <input type="email"
            placeholder='Enter Email'
            required
            value={email}
            onChange={(e)=>{Setemail(e.target.value)}}/><br />
            {email && <small className={emailValid ? 'field-valid' : 'field-invalid'}>{emailValid ? '✓ Valid email address' : 'Use a valid email format'}</small>}

            <input type="password"
            placeholder='Enter Password'
            required
            minLength="6"
            value={password}
            onChange={(e)=>{Setpassword(e.target.value)}} /><br />
            <small className="password-help">Allowed special characters: @ # % $</small>
            {password && <small className={passwordValid ? 'field-valid' : 'field-invalid'}>{passwordValid ? '✓ Password meets requirements' : 'Use 6+ characters and one of: @ # % $'}</small>}
            <button>Login</button><br /><br />
            <h4><p>New User?<Link to={'/signup'}>Signup</Link></p></h4>
        </form>
    </div>
  )
}

export default Login

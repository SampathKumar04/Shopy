import axios from 'axios'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

const Signup = () => {
  const [name,Setname]=useState("")
  const [email,Setemail]=useState("")
  const [mobile,Setmobile]=useState("")
  const [password,Setpassword]=useState("")
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const passwordValid = /^(?=.*[@#%$])[A-Za-z\d@#%$]{6,}$/.test(password)
  const mobileValid = /^\d{10}$/.test(mobile)

  function signup(e){
    e.preventDefault()
    if (!emailValid || !passwordValid || !mobileValid) {
      toast.error("Use a valid email, a 10-digit phone number, and a password containing @, #, %, or $.")
      return
    }
    const data={name,email,mobile,password,role:"customer"}
    axios.post("http://localhost:3000/user",data)
    .then(()=>{
      toast.success("Signup Done...")
      Setname("")
      Setemail("")
      Setmobile("")
      Setpassword("")
    })
    .catch(err=>toast.error("Failed to Signup..."))
  }
  return (
    <>
    
    <div className="form-container">
        <form onSubmit={signup}>
            <h2>Signup Page</h2>
            <input type="text"
            placeholder='Enter name'
            required
            value={name}
            onChange={(e)=>{Setname(e.target.value)}}/><br />

            <input type="email"
            placeholder='Enter email'
            required
            value={email}
            onChange={(e)=>{Setemail(e.target.value)}}/><br />
            {email && <small className={emailValid ? 'field-valid' : 'field-invalid'}>{emailValid ? '✓ Valid email address' : 'Use a valid email format'}</small>}

            <input type="tel"
            placeholder='Enter Mobile No'
            required
            maxLength="10"
            pattern="[0-9]{10}"
            value={mobile}
            onChange={(e)=>{Setmobile(e.target.value.replace(/\D/g, '').slice(0, 10))}}/><br />
            {mobile && <small className={mobileValid ? 'field-valid' : 'field-invalid'}>{mobileValid ? '✓ Valid 10-digit phone number' : 'Phone number must contain exactly 10 digits'}</small>}

            <input type="password"
            placeholder='Enter Password'
            required
            minLength="6"
            value={password}
            onChange={(e)=>{Setpassword(e.target.value)}}/><br />
            <small className="password-help">Allowed special characters: @ # % $</small>
            {password && <small className={passwordValid ? 'field-valid' : 'field-invalid'}>{passwordValid ? '✓ Password meets requirements' : 'Use 6+ characters and one of: @ # % $'}</small>}

            <button>Signup</button><br /><br />
            <h4><p>Are you existing user?<Link to={'/login'}>Login</Link></p></h4>
        </form>
    </div>
    </>
  )
}

export default Signup

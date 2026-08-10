import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../components/Navbar'

const Homepage = () => {

    const navigate=useNavigate()
  return (
    <main className='container home-page'>
      <section className='home-hero'>
        <span className='eyebrow'>Simple. Secure. Convenient.</span>
        <h1>Everything you need, all in one place.</h1>
        <p>Discover products you love and enjoy a smooth, dependable shopping experience.</p>
        <div className='home-actions'>
          <button onClick={()=>{navigate("/signup")}}>Create account</button>
          <button className='secondary-button' onClick={()=>{navigate("/login")}}>Sign in</button>
        </div>
        <div className='trust-points'>
          <div><strong>Curated</strong><span>Quality products</span></div>
          <div><strong>Easy</strong><span>Secure ordering</span></div>
          <div><strong>Fast</strong><span>Simple checkout</span></div>
        </div>
      </section>
    </main>
  )
}

export default Homepage

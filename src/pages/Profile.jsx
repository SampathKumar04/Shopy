import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import Navbar from '../components/Navbar'

const Profile = () => {
  const [profile, setProfile] = useState({ name: '', email: '', dob: '', addresses: [] })
  const [newAddress, setNewAddress] = useState('')
  const [loading, setLoading] = useState(true)
  const userId = localStorage.getItem('userID')

  useEffect(() => {
    axios.get(`http://localhost:3000/user/${userId}`)
      .then(({ data }) => setProfile({ ...data, dob: data.dob || '', addresses: data.addresses || [] }))
      .catch(() => toast.error('Unable to load your profile'))
      .finally(() => setLoading(false))
  }, [userId])

  const updateProfile = (event) => setProfile({ ...profile, [event.target.name]: event.target.value })

  const addAddress = () => {
    const address = newAddress.trim()
    if (!address) return
    setProfile({ ...profile, addresses: [...profile.addresses, address] })
    setNewAddress('')
  }

  const saveProfile = (event) => {
    event.preventDefault()
    axios.patch(`http://localhost:3000/user/${userId}`, profile)
      .then(() => {
        localStorage.setItem('username', profile.name)
        localStorage.setItem('useremail', profile.email)
        toast.success('Profile saved')
      })
      .catch(() => toast.error('Unable to save profile'))
  }

  return (
    <>
      <Navbar />
      <main className="profile-page">
        <header className="page-heading">
          <span className="eyebrow">Your account</span>
          <h1>Profile & delivery addresses</h1>
          <p>Keep your details current for a quicker checkout.</p>
        </header>
        {loading ? <p className="order-message">Loading your profile…</p> : <form className="profile-form" onSubmit={saveProfile}>
          <div className="profile-fields">
            <label>Full name<input name="name" value={profile.name} onChange={updateProfile} required /></label>
            <label>Email address<input name="email" type="email" value={profile.email} onChange={updateProfile} required /></label>
            <label>Date of birth<input name="dob" type="date" value={profile.dob} onChange={updateProfile} /></label>
          </div>
          <section className="address-manager">
            <div className="address-title"><h2>Saved addresses</h2><span>{profile.addresses.length} saved</span></div>
            {profile.addresses.length > 0 && <div className="saved-addresses">
              {profile.addresses.map((address, index) => <p key={`${address}-${index}`}>{address}</p>)}
            </div>}
            <label className="new-address-label">Add a new address
              <textarea value={newAddress} onChange={(event) => setNewAddress(event.target.value)} placeholder="House / street, city, state and PIN code" />
            </label>
            <button className="add-address-button" type="button" onClick={addAddress}>Add address</button>
          </section>
          <button className="save-profile-button">Save profile</button>
        </form>}
      </main>
    </>
  )
}

export default Profile

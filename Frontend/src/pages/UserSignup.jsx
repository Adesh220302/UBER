// ======================= IMPORTS =======================
import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

// Context
import { UserDataContext } from '../context/UserContext'


// ======================= COMPONENT =======================
const UserSignup = () => {

  // ======================= STATE =======================
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')

  // ======================= NAVIGATION =======================
  const navigate = useNavigate()

  // ======================= CONTEXT =======================
  const { user, setUser } = useContext(UserDataContext)


  // ======================= FORM SUBMIT =======================
  const submitHandler = async (e) => {
    e.preventDefault()

    // Prepare payload
    const newUser = {
      fullname: {
        firstname: firstName,
        lastname: lastName
      },
      email: email,
      password: password
    }

    // API call
    const response = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/users/register`,
      newUser
    )

    // On success
    if (response.status === 201) {
      const data = response.data

      setUser(data.user)
      localStorage.setItem('token', data.token)
      navigate('/home')
    }

    // Reset form
    setEmail('')
    setFirstName('')
    setLastName('')
    setPassword('')
  }


  // ======================= JSX =======================
  return (
    <div className="p-7 h-screen flex flex-col justify-between">

      <div>
        <img
          className="w-16 mb-10"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYQy-OIkA6In0fTvVwZADPmFFibjmszu2A0g&s"
          alt=""
        />

        {/* Signup Form */}
        <form onSubmit={submitHandler}>

          {/* Name */}
          <h3 className="text-lg w-1/2 font-medium mb-2">
            What's your name
          </h3>

          <div className="flex gap-4 mb-7">
            <input
              required
              type="text"
              placeholder="First name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2 border text-lg"
            />

            <input
              required
              type="text"
              placeholder="Last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2 border text-lg"
            />
          </div>

          {/* Email */}
          <h3 className="text-lg font-medium mb-2">
            What's your email
          </h3>

          <input
            required
            type="email"
            placeholder="email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-[#eeeeee] mb-7 rounded-lg px-4 py-2 border w-full text-lg"
          />

          {/* Password */}
          <h3 className="text-lg font-medium mb-2">
            Enter Password
          </h3>

          <input
            required
            type="password"
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-[#eeeeee] mb-7 rounded-lg px-4 py-2 border w-full text-lg"
          />

          {/* Submit */}
          <button className="bg-[#111] text-white font-semibold mb-3 rounded-lg px-4 py-2 w-full text-lg">
            Create account
          </button>

        </form>

        {/* Login link */}
        <p className="text-center">
          Already have a account?
          <Link to="/login" className="text-blue-600">
            {' '}Login here
          </Link>
        </p>
      </div>

      {/* Footer */}
      <div>
        <p className="text-[10px] leading-tight">
          This site is protected by reCAPTCHA and the
          <span className="underline"> Google Privacy Policy </span>
          and
          <span className="underline"> Terms of Service apply</span>.
        </p>
      </div>

    </div>
  )
}

export default UserSignup

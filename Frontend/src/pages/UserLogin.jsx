// ======================= IMPORTS =======================
import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { UserDataContext } from '../context/UserContext'



const UserLogin = () => {
  const [email,setEmail] = useState("")
  const [password, setPassword] = useState('')
  const { user, setUser } = useContext(UserDataContext)
  const navigate = useNavigate()
  const [userData, setUserData] = useState({})
  
  const submitHandler  =async (e)=>{
    e.preventDefault()

    const userData = {
      email:email,password:password
    }

    const response= await axios.post(
      `${import.meta.env.VITE_BASE_URL}/users/login`,
      userData
    )

    if (response.status === 200) {
      const data = response.data

      setUser(data.user)
      localStorage.setItem('token', data.token)
      navigate('/home')
    }
    
    setEmail('')
    setPassword('')

  }

  return (
    <div className='p-7 h-screen flex flex-col justify-between '>
      <div>
        <img
        className='w-20 mb-9'
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYQy-OIkA6In0fTvVwZADPmFFibjmszu2A0g&s"
        alt="" 
      />
      
      <form onSubmit={submitHandler}>
        <h3 className='text-lg font-medium mb-2'> What's your email</h3>
        <input
          required
          className='text-lg w-full bg-[#eeeeee] rounded-lg px-4 py-2 border mb-7'
          type="email"
          placeholder='email@example.com'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        ></input>

        <h3 className='text-lg font-medium mb-2'>
          Enter Password
        </h3>
        <input
          required
          type='password'
          placeholder='password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className='bg-[#eeeeee] mb-7 rounded-lg px-4 py-2 border w-full text-lg'
        />
        <button className=' bg-[#111] text-white font-semibold mb-3 rounded-lg px-4 py-2 w-full text-lg'>
          Login
        </button>
      </form>
    
    <p className=' text-center'>
    New Here ?
    <Link to="/signup"
      className=' text-blue-600'>
      {' '} create a new Account
    </Link>
    </p>
    </div>

    <div>
      <Link to="/captain-login" className='bg-[#10b461] flex items-center justify-center text-white font-semibold mb-5 rounded-lg px-4 py-2 w-full text-lg'> Sign in As captain</Link>
    </div>



  </div>
  )
}

export default UserLogin
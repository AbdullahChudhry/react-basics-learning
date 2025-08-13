import React from 'react'
import ProfilePic from './assets/profile.JPEG'
export default function Card() {
  return (
    <div className='card'> 
    <img className='card-image' src={ProfilePic} alt="ProfilePic" />
    <h2 className='card-title'>Abdullah Bin Masood</h2>
    <p className='card-text'>I am BS-CS student and an Frontend Developer</p></div>
  )
}

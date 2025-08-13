// Conditional rendering = allows you to control what gets rendered in 
//                         your application based on certain conditions. 
//                         (ex. show, hide, or change components)

import React from 'react'

export default function UserGreeting(props) {
  return (
    props.isLogIn ? <h2>Welcome {props.userName}</h2> : <h2>please login to continue</h2>
  )
}

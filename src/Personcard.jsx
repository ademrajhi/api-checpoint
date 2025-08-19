
import React from 'react'

const personcard = ({el}) => {
  return (
    <div>
        <h1>id:{el.id}</h1>
        <h2>username:{el.username}</h2>
        <h2>email:{el.email}</h2>
    </div>
  )
}

export default personcard
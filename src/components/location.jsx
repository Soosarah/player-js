import React from 'react'

export default function Location(props={location}) {
  return (
    <div className='location'>
        { <p>{props.location}</p> }
    </div>
  )
}
        
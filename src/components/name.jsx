import React from 'react'


export default function Name(props) {
  return (
    <div className='name'>
       { <img src={props.pic} />}

        { <p>{props.name}</p> }

    </div>
  )
}
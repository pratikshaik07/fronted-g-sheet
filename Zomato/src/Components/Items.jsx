import React from 'react'

const Items = ({img,name}) => {
  return (
    <div>
        <div style={{height:"50vh", textAlign:"center"}}>
        <img src={img}alt=""/>
        <p>{name}</p>

      </div>
    </div>
  )
}

export default Items
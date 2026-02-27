import React from 'react'

const Iteams = ({img,name}) => {
  return (
    <div>
      <div style={{hight:"50vh", textAlign:"center"}}>
        <img src={img}alt=""/>
        <p>{name}</p>

      </div>
    </div>
  )
}

export default Iteams
import React from 'react'

const Title = ({title,subtitle,align}) => {
  return (
    <div className={`flex l`}>
        <h1 >{title}</h1>
        <p>{subtitle}</p>
    </div>
  )
}

export default Title
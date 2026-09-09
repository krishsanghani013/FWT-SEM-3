import React from 'react'

const Props = (props) => {
  return (
    <div>
        <h1>Student name: {props.name}</h1>
        <p>Course: {props.course}</p>
    </div>
  )
}

export default Props
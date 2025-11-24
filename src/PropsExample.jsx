import React from 'react'

export const PropsExample = (props, name, role) => {
  return (
    <div>
        <h1>Hi, {props.name} || {props.role}</h1>
    </div>
  )
}


export default PropsExample
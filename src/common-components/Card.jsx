import React from 'react'
import Button from './Button'

export default function Card({title,des}) {
  return (
    <div class="card">
          <h3 >{title}</h3>
          <p>{des}</p>
          <Button btn="View Details"></Button>
        </div>
  )
}

import React from 'react'

export default function Card2({title, count}) {
  return (
    <div class="stat-box">
          <h3>{count}</h3>
          <p>{title}</p>
        </div>
  )
}

import React from 'react'
import Card2 from '../common-components/Card2'

export default function Container() {
  return (
    <section class="container">
      <div class="section-title">
        <h2>Platform Statistics</h2>
      </div>

      <div class="stats">
        <Card2 title="Students" count="5,000+"></Card2>
        <Card2 title="Courses" count="50+"></Card2>
        <Card2 title="Projects" count="120+"></Card2>
      
      </div>
    </section>
  )
}

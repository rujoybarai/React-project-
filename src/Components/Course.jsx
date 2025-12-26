import React from 'react'
import Card from '../common-components/Card'

export default function Course() {
  return (
    <section class="container">
      <div class="section-title">
        <h2>Our Courses</h2>
        <p>Learn React from beginner to advanced level</p>
      </div>

      <div class="card-grid">
         
         <Card title="React Fundamentals" des="JSX, components, props, and state."></Card>
         <Card title="Hooks in Depth" des="useState, useEffect, custom hooks."></Card>
         <Card title="Advanced React" des="Performance optimization and patterns."></Card>
        
      </div>
    </section>
  )
}

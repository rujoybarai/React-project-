import React from 'react'
import { NavItem } from './NavItem'

export default function Navber({name,path}) {
  return (
     <nav>
      <ul
      style={
                {
                  listStyle:"none",
                  display:"flex",
                
                  gap:"20px"
                }
               }>
        {
          NavItem.map(item=> {
            return( 
               <li ><a href={item.path}>{item.name}</a></li>
            )
          })
        }
        
      </ul>
     
     
    </nav>
  )
}

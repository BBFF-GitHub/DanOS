import React from 'react'

export default function Card({ children, style, onClick }) {
  return (
    <div className={`bt-card bt-card--compact ${onClick ? 'bt-card--interactive' : ''}`} onClick={onClick} style={style}>
      {children}
    </div>
  )
}

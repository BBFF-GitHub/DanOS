import React from 'react'

export default function PageHeader({ title, subtitle, action }) {
  return (
    <header className="bt-page-header">
      <div>
        <h1 className="bt-page-header__title">{title}</h1>
        {subtitle && <p className="bt-page-header__subtitle">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </header>
  )
}

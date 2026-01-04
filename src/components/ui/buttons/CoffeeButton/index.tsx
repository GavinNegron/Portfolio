'use client'
import React from 'react'
import './styles.sass'

export default function CoffeeButton() {
  return (
    <a
      className="button"
      target="_blank"
      href="https://buymeacoffee.com/gavinnegron"
      rel="noopener noreferrer"
      style={{ fontFamily: "var(--font-cookie), cursive" }}
    >
      <img src="https://www.buymeacoffee.com/assets/img/BMC-btn-logo.svg" alt="Buy me a coffee" />
      <span style={{ marginLeft: 5 }}>Buy me a coffee</span>
    </a>
  )
}

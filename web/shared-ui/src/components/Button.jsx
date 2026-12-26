import React from 'react'

const Button = ({ label, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-blue-600 text-white px-5 py-2
                 rounded-md hover:bg-blue-700
                 transition-colors"
    >
      {label}
    </button>
  )
}

export default Button

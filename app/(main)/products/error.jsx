"use client"

import React from 'react'

export default function error({error,reset}) {
  return (
    <div className='py-50'>
        <p>{error.message}</p>
        <button onClick={reset}>Reset</button>
    </div>
  )
}

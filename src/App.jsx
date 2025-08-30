import React, { useState } from 'react'
import styles from './App.module.css'

const App = () => {

  const [color,setColor]=useState(styles.grey)

  return (
      
    <div className={`${styles.container} ${color}`}>

      <div className={'w-60 gap-2 '}>

      <button onClick={()=> setColor(styles.red)} className='px-4 py-2 bg-red-500 text-white rounded'>RED</button>
      
      <button onClick={()=> setColor(styles.blue)} className='px-4 py-2 bg-blue-500 text-white rounded'>BLUE</button>

      <button onClick={()=> setColor(styles.grey)} className='px-4 py-2 bg-gray-500 text-white rounded'>DEFAULT</button>

      </div>
      
    </div>
  )
}

export default App
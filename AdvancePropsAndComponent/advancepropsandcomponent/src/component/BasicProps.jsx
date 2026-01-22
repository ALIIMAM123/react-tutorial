import React, { useState } from 'react'



const colorClasses = {
  primary: 'bg-blue-500 hover:bg-blue-600 text-white',
  secondary: 'bg-gray-500 hover:bg-gray-600 text-white',
  success: 'bg-green-500 hover:bg-green-600 text-white',
  danger: 'bg-red-500 hover:bg-red-600 text-white',
  warning: 'bg-yellow-500 hover:bg-yellow-600 text-black',
  info: 'bg-cyan-500 hover:bg-cyan-600 text-white',
  neutral: 'bg-slate-500 hover:bg-slate-600 text-white',
};

const sizeClasses = {
  small: 'text-sm px-4 py-1 min-w-[100px]',
  medium: 'text-base px-6 py-2 min-w-[140px]',
  large: 'text-lg px-8 py-3 min-w-[180px]',
}
function Button({
  text,
  color = 'primary',
  size = 'medium',
  onClick,
  disabled,
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        rounded-lg font-medium transition-all duration-300
        ${sizeClasses[size]}
        ${colorClasses[color]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
    >
      {text}
    </button>
  )
}



const BasicProps = () => {
  const [clickCount, setClickCount] = useState(0)
  return (
    <section
      className='p-8 bg-white rounded-xl shadow-2xl'
    >
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque ipsum, quos eum earum praesentium voluptate saepe ab ex eaque facilis natus suscipit maiores et laboriosam minus nostrum alias optio quod! Facere eos placeat quia provident nulla enim voluptas quisquam repudiandae?</p>
      <div className='space-y-4'>
        <h3>Different color</h3>
        <h4>{clickCount}</h4>
        <div className=' flex gap-6 flex-wrap'>
              <Button 
                text='Primary Button'
                color='primary'
                onClick={()=>setClickCount((prev) =>prev+1)}
              />
               <Button 
                text='Secondary Button'
                color='secondary'
                onClick={()=>setClickCount((prev) =>prev+1)}
              />
               <Button 
                text='Danger  Button'
                color='danger'
                onClick={()=>setClickCount((prev) =>prev+1)}
              />
               <Button 
                text='Success  Button'
                color='success'
                onClick={()=>setClickCount((prev) =>prev+1)}
              />
        </div>
        
        <h3>Different sizes</h3>
        <h4>{clickCount}</h4>
        <div className=' flex gap-6 flex-wrap'>
              <Button 
                text='small'
                color='primary'
                size='small'
                onClick={()=>setClickCount((prev) =>prev+1)}
              />
               <Button 
                text='Secondary Button'
                color='secondary'
                size='medium'
                onClick={()=>setClickCount((prev) =>prev+1)}
              />
               <Button 
                text='Danger  Button'
                color='danger'
                size='large'
                onClick={()=>setClickCount((prev) =>prev+1)}
              />
               <Button 
                text='Success  Button'
                color='success'
                size='large'
                onClick={()=>setClickCount((prev) =>prev+1)}
              />
                <Button 
                text='Disabled  Button'
                color='success'
                size='large'
                onClick={()=>setClickCount((prev) =>prev+1)}
                disabled={true}
              />
        </div>
      </div>
    </section>
  )
}

export default BasicProps

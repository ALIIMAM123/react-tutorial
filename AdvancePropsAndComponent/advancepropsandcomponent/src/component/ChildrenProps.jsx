import React from 'react'



function Card({children,title,color='red'}){
     const colorClasses = {
      blue:'border-blue-500 bg-blue-500',
      green:'border-green-500 bg-green-500',
      purple:'border-purple-500 bg-purple-500',
      red:'border-red-500 bg-red-500'
     }

     return (
      <div className={`border-l-4 p-6  rounded-lg shadow-md  text-white ${colorClasses[color]}`}> 
          {title && <h3 className='text-xl font-bold mb-3'>{title}</h3>}
          <div className=''>
            {children}
          </div>
      </div>
     )
}


function Container({children , layout='vertical'}){
  const layoutClasses = {
    vertical:"flex flex-col space-y-4",
    horizontal:"flex flex-row flex-wrap gap-4",
    grid:"grid grid-cols-1 md:grid-cols-2 gap-4"
  }

  return (
    <div className={`${layoutClasses[layout]}  mt-4  `}>
      {children}
    </div>
  )

}


const ChildrenProps = () => {
  return (
    <section className='p-8 bg-white rounded-xl shadow-lg'>
      <h2>Children props</h2>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur vero fuga sequi, ea doloremque vel distinctio consectetur nesciunt a culpa non quibusdam nostrum rerum reprehenderit voluptates suscipit deleniti, blanditiis ipsum.</p>
      <div className='space-y-6'>
        <div>
          <h3>Card component with children</h3>
          <Container layout='grid'>
            <Card title='User Profile'color='blue'>
               <p><strong>Name:</strong>Ali Imam</p>
                <p><strong>Email:</strong>ali@gmail.com</p>
                 <p><strong>Profession:</strong>Software Enginner</p>

            </Card>
              <Card title='User Profile'color='green'>
               <p><strong>Name:</strong>Ali Imam</p>
                <p><strong>Email:</strong>ali@gmail.com</p>
                 <p><strong>Profession:</strong>Software Enginner</p>

            </Card>
             <Card title='User Profile'color='red'>
               <p><strong>Name:</strong>Ali Imam</p>
                <p><strong>Email:</strong>ali@gmail.com</p>
                 <p><strong>Profession:</strong>Software Enginner</p>
                 <button className='rounded bg-black text-white py-2 px-5  transition-all'>Button</button>

            </Card>
          </Container>
        </div>
      </div>
    </section>
  )
}

export default ChildrenProps

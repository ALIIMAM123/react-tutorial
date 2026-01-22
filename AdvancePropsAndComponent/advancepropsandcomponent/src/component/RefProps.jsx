// import React,{forwardRef, useImperativeHandle,useRef} from 'react'

// const Child = forwardRef((props,ref) => {
//   useImperativeHandle(ref,() => ({
//     sayHi: () => sayHi()
//   }))

//   const sayHi = () => {
//     console.log('sayHI.........')
//   }

//    return (
//     <h1>Child</h1>
//   )

// })

// const RefProps = () => {
//   const ref = useRef();

//   console.log(ref , 'refff----')

//   const handleClick = () => {
//      ref.current.sayHi()
//   }
//   return (
//     <div className='text-white bg-green-300 p-5'>
//       RefProps
//       <Child  ref={ref}/>
//         <button className='bg-black rounded py-1 px-6 text-white' onClick={handleClick}>Click</button>
//     </div>
//   )
// }

// export default RefProps

// =============================Modal====================================

import React, { forwardRef, useImperativeHandle, useState,useEffect } from "react";
import { useRef } from "react";

const ModalContent = () => {
  return (
    <>
      <h1 className="font-bold text-center text-4xl"> Custom Modal </h1>
      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eos magnam non
        quod dolor repudiandae vel eaque delectus id. Consequuntur iure est modi
        recusandae voluptatibus eius, nesciunt dolorum eos velit voluptatem in
        libero, commodi ducimus amet voluptates repellendus corrupti?
        Consequuntur aperiam quaerat doloribus hic atque dolorum eveniet facilis
      </p>
    </>
  );
};

const ModalChild = forwardRef(({ children }, ref) => {
  const [openModal, setOpenModal] = useState(false);

  useImperativeHandle(ref, () => ({
    closeModal: () => setOpenModal(false),
    openModal: () => setOpenModal(true),
  }));

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  useEffect(() => {
     if(openModal){
      document.body.style.overflow = "hidden"
     }else{
      document.body.style.overflow="auto"
     }
     return () => {
      document.body.style.overflow="auto"
     }
  },[openModal])

  if (!openModal) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={() => setOpenModal(false)}
      //  onClick={(e) => e.stopPropagation() }
    >
    <div className="bg-white p-4 mb-3 max-w-170 mx-auto"  onClick={(e) => e.stopPropagation() }>
      <div className="flex justify-end">
        <button
          className="bg-gray-200 p-2 rounded  hover:bg-red-300 cursor-pointer"
          onClick={handleCloseModal}
        >
          Close
        </button>
      </div>
      {/* static content */}
      <h1 className="text-lg text-bold font-medium">Hello, Ali Imam</h1>
      <p>This is the Modal implemented by ali imam</p>
      {/* dynamic content */}
      <div>{children}</div>
    </div>
    </div>
  );
});

const ModalParent = () => {
  const modalRef = useRef();

  return (
    <>
      <div className="flex justify-center items-center mb-3">
        <button
          className="bg-blue-400 text-white p-3 rounded-xl cursor-pointer"
          onClick={() => modalRef.current.openModal()}
        >
          Open Modal
        </button>
      </div>
      <ModalChild ref={modalRef}>
        <h2 className="text-2xl font-bold ">Custom Modal Title</h2>
        <p>ye content parent se aaya hai using children</p>
        <ModalContent />
        <button
          className="bg-red-400 text-white px-6 py-2 rounded"
          onClick={() => modalRef.current.closeModal()}
        >
          cancel
        </button>
        <button
          className="bg-green-400 text-white px-6 py-2 rounded"
          onClick={() => modalRef.current.openModal()}
        >
          save
        </button>
      </ModalChild>
    </>
  );
};

export default ModalParent;

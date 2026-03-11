import React from 'react'

const Services = () => {
  return (<>
  <div className='row py-2 services'>
    <p className='fs-2 text-center '>Our<b className='text-mycolor1'>Services</b></p>
    <div className='row'>
        <div className='col-sm-4'>
            <div className='card mx-auto shadow-lg'>
                <img src='/home.png' className='img-fluid w-50'/>
            </div>
        </div>
        <div className='col-sm-4'>
            <div className='card mx-auto shadow-lg'>
                <img src='/home.png' className='img-fluid w-50'/>
            </div>
        </div>
        <div className='col-sm-4'>
            <div className='card mx-auto shadow-lg'>
                <img src='/home.png' className='img-fluid w-50'/>
            </div>
        </div>
    </div>
  </div>
  
  
  </>
   
  )
}

export default Services;
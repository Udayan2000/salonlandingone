import React  from 'react'
import welcome from "../../src/Images/welcome.png"

const Pageloader = ({loader}) => {

  return (
    loader && (
    <>
      <section className='loaderanimationmain'>
        <div className='loaderdivright'></div>
        <div className='loaderdivleft'></div>
        <div className='loaderanimationbg'>
          <div className='welcomeimgdibnm'>
            <img src={welcome} alt="..." />
          </div>
          <div className=''>
            <h4 className='comapnauwelcometxttppp'> to our LOREM IPSUM</h4>
          </div>
        </div>
      </section>
   
    </>
       )
  )
}

export default Pageloader

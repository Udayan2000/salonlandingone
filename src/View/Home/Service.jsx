import React, { useEffect } from 'react'
import serviceimg from "../../Images/serviceimg.png";
import servicespin from "../../Images/servicespin.png";
import servicein from "../../Images/servicein.png";
import plsanima from "../../Images/plsanima.png";
import salonmanagemetimage from "../../Images/salonmanagemetimage.jpg";
import empolyeemanagement from "../../Images/empolyeemanagement.jpg";
import bookingmanagement from "../../Images/bookingmanagement.jpeg"
const Service = () => {
  
    return (
        <>

            <section className='secrvicesectiomamin' id="service">
                <div className='saloncontainer'>
                    <div className='plsanimaimg'>
                        <img src={plsanima} alt="..." />
                    </div>
                    <div className='sectiontxtppdiv'>
                        <h4 className='sectiontxtpp'> Service </h4>
                    </div>
                    <div className='servicesectiondivflx'>
                        <div className='serviceimgdivleft'>
                            <div className='serviceimgdivleftmain' >
                                <img src={serviceimg} alt='...' />
                                <div className='serviceimgdivleftspin'>
                                    <img src={servicespin} alt="..." />
                                </div>
                                <div className='serviceimgdivleftin'>
                                    <img src={servicein} alt="..." />
                                </div>
                            </div>
                        </div>

                        <div className='serviceimgdivright'>
                            <div  >
                            <div className='slntxtppstpdiv'>
                                <h4 className='slntxtppstp'> Salon  helps you win in the marketplace</h4>
                            </div>
                            <div className='srvtxtslnmtxtpdiv'>
                                <p className='srvtxtslnmtxtp'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse</p>
                            </div>

                            <div className='servicemanagemenrtcarddivflx'>
                                <div className='servicemanagemenrtcarddivfrst'>
                                    <div className='servicemanagemenrtcardimg'>
                                        <img src={salonmanagemetimage} alt="..." />
                                    </div>
                                    <div className='managemnetxtxservttxtppdivpading'>
                                        <h2 className='managemnetxtxservttxtpp'>Salon Management</h2>
                                        <p className='managemdescrpttxtpp'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eius odio assumenda doloremque, nihil molestias exercitationem iure delectus unde culpa ad commodi placeat sunt tempore et ratione facere, magnam maiores recusandae?</p>
                                    </div>
                                </div>
                                <div className='servicemanagemenrtcarddivfrst'>
                                    <div className='servicemanagemenrtcardimg'>
                                        <img src={empolyeemanagement} alt="..." />
                                    </div>
                                    <div className='managemnetxtxservttxtppdivpading'>
                                        <h2 className='managemnetxtxservttxtpp'>Employee Management</h2>
                                        <p className='managemdescrpttxtpp'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Id, alias voluptates corporis natus consequatur animi quas facere! Beatae, neque magnam! Deleniti suscipit impedit amet, optio praesentium velit corporis voluptates doloremque blanditiis commodi non dolore eius, officiis quos, ullam minima. Aliquam.
                                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Id, alias voluptates corporis natus consequatur animi quas facere! Beatae, neque magnam! Deleniti suscipit impedit amet, optio praesentium velit corporis voluptates doloremque blanditiis commodi non dolore eius, officiis quos, ullam minima. Aliquam.
                                        </p>
                                    </div>
                                </div>
                                <div className='servicemanagemenrtcarddivfrst'>
                                    <div className='servicemanagemenrtcardimg'>
                                        <img src={bookingmanagement} alt="..." />
                                    </div>
                                    <div className='managemnetxtxservttxtppdivpading'>
                                        <h2 className='managemnetxtxservttxtpp'>Booking Management</h2>
                                        <p className='managemdescrpttxtpp'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eius odio assumenda doloremque, nihil molestias exercitationem iure delectus unde culpa ad commodi placeat sunt tempore et ratione facere, magnam maiores recusandae?</p>
                                    </div>
                                </div>
                            </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Service

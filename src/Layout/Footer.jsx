import React from 'react'
import logosalonlanding from "../../src/Images/logosalonlanding.png"
import { Link, NavLink } from 'react-router-dom'
import Scrolltotop from '../Component/Scrolltotop';
const Footer = () => {
    const scrollToSection = (sectionId) => {
        document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth'  });
    };
    return (
        <>
            <section className='footersectionlandingmain'>
                <div className='saloncontainer'>
                    <div className='fottersctionlandibngflx'>
                        <div className='fottersectionfrst'>
                            <div className='footerlogo'>
                                <img src={logosalonlanding} alt="... " />
                            </div>
                            <div className=''>
                                <p className='ftrtxtppp'>
                                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                                </p>
                            </div>
                            <div className='scllinkdivflxmain'>
                                <h4 className='ftrmaintxtpp'>Follow Us On</h4>
                                <div className='bktxtpppdivmainexprtfttr'>
                                    <Link className='lnkdivscl'>
                                        <i className="fa-brands fa-x-twitter"></i>
                                    </Link>
                                    <Link className='lnkdivscl'>
                                        <i className="fa-brands fa-facebook-f"></i>
                                    </Link>
                                    <Link className='lnkdivscl'>
                                        <i className="fa-brands fa-linkedin-in"></i>
                                    </Link>
                                    <Link className='lnkdivscl'>
                                        <i class="fa-brands fa-instagram"></i>
                                    </Link>
                                </div>
                            </div>

                        </div>
                        <div className='fottersectionscnd'>
                            <h4 className='ftrmaintxtpp'>
                                QUICK LINKS
                            </h4>
                            <div className=''>
                                <ul className='ftrlistul'>
                                    <li className="fotrtlistlilnk">
                                        <NavLink className="fotrtlistli" onClick={()=>scrollToSection('home')} >
                                           Home
                                        </NavLink>
                                    </li>
                                    <li className="fotrtlistlilnk">
                                        <NavLink className="fotrtlistli" onClick={()=>scrollToSection('about')}>
                                          About Us
                                        </NavLink>
                                    </li>
                                    <li className="fotrtlistlilnk">
                                        <NavLink className="fotrtlistli"  onClick={()=>scrollToSection('service')} >
                                           Service
                                        </NavLink>
                                    </li>
                                    <li className="fotrtlistlilnk">
                                        <NavLink className="fotrtlistli" onClick={()=>scrollToSection('client')}>
                                          Our Client Says
                                        </NavLink>
                                    </li>

                                </ul>
                            </div>
                        </div>
                        <div className='fottersectionthrd'>
                            <h4 className='ftrmaintxtpp'>
                                OUR CMS
                            </h4>
                            <div className=''>
                                <ul className='ftrlistul'>
                                    <li className="fotrtlistlilnk">
                                        <NavLink className="fotrtlistli" onClick={()=>scrollToSection('faqs')}>
                                            FAQ
                                        </NavLink>
                                    </li>
                                    <li className="fotrtlistlilnk">
                                        <NavLink className="fotrtlistli" onClick={()=>scrollToSection('contactus')}>
                                            Contact Us
                                        </NavLink>
                                    </li>
                                    <li className="fotrtlistlilnk">
                                        <NavLink className="fotrtlistli"  onClick={()=>scrollToSection('termsandcondition')}>
                                            Terms & Conditions
                                        </NavLink>
                                    </li>
                                    <li className="fotrtlistlilnk">
                                        <NavLink className="fotrtlistli" onClick={()=>scrollToSection('privacypolicy')}>
                                            Privacy Policy
                                        </NavLink>
                                    </li>

                                </ul>
                            </div>
                        </div>
                        <div className='fottersectionfrth'>
                            <h4 className='ftrmaintxtpp'>
                                FOR MORE INFO
                            </h4>
                            <div className=''>
                                <ul className='ftrlistul'>
                                    <li className="fotrtlistlilnk">
                                        <div className="adressdetlsdivflxftr">
                                            <div className="adressdetlsdiv">
                                                <i className="fa fa-home" />
                                            </div>
                                            <div className="">
                                                <p className="alladresstxtppmmnkftr">
                                                    Address Location</p>
                                                <p className="adressdtlsnichetxtppftr">
                                                    Lorem ipsum dolor sit amet.</p>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="fotrtlistlilnk">
                                        <div className="adressdetlsdivflxftr">
                                            <div className="adressdetlsdiv">
                                            <i className="fa fa-phone"></i>
                                            </div>
                                            <div className="">
                                                <p className="alladresstxtppmmnkftr">
                                                Phone Number</p>
                                                <p className="adressdtlsnichetxtppftr">
                                                +135 773 321 4442</p>
                                            </div>
                                        </div>
                                    </li>
                                    <li className="fotrtlistlilnk">
                                        <div className="adressdetlsdivflxftr">
                                            <div className="adressdetlsdiv">
                                            <i className="fa fa-envelope"></i>
                                            </div>
                                            <div className="">
                                                <p className="alladresstxtppmmnkftr">
                                                Mail Address</p>
                                                <p className="adressdtlsnichetxtppftr">
                                                demo@example.com</p>
                                            </div>
                                        </div>
                                    </li>


                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            <Scrolltotop/>
        </>
    )
}

export default Footer

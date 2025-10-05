import React, { useState } from 'react'
import logosalonlanding from "../../src/Images/logosalonlanding.png"
import { Link, NavLink } from 'react-router-dom';
import logofixedheader from "../../src/Images/logofixedheader.png"
const Header = () => {
    const [headersticky, setHeadersticky] = useState(false);
    const [sidebarop, setSidebarop] = useState(false);

    const scrollToSection = (sectionId) => {
        document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth',  });
        setSidebarop(false)
    };
    function setFixed() {
        if (window.scrollY > 10) {
            setHeadersticky(true)
        }
        else {
            setHeadersticky(false)
        }
    }
    window.addEventListener("scroll", setFixed);

    const sidebaropen = () => {
        setSidebarop(true);
    }
    const sidebarclose = () => {
        setSidebarop(false)
    }

    return (
        <>
            <section className={headersticky ? "salonheader actv" : "salonheader"}>
                <div className='saloncontainer'>
                    <div className='salonheadermaindiv'>
                        <div className='salonlandinglogo'>
                            {headersticky ? (<Link className='salonlandinglogodiv' to="/">
                                <img src={logofixedheader} alt="..." />
                            </Link>) :
                                (<Link className='salonlandinglogodiv' to="/">
                                    <img src={logosalonlanding} alt="..." />
                                </Link>)}

                        </div>

                        <div className='salnonheaderlinhk'>
                            <ul className='salomheaderlnkul'>
                                <li className='salomheaderlnkli'>
                                    <NavLink className={headersticky ? "slaomlnktxtpp chnglnktxtppp" : "slaomlnktxtpp"} onClick={() => scrollToSection('home')}>
                                        Home
                                    </NavLink>
                                </li>
                                <li className='salomheaderlnkli'>
                                    <NavLink className={headersticky ? "slaomlnktxtpp chnglnktxtppp" : "slaomlnktxtpp"} onClick={() => scrollToSection('service')}>
                                        Service
                                    </NavLink>
                                </li>
                                <li className='salomheaderlnkli'>
                                    <NavLink className={headersticky ? "slaomlnktxtpp chnglnktxtppp" : "slaomlnktxtpp"} onClick={() => scrollToSection('about')}>
                                        About
                                    </NavLink>
                                </li>
                                <li className='salomheaderlnkli'>
                                    <NavLink className={headersticky ? "slaomlnktxtpp chnglnktxtppp" : "slaomlnktxtpp"} onClick={() => scrollToSection('faqs')}>
                                      Faq's
                                    </NavLink>
                                </li>
                                <li className='salomheaderlnkli'>
                                    <NavLink className={headersticky ? "slaomlnktxtpp chnglnktxtppp" : "slaomlnktxtpp"} onClick={() => scrollToSection('client')}>
                                    Our Client
                                    </NavLink>
                                </li>
                                <li className='salomheaderlnkli'>
                                    <NavLink className={headersticky ? "slaomlnktxtpp chnglnktxtppp" : "slaomlnktxtpp"} onClick={() => scrollToSection('contactus')}>
                                        Contact Us
                                    </NavLink>
                                </li>

                                <li className='salomheaderlnkli'>
                                    <NavLink to="/login" className={headersticky ? "slaomlnktxtpp chnglnktxtppp" : "slaomlnktxtpp"}>
                                        Log In
                                    </NavLink>
                                </li>
                                <li className='salomheaderlnkli'>
                                    <NavLink to="/registration" className={headersticky ? "slaomlnktxtpp chnglnktxtppp" : "slaomlnktxtpp"}>
                                        Registration
                                    </NavLink>
                                </li>

                            </ul>
                            <div className={headersticky ? "sidebardivmain actv" : "sidebardivmain"} onClick={sidebaropen}>
                                <i className="fa-solid fa-bars"></i>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <section className={sidebarop ? "sidebardivchng" : "sidebardiv"} >
                <div className='sidetop'>
                    <Link className='sidebarsalonlogo' to="/">
                        <img src={logosalonlanding} alt="..." />
                    </Link>
                    <div className='crosssideiocn' onClick={sidebarclose}>
                        <i className="fa-solid fa-xmark"></i>
                    </div>
                </div>
                <div className='sidebottom'>
                    <ul className='headermenulistul'>
                        <li className="ftrmenulistli" onClick={() => scrollToSection('home')} >
                            <NavLink className="listlnktxt" onClick={sidebarclose}>
                                Home
                            </NavLink>
                        </li>
                        <li className="ftrmenulistli" onClick={() => scrollToSection('service')}>
                            <NavLink className="listlnktxt" onClick={sidebarclose}>
                                Service
                            </NavLink>
                        </li>
                        <li className="ftrmenulistli" onClick={() => scrollToSection('about')}>
                            <NavLink className="listlnktxt" onClick={sidebarclose}>
                                About
                            </NavLink>

                        </li>
                        <li className="ftrmenulistli" onClick={() => scrollToSection('faqs')}>
                            <NavLink className="listlnktxt" onClick={sidebarclose}>
                              Faq's
                            </NavLink>

                        </li>
                        <li className="ftrmenulistli" onClick={() => scrollToSection('client')}>
                            <NavLink className="listlnktxt" onClick={sidebarclose}>
                                Client
                            </NavLink>

                        </li>

                        <li className="ftrmenulistli" onClick={() => scrollToSection('contactus')}>
                            <NavLink className="listlnktxt" onClick={sidebarclose} >
                                Contact Us
                            </NavLink>
                        </li>
                        <li className="ftrmenulistli" onClick={() => scrollToSection('privacypolicy')}>
                            <NavLink className="listlnktxt" onClick={sidebarclose} >
                                Privacy Policy
                            </NavLink>
                        </li>
                        <li className="ftrmenulistli" onClick={() => scrollToSection('termsandcondition')}>
                            <NavLink className="listlnktxt" onClick={sidebarclose} >
                               Terms & Condition
                            </NavLink>
                        </li>
                        <li className="ftrmenulistli">
                            <NavLink to="/login" className="listlnktxt" onClick={sidebarclose}>
                                Log In
                            </NavLink>
                        </li>
                        <li className="ftrmenulistli">
                            <NavLink to="/registration" className="listlnktxt" onClick={sidebarclose}>
                                Registration
                            </NavLink>
                        </li>

                    </ul>
                </div>
            </section>
        </>
    )
}

export default Header

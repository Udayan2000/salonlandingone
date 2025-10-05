import React from 'react';
import "./Home.css"
import bg from "../../Images/bg.jpg";
import faviconkachi from "../../Images/faviconkachi.png"
const Index = () => {
    return (
        <section className='hopmepagemain' id="home" style={{ backgroundImage: `url(${bg})` }}>
            <div className='saloncontainer'>
                <div className='animateionhomepagre'></div>
                <div className='animateionhomepagre'></div>
                <div className='animateionhomepagre'></div>
                <div className='animateionhomepagre'></div>
                <div className='animateionhomepagre'></div>
                <div className='animateionhomepagre'></div>
                <div className='hometextdivflx'>
                    <div className='txtdivkachidiv'>
                        <div className='txtdivkachiflx'>
                            <div className='faviconkachidiv'>
                                <img src={faviconkachi} alt="..." />
                            </div>
                            <h4 className='homeiprxtstp'> WE TEACH YOU HOW TO MAKE UP</h4>
                        </div>
                        <div className='incretxtpmkjtxtpdiv'>
                            <h4 className='incretxtpmkjtxtp'>WE INCREASE YOUR BEAUTY SALON & SPA</h4>
                        </div>
                        <div className='beauytytxtppbhjdiv'>
                            <p className='beauytytxtppbhj'>A Theme for Beauty , Beauty Salon & Spa etc.</p>
                        </div>


                        <form>
                            <div className='bookdemoddivflx'>
                                <div className='divdemoinput'>
                                    <input type='text' placeholder='Name' />
                                </div>
                                <div className='divdemoinput'>
                                    <input type='text' placeholder='Email' />
                                </div>
                            </div>
                            <div className=''>
                                <button className='demobtn'>
                                    Book For A Demo
                                </button>
                            </div>
                        </form>


                    </div>

                </div>

            </div>
        </section>
    )
}

export default Index

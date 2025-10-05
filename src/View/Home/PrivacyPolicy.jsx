import React, { useEffect } from 'react'
import privacy_policy from "../../Images/privacy_policy.png";
import AOS from "aos";
import "aos/dist/aos.css"
const PrivacyPolicy = () => {

    return (
        <>
            <section className='Privacysectionmain' id="privacypolicy">
                <div className='saloncontainer'>
                    <div className='sectiontxtppdiv'>
                        <h4 className='sectiontxtpp'> Privacy Policy</h4>
                    </div>
                    <div className='Privacyplcycdivmainbndrdr'>
                        <div className='Privacyplcycdivflx'>
                            <div className='Privacyplcycdivleft'>
                                <div className='Privacyplcycdivimg' >
                                    <img src={privacy_policy} alt="..." />
                                </div>
                            </div>
                            <div className='Privacyplcycdivright'>

                                <div>
                                    <div className='privaycuyyqysrtrstxtppdivmain'>
                                        <h4 className='privaycuyyqysrtrstxtpp'>What is Lorem Ipsum ?</h4>
                                        <p className='privayanswertxttpp'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repellat natus assumenda dicta distinctio quaerat consectetur doloribus neque dolorem delectus?</p>
                                    </div>
                                    <div className='privaycuyyqysrtrstxtppdivmain'>
                                        <h4 className='privaycuyyqysrtrstxtpp'>What is Lorem Ipsum ?</h4>
                                        <p className='privayanswertxttpp'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repellat natus assumenda dicta distinctio quaerat consectetur doloribus neque dolorem delectus?</p>
                                    </div>
                                    <div className='privaycuyyqysrtrstxtppdivmain'>
                                        <h4 className='privaycuyyqysrtrstxtpp'>What is Lorem Ipsum ?</h4>
                                        <p className='privayanswertxttpp'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repellat natus assumenda dicta distinctio quaerat consectetur doloribus neque dolorem delectus?</p>
                                    </div>
                                    <div className='privaycuyyqysrtrstxtppdivmain'>
                                        <h4 className='privaycuyyqysrtrstxtpp'>What is Lorem Ipsum ?</h4>
                                        <p className='privayanswertxttpp'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repellat natus assumenda dicta distinctio quaerat consectetur doloribus neque dolorem delectus?</p>
                                    </div>
                                    <div className='privaycuyyqysrtrstxtppdivmain'>
                                        <h4 className='privaycuyyqysrtrstxtpp'>What is Lorem Ipsum ?</h4>
                                        <p className='privayanswertxttpp'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repellat natus assumenda dicta distinctio quaerat consectetur doloribus neque dolorem delectus?</p>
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

export default PrivacyPolicy

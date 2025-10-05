import React, { useEffect } from 'react'

const ContactUs = () => {
  
    return (
        <>
            <section className='contactussectiomamin' id="contactus">
                <div className='saloncontainer'>
                    <div className='sectiontxtppdiv'>
                        <h4 className='sectiontxtpp'> Contact Us</h4>
                    </div>

                    <div className='contactmaintwodivflx'>
                        <div className='contactmaintwodivleft'>
                            <div className='contactleftdivmain' >
                                <h4 className='Consultantttxtpp'>
                                    Free Consultant
                                </h4>
                                <p className='Consultantttxtppparap'>
                                    If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.
                                </p>
                                <div className=''>
                                    <form>
                                        <div className='contactmaeemaildicflx'>
                                            <div className='contactfrmdibvamin'>
                                                <input type='text' placeholder='Your Name' />
                                            </div>
                                            <div className='contactfrmdibvamin'>
                                                <input type='text' placeholder='Your Email' />
                                            </div>
                                        </div>
                                        <div className='contactsbcjtfrmdibvamin'>
                                            <input type='text' placeholder='Your Subject' />
                                        </div>
                                        <div className='contactsbcjtfrmdibvamin'>
                                            <textarea id="" name="" rows="4" cols="50">

                                            </textarea>
                                        </div>

                                        <div className=''>
                                            <button className='sendbtnkdiv'>Send Message</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                        <div className='contactmaintwodivright'>
                            <div className='contactleftdivmain' >
                                <h4 className='Consultantttxtpp'>
                                    Contact Info
                                </h4>
                                <p className='Consultantttxtppparap'>
                                    Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary.
                                </p>
                                <div className='adressdetlsdivflx'>
                                    <div className="adressdetlsdiv">
                                        <i className="fa fa-home"></i>
                                    </div>
                                    <div className=''>
                                        <p className='alladresstxtppmmnk'>Address Location</p>
                                        <p className='adressdtlsnichetxtpp'>
                                            Lorem ipsum dolor sit amet.
                                        </p>
                                    </div>
                                </div>

                                <div className='adressdetlsdivflxmain'>
                                    <div className='adressdetlsdivflx'>
                                        <div className="adressdetlsdiv">
                                            <i className="fa fa-phone"></i>
                                        </div>
                                        <div className=''>
                                            <p className='alladresstxtppmmnk'>Phone Number</p>
                                            <p className='adressdtlsnichetxtpp'>+135 773 321 4442</p>
                                        </div>
                                    </div>
                                    <div className='adressdetlsdivflx'>
                                        <div className="adressdetlsdiv">
                                            <i class="fa fa-envelope"></i>
                                        </div>
                                        <div className=''>
                                            <p className='alladresstxtppmmnk'>
                                                Mail Address</p>
                                            <p className='adressdtlsnichetxtpp'>
                                                demo@example.com
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className='contactmapdivmain'>
                                    <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d29412.017101007834!2d88.0216324!3d22.857902!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1718791984009!5m2!1sen!2sin"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade" />

                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default ContactUs

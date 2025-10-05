import React, { useEffect, useState } from 'react'
import spa from "../../Images/spa.jpg";
import teammnembers from "../../Images/teammnembers.png";
import aboutimg from "../../Images/aboutimg.jpg";
import serviceimg from "../../Images/serviceimg.png";
import mission from "../../Images/mission.png";
import vision from "../../Images/vision.png";
import achivements from "../../Images/achivements.png";

const About = () => {

    const[carddivopen,setCarddivopen]=useState(true);
    const[carddivopentwo,setCarddivopentwo]=useState(false);
    const[carddivopenthree,setCarddivopenthree]=useState(false);
    const handlecardopen=()=>{
        setCarddivopen(!carddivopen);
        setCarddivopentwo(false);
        setCarddivopenthree(false)
    }
    const handlecardopentwo=()=>{
        setCarddivopen(false);
        setCarddivopentwo(!carddivopentwo);
        setCarddivopenthree(false)
    }

    const handlecardopenthree =()=>{
        setCarddivopen(false);
        setCarddivopentwo(false);
        setCarddivopenthree(!carddivopenthree)
    }
    
    return (
        <>
            <section className='aboutsectiomamin' id="about">
                <div className='saloncontainer'>
                    <div className='sectiontxtppdiv'>
                        <h4 className='sectiontxtpp'> About </h4>
                    </div>
                    <div className='abousectiondivflx'>
                        <div className='aboutdivright'>
                            <div className="about_img_dtls_div" >
                                <div className="abtallimgdiv d-flex align-content-center justify-content-center align-items-center">
                                    <div className="abtvctdivimg">
                                        <img src={spa} alt="..." />
                                    </div>
                                    <div
                                        className="expert-team expert-team-one text-center"
                                        style={{ backgroundImage: `url(${serviceimg})` }}
                                    >
                                        <div className="number color-white mb-10 mb-xs-5 fw-600">
                                            <span />
                                        </div>
                                        <h6 className="title font-la color-white">Expert Team Members</h6>
                                    </div>
                                    <div
                                        className="expert-team expert-team-two text-center"
                                        style={{ backgroundImage: `url(${aboutimg})` }}
                                    >
                                        <div className="number color-white mb-10 mb-xs-5 fw-600">
                                            <span>500</span>+
                                        </div>
                                        <h6 className="title font-la color-white">
                                            Clients Satisfaction Survey In Consulting Organization
                                        </h6>
                                    </div>
                                    <div
                                        className="expert-team expert-team-three text-center"
                                        style={{ backgroundImage: `url(${teammnembers})` }}
                                    >
                                        <div className="number color-white mb-10 mb-xs-5 fw-600">
                                            <span>10</span>+
                                        </div>
                                        <h6 className="title font-la color-white">
                                            Years Experience Our Company
                                        </h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='aboutdivleft'>
                            <div className="wrapper" >
                                <div className="containerdinsnnmmn">

                                    <div className={carddivopen ? "cardabout cardaboutchng":"cardabout"} onClick={handlecardopen}>

                                        <div className="icon">1</div>

                                        <div className="description">
                                            <div className={carddivopen ? "missiondivmain shwgf":"missiondivmain"}>
                                                <img src={mission} alt="..." />
                                            </div>
                                            <h4 className="abtmsvsacvtxtpop">Mission</h4>
                                            <p className='mistvusitxtp'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sint ratione culpa similique, hic aperiam voluptates eligendi laborum quisquam iste recusandae?</p>
                                        </div>
                                    </div>

                                    <div className={carddivopentwo ? "cardabout cardaboutchng":"cardabout"} onClick={handlecardopentwo}>

                                        <div className="icon">2</div>
                                        <div className="description">
                                            <div className={carddivopentwo ? "missiondivmain shwgf":"missiondivmain"}>
                                                <img src={vision} alt="..." />
                                            </div>
                                            <h4 className="abtmsvsacvtxtpop">Vission</h4>
                                            <p className='mistvusitxtp'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sint ratione culpa similique, hic aperiam voluptates eligendi laborum quisquam iste recusandae?</p>
                                        </div>

                                    </div>

                                    <div className={carddivopenthree ? "cardabout cardaboutchng":"cardabout"} onClick={handlecardopenthree}>

                                        <div className="icon">3</div>
                                        <div className="description">
                                            <div className={carddivopenthree ? "missiondivmain shwgf":"missiondivmain"}>
                                                <img src={achivements} alt="..." />
                                            </div>
                                            <h4 className="abtmsvsacvtxtpop">Achivements </h4>
                                            <p className='mistvusitxtp'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sint ratione culpa similique, hic aperiam voluptates eligendi laborum quisquam iste recusandae?</p>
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

export default About

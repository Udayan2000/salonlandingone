import React from 'react'
import loginimage from "../../src/Images/loginimage.jpg";
import logofixedheader from "../../src/Images/logofixedheader.png"
import { useNavigate } from 'react-router-dom';
const Registration = () => {
    const navigate = useNavigate()
    const chooseplanmclikc = () => {
        navigate("/chooseplan")
    }
    return (
        <>
            <section className='Loginpagemainsection'>
                <div className="registrationpagemaincontainer">
                    <div className="Loginpagemainsectiondivflx">
                        <div className="Loginpagemainsectionfrst">
                            <div className="registrationimagedivfrst">
                                <img src={loginimage} alt="..." />
                            </div>
                        </div>
                        <div className="Loginpagemainsectionscnd">
                            <div className="Loginpagemainsectionscnddiv">
                                <div className="lgntxtppkstpppdiv">
                                    <h4 className="lgntxtppkstppp">Registration</h4>
                                </div>
                                <div className="registrainfrmdivmainkl">
                                    <form>
                                        <div className="emltxtpdivtxtppmaininptfleupld">
                                            <p className="emltxtpdivtxtpp"> Upload Salon Image </p>
                                            <div className='emltxtpdivtxtppmaininptfleupldbrdrdiv'>
                                                <div className='filebrdrsdrfgdhhdibnll'>
                                                    <input type="file" id="" name="" />
                                                </div>
                                                <i className="fa-solid fa-plus"></i>
                                            </div>
                                            
                                        </div>
                                        <div className="emltxtpdivtxtppmaininpt">
                                            <p className="emltxtpdivtxtpp">Salon Name </p>
                                            <input type="text" />
                                        </div>
                                        <div className="emltxtpdivtxtppmaininpt">
                                            <p className="emltxtpdivtxtpp"> Email Id : </p>
                                            <input type="text" />
                                        </div>
                                        <div className="emltxtpdivtxtppmaininpt">
                                            <p className="emltxtpdivtxtpp"> Licence number</p>
                                            <input type="number" />
                                        </div>
                                        <div className="emltxtpdivtxtppmaininpt">
                                            <p className="emltxtpdivtxtpp"> Mobile number </p>
                                            <input type="number" />
                                        </div>
                                        <div className="emltxtpdivtxtppmaininpt">
                                            <p className="emltxtpdivtxtpp"> Address </p>
                                            <input type="text" />
                                        </div>
                                        <div className='emltxtpdivtxtppmaininpt'>
                                            <p className="emltxtpdivtxtpp"> Country </p>
                                            <select name="" id="">
                                                <option value="">Bangladesh</option>
                                                <option value="saab">Afghanistan</option>
                                                <option value="mercedes">India</option>
                                                <option value="audi">Australia</option>
                                            </select>
                                        </div>
                                        <div className='emltxtpdivtxtppmaininpt'>
                                            <p className="emltxtpdivtxtpp"> City </p>
                                            <select name="" id="">
                                                <option value="">Bangladesh</option>
                                                <option value="saab">Afghanistan</option>
                                                <option value="mercedes">India</option>
                                                <option value="audi">Australia</option>
                                            </select>
                                        </div>
                                        <div className='emltxtpdivtxtppmaininpt'>
                                            <p className="emltxtpdivtxtpp"> State </p>
                                            <select name="" id="">
                                                <option value="">Bangladesh</option>
                                                <option value="saab">Afghanistan</option>
                                                <option value="mercedes">India</option>
                                                <option value="audi">Australia</option>
                                            </select>
                                        </div>
                                        <div className="emltxtpdivtxtppmaininpt">
                                            <p className="emltxtpdivtxtpp"> No. of Chairs </p>
                                            <input type="number" />
                                        </div>
                                        <div className="emltxtpdivtxtppmaininpt">
                                            <p className="emltxtpdivtxtpp"> Slot interval  </p>
                                            <input type="number" />
                                        </div>
                                        <div className="emltxtpdivtxtppmaininpt">
                                            <p className="emltxtpdivtxtpp">Opening time  </p>
                                            <input type="number" />
                                        </div>
                                        <div className="emltxtpdivtxtppmaininpt">
                                            <p className="emltxtpdivtxtpp"> Closing time   </p>
                                            <input type="number" />
                                        </div>
                                        <div className='emltxtpdivtxtppmaininptdivflx'>
                                            <input type="checkbox" id="" name="" value="" />
                                            <label for="vehicle1">I agree with the terms and conditions</label>
                                        </div>

                                        <div className=''>
                                            <button className='cntndbhbhdbtnlp' onClick={chooseplanmclikc}>Continue</button>
                                        </div>
                                    </form>
                                </div>
                                <div className="loginlogoimgimanidiv">
                                    <img src={logofixedheader} alt="..." />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Registration

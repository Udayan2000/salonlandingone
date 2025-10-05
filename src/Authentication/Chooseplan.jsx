import React, { useState } from 'react'

const Chooseplan = () => {
    const [isChecked, setChecked] = useState(false);
    const handleclicktggle = () => {
        setChecked(!isChecked);
    };
    return (
        <>
            <section className='chosseplanmainsection'>

                <div className='chosoeseplannpagemaincontainer'>
                    <div className='swictvchpublickdivmainklkl'>
                        <div class="swictvchpublickdiv">
                            <div className='switch'
                                onClick={handleclicktggle}>
                                <span className={
                                    isChecked ? "sliderown actv" : "sliderown"}>
                                </span>
                            </div>
                            <p className="afntytxtppmnthylyyrlx">{isChecked ? ' Yearly' : 'Monthly'}</p>

                            <div>
                            </div>
                        </div>
                    </div>

                    {isChecked ?
                        <>
                            <div className="card-containerdiv">
                                <div className="cardivchoose card-1">
                                    <div>
                                        <h1>Basic</h1>
                                        <h1>$12/Year</h1>
                                    </div>
                                    <ul>
                                        <li><i className="fa-solid fa-check" />Access to basic content</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                    </ul>
                                    <button className='sbsctrbytbbdmmapn' href="#">subscribe</button>
                                </div>
                                <div className="cardivchoose card-2">
                                    <div>
                                        <h1>Premium</h1>
                                        <h1>$220/Year</h1>
                                    </div>
                                    <ul>
                                        <li><i className="fa-solid fa-check" />Access all content</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                    </ul>
                                    <button className='sbsctrbytbbdmmapn' href="#">subscribe</button>
                                </div>
                                <div className="cardivchoose card-3">
                                    <div>
                                        <h1>Pro</h1>
                                        <h1>$55/Year</h1>
                                    </div>
                                    <ul>
                                        <li><i className="fa-solid fa-check" />All premium features</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                    </ul>
                                    <button className='sbsctrbytbbdmmapn' href="#">subscribe</button>
                                </div>
                            </div>
                        </>
                        :
                        <>
                            <div className="card-containerdiv">
                                <div className="cardivchoose card-1">
                                    <div>
                                        <h1>Basic</h1>
                                        <h1>$12/month</h1>
                                    </div>
                                    <ul>
                                        <li><i className="fa-solid fa-check" />Access to basic content</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                    </ul>
                                    <button className='sbsctrbytbbdmmapn' href="#">subscribe</button>
                                </div>
                                <div className="cardivchoose card-2">
                                    <div>
                                        <h1>Premium</h1>
                                        <h1>$22/month</h1>
                                    </div>
                                    <ul>
                                        <li><i className="fa-solid fa-check" />Access all content</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                    </ul>
                                    <button className='sbsctrbytbbdmmapn' href="#">subscribe</button>
                                </div>
                                <div className="cardivchoose card-3">
                                    <div>
                                        <h1>Pro</h1>
                                        <h1>$55/month</h1>
                                    </div>
                                    <ul>
                                        <li><i className="fa-solid fa-check" />All premium features</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                        <li><i className="fa-solid fa-check" />Lorem ipsum dolor sit amet.</li>
                                    </ul>
                                    <button className='sbsctrbytbbdmmapn' href="#">subscribe</button>
                                </div>
                            </div>
                        </>
                    }



                </div>
            </section>
        </>
    )
}

export default Chooseplan

import React from 'react';
import loginimage from "../../src/Images/loginimage.jpg";
import logofixedheader from "../../src/Images/logofixedheader.png"
const Login = () => {
  return (
    <section className='Loginpagemainsection'>
      <div className="Loginpagemaincontainer">
        <div className="Loginpagemainsectiondivflx">
          <div className="Loginpagemainsectionfrst">
            <div className="loginimagedivfrst">
              <img src={loginimage} alt="..." />
            </div>
          </div>
          <div className="Loginpagemainsectionscnd">
            <div className="Loginpagemainsectionscnddiv">
              <div className="lgntxtppkstpppdiv">
                <h4 className="lgntxtppkstppp">Login</h4>
              </div>
              <div className="">
                <form>
                  <div className="emltxtpdivtxtppmaininpt">
                    <p className="emltxtpdivtxtpp"> Email Id : </p>
                    <input type="text" />
                  </div>
                  <div className="emltxtpdivtxtppmaininpt">
                    <p className="emltxtpdivtxtpp"> Password </p>
                    <input type="text" />
                  </div>

                  <div className=''>
                    <button className='cntndbhbhdbtnlp'>Submit</button>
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
  )
}

export default Login

import React from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import clien1 from "../../Images/clien1.jpg";
import clien2 from "../../Images/clien2.png";
import clien3 from "../../Images/clien3.png";
import clien4 from "../../Images/clien4.png";
import clien5 from "../../Images/clien5.png";
import clien6 from "../../Images/clien6.jpg";
import clien7 from "../../Images/clien7.png";
const ClientSays = () => {
    const clientdata = [
        {
            image: clien1,
            name: "Mr. Lorem Ipsum",
            owner: "Chameleon salon",
            para: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam ex libero ullam cumque possimus autem reiciendis soluta esse impedit minima Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam ex libero ullam cumque possimus autem reiciendis soluta esse impedit minima Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam ex libero ullam cumque possimus autem reiciendis soluta esse impedit minimaLorem ipsum dolor sit amet, consectetur adipisicing elit. Nam ex libero ullam cumque possimus autem reiciendis soluta esse impedit minimaLorem ipsum dolor sit amet, consectetur adipisicing elit. Nam ex libero ullam cumque possimus autem reiciendis soluta esse impedit minimaLorem ipsum dolor sit amet, consectetur adipisicing elit. Nam ex libero ullam cumque possimus autem reiciendis soluta esse impedit minimaLorem ipsum dolor sit amet, consectetur adipisicing elit. Nam ex libero ullam cumque possimus autem reiciendis soluta esse impedit minimaLorem ipsum dolor sit amet, consectetur adipisicing elit. Nam ex libero ullam cumque possimus autem reiciendis soluta esse impedit minima",
            date:"19th June,2023",
        },
        {
            image: clien2,
            name: "Mrs. Lorem Ipsum",
            owner: "Aria Salon",
            para: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam ex libero ullam cumque possimus autem reiciendis soluta esse impedit minima",
            date:"22th June,2023",
        },

        {
            image: clien3,
            name: "Mrs. Lorem Ipsum",
            owner: "Artful Locks",
            para: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam ex libero ullam cumque possimus autem reiciendis soluta esse impedit minima",
            date:"24th June,2023",
        },
        {
            image: clien4,
            name: "Mr. Lorem Ipsum",
            owner: "Beauty Garden",
            para: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam ex libero ullam cumque possimus autem reiciendis soluta esse impedit minima",
            date:"24th June,2023",
        },
        {
            image: clien5,
            name: "Mr. Lorem Ipsum",
            owner: "Pure salon",
            para: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam ex libero ullam cumque possimus autem reiciendis soluta esse impedit minima",
            date:"24th June,2023",
        },
        {
            image: clien6,
            name: "Mr. Lorem Ipsum",
            owner: "Fashionic",
            para: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam ex libero ullam cumque possimus autem reiciendis soluta esse impedit minima",
            date:"26th June,2023",
        },
        {
            image: clien7,
            name: "Mrs. Lorem Ipsum",
            owner: "Belle Curls",
            para: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam ex libero ullam cumque possimus autem reiciendis soluta esse impedit minima",
            date:"28th June,2023",
        },
    ]
    var settings = {
        dots: false,
        infinite: true,
        slidesToShow: 2,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 7000,
        speed: 8000,
        PauseOnHover:true,
        responsive: [
            {
              breakpoint: 1024,
              settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                infinite: true,
                dots: false,
                autoplay: true,
                autoplaySpeed: 7000,
                speed: 8000,
                PauseOnHover:true,
              }
            },
            {
              breakpoint: 600,
              settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                initialSlide: 1,
                dots: false,
                autoplay: true,
                autoplaySpeed: 7000,
                speed: 8000,
                PauseOnHover:true,
              }
            },
            {
              breakpoint: 480,
              settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
                dots: false,
                autoplay: true,
                autoplaySpeed: 7000,
                speed: 8000,
                PauseOnHover:true,
              }
            }
          ]
    };
    return (
        <>
            <section className='clientsayssectiomamin' id="client">
                <div className='saloncontainer'>
                    <div className='sectiontxtppdiv'>
                        <h4 className='sectiontxtpp'> Our Client Says </h4>
                    </div>

                    <div className="clientslidermain">
                        <Slider {...settings}>
                            {clientdata.map((item, index) => {
                                return (
                                    <div className='clientslidermaindivmaoinm'>
                                        <div className='clientsimagedandothrsdatadivflx'>
                                            <div className='clientsaysimgae'>
                                                <img src={item.image} alt="..." />
                                            </div>
                                            <div className=''>
                                                <p className='salonowenernametxtxpp'>
                                                    {`${item?.name} owner of ${item?.owner}`} </p>
                                                
                                                <p className='salonowenernametxtxpp'>{item.date}</p>

                                                <div className='startratingclient'>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='clientsaysytxtsdesctxtpppdiv'>
                                        <p className='clientsaysytxtsdesctxtppp'>{item.para}</p>
                                        </div>
                                  
                                    </div>
                                )
                            })}
                        </Slider>
                    </div>

                </div>
            </section>
        </>

    )
}

export default ClientSays

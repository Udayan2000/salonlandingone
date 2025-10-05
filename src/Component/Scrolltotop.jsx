import React, { useEffect, useState } from 'react'

const Scrolltotop = () => {
    const [scrolltop, setScrolltop] = useState(false);
    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }, []);
    function scrollby() {
        if (window.scrollY > 300) {
            setScrolltop(true)
        }
        else {
            setScrolltop(false)
        }
    }
    window.addEventListener("scroll", scrollby)
    return (
        <div>
            <div className={scrolltop ? 'scrolltotopbtnchng' : 'scrolltotopbtn'}>
                <button className='scrlbtn' onClick={() => { window.scrollTo({ top: 0, left: 0, behavior: 'smooth' }); }}>
                    <i className="fa-solid fa-angles-up"></i>
                </button>
            </div>
        </div>
    )
}

export default Scrolltotop

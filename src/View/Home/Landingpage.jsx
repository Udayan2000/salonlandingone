import React, { useEffect, useState } from 'react'
import Service from './Service'
import Index from './Index'
import About from './About'
import ClientSays from './ClientSays'
import ContactUs from './ContactUs'
import Faqs from './Faqs'
import PrivacyPolicy from './PrivacyPolicy'
import Termsandcondition from './Termsandcondition'
import Pageloader from '../../Component/Pageloader'

const Landingpage = () => {
    const [isLoading, setLoading] = useState(true);
    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        }, 2500);
    }, []);
    return (
        <>
            <Pageloader loader={isLoading} />
            <Index />
            <Service />
            <About />
            <Faqs />
            <ClientSays />
            <ContactUs />
            <PrivacyPolicy />
            <Termsandcondition />
        </>
    )
}

export default Landingpage

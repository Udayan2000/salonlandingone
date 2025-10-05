import React from 'react'
import Header from "../../src/Layout/Header";
import { Outlet } from 'react-router-dom';
import Footer from "../../src/Layout/Footer"
const MainLayout = () => {
    return (
        <>
            <Header />

            <Outlet />
            
            <Footer />
        </>
    )
}

export default MainLayout

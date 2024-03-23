import React, { ReactComponentElement, ReactNode } from "react";
import Head from "next/head";
import style from "./BaseTemplate.module.css"
import Navigation from "../../Layout/Navigation/Navigation";
import TopTabs from "../../TopTabs/TopTabs";
import ExhibitSearchBar from "../../ExhibitSearchBar/ExhibitSearchBar";
import TwoTabs from "../../TwoTabs/TwoTabs";
import { useTranslation } from 'next-i18next';
import Footer from "../../Layout/Footer/Footer";
import Header from "../../Header/Header";


export default function TourTemplate(props: any) {
    const { t, i18n } = useTranslation(["component-template"])
    return (
        <React.Fragment>
            <Head>
                <Header t={t} />
            </Head>
            <Navigation />
            <div className="container animate__animated animate__fadeIn" style={{ paddingBottom: "100px", overflowY: "scroll", position: 'relative', minHeight: '90vh' }}>
                {props.children}
            </div>
            <Footer />
            <div dangerouslySetInnerHTML={{
                __html: `
                <script>
                    Array.from(document.querySelectorAll("img")).map((itm)=>{
                        itm.addEventListener('error',()=>{
                            itm.setAttribute('src','/assets/images/no-img.png')
                        })
                    })
                </script>
                `}}
            />
        </React.Fragment>
    )
}
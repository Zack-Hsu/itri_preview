import React, { ReactComponentElement, ReactNode } from "react";
import Head from "next/head";
import style from "./BaseTemplate.module.css"
import Navigation from "../../Layout/Navigation/Navigation";
import TopTabs from "../../TopTabs/TopTabs";
import ExhibitSearchBar from "../../ExhibitSearchBar/ExhibitSearchBar";
import { useTranslation } from 'next-i18next';
import Footer from "../../Layout/Footer/Footer";

export default function NoTopTabTemplate(props: any) {
    const { t, i18n } = useTranslation(["component-template"])
    return (
        <React.Fragment>
            <Head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"></meta>
                <title>{t("project_name")}</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.1/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-4bw+/aepP/YC94hEpVNVgiZdgIC5+VKNBQNGCHeKRQN+PtmoHDEXuppvnDJzQIu9" crossOrigin="anonymous" />
                <link rel="stylesheet" href="/assets/magic-master/magic.css" />
                <link
                    rel="stylesheet"
                    href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"
                />
            </Head>
            <div className="row align-items-center" style={{ height: "100vh", margin: "unset" }}>
                <div className="u-container animate__animated animate__fadeIn pd-2">
                    {props.children}
                </div>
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
            {/**
             * 
            <script
                src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
                integrity="sha384-geWF76RCwLtnZ8qwWowPQNguL3RmwHVBC9FhGdlKrxdiJJigb/j/68SIy3Te4Bkz"
                crossOrigin="anonymous"
            ></script>
             */}
        </React.Fragment>
    )
}
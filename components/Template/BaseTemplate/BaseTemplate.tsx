import React, { ReactComponentElement, ReactNode } from "react";
import Head from "next/head";
import style from "./BaseTemplate.module.css"
import Navigation from "../../Layout/Navigation/Navigation";
import TopTabs from "../../TopTabs/TopTabs";
import ExhibitSearchBar from "../../ExhibitSearchBar/ExhibitSearchBar";
import { Provider } from "react-redux";
import store from "../../../store";
import { useTranslation } from 'next-i18next';
import Footer from "../../Layout/Footer/Footer";

export default function BaseTemplate(props: any) {
    const { t, i18n } = useTranslation(["component-template"]);
    return (
        <React.Fragment>
            <Head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1.0, user-scalable=no"></meta>
                <title>{t("project_name")}</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.1/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-4bw+/aepP/YC94hEpVNVgiZdgIC5+VKNBQNGCHeKRQN+PtmoHDEXuppvnDJzQIu9" crossOrigin="anonymous" />
                <link rel="stylesheet" href="/assets/magic-master/magic.css" />
                <link
                    rel="stylesheet"
                    href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"
                />
            </Head>
            <Navigation />
            <div style={{ height: 55, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <TopTabs />
            </div>
            <div className="container animate__animated animate__fadeIn" style={{ maxHeight: "calc(100vh - 115px)", paddingBottom: "100px", overflowY: "scroll" }}>
                {props.children}
            </div>
            <Footer />
            <div style={{ marginTop: 65 }}></div>
            <div className="d-flex justify-content-center">
                <ExhibitSearchBar />
            </div>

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
import Head from 'next/head'
import Image from 'next/image'
import { Inter } from 'next/font/google'
import TabList from '../../../components/TabList/TabList'
import BaseTemplate from '../../../components/Template/BaseTemplate/BaseTemplate'
import { Provider } from 'react-redux'
import store from '../../../store'
import AudioPlayer from '../../../components/AudioPlayer/AudioPlayer'
import TourGuide from '../../../components/TourGuide/TourGuide'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { useTranslation } from 'next-i18next'
import HomeBanner from '../../../components/Banner/HomeBanner'
import Navigation from '../../../components/Layout/Navigation/Navigation'
import NoTopTabTemplate from '../../../components/Template/NoTopTabTemplate/NoTopTabTemplate'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import guideInfo from '../../../data/guide-info'
import useTourGuide from '../../../utils/useTourGuide'
import { TourType } from '../../../types/guide-ifno/TourMode/tour-typs'
import languageDetector from '../../../lib/languageDetector'
import { makeStaticProps, getStaticPaths } from '../../../lib/getStatic'

const inter = Inter({ subsets: ['latin'] })

export default function Home() {
    const { query } = useRouter()
    let { locale } = query

    const { t } = useTranslation(["content-selectMode", "language"])
    let tourList = useTourGuide()
    return (
        <NoTopTabTemplate >
            <h3 className='text-center text-22 text--bold white-space-pre'>{t("title")}</h3>
            <h6 className='text-center text-16 text--subtitle-gray white-space-pre'>{t("subtitle")}</h6>
            <br />
            <div className="w-100 text-center mb-1">
                <small className='text--dark-gray'>{t("select-guide-mode")}</small>
            </div>
            {tourList.map((tour: TourType) => {
                return (
                    <Link className="btn btn--secondary w-100 mb-3" href={`/${locale}/TourMode/${tour.tourIntro.alias}`} >
                        <div className="row align-items-center justify-content-center" style={{ height: '60px' }}>
                            {tour.tourIntro.linkText}
                        </div>
                    </Link>
                )
            })}
            <Link className="btn btn-outline-light w-100" href={`/${locale}/FreeMode/intro`} >
                <div className="row align-items-center justify-content-center" style={{ height: '60px' }}>
                    {t("freeMode")}
                </div>
            </Link>
            <div className="row justify-content-center mt-3">
                <Link className='col-auto p-1' href={`/${locale}`}>
                    <div className="circle-point "></div>
                </Link>
                <Link className='col-auto p-1' href={`/${locale}/select-mode`}>
                    <div className="circle-point active"></div>
                </Link>
            </div>
        </NoTopTabTemplate>
    )
}

const getStaticProps = makeStaticProps(["content-selectMode", "language", "component-template"])
export { getStaticPaths, getStaticProps }
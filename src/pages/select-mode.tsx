import Head from 'next/head'
import Image from 'next/image'
import { Inter } from 'next/font/google'
import TabList from '../../components/TabList/TabList'
import BaseTemplate from '../../components/Template/BaseTemplate/BaseTemplate'
import { Provider } from 'react-redux'
import store from '../../store'
import AudioPlayer from '../../components/AudioPlayer/AudioPlayer'
import TourGuide from '../../components/TourGuide/TourGuide'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { useTranslation } from 'next-i18next'
import HomeBanner from '../../components/Banner/HomeBanner'
import Navigation from '../../components/Layout/Navigation/Navigation'
import NoTopTabTemplate from '../../components/Template/NoTopTabTemplate/NoTopTabTemplate'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import guideInfo from '../../data/guide-info'
import useTourGuide from '../../utils/useTourGuide'
import { TourType } from '../../types/guide-ifno/TourMode/tour-typs'
const inter = Inter({ subsets: ['latin'] })

export default function Home() {
    const { locale } = useRouter()
    const { t } = useTranslation(["content-selectMode", "language"])
    let tourList = useTourGuide()
    return (
        <NoTopTabTemplate >
            <Navigation />
            <Provider store={store}>
                <h3 className='text-center'>{t("title")}</h3>
                <h6 className='text-center'>{t("subtitle")}</h6>
                <div className="w-100 text-center">
                    <small className='text--secondary'>{t("select-guide-mode")}</small>
                </div>
                <br />
                {tourList.map((tour: TourType) => {
                    return (
                        <Link className="btn btn--secondary w-100" href={`/${locale}/TourMode/${tour.tourIntro.alias}`} >
                            <div className="row align-items-center " style={{ height: '60px' }}>
                                <div className='col-auto'>
                                    <img src="/assets/images/icon/globe.svg" alt="" width={18} height={18} />
                                </div>
                                {tour.tourIntro.title}
                            </div>
                        </Link>
                    )
                })}
                <Link className="btn btn--secondary w-100 mt-3" href={`/${locale}/FreeMode/area`} >
                    <div className="row align-items-center" style={{ height: '60px' }}>
                        <div className='col-auto'>
                            <img src="/assets/images/icon/globe.svg" alt="" width={18} height={18} />
                        </div>
                        {t("freeMode")}
                    </div>
                </Link>
            </Provider>
        </NoTopTabTemplate>
    )
}
export async function getStaticProps(context: any) {
    // extract the locale identifier from the URL
    const { locale } = context
    return {
        props: {
            // pass the translation props to the page component
            ...(await serverSideTranslations(locale)),
        },
    }
}

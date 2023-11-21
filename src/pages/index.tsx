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
const inter = Inter({ subsets: ['latin'] })

export default function Home() {
  const { t } = useTranslation(["content-home", "language"])
  return (
    <BaseTemplate>
      <Navigation />
      <Provider store={store}>
        <HomeBanner />
        <h3 className='text-center'>{t("title")}</h3>
        <h6 className='text-center'>{t("subtitle")}</h6>
        <div className="w-100 text-center">
          <small>{t("select-language")}</small>
        </div>
        <div className="w-100 text-center">
          <a className="btn btn--secondary w-100" href='/en/FreeMode/area'>
            <img src="/assets/images/icon/globe.svg" alt="" />
            {t("en")}
          </a>
        </div>
        <div className="w-100 text-center mt-3">
          <a className="btn btn--secondary w-100" href='/zh-TW/FreeMode/area'>
            <img src="/assets/images/icon/globe.svg" alt="" />
            {t("zh-TW")}
          </a>
        </div>
      </Provider>
    </BaseTemplate>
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

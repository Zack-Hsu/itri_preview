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
import { useRouter } from 'next/router'
import Link from 'next/link'
const inter = Inter({ subsets: ['latin'] })

export default function Home() {
  const { locale } = useRouter()
  const { t } = useTranslation(["content-home", "language"])
  return (
    <NoTopTabTemplate >
      <h3 className='text-center text-22 text--bold white-space-pre'>{t("title")}</h3>
      <h6 className='text-center text-16 text--subtitle-gray white-space-pre'>{t("subtitle")}</h6>
      <br />
      <div className="w-100 text-center">
        <small className='text--dark-gray'>{t("select-language")}</small>
      </div>
      <Link className="btn btn--secondary w-100 mt-1" href={`/en/select-mode/`} >
        <div className="row align-items-center " style={{ height: '60px' }}>
          <div className='col-5 text-end'>
            <img src="/assets/images/icon/globe.svg" alt="" width={18} height={18} />
          </div>
          <div className="col text-start">
            {t("language.en")}
          </div>
        </div>
      </Link>
      <Link className="btn btn--secondary w-100 mt-3" href={`/zh-TW/select-mode/`} >
        <div className="row align-items-center" style={{ height: '60px' }}>
          <div className='col-5 text-end'>
            <img src="/assets/images/icon/globe.svg" alt="" width={18} height={18} />
          </div>
          <div className="col-7 text-start">
            {t("language.zh-TW")}
          </div>
        </div>
      </Link>
      <div className="row justify-content-center mt-3">
        <Link className='col-auto p-1' href={`/${locale}`}>
          <div className="circle-point active"></div>
        </Link>
        <Link className='col-auto p-1' href={`/${locale}/select-mode`}>
          <div className="circle-point"></div>
        </Link>
      </div>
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

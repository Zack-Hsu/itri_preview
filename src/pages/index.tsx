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
const inter = Inter({ subsets: ['latin'] })

export default function Home() {
  const { t } = useTranslation()
  return (
    <BaseTemplate>
      <Provider store={store}>
        <AudioPlayer
          audioData={{}}
        />
      </Provider>
      {t("global.title")}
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

import Head from 'next/head'
import Image from 'next/image'
import { Inter } from 'next/font/google'
import TabList from '../../components/TabList/TabList'
import BaseTemplate from '../../components/Template/BaseTemplate/BaseTemplate'
import { Provider } from 'react-redux'
import store from '../../store'
import AudioPlayer from '../../components/AudioPlayer/AudioPlayer'
import TourGuide from '../../components/TourGuide/TourGuide'

const inter = Inter({ subsets: ['latin'] })

export default function Home() {
  return (
    <BaseTemplate>
      <Provider store={store}>
        <TabList ></TabList>
        <TourGuide />
        <AudioPlayer />
      </Provider>
    </BaseTemplate>
  )
}

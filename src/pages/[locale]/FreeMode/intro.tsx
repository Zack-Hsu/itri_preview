import Head from 'next/head'
import Image from 'next/image'
import { Inter } from 'next/font/google'
import { Provider } from 'react-redux'
import store from '../../../../store'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { useTranslation } from 'next-i18next'
import NoTopTabTemplate from '../../../../components/Template/NoTopTabTemplate/NoTopTabTemplate'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { useEffect } from 'react'
import { makeStaticProps, getI18nPaths, getStaticPaths } from '../../../../lib/getStatic'
import languageDetector from '../../../../lib/languageDetector'
const inter = Inter({ subsets: ['latin'] })
export default function Home() {
    const { query } = useRouter()
    let { locale } = query
    const { t } = useTranslation(["content-TourMode-TourAlias", "language", "content-home"])
    useEffect(() => {
        if (locale != "zh-TW") {
            //location.href = `/${locale}/FreeMode/area/`
        }
    }, [])
    return (
        <NoTopTabTemplate >
            {locale == "zh-TW" ?
                <>
                    <p className='text--subtitle-gray'> 工研院的發展與臺灣產業密不可分，從國內第一顆商用IC、第一部IBM相容個人電腦到第一部汽車共用引擎……都在史料文物館呈現。</p>
                    <p className='text--subtitle-gray'> 想認識更多的文物展品嗎？歡迎使用自助導覽服務，專為自由參觀者而設計，根據個人的參觀時間、步調與喜好來規劃導覽行程。除了提供豐富且深入的語音導覽解說外，您還可以輕鬆瀏覽與搜尋每一件典藏展品資訊，滿足探索需求。</p>
                </> :
                <>
                    <p className="text--subtitle-gray">
                        The development of ITRI is closely linked to Taiwan's industries. From the first domestic commercial IC, the first IBM-compatible PC, to the first shared engine for automobiles, all showcased in the ITRI Museum of History.
                    </p>
                    <p className="text--subtitle-gray">
                        If you’d like to learn more about the exhibits, you are welcome to use our Free Tour service, designed specifically for independent visitors. It allows you to plan your trip according to your personal schedule, pace, and interests. Here, you can easily browse, search for and discover information about each exhibit in the collection.
                    </p>
                </>
            }
            <Link href={`/${locale}/FreeMode/area`} className="mt-1 btn btn--primary w-100 align-items-center d-flex justify-content-center" style={{ height: 60 }}>{t("start_btn")}</Link>
        </NoTopTabTemplate>
    )
}

const getStaticProps = makeStaticProps(["content-TourMode-TourAlias", "language", "content-home"])
export { getStaticPaths, getStaticProps }
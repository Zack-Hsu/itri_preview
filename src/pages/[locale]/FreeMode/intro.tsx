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
                    <p className='text--subtitle-gray'>工研院的發展與台灣產業密不可分，從國內第一顆商用 IC、第一部 IBM 相容個人電腦、第一批 3.5 英吋磁光型光 碟機及唯讀型光碟…等，這些歷史文物是工研院，也是臺 灣科技發展的共同歷史，應該要有適當的制度保存。</p>
                    <p className='text--subtitle-gray'>因此，2023 年「工研院史料文物館」完成，展館共分為 11 個單元，其中四個展區以影片或多媒體展示手法，呈 現工研院傳承的精神，七個成果展區展示工研院協助七大 產業的技術資產文物，依序為半導體、資通訊、材料與化 工、車輛、精密機械、生醫、永續等。透過這些文物將帶 您了解工研院作為產業先鋒者，如何以「洞見」、「創 新」、「分享」來引領臺灣的產業發展。</p>
                </> :
                <>
                    <p className="text--subtitle-gray">
                        Welcome to the ITRI Museum of History. The exhibition is divided into eleven zones and sections, four of which feature videos and multimedia, and the remaining seven sections, labeled 1 to 7, showcase technological artifacts produced in various industries with the assistance of ITRI. The artifacts in the semiconductor, ICT, materials science and chemical engineering, automobile, precision machinery, biomedicine, and sustainable industries demonstrate how ITRI pioneered Taiwan's development in these fields through three main pillars: insight, innovation, and sharing.
                    </p>
                </>
            }
            <Link href={`/${locale}/FreeMode/area`} className="mt-1 btn btn--primary w-100 align-items-center d-flex justify-content-center" style={{ height: 60 }}>{t("start_btn")}</Link>
        </NoTopTabTemplate>
    )
}

const getStaticProps = makeStaticProps(["content-TourMode-TourAlias", "language", "content-home"])
export { getStaticPaths, getStaticProps }
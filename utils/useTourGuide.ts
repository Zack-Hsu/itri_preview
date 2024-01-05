import { useRouter } from "next/router";
import guideInfo from "../data/guide-info";
import languageDetector from "../lib/languageDetector";

export default function () {
    //let { locale } = useRouter()
    const { query } = useRouter()
    let { locale } = query
    return guideInfo[locale as "en" | "zh-TW"].tourList
}
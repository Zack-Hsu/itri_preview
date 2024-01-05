import { useRouter } from "next/router";
import guideInfo from "../data/guide-info";
import languageDetector from "../lib/languageDetector";

export default function () {
    //let { locale } = useRouter()
    let locale = languageDetector.detect()
    //languageDetector.cache(locale)
    return guideInfo[locale as "en" | "zh-TW"].tourList
}
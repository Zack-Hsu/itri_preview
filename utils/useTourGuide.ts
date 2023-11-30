import { useRouter } from "next/router";
import guideInfo from "../data/guide-info";

export default function(){
    let {locale} = useRouter()
    return guideInfo[locale as "en"|"zh-TW"].tourList
}
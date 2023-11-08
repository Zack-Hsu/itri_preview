import { useRouter } from "next/router";
import BaseTemplate from "../../../components/Template/BaseTemplate/BaseTemplate";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import PlayList from "../../../components/PlayList/PlayList";
import guideInfo from "../../../data/guide-info";

export default function Area() {
    const router = useRouter();
    let { locale, query } = router
    const { name } = query;
    return (
        <BaseTemplate>
            <PlayList data={guideInfo['zh-TW'].expoAreas} />
        </BaseTemplate>
    );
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

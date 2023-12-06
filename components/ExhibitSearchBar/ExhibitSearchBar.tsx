import { useTranslation } from 'next-i18next';
import { useEffect, useState } from 'react';
import PlayList from '../PlayList/PlayList';
import guideInfo from '../../data/guide-info';
import { useRouter } from 'next/router';
import { exportAreaType } from '../../types/guide-ifno/expoArea-type';
import { exhibitType } from '../../types/guide-ifno/exhibit-type';
import { LanguageEnum } from '../../types/global-types';
import { MediaTypeEnum } from '../../types/project-types';

type ResExhibitType = {
    title: string;
    subtitle: string;
    description: string;
    alias: string;
    order: number;
    language: LanguageEnum.ZH_TW | LanguageEnum.EN;
    featureImage?: string;
    featureImageFolder?: string;
    featureImageFile?: string | number;
    gallery?: {
        name: string,
        type: MediaTypeEnum.PHOTO,
        url: string
    }[];
    audio_info?: {
        name: string;
        type: string;
        url: string;
        autoStart: number;
        startFrom: number;
    };
    audioFileName: string;
    areaAlias: string
}

export default function ExhibitSearchBar() {
    const { pathname, locale } = useRouter()
    const { t, i18n } = useTranslation(["component-ExhibitSearchBar"]);
    const [isSearch, setIsSearch] = useState<boolean>(false)
    const [searchText, setSearchText] = useState<string>("")
    const [allExhibits, setAllExhibits] = useState<ResExhibitType[]>()
    const [resultExhibits, setResultExhibits] = useState<ResExhibitType[]>([])
    useEffect(() => {
        /*
        let exhibits: exhibitType[] = []
        guideInfo[locale as "zh-TW" | "en"].expoAreas.map((area: exportAreaType) => {
            if (area.exhibits?.length != 0) {
                area.exhibits?.map((exhibit: exhibitType) => {
                    exhibits.push(exhibit)
                })
            }
        })*/
        let resExhibits: ResExhibitType[] = []
        allExhibits?.map((exhibit: ResExhibitType) => {
            if (exhibit.title.toLocaleLowerCase().indexOf(searchText.toLocaleLowerCase()) > -1) {
                resExhibits.push(exhibit)
            }
        })
        setResultExhibits(resExhibits)
    }, [searchText])
    useEffect(() => {
        let exhibits: ResExhibitType[] = []
        guideInfo[locale as "zh-TW" | "en"].expoAreas.map((area: exportAreaType) => {
            if (area.exhibits?.length != 0) {
                area.exhibits?.map((exhibit: exhibitType) => {
                    let nExibit: ResExhibitType = { ...exhibit, areaAlias: area.alias }
                    exhibits.push(nExibit)
                })
            }
        })
        setAllExhibits(exhibits)
    }, [])
    return (
        <>
            {(isSearch) ?
                <>
                    <div id="search-res-bg"></div>
                    <div id='search-result' className='bg--body-dark p-3 animate__animated animate__slideInUp'>
                        <div className="row align-items-center mt-1">
                            <div className="col-8">
                                <h6>{t("search_exhibit")}</h6>
                            </div>
                            <div className="col text-end">
                                <img src="/assets/images/icon/close.svg" alt="" style={{ width: 35, height: 'auto' }} onClick={() => { setIsSearch(false) }} />
                            </div>
                        </div>
                        <div className="col-12 bg--secondary border-radius-5 mt-1">
                            <div className="row">
                                <div className="col-auto text-center">
                                    <button className="btn btn-sm btn--secondary text-center">
                                        <img src="/assets/images/icon/search.svg" alt="" style={{ width: 15, height: 15 }} />
                                    </button>
                                </div>
                                <input type="text" className='form-control form-control-sm bg--secondary col' style={{ border: "unset" }} onChange={(e) => { setSearchText(e.target.value) }} />
                            </div>
                        </div>
                        <h6 className='text-start text-14 mt-3'>{t("suggestion_spot")}</h6>
                        <PlayList title='search' data={resultExhibits} />
                    </div>
                </>
                :
                null
            }
            {!isSearch ?
                <div className="col-12 bg--primary d-flex justify-content-center align-items-center" style={{ position: "fixed", bottom: "0px", height: 60 }} >
                    <div className="col-auto text-14 text--bold" onClick={() => { setIsSearch(true) }}>
                        <img src="/assets/images/icon/search.svg" alt="" style={{ width: 15, height: 15, marginRight: 5 }} />
                        {t("search_exhibit")}
                    </div>
                </div> :
                null
            }
        </>
    )
}
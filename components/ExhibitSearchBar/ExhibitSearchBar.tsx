import { useTranslation } from 'next-i18next';
import { useEffect, useState } from 'react';
import PlayList from '../PlayList/PlayList';
import guideInfo from '../../data/guide-info';
import { useRouter } from 'next/router';
import { exportAreaType } from '../../types/guide-ifno/expoArea-type';
import { exhibitType } from '../../types/guide-ifno/exhibit-type';

export default function ExhibitSearchBar() {
    const { pathname, locale } = useRouter()
    const { t, i18n } = useTranslation(["component-ExhibitSearchBar"]);
    const [isSearch, setIsSearch] = useState<boolean>(false)
    const [searchText, setSearchText] = useState<string>("")
    const [allExhibits, setAllExhibits] = useState<exhibitType[]>([])
    const [resultExhibits, setResultExhibits] = useState<exhibitType[]>([])
    useEffect(() => {
        let exhibits: exhibitType[] = []
        guideInfo[locale as "zh-TW" | "en"].expoAreas.map((area: exportAreaType) => {
            if (area.exhibits?.length != 0) {
                area.exhibits?.map((exhibit: exhibitType) => {
                    exhibits.push(exhibit)
                })
            }
        })
        let resExhibits: exhibitType[] = []
        exhibits.map((exhibit: exhibitType) => {
            if (exhibit.title.indexOf(searchText) > -1) {
                resExhibits.push(exhibit)
            }
        })
        setResultExhibits(resExhibits)
    }, [searchText])
    return (
        <>
            {(isSearch && searchText.length > 0) ?
                <div className='bg--dark p-3' style={{ position: "fixed", top: '0px', left: '0px', width: "100vw", height: '100vh' }}>
                    <h3 className='text-center'>Results</h3>
                    <PlayList title='search' data={resultExhibits} />
                </div> :
                null
            }
            <div className="col-12 bg--primary d-flex justify-content-center align-items-center" style={{ position: "fixed", bottom: "0px", height: 60 }} >
                {!isSearch ?
                    <div className="col-auto" onClick={() => { setIsSearch(true) }}>
                        <img src="/assets/images/icon/search.svg" alt="" style={{ width: 15, height: 15 }} />
                        {t("search_exhibit")}
                    </div> :
                    <div className="d-flex">
                        <div className="col-auto">
                            <input type="text" className='form-control form-control-sm' onChange={(e) => { setSearchText(e.target.value) }} />
                        </div>
                        <button className="btn btn-sm btn--primary">
                            <img src="/assets/images/icon/search.svg" alt="" style={{ width: 15, height: 15 }} />
                        </button>
                    </div>
                }
            </div>
        </>
    )
}
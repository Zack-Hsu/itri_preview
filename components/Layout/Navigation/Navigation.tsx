import { useTranslation } from 'next-i18next';
import Link from 'next/link';
import LanguageSelector from '../LanguageSelector/LanguageSelector';
import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Navigation() {
    const { query } = useRouter()
    let { locale } = query
    const [isShowLangSel, setIsShowLangSel] = useState(false)
    const { t } = useTranslation(["common"]);
    return (
        <div className="container mb-1" style={{ boxShadow: "rgba(0, 0, 0, 0.8) 0px 0px 5px 2px" }}>
            <header className="d-flex flex-wrap justify-content-center align-items-center py-3" style={{ height: 60 }}>
                <div className='col text-center'>
                    <Link href={`/${locale}`}>
                        <img src="/assets/images/icon/home.svg" alt="" />
                    </Link>
                </div>
                <div className="col-8 text-center text-light white-space-pre" >{t("project-name")}</div>
                <div className="col d-flex justify-content-center">
                    <div className="dropdown" onClick={() => { }}>
                        <div className="dropdown-target">
                            <img src="/assets/images/icon/globe.svg" alt="" />
                            <img src="/assets/images/icon/arrow-down.svg" className='ml-1' alt="" />
                        </div>
                        <LanguageSelector show={isShowLangSel} />
                    </div>
                </div>
            </header>
        </div>

    )
}
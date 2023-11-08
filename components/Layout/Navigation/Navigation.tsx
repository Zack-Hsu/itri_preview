import { useTranslation } from 'next-i18next';
import Link from 'next/link';
import LanguageSelector from '../LanguageSelector/LanguageSelector';

export default function Navigation() {
    const { t } = useTranslation(["common"]);
    return (
        <div className="container">
            <header className="d-flex flex-wrap justify-content-center align-items-center py-3 mb-4">
                <div className='col-auto'>
                    <Link href="/">
                        <img src="/assets/images/icon/home.svg" alt="" />
                    </Link>
                </div>
                <div className="col-8 text-center text-light">{t("project-name1")}</div>
                <div className="col-auto">
                    <div className="dropdown">
                        <div className="dropdown-target">
                            <img src="/assets/images/icon/globe.svg" alt="" />
                            <img src="/assets/images/icon/arrow-down.svg" className='ml-1' alt="" />
                        </div>
                        <LanguageSelector />
                    </div>
                </div>
            </header>
        </div>

    )
}
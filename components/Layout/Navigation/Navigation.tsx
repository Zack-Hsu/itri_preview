import { useTranslation } from 'next-i18next';
import Link from 'next/link';

export default function Navigation() {
    const { t } = useTranslation(["global"]);
    return (
        <div className="container">
            <header className="d-flex flex-wrap justify-content-center py-3 mb-4 border-bottom">
                <Link
                    href="/"
                    className="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-body-emphasis text-decoration-none"
                >
                    {t('title')}
                </Link>
                <ul className="nav nav-pills">
                    <li className="nav-item">
                        <Link href="#" className="nav-link active" aria-current="page" >
                            {t("nav:home")}
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link href="#" className="nav-link">
                            {t("nav:features")}
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link href="#" className="nav-link">
                            Pricing
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link href="#" className="nav-link">
                            FAQs
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link href="#" className="nav-link">
                            About
                        </Link>
                    </li>
                </ul>
            </header>
        </div>

    )
}
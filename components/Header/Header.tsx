export default function Header(props: any) {
    const { t } = props
    return (
        <>
            <meta charSet="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1.0, user-scalable=no"></meta>
            <title>{t("project_name")}</title>
            <link rel="stylesheet" href="/assets/magic-master/magic.css" />
            <link href="/assets/bootstrap/css/bootstrap.css" rel="stylesheet" />
            <link href="/assets/bootstrap/css/bootstrap-grid.css" rel="stylesheet" />
            <link href="/assets/bootstrap/css/bootstrap-reboot.css" rel="stylesheet" />
            <link href="/assets/bootstrap/css/bootstrap-utilities.css" rel="stylesheet" />
            <link href="/assets/bootstrap/css/bootstrap-rtl.css" rel="stylesheet" />
            <link
                rel="stylesheet"
                href="/assets/css/animate.min.css"
            />
        </>
    )
}
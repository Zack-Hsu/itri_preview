export default function ExhibitSearchBar() {
    return (
        <div className="col-12 bg--primary d-flex justify-content-center align-items-center" style={{ position: "fixed", bottom: "0px", height: 60 }}>
            <div className="col-auto">
                <img src="/assets/images/icon/search.svg" alt="" style={{ width: 15, height: 15 }} />
                搜尋展品
            </div>
        </div>
    )
}
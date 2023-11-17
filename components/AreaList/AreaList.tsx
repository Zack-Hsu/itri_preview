interface props {
    data: any[]
}

export default function AreaList(props: props) {
    const { data } = props
    return (
        <ul className="list-group list--group" style={{ maxWidth: "540px" }}>
            {data.map((itm: any) => {
                return (
                    <li
                        className="list-group-item radius-5px bg--secondary border--secondary p-0 mb-2 cursor-pointer"
                        onClick={() => { location.href = `/FreeMode/area/${itm.alias}` }}
                    >
                        <div className="row align-items-center">
                            <div className="col-4">
                                <img src={itm.featureImage || "/assets/images/test.png"} alt="" className="img-fluid" />
                            </div>
                            <div className="col-8 p-1">
                                <h6>{itm.title}</h6>
                            </div>
                        </div>
                    </li>
                )
            })}

        </ul>
    )
}
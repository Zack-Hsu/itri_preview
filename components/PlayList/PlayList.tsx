interface props {
    data: any[]
}

export default function PlayList(props: props) {
    const { data } = props
    return (
        <ul className="list-group list--group" style={{ maxWidth: "540px" }}>
            {data.map((itm: any) => {
                return (
                    <li className="list-group-item bg--secondary border--secondary p-0 mb-1"  >
                        <div className="row align-items-center">
                            <div className="col-4">
                                <img src={itm.featureImage || "/assets/images/test.png"} alt="" className="img-fluid" />
                            </div>
                            <div className="col-8 p-1">
                                <h6>{itm.subtitle}</h6>
                                <h3>{itm.title}</h3>
                                <p>{itm.description}</p>
                            </div>
                        </div>
                    </li>
                )
            })}

        </ul>
    )
}
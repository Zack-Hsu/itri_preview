import { useDispatch, useSelector } from "react-redux"
import { DataType } from "../../types/data-type"
import useData from "../../utils/useData"
import styles from "./TabList.module.css"
import { setSpotID } from "../../store/slices/expo-route"
import { useEffect } from "react"
import { RootState } from "../../store"

export default function TabList() {
    let data = useData()
    const dispatch = useDispatch()
    let expoRoute = useSelector((state: RootState) => state.expoRoute)
    useEffect(() => {
        console.log(expoRoute.spot_id)
    }, [expoRoute.spot_id])
    return (
        <ul className={styles["tab-list"]}>
            <li>{expoRoute.spot_id}</li>
            {data.map((itm: DataType, idx: number) => {
                return <li key={idx} onClick={() => { dispatch(setSpotID(itm.spot_id)) }}>{itm.title}</li>
            })}
        </ul>
    )
}
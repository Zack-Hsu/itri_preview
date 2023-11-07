import Draggable from "react-draggable"
import style from "./TourGuide.module.scss"
import { RootState } from "../../store"
import { useDispatch, useSelector } from "react-redux"
import useData from "../../utils/useData"
import { DataType } from "../../types/data-type"
import { useEffect, useState } from "react"
export default function TourGuide() {
    let data = useData()
    const dispatch = useDispatch()
    let expoRoute = useSelector((state: RootState) => state.expoRoute)
    const [actSpot, setActSpot] = useState(
        data.filter((itm: DataType) => {
            if (itm.spot_id == expoRoute.spot_id) {
                return itm
            }
        })
    )
    const [activeDrags, setActiveDrags] = useState<number>(0)
    const [deltaPosition, setDeltaPosition] = useState({ x: 0, y: 0 })
    useEffect(() => {
        setActSpot(data.filter((itm: DataType) => {
            if (itm.spot_id == expoRoute.spot_id) {
                return itm
            }
        }))
    }, [expoRoute.spot_id])
    const onStart = () => {
        setActiveDrags(activeDrags + 1)
    };

    const onStop = () => {
        setActiveDrags(activeDrags - 1 <= 0 ? 0 : activeDrags - 1)
    };
    const handleDrag = (e: any, ui: any) => {
        const { x, y } = deltaPosition;
        setDeltaPosition({
            x: x + ui.deltaX,
            y: y + ui.deltaY,
        });
    };
    const dragHandlers = { onStart: onStart, onStop: onStop };
    return (
        <div>
            <Draggable defaultPosition={actSpot[0].position} {...dragHandlers} onDrag={handleDrag}>
                <div className={style["current-position"]}></div>
            </Draggable>
        </div>
    )
}
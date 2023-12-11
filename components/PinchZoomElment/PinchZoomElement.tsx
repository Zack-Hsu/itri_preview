import { useEffect } from "react";
import Draggable from "react-draggable";

export default function PinchZoomElement(props: { children: any }) {
    const { children } = props
    useEffect(() => {
        let fullMap = document.querySelector(".pinchable") as HTMLElement;
        if (!fullMap) return
        fullMap.style.scale = "1";
        let initialDistance = 0;
        let currentScale = 1;
        let lastScale = 1;
        const myDiv = fullMap;
        function getDistance(touches: any) {
            const [touch1, touch2] = touches;
            const x1 = touch1.clientX;
            const y1 = touch1.clientY;
            const x2 = touch2.clientX;
            const y2 = touch2.clientY;
            return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
        }

        function handleTouchStart(e: any) {
            if (e.touches.length === 2) {
                initialDistance = getDistance(e.touches);
                lastScale = currentScale;
            }
        }

        function handleTouchMove(e: any) {
            if (e.touches.length === 2) {
                const currentDistance = getDistance(e.touches);
                const scale = currentDistance / initialDistance;
                currentScale = Math.min(Math.max(0.2, lastScale * scale), 3);
                myDiv.style.scale = `${currentScale < 1 ? 1 : currentScale}`;
            }
        }

        function handleTouchEnd() {
            initialDistance = 0;
        }
        myDiv.addEventListener("touchstart", handleTouchStart);
        myDiv.addEventListener("touchmove", handleTouchMove);
        myDiv.addEventListener("touchend", handleTouchEnd);
        return () => {
            myDiv.removeEventListener("touchstart", handleTouchStart);
            myDiv.removeEventListener("touchmove", handleTouchMove);
            myDiv.removeEventListener("touchend", handleTouchEnd);
        }
    }, [])
    return (
        <div style={{ background: "rgb(95, 95, 95)" }}>
            <Draggable
                bounds={{ top: -150, bottom: 150, left: -150, right: 150 }}
            >
                {children}
            </Draggable>
        </div>
    )
}
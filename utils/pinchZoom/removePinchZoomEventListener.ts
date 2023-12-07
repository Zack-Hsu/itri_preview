export default function removePinchZoomEventListener(cssSelector=".pinchable"){
    let fullMap = document.querySelector(cssSelector) as HTMLElement;
    if(!fullMap) return 
        fullMap.style.scale = "1";
        let initialDistance = 0;
        let currentScale = 1;
        let lastScale = 1;
        const myDiv = fullMap;
        if(!myDiv) return 
        const getDistance =(touches: any) =>{
            const [touch1, touch2] = touches;
            const x1 = touch1.clientX;
            const y1 = touch1.clientY;
            const x2 = touch2.clientX;
            const y2 = touch2.clientY;
            return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
        }

        const handleTouchStart =(e: any) =>{
            if (e.touches.length === 2) {
                initialDistance = getDistance(e.touches);
                lastScale = currentScale;
            }
        }

        const handleTouchMove = (e: any) =>{
            if (e.touches.length === 2) {
                const currentDistance = getDistance(e.touches);
                const scale = currentDistance / initialDistance;
                currentScale = Math.min(Math.max(0.2, lastScale * scale), 3);
                myDiv.style.scale = `${currentScale < 1 ? 1 : currentScale}`;
            }
        }

        const handleTouchEnd = () =>{
            initialDistance = 0;
        }
        myDiv.removeEventListener("touchstart", handleTouchStart);
        myDiv.removeEventListener("touchmove", handleTouchMove);
        myDiv.removeEventListener("touchend", handleTouchEnd);
}
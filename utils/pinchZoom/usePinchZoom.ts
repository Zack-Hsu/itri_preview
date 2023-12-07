export default function usePinchZoom(cssSelector:string='.pinchable',callback=()=>{}){
    let fullMap = document.querySelector(cssSelector) as HTMLElement;
    if(!fullMap) return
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
        //myDiv.addEventListener("on")
        callback()
}
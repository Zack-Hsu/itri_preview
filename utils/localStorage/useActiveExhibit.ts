export default function useActiveExhibit(){
    let activeExhibit:string|null = null
    let activeArea:string|null = null
    if(localStorage.activeExhibit){
        activeExhibit = JSON.parse(localStorage.activeExhibit)
    }
    if(localStorage.activeArea){
        activeArea = JSON.parse(localStorage.activeArea)
    }
    return{
        activeExhibit:activeExhibit,
        activeArea:activeArea
    }
}
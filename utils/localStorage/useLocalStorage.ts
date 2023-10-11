export default function(item:string){
    if(localStorage[item]){
        return JSON.parse(localStorage[item])
    }
}
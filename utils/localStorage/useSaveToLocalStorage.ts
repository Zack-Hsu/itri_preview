export default function(item:string,payload:any){
    let jsonedPayload = JSON.stringify(payload)
    localStorage.setItem(item,jsonedPayload)
    
}
import { DataType } from "../types/data-type"

export default function(){
    let data = require("../data/main-data.json") as DataType[]
    return data
}
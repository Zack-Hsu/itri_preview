import { MediaTypeEnum } from "../types/project-types"
import { LanguageEnum } from "../types/global-types"

const guideInfoZh = {
    tourList:[],
    expoAreas:[
        {
            language:LanguageEnum.ZH_TW,
            title:"Area-1",
            subtitle:"這是第一個區域",
            description:"第一個區域是關於...",
            order:1,
            spots:[
                {
                    title:"Area-1 Spot-1",
                    subtitle:"1-1 區域",
                    description:"1-1 的介紹",
                    order:1,
                    language:LanguageEnum.ZH_TW,
                    gallery:[
                        {
                            name:"gallery-1",
                            type:MediaTypeEnum.PHOTO,
                            url:"/assets/imgs/gallery-1.png"
                        },
                        {
                            name:"gallery-2",
                            type:MediaTypeEnum.PHOTO,
                            url:"/assets/imgs/gallery-2.png"
                        }
                    ],
                    audio_info:{
                        name:"",
                        type:"",
                        url:"",
                        duration:40,
                        start:0
                    }
                },{
                    title:"Area-1 Spot-2",
                    subtitle:"1-2 區域",
                    description:"1-2 的介紹",
                    order:1,
                    language:LanguageEnum.ZH_TW,
                    gallery:[
                        {
                            name:"gallery-1",
                            type:MediaTypeEnum.PHOTO,
                            url:"/assets/imgs/gallery-1.png"
                        },
                        {
                            name:"gallery-2",
                            type:MediaTypeEnum.PHOTO,
                            url:"/assets/imgs/gallery-2.png"
                        }
                    ],
                    audio_info:{
                        name:"",
                        type:"",
                        url:"",
                        duration:40,
                        start:0
                    }
                }
            ]
        }
    ]
}

const guideInfo = {
    [LanguageEnum.ZH_TW]:guideInfoZh,
    [LanguageEnum.EN]:guideInfoZh
}

export default guideInfo
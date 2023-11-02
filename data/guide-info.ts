import { MediaTypeEnum } from "../types/project-types"
import { LanguageEnum } from "../types/global-types"

const guideInfoZh = {
    tourList:[],
    album:[
        {
            language:LanguageEnum.ZH_TW,
            album_name:"Album - 1",
            order:1,
            playlist:[
                {
                    title:"Title A",
                    subtitle:"subtitle a",
                    description:"Hello World",
                    order:1,
                    language:LanguageEnum.ZH_TW,
                    gallery:[
                        {
                            name:"gallery-1",
                            type:MediaTypeEnum.PHOTO,
                            url:"/assets/imgs/gallery-1.png",
                            style:{
                                width:780,
                                height:"auto"
                            }
                        },
                        {
                            name:"gallery-2",
                            type:MediaTypeEnum.PHOTO,
                            url:"/assets/imgs/gallery-2.png",
                            style:{
                                width:780,
                                height:"auto"
                            }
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
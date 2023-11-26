import { LanguageEnum } from "../types/global-types"
import { MediaTypeEnum } from "../types/project-types"

let exampleData = [
    {
        title: "說明",
        subtitle: "1970 - 1979\n化危機為轉機 ",
        description: "第一次石油危機爆發致全球性經濟衰退，臺灣積極推動十大建設加速經濟環境基礎建設。\n工研院成立，成為我國第一個大型產業科技研發機構，肩負起以科技帶動產業轉型的任務，扮演經濟發展的火車頭，確立產業關鍵能量。",
        alias: "'1-01",
        order: 1,
        language: LanguageEnum.ZH_TW,
        featureImage: "https://drive.google.com/uc?export=view&id=18_QTaHPUa3_2F8q_b0gWtZ6HAgHomJ8Q",
        gallery: [
            {
                name: "gallery-1",
                type: MediaTypeEnum.PHOTO,
                url: "https://drive.google.com/uc?export=view&id=18_QTaHPUa3_2F8q_b0gWtZ6HAgHomJ8Q"
            },
            {
                name: "gallery-2",
                type: MediaTypeEnum.PHOTO,
                url: "https://drive.google.com/uc?export=view&id=18_QTaHPUa3_2F8q_b0gWtZ6HAgHomJ8Q"
            }
        ],
        audio_info: {
            name: "",
            type: "mp3",
            url: "/assets/audios/test-voice.mp3",
            autoStart: false,
            startFrom: 0,
        }
    }, {
        title: "潘文淵擬具「發展台灣電子積體電路技術計劃」致函孫運璿",
        subtitle: "1970 - 1979\n化危機為轉機 ",
        description: "潘文淵擬具「發展台灣電子積體電路技術計劃」致函孫運璿\n1974 \n財團法人潘文淵文教基金會提供 \n復刻品\n\n1974年7月潘文淵著手撰寫「積體電路計畫草案」，7月26日上午11點完成並送至孫運璿部長手中，當天下午2點召開專案會議，敲定工研院電子工業研究發展中心成立的計畫。\n潘文淵亦於美國召集由海外學人組成的技術顧問委員會（Technical Advisory Committee,TAC），建議臺灣該發展的技術，以及技術移轉的伙伴。",
        alias: "'2-01-1",
        order: 2,
        language: LanguageEnum.ZH_TW,
        gallery: [
            {
                name: "gallery-1",
                type: MediaTypeEnum.PHOTO,
                url: "/assets/imgs/gallery-1.png"
            },
            {
                name: "gallery-2",
                type: MediaTypeEnum.PHOTO,
                url: "/assets/imgs/gallery-2.png"
            }
        ],
        audio_info: {
            name: "",
            type: "",
            url: "",
            autoStart: false,
            startFrom: 40,
        }
    }
]

export default exampleData
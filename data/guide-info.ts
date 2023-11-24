import { MediaTypeEnum } from "../types/project-types"
import { LanguageEnum } from "../types/global-types"
import zhDataNO2 from "./zh-NO2"
import zhDataNO1 from "./zh-NO1"
import zhDataNO3 from "./zh-NO3"
import zhDataNO4 from "./zh-NO4"
import zhDataNO5 from "./zh-NO5"
import zhDataNO6 from "./zh-NO6"
import zhDataD from "./zh-D"
import zhDataNO7 from "./zh-NO7"
const guideInfoZh = {
    tourList: [],
    expoAreas: [
        {
            language: LanguageEnum.ZH_TW,
            title: "A. 洞見：先鋒的視野",
            subtitle: "",
            alias: "area-a",
            description: "正對大門入口播放的「洞見：先鋒的視野」影片，以早期臺灣重要的經濟推手─孫運璿先生，成立工研院的故事為開場。1971到1973年間臺灣接續發生退出聯合國、臺日/台美斷交等重大事件，而國內勞力密集產業因為工資上漲等因素，逐漸失去國際競爭力，當時擔任經濟部長的孫運璿先生深覺臺灣「再不做，就趕不上了！唯有全國上下發展科技才能讓經濟轉型」。因此決定將經濟部所屬的聯合工業研究所、聯合礦業研究所以及金屬工業研究所等3個單位合併成立一個研究院，且以財團法人的方式運作，1972年8月10日「工業技術研究院設置條例草案」送進立法院後引起廣大討論，反對聲浪一波接一波。在部長孫運璿耐心地反覆說明之下，終於1973年1月25日立法院三讀通過，同年7月5日工業技術研究院正式成立。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "https://drive.google.com/uc?export=view&id=1ImO4_lbrPyYcdWOEoyzfUnDXAiFfff9f",
            gallery: [
                {
                    name: "area-1 img1",
                    type: MediaTypeEnum.PHOTO,
                    url: "https://drive.google.com/uc?export=view&id=1ImO4_lbrPyYcdWOEoyzfUnDXAiFfff9f"
                }
            ],
            exhibits: []
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "1.點燃，護國的矽金：半導體產業",
            subtitle: "",
            alias: "area-1",
            description: " 1970年代初期，臺灣面臨退出聯合國、石油危機等政經擺盪，亟需將加工出口勞力密集的工業結構，升級為技術密集型科技產業。工研院點燃創新之火，透過整廠技術移轉，成立聯電、台積電等衍生公司。如今，半導體的全球供應鏈仰賴著臺灣，乃源自工研院促成的半導體產業鏈，就如同積體電路所帶來小而強大的力量，工研院以前瞻研發成果，與產業攜手締造出傲人的兆元產值，形塑緊密無間的未來。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "https://drive.google.com/uc?export=view&id=1JUKsZ2Wt7pQUGKmIQpybRekgj-Z3Pn33",
            gallery: [],
            exhibits: zhDataNO1
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "2.吹響：數位的號角─資通訊產業",
            subtitle: "",
            alias: "area-2",
            description: "工研院如吹號者，在每波數位浪潮中集結業界行動，快速與世界趨勢同步。1980年代，工研院偕產業研製出國內第一臺搭載自主研發ERSO BIOS軟體的IBM PC/XT相容個人電腦，成功打通外銷之路，奠定電腦王國的美譽。隨後投入網際網路、行動網路、通訊等核心技術開發，促使臺灣成為全球資通訊產品研發、供應重鎮。邁入21世紀，工研院切入行動通訊、巨量資料與AI等新興領域，朝向跨域智慧轉型新紀元。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "https://drive.google.com/uc?export=view&id=1JGClkXkUmYYBWtjjcMoYKwNWdJM0tabQ",
            gallery: [],
            exhibits: zhDataNO2
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "3.轉化，物質的關鍵：材化產業 ",
            subtitle: "",
            alias: "area-3",
            description: "1970年代初期，臺灣面臨退出聯合國、石油危機等政經擺盪，亟需將加工出口勞力密集的工業結構，升級為技術密集型科技產業。工研院點燃創新之火，透過整廠技術移轉，成立聯電、台積電等衍生公司。如今，半導體的全球供應鏈仰賴著臺灣，乃源自工研院促成的半導體產業鏈，就如同積體電路所帶來小而強大的力量，工研院以前瞻研發成果，與產業攜手締造出傲人的兆元產值，形塑緊密無間的未來。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "https://drive.google.com/uc?export=view&id=1JByOK3aA7jqd1dyp4RTNEIsasJxbX90l",
            gallery: [],
            exhibits: zhDataNO3
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "4. 驅動，世紀的引擎：車輛產業",
            subtitle: "",
            alias: "area-4",
            description: "引擎由上千個零件組成，是車輛運轉的關鍵，而長期以來，臺灣一直缺乏自主設計技術。為此，1989年工研院偕各大車廠聯手執行「汽車共用引擎」計畫，將引擎技術建立在共享的系統上，一起提升零組件廠核心能力，這是產業面對全球化競爭環境的轉捩點。工研院也因掌握技術的核心，領航所有業者在WTO市場開放與能源危機等挑戰之下，順利轉型，驅動人們前往希望的遠方。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "https://drive.google.com/uc?export=view&id=1J4UeYjIEqiyJ4UoB69kz_TCLJe9tNfi8",
            gallery: [],
            exhibits: zhDataNO4
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "B. 締造：時代的印記",
            subtitle: "",
            alias: "area-b",
            description: "「締造：時代的印記」，以展示平臺配合浪潮意象的多媒體數位影像，呈現「時代浪潮向前流動的時間軸」作為空間中軸，貫穿全球環境與臺灣產業發展及工研院所扮演的創新角色。平臺展示自1970年迄今的產業大事紀年表，以每十年為區間，共5個區間。從最遠端等高線上陳列下來的實體3D列印模型，展示全球性趨勢和臺灣產業歷史事件等大環境，接近我們下方的實體與數位展品則是工研院在該時代研發的里程碑代表作",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "https://drive.google.com/uc?export=view&id=1Im0XalcyV1nQuZjxxHoWzTLyIJBC_0QE",
            gallery: [
                {
                    name: "area-1 img1",
                    type: MediaTypeEnum.PHOTO,
                    url: "https://drive.google.com/uc?export=view&id=1WS45ByTh_e8QNJTeFMGI8TYpE4OYS2U4"
                }
            ],
            exhibits: [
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
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "5.串連：黑手的聚落─精密機械產業",
            subtitle: "",
            alias: "area-5",
            description: "臺灣獨特而完整的機械產業聚落，以工具機為主力產品，極具全球競爭力，是創造工業產值的重要推手。為了貼近工具機業者產業需求，工研院於1995年進駐臺中精密機械產業聚落，同時引進德國技術，自行研發推出臺灣首台「高速切削線型馬達工具機」，並於2003年組成「先進線型工具機產業研發聯盟」，開發一系列線型馬達高階工具機；其後更乘勝追擊，持續推動業者聯盟合作，開啟高速高精切削加工新藍海。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "https://drive.google.com/uc?export=view&id=1J2pimyDypfGnGhUljHvPqwyI_6fkz5bg",
            gallery: [],
            exhibits: zhDataNO5
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "6.守護：生命的健康─生醫產業",
            subtitle: "",
            alias: "area-6",
            description: " 臺灣生醫領域從早期的治療症狀與疾病，到現今以提升生命品質為主的醫療──幼至老、部分到整體、不生病到活更好，醫療之於人類生命旅程的意義，持續改變中。時代演變，工研院對於「人」的關切卻是不變的。從預防、檢測、治療、照護到保健，工研院融合各領域的知識與經驗，以穩定、低風險的創新性技術，發展生物醫學與醫療科技，並成為生醫產業發展的後盾，守護每一個人的健康。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "https://drive.google.com/uc?export=view&id=1J0MFIhr10C3W5ZNuUwdcZHJ7LCDFdw2C",
            gallery: [],
            exhibits: zhDataNO6
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "7.永續：共生的哲學─永續產業",
            subtitle: "",
            alias: "area-7",
            description: "為了人類的永續發展，工研院長期投入綠能與環境科技研發，在環境保護與經濟發展之間，不斷探索著共生之道。共生源自於對自然的深刻理解。工研院從「向自然借用的能量」、「讓世界復原的方法」、「讓製造潔淨的必要」、「從日常實踐的可能」、「為再生而生的技術」等面向，透過技術研究，將理念轉化為與地球共存的生活方式。這些成果是工研院長年累積的跨域專業與經驗的結晶，今後也將持續秉持綠能、淨零與永續的理念，不斷前進。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "https://drive.google.com/uc?export=view&id=1J-G7O3bU2xTolgaP8WnaiO9_JMSKil4S",
            gallery: [],
            exhibits: zhDataNO7
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "C. 共創：產業的群山",
            subtitle: "",
            alias: "area-C",
            description: "在「共創：產業的群山」單元中，我們透過一部富有意象的影片，將工研院在半導體、資通訊、材化、車輛、精密機械、生醫、永續等各個產業的貢獻呈現出來。這部影片傳達出工研院的影響力，不僅影響著臺灣的產業發展，相關的技術應用也已滲透到我們的日常生活中。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "https://drive.google.com/uc?export=view&id=1IlotQtNtze2EbBhh_J2xSUiCiUtCpl2i",
            gallery: [],
            exhibits: []
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "D. 維新：卓越的心法",
            subtitle: "",
            alias: "area-D",
            description: "工研院與產業攜手，開創許多前瞻性、關鍵性的技術，孕育臺灣新興科技產業，帶動創業熱潮，「維新：卓越的心法」單元將展示工研院如何傳承獨特的人文思維與經營智慧，引領產業持續創新。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "https://drive.google.com/uc?export=view&id=1Ij8j4BPFcR9zMM_efJhddwzQiXHjL5km",
            gallery: [],
            exhibits: zhDataD
        }
    ]
}

const guideInfo = {
    [LanguageEnum.ZH_TW]: guideInfoZh,
    [LanguageEnum.EN]: guideInfoZh
}

export default guideInfo
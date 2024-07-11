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
import zhDataB from "./zh-B"
import exampleData from "./example"
import zhTWAreaD from "../guide_data/zh-TW/zh-TW-area-D"
import zhTWAreaB from "../guide_data/zh-TW/zh-TW-area-B"
import zhTWAreaNo1 from "../guide_data/zh-TW/zh-TW-area-No1"
import zhTWAreaNo2 from "../guide_data/zh-TW/zh-TW-area-No2"
import zhTWAreaNo3 from "../guide_data/zh-TW/zh-TW-area-No3"
import zhTWAreaNo4 from "../guide_data/zh-TW/zh-TW-area-No4"
import zhTWAreaNo5 from "../guide_data/zh-TW/zh-TW-area-No5"
import zhTWAreaNo6 from "../guide_data/zh-TW/zh-TW-area-No6"
import zhTWAreaNo7 from "../guide_data/zh-TW/zh-TW-area-No7"
import TourMode40MinIntro_zhTW from "../guide_data/TourMode/zh-TW/40min/TourMode40MinIntro_zhTW"
import TourMode20MinData_en from "../guide_data/TourMode/en/20min/TourMode20MinData_en"
import TourMode40MinData_zhTW from "../guide_data/TourMode/zh-TW/40min/TourMode40MinData_zhTW"
import TourMode20MinIntro_zhTW from "../guide_data/TourMode/zh-TW/20min/TourMode20MinIntro_zhTW"
import TourMode20MinData_zhTW from "../guide_data/TourMode/zh-TW/20min/TourMode20MinData_zhTW"
import enAreaNo1 from "../guide_data/en/en-area-No1"
import enAreaNo2 from "../guide_data/en/en-area-No2"
import enAreaNo3 from "../guide_data/en/en-area-No3"
import enAreaNo4 from "../guide_data/en/en-area-No4"
import enAreaNo5 from "../guide_data/en/en-area-No5"
import enAreaB from "../guide_data/en/en-area-B"
import enAreaNo6 from "../guide_data/en/en-area-No6"
import enAreaNo7 from "../guide_data/en/en-area-No7"
import enAreaD from "../guide_data/en/en-area-D"
import TourMode40MinData_en from "../guide_data/TourMode/en/40min/TourMode40MinData_en"
import TourMode20MinIntro_en from "../guide_data/TourMode/en/20min/TourMode20MinIntro_en"
import TourMode40MinIntro_en from "../guide_data/TourMode/en/40min/TourMode40MinIntro_en"
const guideInfoZh = {
    tourList: [
        {
            id: 1,
            tourIntro: TourMode20MinIntro_zhTW,
            tourData: TourMode20MinData_zhTW
        }
        ,
        {
            id: 2,
            tourIntro: TourMode40MinIntro_zhTW,
            tourData: TourMode40MinData_zhTW
        }
    ],
    expoAreas: [
        {
            language: LanguageEnum.ZH_TW,
            title: "洞見：先鋒的視野",
            subtitle: "",
            alias: "area-a",
            description: "正對大門入口播放的「洞見：先鋒的視野」影片，以早期臺灣重要的經濟推手─孫運璿先生，成立工研院的故事為開場。1971到1973年間臺灣接續發生退出聯合國、臺日斷交等重大事件，而國內勞力密集產業因為工資上漲等因素，逐漸失去國際競爭力，當時擔任經濟部長的孫運璿先生深覺臺灣「再不做，就趕不上了！唯有全國上下發展科技才能讓經濟轉型」。因此決定將經濟部所屬的聯合工業研究所、聯合礦業研究所以及金屬工業研究所等3個單位合併成立一個研究院，且以財團法人的方式運作，1972年8月10日「工業技術研究院設置條例草案」送進立法院後引起廣大討論，反對聲浪一波接一波。在部長孫運璿耐心地反覆說明之下，終於1973年1月25日立法院三讀通過，同年7月5日工業技術研究院正式成立。\n影片長度：2分4秒",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-A.jpg",
            gallery: [
                {
                    name: "area-1 img1",
                    type: MediaTypeEnum.PHOTO,
                    url: "/assets/images/Area/P-A.jpg"
                }
            ],
            exhibits: []
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "點燃：護國的矽金─半導體產業",
            subtitle: "",
            alias: "area-1",
            description: " 1970年代初期，臺灣面臨退出聯合國、石油危機等政經擺盪，亟需將加工出口勞力密集的工業結構，升級為技術密集型科技產業。\n工研院點燃創新之火，透過整廠技術移轉，成立聯電、台積電等衍生公司。如今，半導體的全球供應鏈仰賴著臺灣，乃源自工研院促成的半導體產業鏈，就如同積體電路所帶來小而強大的力量，工研院以前瞻研發成果，與產業攜手締造出傲人的兆元產值，形塑緊密無間的未來。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-1.jpg",
            gallery: [],
            exhibits: zhTWAreaNo1
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "吹響：數位的號角─資通訊產業",
            subtitle: "",
            alias: "area-2",
            description: "工研院如吹號者，在每波數位浪潮中集結業界行動，快速與世界趨勢同步。1980年代，工研院偕產業研製出國內第一臺搭載自主研發ERSO BIOS軟體的IBM PC/XT相容個人電腦，成功打通外銷之路，奠定電腦王國的美譽。隨後投入網際網路、行動網路、通訊等核心技術開發，促使臺灣成為全球資通訊產品研發、供應重鎮。\n邁入21世紀，工研院切入行動通訊、巨量資料與AI等新興領域，朝向跨域智慧轉型新紀元。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-2.jpg",
            gallery: [],
            exhibits: zhTWAreaNo2
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "轉化：物質的關鍵─材化產業",
            subtitle: "",
            alias: "area-3",
            description: "面對先進國家科技競爭且多變的全球局勢，仰賴出口外銷的臺灣，由於天然資源短缺、內需市場規模小，在產業發展的路上，需持續從世界洪流中脫穎而出。\n1980年代初期，工研院意識到臺灣想發展高科技，就必須掌握自主的關鍵材料、建立材料科技的領域，遂結合化學工程技術，從小到幾乎看不見的物質分子著手，透過點石成金的過程，讓原料轉化成關鍵材料，帶動產品高值化，成為支撐產業MIT的能量。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-3.jpg",
            gallery: [],
            exhibits: zhTWAreaNo3
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "驅動：世紀的引擎─車輛產業",
            subtitle: "",
            alias: "area-4",
            description: "引擎由上千個零件組成，是車輛運轉的關鍵，而長期以來，臺灣一直缺乏自主設計技術。為此，1989年工研院偕各大車廠聯手執行「汽車共用引擎」計畫，將引擎技術建立在共享的系統上，一起提升零組件廠核心能力，這是產業面對全球化競爭環境的轉捩點。\n工研院也因掌握技術的核心，領航所有業者在WTO市場開放與能源危機等挑戰之下，順利轉型，驅動人們前往希望的遠方。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-4.jpg",
            gallery: [],
            exhibits: zhTWAreaNo4
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "締造：時代的印記",
            subtitle: "",
            alias: "area-b",
            description: "「締造：時代的印記」，以展示平臺配合浪潮意象的多媒體數位影像，呈現「時代浪潮向前流動的時間軸」作為空間中軸，貫穿全球環境與臺灣產業發展及工研院所扮演的創新角色。平臺展示自1970年迄今的產業大事紀年表，以每十年為區間，共5個區間。從最遠端等高線上陳列下來的實體3D列印模型，展示全球性趨勢和臺灣產業歷史事件等大環境，接近我們下方的實體與數位展品則是工研院在該時代研發的里程碑代表作。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-B.jpg",
            exhibits: zhTWAreaB
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "串連：黑手的聚落─精密機械產業",
            subtitle: "",
            alias: "area-5",
            description: "臺灣獨特而完整的機械產業聚落，以工具機為主力產品，極具全球競爭力，是創造工業產值的重要推手。為了貼近工具機業者產業需求，工研院於1995年進駐臺中精密機械產業聚落，同時引進德國技術，自行研發推出臺灣首台「高速切削線型馬達工具機」，並於2003年組成「先進線型工具機產業研發聯盟」，開發一系列線型馬達高階工具機；其後更乘勝追擊，持續推動業者聯盟合作，開啟高速高精切削加工新藍海。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-5.jpg",
            gallery: [],
            exhibits: zhTWAreaNo5
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "守護：生命的健康─生醫產業",
            subtitle: "",
            alias: "area-6",
            description: "臺灣生醫領域從早期的治療症狀與疾病，到現今以提升生命品質為主的醫療──幼至老、部分到整體、不生病到活更好，醫療之於人類生命旅程的意義，持續改變中。\n時代演變，工研院對於「人」的關切卻是不變的。從預防、檢測、治療、照護到保健，工研院融合各領域的知識與經驗，以穩定、低風險的創新性技術，發展生物醫學與醫療科技，並成為生醫產業發展的後盾，守護每一個人的健康。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-6.jpg",
            gallery: [],
            exhibits: zhTWAreaNo6
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "永續：共生的哲學─永續產業",
            subtitle: "",
            alias: "area-7",
            description: "為了人類的永續發展，工研院長期投入綠能與環境科技研發，在環境保護與經濟發展之間，不斷探索著共生之道。\n共生源自於對自然的深刻理解。工研院從「向自然借用的能量」、「讓世界復原的方法」、「讓製造潔淨的必要」、「從日常實踐的可能」、「為再生而生的技術」等面向，透過技術研究，將理念轉化為與地球共存的生活方式。\n這些成果是工研院長年累積的跨域專業與經驗的結晶，今後也將持續秉持綠能、淨零與永續的理念，不斷前進。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-7.jpg",
            gallery: [],
            exhibits: zhTWAreaNo7
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "共創：產業的群山",
            subtitle: "",
            alias: "area-C",
            description: "當「共創：產業的群山」影片拉開序幕，我們看到了連綿廣袤的山脈，一位先行騎手獨自賣力向高山前進，如同實驗室中的研發者般，勇敢地探索前路，展現出工研院自主研發的勇氣和前瞻性。\n隨著更多的騎手加入這行列，原本孤獨的先行者成為引路者，象徵工研院引領產業向前邁向頂峰的旅程。邀請您欣賞工研院從自主研發到引領發展，與產業共榮成長的過程，透過「生醫、半導體、資通訊、精密機械」等畫面聚焦，靜靜地感受產業的持續進步，以及工研院所帶來的影響力。\n最終，畫面回到起始的山川景致，並交替出現工研院新創公司與技轉廠商的部分名單，呈現了從起初的艱難到如今，工研院與無數企業攜手並肩、共同努力，創造出臺灣群山──產業多元蓬勃的美好景象。\n影片長度：3分30秒",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-C.jpg",
            gallery: [],
            exhibits: []
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "維新：卓越的心法",
            subtitle: "",
            alias: "area-D",
            description: "工研院追求卓越的心法是為「工研學」，係以工研人為經，以制度變遷為緯，透過展示組織發展軌跡、具有歲月痕跡的珍貴物件，以及歷史見證人的現身說法，生動呈現工研人的專業素養與工作情境。除了揭示工研院的演進成長，更蘊含了工研人的輪廓、核心精神，以及在面對時代挑戰時所展現的韌性敏捷與經營智慧。",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-D.jpg",
            gallery: [],
            exhibits: zhTWAreaD
        }
    ]
}

const guideInfoEn = {
    tourList: [
        {
            id: 1,
            tourIntro: TourMode20MinIntro_en,
            tourData: TourMode20MinData_en
        }
        ,
        {
            id: 2,
            tourIntro: TourMode40MinIntro_en,
            tourData: TourMode40MinData_en
        }
    ],
    expoAreas: [
        {
            language: LanguageEnum.ZH_TW,
            title: "Insight: Vision of Vanguards",
            subtitle: "",
            alias: "area-a",
            description: `Upon entering the museum, visitors can watch the video "Insight: Vision of Vanguards", which tells the story of how Sun Yun-Suan established ITRI, laying a solid foundation for Taiwan's early economy. In 1971, Taiwan, officially the Republic of China (ROC), was expelled from the United Nations. Additionally, Japan and the United States also broke off diplomatic ties with the ROC in 1972 and 1978, respectively. This, coupled with increasing wages in domestic labor-intensive industries and other issues, began to have a negative effect on Taiwan’s international competitiveness. After realizing that Taiwan was falling behind, the then-Minister of Economic Affairs, Sun Yun-Suan, championed the technological transformation of the Taiwanese economy. To achieve the goal, he merged three main institutes, the Union Industrial Research Institute, the Union Mining Research Institute, and the Metal Industry Research Institute, into the Industrial Technology Research Institute (ITRI), a foundation that operates independently from government. On August 10th, 1972, the draft Industrial Technology Research Institute Establishment Act was submitted to the Legislative Yuan, sparking a heated debate. After Sun Yun-Suan provided multiple explanations to the public, the Legislative Yuan finally passed the Act on January 25th, 1973. On July 5th of the same year, ITRI was formally founded.\nVideo length: 2'4''`,
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-A.jpg",
            gallery: [
                {
                    name: "area-1 img1",
                    type: MediaTypeEnum.PHOTO,
                    url: "/assets/images/Area/P-A.jpg"
                }
            ],
            exhibits: []
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "Burgeoning: The Guardian of Taiwan - Semiconductor Industry",
            subtitle: "",
            alias: "area-1",
            description: " In the early 1970s, Taiwan faced political and economic instability from its withdrawal from the UN and the oil crisis. There was an urgent need for Taiwan to upgrade its labor-intensive economic structure and move towards a technology-intensive one.\nITRI ignited the flame of innovation through technology transfers, establishing spin-off companies such as UMC and TSMC. Today, Taiwan has become the cornerstone of the global semiconductor supply chain, thanks to the semiconductor industry chain facilitated by ITRI. Just like how the tiny ICs make a big impact on the world, ITRI, with its research and development advances in forward-looking technologies, has closely collaborated with private enterprises to create an impressive trillion NT dollar production value, shaping the future through close partnerships.",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-1.jpg",
            gallery: [],
            exhibits: enAreaNo1
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "Sounding: Digital Horn - ICT Industry",
            subtitle: "",
            alias: "area-2",
            description: `ITRI, like a skilled bugler, has been successful in gathering the industry together to respond promptly to global trends and navigate each digital wave.\nIn the 1980s, ITRI collaborated closely with the domestic industry to develop the first IBM PC/XT compatible PC, which featured the independently developed ERSO BIOS software. This breakthrough not only expanded export sales, but also established Taiwan's reputation as the "kingdom of computers." Building on this success, ITRI further invested in core technologies such as the internet, mobile networks, and communications. These efforts positioned Taiwan as an important region for global ICT products, encompassing R&D as well as supply.\nStepping into the 21st century, ITRI ventured into emerging fields such as mobile communications, big data, and AI. By embracing these technologies, ITRI has propelled Taiwan towards a new era of cross-domain intelligent transformation.`,
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-2.jpg",
            gallery: [],
            exhibits: enAreaNo2
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "Transforming: Key to Materialization - Material and Chemical Industry",
            subtitle: "",
            alias: "area-3",
            description: "Confronted with fierce technological competition and a rapidly evolving global landscape, Taiwan, which heavily relies on exports, must continuously find ways to distinguish itself in the world's turbulent marketplace, given its limited natural resources and small domestic market. \nIn the early 1980s, ITRI recognized that Taiwan needed to control and independently develop key materials and established the field of materials science and technology to achieve high-tech development. By integrating chemical engineering technology and starting from seemingly insignificant molecules of matter, ITRI began a transformative process, converting basic raw materials into the key materials that enhance product value and provide the energy that supports Taiwan's industry.",
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-3.jpg",
            gallery: [],
            exhibits: enAreaNo3
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "Driving: Engine of the Century - Automobile Industry",
            subtitle: "",
            alias: "area-4",
            description: `The internal combustion engine, comprising thousands of components, serves as the cornerstone of a vehicle's functionality. However, Taiwan had long lacked its own locally designed technology in this field. In 1989, ITRI collaborated with major automakers to introduce the "Shared Engine" program, which established engine technology on a shared system and jointly enhanced the core capabilities of component manufacturers. This marked a pivotal moment for the industry in the face of global competition.\nLeveraging its mastery of core technology, ITRI has successfully guided all industry players through the challenges of the WTO market and the energy crisis, driving people towards a future filled with hope.`,
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-4.jpg",
            gallery: [],
            exhibits: enAreaNo4
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "Creating:  Imprint of the Times",
            subtitle: "",
            alias: "area-b",
            description: `Stepping into the timeline of significant events that have accumulated over time, we observe a series of technological advancements that reflect the intertwined history of global environmental changes and Taiwan's industrial development. Throughout the years, we have witnessed how ITRI has consistently taken a macroscopic view to lead industrial trends and foster emerging technologies, promote technology diffusion, and create innovative milestones. \nWith a forward-looking vision towards the future, ITRI remains a pioneer and a crucial force in driving industrial upgrading and has authored numerous splendid chapters for Taiwan's industries.`,
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-B.jpg",
            exhibits: enAreaB
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "Connecting: Cluster of Machine Tools - Precision Machinery Industry",
            subtitle: "",
            alias: "area-5",
            description: `Taiwan's unique and comprehensive cluster of machinery industry plays a vital role in supporting Taiwan’s industrial output value, with machine tools as its primary product, since they are very competitive globally. In response to the needs of the machine tool manufacturers, ITRI entered Taichung's precision machinery industry cluster in 1995, introduced German technology, developed and launched Taiwan's first "high-speed cutting linear motor machine tool." In 2003, ITRI established the "Advanced Linear Tool Machine Industry R&D Alliance" to develop a series of high-end machine tools with linear motor technology. ITRI has since been actively promoting industry alliances and cooperation, opening up new opportunities for the high-speed and high-precision machining market.`,
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-5.jpg",
            gallery: [],
            exhibits: enAreaNo5
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "Guarding: Health of People - Biomedical Industry",
            subtitle: "",
            alias: "area-6",
            description: `Taiwan's biomedical field has shifted from early-stage treatment of symptoms and diseases to today's emphasis on enhancing the quality of life. The range of care spans from infancy to old age, from treating specific parts to the whole body and from simply not being sick to living better. The meaning of medicine for the human life journey is continuously evolving and changing.\nAs times change, ITRI's concern for "people" remains unchanged. From prevention, detection, treatment, care, to health maintenance, ITRI integrates knowledge and experience from various fields, using stable and low-risk innovative technologies to develop biomedical and medical technologies and become a pillar of support for the development of the biomedicine industry, safeguarding the health of every individual.`,
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-6.jpg",
            gallery: [],
            exhibits: enAreaNo6
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "Sustainability: Philosophy of Coexistence - Sustainable Industry",
            subtitle: "",
            alias: "area-7",
            description: `For the sake of sustainable development, ITRI has long invested in green energy and environmental technology research, constantly exploring the path of coexistence between environmental protection and economic development. \nCoexistence stems from a deep understanding of nature. ITRI transforms its ideas into a way of life that coexists with the Earth through technical research, covering aspects such as borrowing energy from nature, earth restoration methods, clean manufacturing, potential daily applications, and regenerative technologies.\nThese achievements are the culmination of the Institute’s cross-domain expertise and experience accumulated over the years. In the future, ITRI will continue to advance and uphold the concepts of green energy, zero pollution, and sustainability.`,
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-7.jpg",
            gallery: [],
            exhibits: enAreaNo7
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "Co-creation: Leaders in Their Industries",
            subtitle: "",
            alias: "area-C",
            description: `The video opens with clips of vast mountains and a lone rider riding towards the mountains. He is like a scientist in a laboratory, daringly exploring new paths and demonstrating the courage and forward-thinking of ITRI’s independent R&D.\nAs more riders join him, the initial rider becomes the leader, symbolizing ITRI’s shift to a pioneer and leader in industry. We invite you to follow ITRI’s transformation from conducting independent R&D to leading the development and growth of industry, see the continuous industrial progress while experiencing the impact of ITRI through snapshots of the biomedical, semiconductor, communications, and precision machinery sectors.\nEventually, the shot alternates between the landscape of the mountains in the beginning and a partial list of ITRI’s startups and technology transfer vendors to show that the thriving enterprises in Taiwan are working with ITRI to create a flourishing scene of diverse and prosperous industries.\nVideo length: 3'30''`,
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-C.jpg",
            gallery: [],
            exhibits: []
        },
        {
            language: LanguageEnum.ZH_TW,
            title: "Reforming: Way of Excellence",
            subtitle: "",
            alias: "area-D",
            description: `ITRI, The Industrial Technology Research Institution, is a leading research institute in Taiwan, and has partnered with industries to develop cutting-edge technologies and assist in the establishment of new sectors, sparking trends of entrepreneurship. In the section of Reforming:  Way of Excellence, ITRI will share its unique insights and management wisdom it employs to inspire continued innovation.`,
            order: 1,
            LanguageEnum: LanguageEnum.ZH_TW,
            featureImage: "/assets/images/Area/P-D.jpg",
            gallery: [],
            exhibits: enAreaD
        }
    ]
}


const guideInfo = {
    [LanguageEnum.ZH_TW]: guideInfoZh,
    [LanguageEnum.EN]: guideInfoEn
}

export default guideInfo
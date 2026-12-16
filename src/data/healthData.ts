import type {
  MedicationInfo,
  MythItem,
  OfficialWebsite,
  RumorCheckResult,
  VerifiedTopic,
} from '../types/health';

export const STITCH_IMAGES = {
  brandLogo:
    'https://lh3.googleusercontent.com/aida/ALJJyrABia61dyKaY0EwUgRP1fUfNlG_DxJhKPl9XMEVT_k1AR-pRLDuwsulB9Zgy5jKXHrB4hg2PLcELZhC0jRWqUoo79cHnBn0wU3riZiXz_nTH9FSi-9AU5_iJ3SWJNz0KpGl58Il_sNRx-pqGbi6HtYm5Qz3ryUb4yIscM07inGaIGlTKGt0uCFeb_ScfUE8q4T_qAOX2RCt206DnPA6ZJAb_DK2-EXW1TcxbFN6vGpNDBZG',
  chibiMascot:
    'https://lh3.googleusercontent.com/aida/ALJJyrCgO-rLC4eN6IzrWoF-fxepewu3MNoyRsBT-kU8ZsN2Ft_49BVm2wtgLJ7U2ivwPyZmCPU0iWVbzPjruT97lX4f_1wbQZWge-oPpSTeTdHgx3QEYmq68KxbkjcnKsDFd3JEQPFNO325F55GC5bh2SDfqiJlOzKl8vDqvHps4oFH3gpxECxcSf0Z7_W1UqRzZzhCt2gUbSFS0uPSGSOagNAo_JmhnxZgp4Ozfazy6S7AlN_T-9Miy5je_P4',
  zoneProDatabase:
    'https://lh3.googleusercontent.com/aida/ALJJyrBe3gbG6covhvS1OqbSSTUDhSgFs-CikPG4IUu8GyH1VB-tHH8JHN-ksPbgOpnhyL47Uo20eH3I61AlicyidW_qiVYVgzB9CmlreVu_C-ICTEwB5FPohL3oRepijQIJNagRG5_22vTGdV7z69cQHZi-fqhh4k2FGHCriOXpojmOGDntKameqb4IIxb7gDoHWUczaJnVYBEVyOL6z-iPlE5qTQ-PLUsbCrewKwUT5JRrr3WrAqlQxqtA3x4Y',
  zonePasteCheck:
    'https://lh3.googleusercontent.com/aida/ALJJyrBTvSFBiA-95b7b3zbyKYUARB76GrFvJb9EZA-N1UHS7y9mg7oQVGM0X5bIjv4Wr4wTbeRXXUktXp8w_1yZzegjZ7X5ezNwYmWz24LThyvkQcUAhQlu-Y69TGVylVHXSXuvdaTRaGIaAESKVsvwgzUasAKF0cpujQsBxq8oFN1-gxl_PPp_SIJC-1UdkDQ7V8qIfnHC_siJuoGlljjrwymGv_9WcU1_2HRHCHW1IPI9eTXInPGbQSkEZg',
  medGuidePouch:
    'https://lh3.googleusercontent.com/aida/ALJJyrATvNaJbbhyD57N0q9TCOpw8-7lpgYyy8RNgKwe9jgbfYaDgC987chwKp-xgc-BIWm06VN2SkVVVqquml-78r8rVcIkB_iciKyAF4QQxF7Syt91Hw4jl9PVaSu9muRXbBuskKE3Mat2wuQRkKJic8AJvhXn-grCPuT4PGHreFukVPo2hq83TbBTPp9hY8DZ4NbwAlF0a78es8EbnlL9F8c5fR2S8yIRXALWLdwPVzz7XbRWlt8KYoCisw',
  medPillNorvasc:
    'https://lh3.googleusercontent.com/aida/ALJJyrBBFdaUdQvNdtZXJF9o8-trern4wDGl48cuhjNTkBv1wwHEd1Zb19SBcheSTCXSmLWkmV-qqV38BrLwcCtX56Z2UsbnJ_zIJzY550mXaFb4hApQ20zvUNo5Se7bKpCNKrFglYX7qeRFgtjsHY5Ut8e7CbVdszjJI0GiieIIFHWxclAJYFKYNQXpALvzy23F4v9BIgsQ0YtMJuclpI6FTDw4AqAjgGOprIAOAWj9q0zxnPd7oQAzee5L8r0',
  healthCardMorning:
    'https://lh3.googleusercontent.com/aida/ALJJyrCsdxUQENXWBOMttI4vf-xCzjMfe4rbu2OzZmH4nOoVb_jCFSNLrT2lLKHB_VW_Ueqk2ylb3ABY9d6uw2Tec0aF1TRE0226c8AeB7-YmI1a8ymJIFz5Td6FKOSoy0brOIcqCwdkpbyGCQajzNUioXTeMhw84eI1Jouqh80P7VoSvLnBPr1axjPs9jhZX8PHvXeu5N4H5LfY-SklWSQLLRK-XgSHGb6K0FV-9WXHqrVU7Py8GHWG1XJQwNTuvFA',
};

export const HOME_TIPS = [
  '對照衛福部與食藥署實證資料，幫您分辨網路傳言與用藥方式。',
  '有不懂的藥袋字太小？點「如何用藥查核」拍下來我幫您看！',
  '轉傳前一起看來源，關心親友不傷和氣喔！',
];

export const PASTE_TIPS = [
  '把 LINE 訊息貼進來，我幫您對照國健署資料！',
  '也可以點「語音輸入」直接用說的喔！',
  '查完後記得點下方官網連結看看原文！',
];

export const MED_TIPS = [
  '藥袋看不清楚嗎？拍張照我幫您找藥品外觀圖！',
  '吃高血壓藥記得不要配葡萄柚或柚子喔！',
  '看診時可以直接把這頁給醫師或藥師看！',
];

export const PRO_TIPS = [
  '這裡都是政府與專業查核官網，點開就能看！',
  '和家人一起看來源，比直接糾正更有效喔！',
  '有慢性病疑問也可以直接問社區藥師！',
];

export const SHARE_TIPS = [
  '選一句溫暖的問候話術，傳給家人最貼心！',
  '大字體圖卡最適合在家族 LINE 群組分享！',
  '點上方色塊可以換成綠色或米色底圖喔！',
];

export const DAILY_MYTHS: MythItem[] = [
  {
    id: 'lemon-water',
    badgeLabel: '不實健康謠言',
    title: '「熱檸檬水可以改變體質並殺死癌細胞」？',
    body: '醫學實證指出，人體血液酸鹼值會由肺臟與腎臟嚴密調控，喝檸檬水無法改變身體酸鹼度，也沒有殺死癌細胞的療效。',
    source: '查看衛生福利部國民健康署原文',
    url: 'https://www.hpa.gov.tw/',
    shareTitle: '早安平安・均衡飲食最健康',
    shareBody: '國健署提醒：人體酸鹼值由身體自動調節，喝檸檬水補維生素C很棒，但不能替代正規醫療喔！祝您順心平安。',
  },
  {
    id: 'bp-kidney',
    badgeLabel: '不實健康謠言',
    title: '「吃降血壓藥一輩子不能停，而且一定會洗腎」？',
    body: '高血壓若不治療才是腎臟病變主因！配合醫師規律服藥控制血壓，反而能有效保護腎臟與心血管健康。',
    source: '查看食藥署・食藥闢謠專區原文',
    url: 'https://www.fda.gov.tw/',
    shareTitle: '早安祝福・規律量血壓護腎臟',
    shareBody: '食藥署提醒：血壓長期過高才會傷腎，規律按時服藥反而能保護腎臟與心血管！祝福親友天天健康平安。',
  },
  {
    id: 'okra-diabetes',
    badgeLabel: '部分存疑・不可停藥',
    title: '「喝秋葵水可以完全取代糖尿病藥物降血糖」？',
    body: '秋葵雖富含膳食纖維有助延緩血糖上升，但無法替代降血糖藥物，擅自停藥可能引發血糖飆高風險。',
    source: '查看台灣事實查核中心原文',
    url: 'https://tfc-taiwan.org.tw/',
    shareTitle: '早安問候・天然蔬果配醫囑最安心',
    shareBody: '台灣事實查核中心提醒：秋葵是好蔬菜，但不能替代糖尿病藥物，按時服藥加上均衡飲食才最安心喔！',
  },
];

export const DEFAULT_RUMOR_RESULT: RumorCheckResult = {
  status: 'uncertain',
  statusLabel: '部分存疑・無科學根據',
  headline: '「晚上吃蘋果像毒藥」並非事實',
  summary: '蘋果富含膳食纖維與維生素，早晚吃營養價值都相同，不會在夜晚變成毒藥。',
  riskAdvice: '切勿因網路傳言而購買高價偏方；若有胃食道逆流，睡前 2 小時避免進食即可。',
  shareGreeting: '蘋果無論早晚吃營養都一樣！每天記得少量多次喝足溫開水，照顧自己也提醒親友別信偏方。',
  sources: [
    {
      title: '衛生福利部食品藥物管理署闢謠專區',
      url: 'https://www.fda.gov.tw/',
    },
    {
      title: '台灣事實查核中心・健康醫療查核',
      url: 'https://tfc-taiwan.org.tw/',
    },
  ],
};

export const SAMPLE_RUMORS = [
  '聽說晚上吃蘋果像毒藥，早上吃才是金蘋果，這是真的嗎？',
  '聽說高血壓患者只要開始吃藥就一輩子不能停，而且會傷腎？',
  '網傳睡前喝一大杯冰水會立刻引發心肌梗塞，真的嗎？',
];

export const SAMPLE_MEDICATIONS: MedicationInfo[] = [
  {
    id: 'norvasc',
    categoryBadge: '高血壓常用藥・食藥署核准',
    name: '脈優錠 5毫克 (Norvasc)',
    licenseNumber: '衛署藥輸字第 021571 號',
    appearanceDescription: '藥品外觀對照：白色八角形錠劑',
    appearanceHint: '請核對藥顆形狀',
    imageUrl: STITCH_IMAGES.medPillNorvasc,
    dosageTitle: '每日 1 次，每次 1 顆',
    dosageDetail: '建議每天固定時間服用（飯前或飯後皆可），請勿自行停藥。',
    interactionWarningTitle: '飲食禁忌提醒',
    interactionWarningDetail: '服用期間請避免大量食用「葡萄柚」或「柚子」，以免血壓降太低造成頭暈。',
    sideEffects: '少數人初期會有輕微腳踝水腫或臉部潮紅，起身時請放慢動作；若持續不適請回診告知醫師。',
    clinicReminder: '切勿因網路傳言擅自停藥。看診或領藥時可直接出示本頁，向醫師或社區藥師確認。',
    fdaUrl: 'https://info.fda.gov.tw/',
  },
  {
    id: 'panadol',
    categoryBadge: '止痛退燒常用藥・食藥署核准',
    name: '普拿疼膜衣錠 500毫克 (Acetaminophen)',
    licenseNumber: '衛署藥製字第 048102 號',
    appearanceDescription: '藥品外觀對照：白色橢圓形膜衣錠',
    appearanceHint: '切勿與酒精併服',
    dosageTitle: '每 4–6 小時 1 顆，每日不超過 8 顆',
    dosageDetail: '主要緩解頭痛、關節痠痛與發燒，請勿與其他含乙醯胺酚的綜合感冒藥重複服用。',
    interactionWarningTitle: '用藥與飲食提醒',
    interactionWarningDetail: '服藥期間請勿飲酒，有肝臟疾病或長期飲酒習慣者，服用前務必先詢問醫師或藥師。',
    sideEffects: '正常劑量下副作用少，但過量服用可能增加肝臟負擔。',
    clinicReminder: '若疼痛或發燒持續超過 3 天未改善，請就醫檢查原因，不要一直加量吃藥。',
    fdaUrl: 'https://info.fda.gov.tw/',
  },
  {
    id: 'glucophage',
    categoryBadge: '糖尿病常用藥・食藥署核准',
    name: '庫魯化錠 500毫克 (Glucophage / Metformin)',
    licenseNumber: '衛署藥輸字第 022877 號',
    appearanceDescription: '藥品外觀對照：白色圓形雙凸膜衣錠',
    appearanceHint: '建議隨餐或飯後服用',
    dosageTitle: '每日 1–2 次，隨餐或飯後立即服用',
    dosageDetail: '隨餐服用可以明顯減少腸胃不適。若忘記吃藥，想起時如已接近下次服藥時間，切勿一次吃兩倍藥量。',
    interactionWarningTitle: '檢查與飲食提醒',
    interactionWarningDetail: '若需接受含碘顯影劑檢查（如電腦斷層），請提前告知醫師；服藥期間請避免過量飲酒。',
    sideEffects: '初期可能有輕微脹氣、噁心或軟便，隨餐服用通常會改善；若出現極度疲倦或呼吸急促請立即就醫。',
    clinicReminder: '請定期監測血糖並按時回診抽血追蹤腎功能，切勿聽信偏方自行停藥。',
    fdaUrl: 'https://info.fda.gov.tw/',
  },
  {
    id: 'crestor',
    categoryBadge: '降血脂常用藥・食藥署核准',
    name: '冠脂妥膜衣錠 10毫克 (Crestor)',
    licenseNumber: '衛署藥輸字第 024124 號',
    appearanceDescription: '藥品外觀對照：粉紅色圓形膜衣錠',
    appearanceHint: '請核對粉紅圓錠外觀',
    dosageTitle: '每日 1 次，每次 1 顆',
    dosageDetail: '一天當中任何固定時間皆可服用，空腹或飯後服用不影響吸收。',
    interactionWarningTitle: '飲食與保健品提醒',
    interactionWarningDetail: '請避免與紅麴保健食品同時大量服用，也不建議與含鋁／鎂制酸劑（胃藥）同時吞服，應間隔至少 2 小時。',
    sideEffects: '若出現不明原因的肌肉痠痛、無力或茶色尿液，請儘速回診告知醫師。',
    clinicReminder: '膽固醇數值正常後仍需與醫師討論維持劑量，切勿因抽血正常就自行停藥。',
    fdaUrl: 'https://info.fda.gov.tw/',
  },
];

export const OFFICIAL_WEBSITES: OfficialWebsite[] = [
  {
    id: 'hpa',
    name: '衛生福利部國民健康署',
    domain: 'hpa.gov.tw',
    url: 'https://www.hpa.gov.tw/',
    icon: 'account_balance',
  },
  {
    id: 'fda',
    name: '食藥署・食藥闢謠專區',
    domain: 'fda.gov.tw',
    url: 'https://www.fda.gov.tw/',
    icon: 'medication_liquid',
  },
  {
    id: 'health99',
    name: '健康九九+ 衛教資源網',
    domain: 'health99.hpa.gov.tw',
    url: 'https://health99.hpa.gov.tw/',
    icon: 'menu_book',
  },
  {
    id: 'tfc',
    name: '台灣事實查核中心',
    domain: 'tfc-taiwan.org.tw',
    url: 'https://tfc-taiwan.org.tw/',
    icon: 'fact_check',
  },
];

export const VERIFIED_TOPICS: VerifiedTopic[] = [
  {
    id: 'bp-kidney-topic',
    category: 'chronic',
    categoryLabel: '三高與慢性病',
    badgeLabel: '經實證為真',
    title: '高血壓藥物需穩定服用，不可自行停藥',
    body: '許多長輩擔心吃血壓藥會傷腎，其實「血壓長期過高」才是造成腎臟病變的主因。配合醫師規律用藥，才能有效保護腎臟與心血管。',
    sourceLabel: '查看國健署完整衛教',
    sourceUrl: 'https://www.hpa.gov.tw/',
    shareTitle: '早安平安・穩壓護腎最安心',
  },
  {
    id: 'diabetes-diet',
    category: 'chronic',
    categoryLabel: '三高與慢性病',
    badgeLabel: '經實證為真',
    title: '糖尿病飲食重在「總醣量控制」，水果仍可適量吃',
    body: '糖尿病友並非完全不能吃水果，建議每日控制在 2 份拳頭大小以內，並優先選擇芭樂、蘋果、小番茄等低升糖指數水果，分散在兩餐之間享用。',
    sourceLabel: '查看健康九九+衛教手冊',
    sourceUrl: 'https://health99.hpa.gov.tw/',
    shareTitle: '早安順心・聰明吃水果穩血糖',
  },
  {
    id: 'osteoporosis-sun',
    category: 'chronic',
    categoryLabel: '三高與慢性病',
    badgeLabel: '經實證為真',
    title: '骨質疏鬆預防：補鈣外更要「適度日曬與負重運動」',
    body: '光吃鈣片不夠！每天上午 10 點前或下午 2 點後適度曬太陽 10–15 分鐘幫助體內合成維生素 D，搭配快走或太極拳更能幫助鈣質留存在骨頭裡。',
    sourceLabel: '查看國健署骨鬆防治指引',
    sourceUrl: 'https://www.hpa.gov.tw/',
    shareTitle: '早安好心情・曬太陽存骨本',
  },
  {
    id: 'cancer-alkaline',
    category: 'cancer',
    categoryLabel: '防癌迷思',
    badgeLabel: '經實證闢謠',
    title: '喝鹼性水、檸檬水無法改變體質或殺死癌細胞',
    body: '人體血液的酸鹼值會嚴格維持在 pH 7.35–7.45，不會因為食物或飲水酸鹼度而大幅改變。均衡飲食、定期四癌篩檢與戒菸酒才是實證防癌之道。',
    sourceLabel: '查看台灣事實查核中心報告',
    sourceUrl: 'https://tfc-taiwan.org.tw/',
    shareTitle: '早安健康・定期篩檢保平安',
  },
  {
    id: 'grapefruit-med',
    category: 'medication',
    categoryLabel: '用藥與飲食',
    badgeLabel: '用藥安全實證',
    title: '吃降血壓、降血脂藥時，應避免食用柚子與葡萄柚',
    body: '葡萄柚與文旦柚含有呋喃香豆素，會抑制肝臟代謝特定藥物的酵素，可能讓血液中藥物濃度過高。服藥期間建議改吃其他當季水果。',
    sourceLabel: '查看食藥署用藥安全宣導',
    sourceUrl: 'https://www.fda.gov.tw/',
    shareTitle: '早安叮嚀・吃藥避開柚子更安全',
  },
];

export const SHARE_SCRIPTS = [
  {
    label: '「謝謝關心！我查到官方補充說明，一起看看喔」',
    body: '謝謝您的關心！我剛剛查到國健署有補充說明，一起看看更安心喔！',
  },
  {
    label: '「蘋果早晚吃營養都一樣！記得多喝溫開水」',
    body: '蘋果早晚吃營養都一樣！記得少量多次喝溫開水，照顧自己也照顧家人。',
  },
  {
    label: '「吃藥配溫開水最安心，定期回診問醫師喔」',
    body: '早安平安！長輩吃慢性病藥記得配溫開水、不隨便停藥，有問題一起回診問醫師最放心。',
  },
];

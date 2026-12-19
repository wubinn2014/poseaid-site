(function () {
  "use strict";

  var STORAGE_KEY = "poseaid_lang";

  var SLIDE_FILES = ["auto", "sit", "couple", "languages", "paywall"];

  var COPY = {
    en: {
      htmlLang: "en",
      brand: "PoseAid",
      navHow: "How it works",
      navFeatures: "Features",
      navPrivacy: "Privacy",
      navFaq: "FAQ",
      navSupport: "Support",
      navCta: "Get App",
      h1Pre: "Look natural in every photo, ",
      h1Em: "effortlessly",
      heroSub: "No more freezing up or wondering what to do with your hands.<br>Pick a pose, follow the live outline, and let your iPhone coach you out loud in 10 languages.",
      ctaSmall: "Download on the",
      ctaBig: "App Store for iPhone",
      ctaScan: "Scan QR Code",
      heroNote: "30 poses free · One-time $0.99 unlock for all 766 poses · No subscription · 100% on-device",
      sticker1: "766 ready poses",
      sticker2: "Live voice coaching",
      sticker3: "10 languages",
      sticker4: "100% on-device",
      stepsH2Pre: "Three steps to ",
      stepsH2Em: "magazine-worthy shots",
      stepsSub: "Whether you're shooting solo on a tripod, taking a couple's photo on vacation, or wrangling the whole family.",
      step1Pill: "Step 1 · Pick",
      step1Title: "Browse 766 curated poses",
      step1Desc: "Filter by standing, sitting, leaning, solo, couple, or group — and find a flattering idea in seconds.",
      step2Pill: "Step 2 · Align",
      step2Title: "Follow the live outline",
      step2Desc: "Match the pose outline right on the camera screen with real-time thirds, headroom, and horizon level guides.",
      step3Pill: "Step 3 · Listen & Snap",
      step3Title: "Hear live voice coaching",
      step3Desc: "Your iPhone speaks gentle cues out loud — “step back a little”, “raise your left arm” — so everyone nails the shot.",
      featH2Pre: "Built for the moment ",
      featH2Em: "before the shutter",
      featSub: "No editing guesswork afterwards. Everything you need to direct yourself — or whoever is holding your phone.",
      f1Tag: "Pose Library",
      f1Title: "766 Reference Poses",
      f1Desc: "Organized by body position, outfit, props, and number of people.",
      f2Tag: "Live Guides",
      f2Title: "Outline & Framing",
      f2Desc: "Thirds grid, headroom balance, and horizon level baked in.",
      f3Tag: "Voice Coach",
      f3Title: "10 Spoken Languages",
      f3Desc: "Switch effortlessly between English, 中文, Français, Español, 日本語, 한국어 & more.",
      f4Tag: "No Subscription",
      f4Title: "$0.99 One-Time",
      f4Desc: "Try 30 poses free, unlock all 766 forever with Family Sharing.",
      principleLabel: "Why we built PoseAid",
      principleText: "Most photo-pose apps lock basic ideas behind a $9.99/week subscription or ask you to upload photos to a server. PoseAid keeps it simple, honest, and completely private — real-time coaching right on your iPhone for a single $0.99 unlock.",
      privH2Pre: "Your photos stay ",
      privH2Em: "yours alone",
      privSub: "No accounts, no cloud uploads, no analytics trackers — ever.",
      p1Title: "100% on-device processing",
      p1Desc: "Pose matching, live outlines, framing cues, and voice coaching run strictly on your iPhone. Zero photos leave your device. Read our <a class=\"pa-inline-link\" href=\"privacy.html\">Privacy Policy</a>.",
      p2Title: "One-time $0.99 unlock, no subscriptions",
      p2Desc: "Start free with 30 poses across every category. Love it? Unlock all 766 poses (plus future additions) forever with a single non-consumable purchase — Family Sharing included.",
      walkH2Pre: "Take a quick ",
      walkH2Em: "look inside",
      walkSub: "Click the side screens or dots to preview every key moment in PoseAid.",
      slides: [
        { title: "Smart Pose Camera", desc: "Pick a pose and line up with the real-time on-screen outline." },
        { title: "Sitting & Candid Shots", desc: "Filter by standing, sitting, outfit, or props in one tap." },
        { title: "Couple & Group Poses", desc: "Coordinate two or more people with clear side-by-side outlines." },
        { title: "10 Spoken Languages", desc: "Switch voice coaching and UI instantly inside the app." },
        { title: "One-Time Unlock", desc: "30 poses free. Unlock all 766 forever for $0.99 — no subscription." }
      ],
      qrH2Pre: "Ready for your ",
      qrH2Em: "best photo yet?",
      qrSub: "Scan with your iPhone camera or tap below to open PoseAid on the App Store.",
      n1Text: "“I always froze when my partner took vacation photos. Now the phone literally talks me into the pose.”",
      n1Tag: "Solo & Travel",
      n2Text: "“Having the outline right on the camera screen makes couple shots ten times faster and way less awkward.”",
      n2Tag: "Couple Shots",
      n3Text: "“10 spoken languages — including English, Chinese, Japanese, Korean, French, and Spanish.”",
      n3Tag: "Multilingual Voice",
      n4Text: "“Finally a camera helper with zero subscriptions, zero sign-ups, and zero tracking.”",
      n4Tag: "$0.99 One-Time",
      qrHint: "Point your iPhone camera to install",
      qrBtn: "Open App Store",
      faqH2Pre: "Questions? ",
      faqH2Em: "We've got answers.",
      faqSub: "Everything you need to know about PoseAid, unlocking, and privacy.",
      fq0: "How do I unlock all poses?",
      fa0: "30 poses are free. Tap any pose with a lock icon, or the unlock button in Settings (the gear icon), then tap Unlock All. It is a one-time $0.99 purchase — no subscription.",
      fq1: "I bought the unlock, but poses are locked on my new iPhone.",
      fa1: "Open the paywall and tap Restore Purchases. Make sure you are signed in with the same Apple Account used to buy. With Family Sharing on, family members can use the unlock too.",
      fq2: "How do I request a refund?",
      fa2: "Purchases are handled by Apple. You can request a refund anytime at <a class=\"pa-inline-link\" href=\"https://reportaproblem.apple.com\" target=\"_blank\" rel=\"noreferrer\">reportaproblem.apple.com</a>.",
      fq3: "The camera shows a black screen or photos aren't saved.",
      fa3: "Go to Settings › Privacy & Security › Camera and enable PoseAid. To save shots, check Settings › Privacy & Security › Photos › PoseAid and allow adding photos.",
      fq4: "Can I switch languages or turn off voice tips?",
      fa4: "Yes. Tap the gear icon inside the app: the globe switches among 10 languages, and the speaker toggles voice coaching on or off.",
      fq5: "Does PoseAid upload my photos?",
      fa5: "No. Everything runs locally on your iPhone with zero data collection. See our full <a class=\"pa-inline-link\" href=\"privacy.html\">Privacy Policy</a>.",
      supportTitle: "Need help or have a pose request?",
      supportDesc: "Questions, bugs, or feedback? We usually reply within 2 business days.",
      footerTag: "Your pocket photo pose & composition coach for iPhone.",
      footerDownload: "Download",
      footerQr: "QR Code",
      footerSupportCol: "Support",
      footerFaq: "FAQ",
      footerContact: "Contact Support",
      footerLegal: "Legal",
      footerPrivacy: "Privacy Policy",
      footerRefund: "Apple Refunds"
    },
    es: {
      htmlLang: "es",
      brand: "PoseAid",
      navHow: "Cómo funciona",
      navFeatures: "Funciones",
      navPrivacy: "Privacidad",
      navFaq: "Preguntas",
      navSupport: "Soporte",
      navCta: "Descargar",
      h1Pre: "Sal natural en cada foto, ",
      h1Em: "sin esfuerzo",
      heroSub: "No más quedarte congelado ni preguntarte qué hacer con las manos.<br>Elige una pose, sigue la silueta en vivo y deja que tu iPhone te guíe en voz alta en 10 idiomas.",
      ctaSmall: "Descárgalo en el",
      ctaBig: "App Store para iPhone",
      ctaScan: "Escanear código QR",
      heroNote: "30 poses gratis · Desbloqueo único de $0.99 para las 766 poses · Sin suscripción · 100% en tu dispositivo",
      sticker1: "766 poses listas",
      sticker2: "Guía por voz en vivo",
      sticker3: "10 idiomas",
      sticker4: "100% en tu iPhone",
      stepsH2Pre: "Tres pasos para lograr ",
      stepsH2Em: "fotos de revista",
      stepsSub: "Ya sea que dispares solo con trípode, en pareja durante un viaje o con toda la familia.",
      step1Pill: "Paso 1 · Elige",
      step1Title: "Explora 766 poses curadas",
      step1Desc: "Filtra por de pie, sentado, apoyado, solo, pareja o grupo, y encuentra una idea favorecedora en segundos.",
      step2Pill: "Paso 2 · Alinea",
      step2Title: "Sigue la silueta en vivo",
      step2Desc: "Encaja tu postura con la silueta en pantalla junto con guías de tercios, aire superior y nivel del horizonte.",
      step3Pill: "Paso 3 · Escucha y dispara",
      step3Title: "Recibe guía por voz en vivo",
      step3Desc: "Tu iPhone te da indicaciones suaves en voz alta — «da un paso atrás», «sube el brazo izquierdo» — para clavar cada toma.",
      featH2Pre: "Hecho para el instante ",
      featH2Em: "antes del disparo",
      featSub: "Sin adivinar al editar después. Todo lo necesario para dirigirte solo o guiar a quien sostiene tu teléfono.",
      f1Tag: "Biblioteca",
      f1Title: "766 Poses de Referencia",
      f1Desc: "Organizadas por postura, ropa, accesorios y número de personas.",
      f2Tag: "Guías en vivo",
      f2Title: "Silueta y Encuadre",
      f2Desc: "Regla de tercios, espacio superior y nivel horizontal integrados.",
      f3Tag: "Coach de voz",
      f3Title: "10 Idiomas Hablados",
      f3Desc: "Cambia fácilmente entre English, 中文, Français, Español, 日本語, 한국어 y más.",
      f4Tag: "Sin suscripción",
      f4Title: "$0.99 pago único",
      f4Desc: "Prueba 30 poses gratis y desbloquea las 766 para siempre con En Familia.",
      principleLabel: "Por qué creamos PoseAid",
      principleText: "La mayoría de apps de poses esconden ideas básicas tras una suscripción de $9.99/semana o te piden subir fotos a un servidor. PoseAid lo mantiene simple, honesto y totalmente privado: guía en tiempo real en tu iPhone por un solo pago de $0.99.",
      privH2Pre: "Tus fotos siguen siendo ",
      privH2Em: "solo tuyas",
      privSub: "Sin cuentas, sin subidas a la nube y sin rastreadores — nunca.",
      p1Title: "Procesamiento 100% local",
      p1Desc: "El ajuste de poses, las siluetas, el encuadre y la guía por voz ocurren exclusivamente en tu iPhone. Ninguna foto sale de tu dispositivo. Lee nuestra <a class=\"pa-inline-link\" href=\"privacy.html\">Política de privacidad</a>.",
      p2Title: "Pago único de $0.99, sin suscripciones",
      p2Desc: "Empieza gratis con 30 poses en todas las categorías. ¿Te gusta? Desbloquea las 766 poses (y futuras incorporaciones) para siempre con una sola compra, compatible con En Familia.",
      walkH2Pre: "Echa un vistazo ",
      walkH2Em: "por dentro",
      walkSub: "Haz clic en las pantallas laterales o en los puntos para explorar PoseAid.",
      slides: [
        { title: "Cámara de poses inteligente", desc: "Elige una pose y alinéate con la silueta en tiempo real." },
        { title: "Poses sentadas y naturales", desc: "Filtra por de pie, sentado, ropa o accesorios con un toque." },
        { title: "Parejas y grupos", desc: "Coordina a dos o más personas con siluetas claras lado a lado." },
        { title: "10 idiomas de voz", desc: "Cambia la voz y la interfaz al instante dentro de la app." },
        { title: "Desbloqueo único", desc: "30 poses gratis. Desbloquea las 766 para siempre por $0.99 — sin suscripción." }
      ],
      qrH2Pre: "¿Listo para tu ",
      qrH2Em: "mejor foto hasta ahora?",
      qrSub: "Escanea con la cámara de tu iPhone o toca abajo para abrir PoseAid en el App Store.",
      n1Text: "«Siempre me quedaba rígida cuando mi pareja tomaba fotos de viaje. Ahora el teléfono me guía paso a paso por voz.»",
      n1Tag: "Solo y viajes",
      n2Text: "«Tener la silueta directamente en la cámara hace que las fotos en pareja sean diez veces más rápidas y naturales.»",
      n2Tag: "Fotos en pareja",
      n3Text: "«10 idiomas hablados — incluyendo español, inglés, chino, japonés, coreano y francés.»",
      n3Tag: "Voz multilingüe",
      n4Text: "«Por fin una app de cámara sin suscripciones, sin registro y sin rastreo.»",
      n4Tag: "$0.99 pago único",
      qrHint: "Apunta con la cámara de tu iPhone para instalar",
      qrBtn: "Abrir App Store",
      faqH2Pre: "¿Preguntas? ",
      faqH2Em: "Aquí tienes respuestas.",
      faqSub: "Todo lo que necesitas saber sobre PoseAid, el desbloqueo y tu privacidad.",
      fq0: "¿Cómo desbloqueo todas las poses?",
      fa0: "30 poses son gratis. Toca cualquier pose con candado o el botón de desbloqueo en Ajustes (icono de engranaje) y pulsa Desbloquear todo. Es un pago único de $0.99, sin suscripción.",
      fq1: "Compré el desbloqueo, pero las poses salen bloqueadas en mi nuevo iPhone.",
      fa1: "Abre la pantalla de compra y toca Restaurar compras. Asegúrate de usar la misma cuenta de Apple con la que compraste. Con En Familia activo, tus familiares también pueden usarlo.",
      fq2: "¿Cómo solicito un reembolso?",
      fa2: "Apple gestiona todas las compras. Puedes pedir un reembolso en cualquier momento en <a class=\"pa-inline-link\" href=\"https://reportaproblem.apple.com\" target=\"_blank\" rel=\"noreferrer\">reportaproblem.apple.com</a>.",
      fq3: "La cámara se ve negra o no se guardan las fotos.",
      fa3: "Ve a Ajustes › Privacidad y seguridad › Cámara y activa PoseAid. Para guardar fotos, revisa Ajustes › Privacidad y seguridad › Fotos › PoseAid y permite añadir fotos.",
      fq4: "¿Puedo cambiar el idioma o desactivar la voz?",
      fa4: "Sí. Toca el engranaje dentro de la app: el globo cambia entre los 10 idiomas y el altavoz activa o desactiva la guía por voz.",
      fq5: "¿PoseAid sube mis fotos a internet?",
      fa5: "No. Todo se procesa localmente en tu iPhone sin recopilar datos. Consulta nuestra <a class=\"pa-inline-link\" href=\"privacy.html\">Política de privacidad</a>.",
      supportTitle: "¿Necesitas ayuda o quieres pedir una pose?",
      supportDesc: "¿Dudas, errores o sugerencias? Solemos responder en un plazo de 2 días laborables.",
      footerTag: "Tu coach de poses y composición de bolsillo para iPhone.",
      footerDownload: "Descargar",
      footerQr: "Código QR",
      footerSupportCol: "Soporte",
      footerFaq: "Preguntas frecuentes",
      footerContact: "Contactar soporte",
      footerLegal: "Legal",
      footerPrivacy: "Política de privacidad",
      footerRefund: "Reembolsos de Apple"
    },
    "zh-Hans": {
      htmlLang: "zh-CN",
      brand: "PoseAid",
      navHow: "怎么用",
      navFeatures: "核心功能",
      navPrivacy: "隐私与定价",
      navFaq: "常见问题",
      navSupport: "支持",
      navCta: "下载 App",
      h1Pre: "每一张照片，都拍得",
      h1Em: "自然又出片",
      heroSub: "不再面对镜头发呆，不再纠结手往哪放。<br>选好姿势，跟着实时轮廓线摆位，10 国语言语音现场指导。",
      ctaSmall: "前往下载",
      ctaBig: "App Store · iPhone 版",
      ctaScan: "扫码安装",
      heroNote: "30 个姿势免费 · 一次买断解锁全部 766 个姿势 · 无订阅 · 全程本地运行",
      sticker1: "766 个参考姿势",
      sticker2: "实时语音指导",
      sticker3: "10 国语言",
      sticker4: "100% 本地运行",
      stepsH2Pre: "三步拍出",
      stepsH2Em: "杂志感大片",
      stepsSub: "无论是架三脚架自拍、情侣出游打卡，还是拍全家福，都不用再靠猜。",
      step1Pill: "第 1 步 · 选姿势",
      step1Title: "766 个精选姿势库",
      step1Desc: "按站姿、坐姿、靠墙、单人、情侣、多人快速筛选，几秒找到适合当下的好动作。",
      step2Pill: "第 2 步 · 对轮廓",
      step2Title: "跟着实时轮廓摆位",
      step2Desc: "取景框直接叠加动作轮廓，搭配三分线、头顶留白与水平仪实时构图提示。",
      step3Pill: "第 3 步 · 听语音",
      step3Title: "外放语音实时教练",
      step3Desc: "“再往后退一点”“左手再抬高一点”——把手机递给对象或朋友，也能稳稳出片。",
      featH2Pre: "专为按下快门的",
      featH2Em: "那一刻而设计",
      featSub: "不用事后硬修图。自己摆、或者指挥拿手机的那个人，一眼就会。",
      f1Tag: "姿势库",
      f1Title: "766 个参考姿势",
      f1Desc: "按体态、穿搭、道具和人数分类，旅游拍照随时翻。",
      f2Tag: "实时辅助",
      f2Title: "轮廓与构图线",
      f2Desc: "内置三分线、头顶留白与水平提示，画面稳稳居中。",
      f3Tag: "语音教练",
      f3Title: "10 种播报语言",
      f3Desc: "中、英、法、西、日、韩等 10 国语言随时切换。",
      f4Tag: "拒绝订阅",
      f4Title: "一次买断无套路",
      f4Desc: "30 个免费体验，约 $0.99 永久解锁全部姿势，支持家人共享。",
      principleLabel: "为什么做 PoseAid",
      principleText: "市面上很多拍照指导 App 动辄每周 $9.99 订阅，还要上传照片到服务器。PoseAid 只做纯粹、好用、完全私密的本地拍照教练，一次买断，没有后续套路。",
      privH2Pre: "你的照片，",
      privH2Em: "只属于你",
      privSub: "不用注册账号，不上传云端，零数据分析追踪。",
      p1Title: "100% 端侧本地处理",
      p1Desc: "姿势匹配、实时轮廓、构图提示和语音指导全部在 iPhone 本地完成，没有任何照片会离开你的设备。详见<a class=\"pa-inline-link\" href=\"privacy.html#zh\">隐私政策</a>。",
      p2Title: "一次买断，永久使用无订阅",
      p2Desc: "所有分类共提供 30 个免费姿势。喜欢的话，一次非消耗型内购即可永久解锁全部 766 个姿势（含后续新增），并支持家人共享。",
      walkH2Pre: "先看看",
      walkH2Em: "应用内画面",
      walkSub: "点击左右预览图或下方圆点，切换查看 PoseAid 的核心界面。",
      slides: [
        { title: "智能姿势相机", desc: "挑选参考姿势，在取景框内跟着轮廓直接对齐。" },
        { title: "坐姿与自然抓拍", desc: "按站姿、坐姿、穿搭或道具一键筛选。" },
        { title: "情侣与多人合照", desc: "双人及家庭轮廓清晰指引，站位配合更轻松。" },
        { title: "10 国语言语音", desc: "应用内直接切换界面与播报语言，无需改系统设置。" },
        { title: "一次买断解锁", desc: "30 个姿势免费，约 $0.99 永久解锁全部 766 个，无订阅。" }
      ],
      qrH2Pre: "准备好拍出",
      qrH2Em: "最棒的一张了吗？",
      qrSub: "用 iPhone 相机扫码，或直接点击下方按钮前往 App Store 下载。",
      n1Text: "“以前旅游让对象拍照总是尴尬僵硬，现在手机直接语音告诉我怎么摆，轻松太多。”",
      n1Tag: "单人出游",
      n2Text: "“屏幕上有轮廓线对照，情侣合照快了十倍，再也不用反复重拍。”",
      n2Tag: "情侣合照",
      n3Text: "“内置 10 种播报语言，中、英、日、韩、法、西随时切换。”",
      n3Tag: "多语言语音",
      n4Text: "“终于有个不逼你按周订阅、不登录、不追踪隐私的拍照小工具。”",
      n4Tag: "一次买断",
      qrHint: "使用 iPhone 相机扫码安装",
      qrBtn: "前往 App Store",
      faqH2Pre: "常见问题，",
      faqH2Em: "一次说清",
      faqSub: "关于解锁、换机恢复购买、权限与隐私的常见疑问。",
      fq0: "怎么解锁全部姿势？",
      fa0: "30 个姿势免费。点任意带锁的姿势，或设置（齿轮图标）里的解锁按钮，再点「解锁全部」。一次购买（约 $0.99），不是订阅。",
      fq1: "换了新手机，已购买的姿势又被锁了？",
      fa1: "打开付费页面，点「恢复购买」。请确认登录的是当初购买时的 Apple 账户。开启家人共享后，家庭成员也可以使用。",
      fq2: "怎么申请退款？",
      fa2: "购买由 Apple 统一处理，请在 <a class=\"pa-inline-link\" href=\"https://reportaproblem.apple.com\" target=\"_blank\" rel=\"noreferrer\">reportaproblem.apple.com</a> 申请退款。",
      fq3: "相机黑屏或照片没有保存怎么办？",
      fa3: "前往「设置 › 隐私与安全性 › 相机」打开 PoseAid；保存照片请检查「设置 › 隐私与安全性 › 照片 › PoseAid」允许添加照片。",
      fq4: "能换语言或关掉语音提示吗？",
      fa4: "可以。点 App 内的齿轮图标：地球图标可在 10 种语言间切换，喇叭图标一键开关语音提示。",
      fq5: "PoseAid 会上传我的照片吗？",
      fa5: "不会。所有处理都在你的 iPhone 上本地完成，零数据收集。详见<a class=\"pa-inline-link\" href=\"privacy.html#zh\">隐私政策</a>。",
      supportTitle: "遇到问题或想许愿新姿势？",
      supportDesc: "问题、Bug 或建议，我们通常在 2 个工作日内回复。",
      footerTag: "你的口袋拍照姿势与构图教练（iPhone）。",
      footerDownload: "下载",
      footerQr: "扫码下载",
      footerSupportCol: "支持与帮助",
      footerFaq: "常见问题",
      footerContact: "联系支持",
      footerLegal: "法律条款",
      footerPrivacy: "隐私政策",
      footerRefund: "Apple 退款"
    },
    "zh-Hant": {
      htmlLang: "zh-Hant",
      brand: "PoseAid",
      navHow: "怎麼用",
      navFeatures: "核心功能",
      navPrivacy: "隱私與定價",
      navFaq: "常見問題",
      navSupport: "支援",
      navCta: "下載 App",
      h1Pre: "每一張照片，都拍得",
      h1Em: "自然又出片",
      heroSub: "不再面對鏡頭發呆，不再糾結手往哪放。<br>選好姿勢，跟著即時輪廓線擺位，10 國語言語音現場指導。",
      ctaSmall: "前往下載",
      ctaBig: "App Store · iPhone 版",
      ctaScan: "掃碼安裝",
      heroNote: "30 個姿勢免費 · 一次買斷解鎖全部 766 個姿勢 · 無訂閱 · 全程本機執行",
      sticker1: "766 個參考姿勢",
      sticker2: "即時語音指導",
      sticker3: "10 國語言",
      sticker4: "100% 本機執行",
      stepsH2Pre: "三步拍出",
      stepsH2Em: "雜誌感大片",
      stepsSub: "無論是架腳架自拍、情侶出遊打卡，還是拍全家福，都不用再靠猜。",
      step1Pill: "第 1 步 · 選姿勢",
      step1Title: "766 個精選姿勢庫",
      step1Desc: "按站姿、坐姿、靠牆、單人、情侶、多人快速篩選，幾秒找到適合當下的好動作。",
      step2Pill: "第 2 步 · 對輪廓",
      step2Title: "跟著即時輪廓擺位",
      step2Desc: "取景框直接疊加動作輪廓，搭配三分線、頭頂留白與水平儀即時構圖提示。",
      step3Pill: "第 3 步 · 聽語音",
      step3Title: "外放語音即時教練",
      step3Desc: "「再往後退一點」「左手再抬高一點」——把手機交給另一半或朋友，也能穩穩拍好。",
      featH2Pre: "專為按下快門的",
      featH2Em: "那一刻而設計",
      featSub: "不用事後硬修圖。自己擺、或者指揮拿手機的那個人，一眼就會。",
      f1Tag: "姿勢庫",
      f1Title: "766 個參考姿勢",
      f1Desc: "按體態、穿搭、道具和人數分類，旅遊拍照隨時翻。",
      f2Tag: "即時輔助",
      f2Title: "輪廓與構圖線",
      f2Desc: "內建三分線、頭頂留白與水平提示，畫面穩穩置中。",
      f3Tag: "語音教練",
      f3Title: "10 種播報語言",
      f3Desc: "中、英、法、西、日、韓等 10 國語言隨時切換。",
      f4Tag: "拒絕訂閱",
      f4Title: "一次買斷無套路",
      f4Desc: "30 個免費體驗，約 $0.99 永久解鎖全部姿勢，支援家人共享。",
      principleLabel: "為什麼做 PoseAid",
      principleText: "市面上很多拍照指導 App 動輒每週 $9.99 訂閱，還要上傳照片到伺服器。PoseAid 只做純粹、好用、完全私密的本機拍照教練，一次買斷，沒有後續套路。",
      privH2Pre: "你的照片，",
      privH2Em: "只屬於你",
      privSub: "不用註冊帳號，不上傳雲端，零數據分析追蹤。",
      p1Title: "100% 裝置本機處理",
      p1Desc: "姿勢比對、即時輪廓、構圖提示和語音指導全部在 iPhone 本機完成，沒有任何照片會離開你的裝置。詳見<a class=\"pa-inline-link\" href=\"privacy.html#zh\">隱私政策</a>。",
      p2Title: "一次買斷，永久使用無訂閱",
      p2Desc: "所有分類共提供 30 個免費姿勢。喜歡的話，一次非消耗型內購即可永久解鎖全部 766 個姿勢（含後續新增），並支援家人共享。",
      walkH2Pre: "先看看",
      walkH2Em: "App 內畫面",
      walkSub: "點擊左右預覽圖或下方圓點，切換查看 PoseAid 的核心介面。",
      slides: [
        { title: "智慧姿勢相機", desc: "挑選參考姿勢，在取景框內跟著輪廓直接對齊。" },
        { title: "坐姿與自然抓拍", desc: "按站姿、坐姿、穿搭或道具一鍵篩選。" },
        { title: "情侶與多人合照", desc: "雙人及家庭輪廓清晰指引，站位配合更輕鬆。" },
        { title: "10 國語言語音", desc: "App 內直接切換介面與播報語言，無需改系統設定。" },
        { title: "一次買斷解鎖", desc: "30 個姿勢免費，約 $0.99 永久解鎖全部 766 個，無訂閱。" }
      ],
      qrH2Pre: "準備好拍出",
      qrH2Em: "最棒的一張了嗎？",
      qrSub: "用 iPhone 相機掃碼，或直接點擊下方按鈕前往 App Store 下載。",
      n1Text: "「以前旅遊讓另一半拍照總是尷尬僵硬，現在手機直接語音告訴我怎麼擺，輕鬆太多。」",
      n1Tag: "單人出遊",
      n2Text: "「螢幕上有輪廓線對照，情侶合照快了十倍，再也不用反覆重拍。」",
      n2Tag: "情侶合照",
      n3Text: "「內建 10 種播報語言，中、英、日、韓、法、西隨時切換。」",
      n3Tag: "多語言語音",
      n4Text: "「終於有個不逼你按週訂閱、不登入、不追蹤隱私的拍照小工具。」",
      n4Tag: "一次買斷",
      qrHint: "使用 iPhone 相機掃碼安裝",
      qrBtn: "前往 App Store",
      faqH2Pre: "常見問題，",
      faqH2Em: "一次說清",
      faqSub: "關於解鎖、換機恢復購買、權限與隱私的常見疑問。",
      fq0: "怎麼解鎖全部姿勢？",
      fa0: "30 個姿勢免費。點任意帶鎖的姿勢，或設定（齒輪圖示）裡的解鎖按鈕，再點「解鎖全部」。一次購買（約 $0.99），不是訂閱。",
      fq1: "換了新手機，已購買的姿勢又被鎖了？",
      fa1: "打開付費頁面，點「恢復購買」。請確認登入的是當初購買時的 Apple 帳戶。開啟家人共享後，家庭成員也可以使用。",
      fq2: "怎麼申請退款？",
      fa2: "購買由 Apple 統一處理，請在 <a class=\"pa-inline-link\" href=\"https://reportaproblem.apple.com\" target=\"_blank\" rel=\"noreferrer\">reportaproblem.apple.com</a> 申請退款。",
      fq3: "相機黑屏或照片沒有儲存怎麼辦？",
      fa3: "前往「設定 › 隱私權與安全性 › 相機」開啟 PoseAid；儲存照片請檢查「設定 › 隱私權與安全性 › 照片 › PoseAid」允許加入照片。",
      fq4: "能換語言或關掉語音提示嗎？",
      fa4: "可以。點 App 內的齒輪圖示：地球圖示可在 10 種語言間切換，喇叭圖示一鍵開關語音提示。",
      fq5: "PoseAid 會上傳我的照片嗎？",
      fa5: "不會。所有處理都在你的 iPhone 上本機完成，零數據收集。詳見<a class=\"pa-inline-link\" href=\"privacy.html#zh\">隱私政策</a>。",
      supportTitle: "遇到問題或想許願新姿勢？",
      supportDesc: "問題、Bug 或建議，我們通常在 2 個工作天內回覆。",
      footerTag: "你的口袋拍照姿勢與構圖教練（iPhone）。",
      footerDownload: "下載",
      footerQr: "掃碼下載",
      footerSupportCol: "支援與協助",
      footerFaq: "常見問題",
      footerContact: "聯絡支援",
      footerLegal: "法律條款",
      footerPrivacy: "隱私政策",
      footerRefund: "Apple 退款"
    }
  };

  var state = { lang: "en", slide: 0 };

  function detectInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("lang");
    if (q === "en" || q === "es" || q === "zh-Hans" || q === "zh-Hant") return q;
    if (q === "zh" || window.location.hash === "#zh") return "zh-Hans";
    if (window.location.hash === "#es") return "es";
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "es" || saved === "zh-Hans" || saved === "zh-Hant") return saved;
    } catch (e) {}
    return "en";
  }

  function uiSuffix() {
    return state.lang === "en" || state.lang === "es" ? "en" : "zh";
  }

  function renderCarousel() {
    var t = COPY[state.lang];
    var total = SLIDE_FILES.length;
    var suffix = uiSuffix();
    var prevIdx = (state.slide + total - 1) % total;
    var nextIdx = (state.slide + 1) % total;

    document.getElementById("pa-car-prev-img").src = "assets/ui-" + SLIDE_FILES[prevIdx] + "-" + suffix + ".jpg";
    document.getElementById("pa-car-active-img").src = "assets/ui-" + SLIDE_FILES[state.slide] + "-" + suffix + ".jpg";
    document.getElementById("pa-car-next-img").src = "assets/ui-" + SLIDE_FILES[nextIdx] + "-" + suffix + ".jpg";

    document.getElementById("pa-car-title").textContent = t.slides[state.slide].title;
    document.getElementById("pa-car-desc").textContent = t.slides[state.slide].desc;

    var dots = document.querySelectorAll("#pa-car-dots .pa-dot");
    dots.forEach(function (dot, i) {
      dot.classList.toggle("active", i === state.slide);
    });
  }

  function applyLang(next) {
    state.lang = COPY[next] ? next : "en";
    var t = COPY[state.lang];
    document.documentElement.lang = t.htmlLang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (t[key] !== undefined) el.textContent = t[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (t[key] !== undefined) el.innerHTML = t[key];
    });

    document.querySelectorAll(".pa-lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === state.lang);
    });

    var suffix = uiSuffix();
    document.getElementById("pa-hero-ui").src = "assets/ui-auto-" + suffix + ".jpg";
    document.getElementById("pa-flank-ui").src = "assets/ui-couple-" + suffix + ".jpg";

    renderCarousel();

    try {
      window.localStorage.setItem(STORAGE_KEY, state.lang);
    } catch (e) {}
  }

  function init() {
    var navWrap = document.getElementById("pa-nav-wrap");
    function onScroll() {
      navWrap.classList.toggle("scrolled", window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    document.querySelectorAll(".pa-lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-lang"));
      });
    });

    document.getElementById("pa-car-prev").addEventListener("click", function () {
      state.slide = (state.slide + SLIDE_FILES.length - 1) % SLIDE_FILES.length;
      renderCarousel();
    });

    document.getElementById("pa-car-next").addEventListener("click", function () {
      state.slide = (state.slide + 1) % SLIDE_FILES.length;
      renderCarousel();
    });

    document.querySelectorAll("#pa-car-dots .pa-dot").forEach(function (dot) {
      dot.addEventListener("click", function () {
        state.slide = Number(dot.getAttribute("data-slide")) || 0;
        renderCarousel();
      });
    });

    document.querySelectorAll("#pa-faq-list .pa-faq-item").forEach(function (item) {
      var btn = item.querySelector(".pa-faq-q");
      btn.addEventListener("click", function () {
        var willOpen = !item.classList.contains("open");
        document.querySelectorAll("#pa-faq-list .pa-faq-item").forEach(function (other) {
          other.classList.remove("open");
          other.querySelector(".pa-faq-q").setAttribute("aria-expanded", "false");
        });
        if (willOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });

    applyLang(detectInitialLang());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

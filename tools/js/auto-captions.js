/**
 * VantorKit — Tool #33: Auto Captions & Forced Alignment Suite
 * 100% Client-Side • Privacy-First • Zero Cloud Transmission
 * WebGPU / WebAssembly Speech Alignment • WebCodecs H.264 Burn-In • Pure-JS MP4 Muxer
 */

(function () {
  'use strict';

  /* ==========================================================================
     1. LOCALIZATION DICTIONARIES (EN, AR, FR, IT)
     ========================================================================== */
  const TRANSLATIONS = {
    en: {
      toolTitle: "Auto Captions & Subtitle Studio",
      toolSubtitle: "Generate, style, and burn animated karaoke captions into video with client-side speech recognition & forced alignment. 100% in-browser.",
      privacyPill: "Privacy-First • 100% In-Browser • Zero Video Uploads",
      dropzoneTitle: "Drop your video here, or browse files",
      dropzoneSubtitle: "Supports MP4, MOV, WebM • Up to 500 MB • All processing stays in volatile RAM",
      btnBrowse: "Choose Video File",
      btnTestDemo: "Test Demo Video",
      privacyDropBadge: "🔒 Zero Data Transmission: Video and audio never leave your device",
      videoSpecs: "Video Loaded:",
      noAudioWarning: "⚠️ No audio track detected. You can still manually type or paste a script to sync captions.",
      transcriptTitle: "Script & Alignment Input",
      transcriptDesc: "Paste your raw transcript script below as the absolute source of truth. The AI will align user words without modifying your spelling.",
      transcriptPlaceholder: "Paste your video script or transcript here...\n\nExample:\nWelcome to VantorKit, the ultimate client-side privacy-first web utility suite. Everything runs directly in your browser.",
      langSelectLabel: "Spoken Language:",
      langAuto: "Auto-Detect",
      langEn: "English",
      langAr: "العربية (Arabic)",
      langFr: "Français (French)",
      langIt: "Italiano (Italian)",
      lblModelSelect: "AI Model & Accuracy:",
      modelBase: "Whisper Base (~73 MB • High Accuracy / Verse) [Recommended]",
      modelTiny: "Whisper Tiny (~34 MB • Fast / Lightweight)",
      modelCardTitle: "Multilingual AI Speech Engine",
      modelCardDesc: "Client-side Whisper speech recognition (~73 MB / ~34 MB download). Cached permanently in browser memory for offline use.",
      modelDownloadBtn: "Download AI Model",
      modelCachedBadge: "✓ Offline Ready (Cached in Browser)",
      modelDownloading: "Downloading Model: ",
      tapSyncTitle: "⏱️ Tap to Sync (Live Verse Calibration)",
      tapSyncDesc: "Play video and tap Spacebar (or button below) at the start of each line to record ground-truth timings.",
      btnTapNext: "Tap: Next Verse (Space)",
      btnUndoTap: "Undo Tap (Backspace)",
      btnResetTap: "Reset Taps",
      tapSyncReady: "Ready: Space to Tap",
      tapSyncComplete: "All Verses Synced!",
      btnSyncCaptions: "Align & Generate Captions",
      btnTranscribeRaw: "Transcribe Without Script (Raw ASR)",
      statusStep1: "Step 1/3: Extracting & resampling 16 kHz mono audio...",
      statusStep2: "Step 2/3: Speech recognition & token analysis...",
      statusStep3: "Step 3/3: Dynamic programming forced alignment...",
      studioTitle: "Caption Studio & Live Preview",
      tabStyling: "Styling & Presets",
      tabTimeline: "Timeline & Cues",
      tabExport: "Export & Burn-In",
      lblPreset: "Style Preset:",
      presetPoetic: "Classical Poetic (شعر كلاسيكي سينمائي)",
      presetTiktok: "Viral TikTok Pop (تيك توك بوب)",
      presetNeon: "Cyber Neon (نيون متوهج)",
      presetClean: "Clean Minimal (مينيمال هادئ)",
      presetKaraoke: "Karaoke Highlight",
      presetBounce: "TikTok Pop / Bounce",
      presetYellow: "Yellow Impact (Viral)",
      lblFontFamily: "Font Family:",
      fontInter: "Inter",
      fontMontserrat: "Montserrat",
      fontPoppins: "Poppins",
      fontCairo: "Cairo (Arabic Optimized)",
      fontBebas: "Bebas Neue",
      fontJetBrains: "JetBrains Mono",
      btnUploadFont: "+ Upload Custom Font (.ttf, .otf, .woff2)",
      lblFontSize: "Font Size:",
      lblTextColor: "Text Color:",
      lblHighlightColor: "Active Word Highlight:",
      lblStroke: "Outline / Stroke:",
      lblStrokeWidth: "Stroke Width:",
      lblStrokeColor: "Stroke Color:",
      lblGlowRadius: "Cinematic Glow / Shadow:",
      lblGlowColor: "Glow / Neon Color:",
      lblEnable: "Active",
      lblAnimationSection: "Animation & Motion FX",
      lblAnimationMode: "Animation Mode:",
      animModeNone: "None (Static Display)",
      animModeTypewriter: "Canva Typewriter (كتابة تدريجية + مؤشر)",
      animModePop: "Submagic Word Pop (ارتداد الكلمة النشطة)",
      animModeKaraokeSweep: "CapCut Karaoke Sweep (تدفق لوني انسيابي)",
      animModeSlideUp: "Cinematic Slide-Up (صعود وتلاشٍ ناعم)",
      animModeGlassPill: "Sliding Glass Pill (كبسولة زجاجية انسيابية)",
      animModeExtrusion: "3D Extrusion Shadow (ظل مجسم ثلاثي الأبعاد)",
      lblTypewriterCursor: "Blinking Cursor (|)",
      descTypewriterCursor: "Shows active typing caret",
      lblBounceIntensity: "Kinetic Bounce Intensity:",
      lblWordBounce: "Word Pop / Bounce (1.15x)",
      descWordBounce: "Smooth kinetic scale on active word",
      lblSlideUp: "Slide Up / Fade Entry",
      descSlideUp: "Subtle smooth entry for line transitions",
      lblBgStyle: "Background Box:",
      bgNone: "None",
      bgPill: "Rounded Pill",
      bgRect: "Full Box",
      lblBgOpacity: "Box Opacity:",
      lblPosition: "Vertical Position:",
      lblAspectRatio: "Canvas Ratio & Safe Zones:",
      ratioOriginal: "Original Video Ratio",
      ratio916: "9:16 (TikTok / Reels / Shorts)",
      ratio11: "1:1 (Square Feed)",
      ratio45: "4:5 (Portrait Feed)",
      ratio169: "16:9 (Landscape)",
      safeZoneHint: "Safe margins active: Keeps subtitles clear of TikTok / Instagram UI overlays.",
      timelineHeader: "Subtitle Timeline Cues",
      lblShiftAll: "⚡ Shift All Cues:",
      btnAddCue: "+ Add New Cue",
      btnSplitCue: "Split",
      btnMergeCue: "Merge Next",
      btnDeleteCue: "Delete",
      cueStart: "Start",
      cueEnd: "End",
      lblConfidence: "Alignment Confidence:",
      btnPlayPause: "Play / Pause",
      exportHeader: "Export Options",
      btnExportSrt: "Download SubRip (.SRT)",
      btnExportVtt: "Download WebVTT (.VTT)",
      btnExportAss: "Download SubStation Alpha (.ASS)",
      btnExportAssStyled: "Download Styled FX (.ASS)",
      btnModalInstantAss: "⚡ Instant (.ASS)",
      btnInstantAssDesc: "Instant Styled FX",
      btnBurnMp4: "Burn Captions & Export MP4 Video",
      btnCancelBurn: "Cancel Export",
      btnCancelExport: "Cancel Export",
      burnProgress: "Encoding MP4 Video: ",
      exportCancelled: "Export cancelled cleanly",
      exportModalTitle: "Exporting Captioned Video...",
      exportLiveIndicator: "LIVE ENCODING",
      engineGpuTurbo: "⚡ GPU Turbo MP4",
      engineCompatMode: "Compatibility Mode",
      exportStageDemux: "Reading video container...",
      exportStageAudio: "Preparing audio track...",
      exportStageEncoding: "Encoding",
      exportStageFinalizing: "Finalizing MP4...",
      exportComplete: "Video exported successfully!",
      exportErrorPrefix: "Video export failed: ",
      exportErrUnsupportedBrowser: "This browser does not support WebCodecs or video recording.",
      exportErrEmptyOutput: "Generated video file was empty or invalid.",
      toastDownloaded: "File downloaded successfully!",
      toastDemoLoaded: "Synthetic demo video created and loaded!",
      toastFontLoaded: "Custom font loaded into browser memory!",
      toastAlignmentComplete: "Forced alignment completed successfully!",
      errNoVideo: "Please load or drop a video file first.",
      errNoTranscript: "Please paste a script or use Raw ASR transcription.",
      backLink: "Tools",
      autoSaveReady: "Auto-Saved",
      autoSavedNow: "✓ Saved",
      btnResetProject: "Reset",
      btnTheater: "Theater",
      btnExitTheater: "Exit Theater",
      btnTopExport: "Export MP4",
      btnSafeZones: "Safe Zones",
      btnFullscreen: "Fullscreen",
      tabTextSync: "Text & Sync",
      tabStyleFx: "Style & FX",
      tabColorLogo: "Color & Logo",
      tabExport: "Export",
      presetOrnate: "Royal Ornate Gold Frame",
      presetTypewriter: "Canva Typewriter (+ Caret)",
      lblPositionX: "Horizontal X (or drag on video):",
      bgOrnateGold: "Ornate Gold Frame",
      bgGlassBox: "Frosted Glass Box",
      colorGradingTitle: "Cinema Color Grading",
      btnReset: "Reset",
      colorOriginal: "Original",
      colorDesertGold: "Desert Gold",
      colorMoodyObsidian: "Moody Obsidian",
      colorCrispDaylight: "Crisp Daylight",
      colorVintageFilm: "Vintage Film",
      lblBrightness: "Brightness",
      lblContrast: "Contrast",
      lblSaturation: "Saturation",
      lblWarmth: "Warmth / Temp",
      lblVignette: "Cinema Vignette",
      watermarkTitle: "Channel Logo / Watermark",
      watermarkDesc: "Upload a transparent PNG or SVG logo. Pre-cached as a GPU ImageBitmap and baked cleanly into exported MP4 frames.",
      btnUploadLogo: "+ Upload Logo (PNG / SVG)",
      btnRemoveLogo: "Remove",
      lblLogoPosition: "Logo Corner Position",
      cornerTopRight: "Top-Right",
      cornerTopLeft: "Top-Left",
      cornerBottomRight: "Bottom-Right",
      cornerBottomLeft: "Bottom-Left",
      lblLogoSize: "Logo Size",
      lblLogoOpacity: "Opacity",
      videoExportTitle: "Video Burn-In Export (MP4)",
      lblExportEngineMode: "Encoder Preset:",
      modeTurboGpu: "⚡ Turbo GPU (Fastest — Hardware Realtime)",
      modeStudioQuality: "🎬 Studio Max Quality (High Bitrate)",
      lblExportFps: "Frame Rate:",
      fpsOriginal: "Original FPS",
      fps30Fast: "30 fps (2x Faster on 60fps)",
      lblExportRes: "Resolution:",
      resOriginal: "Original (1080p / 4K)",
      res720Fast: "Fast HD (720p)",
      lblStreamToDisk: "Stream directly to disk (Zero-RAM for 10+ min 4K)",
      shortcutsTitle: "Pro Shortcuts",
      timelineDockTitle: "Timeline",
      btnSplitPlayhead: "Split (S)",
      btnAddCueShort: "Add Cue",
      lblZoom: "Zoom",
      lblSpeed: "Speed",
      lblElapsed: "Elapsed",
      lblEta: "ETA",
      toastLogoLoaded: "Channel logo cached on GPU!",
      toastProjectReset: "Project session reset",
      toastCueSplit: "Cue split at playhead",
      toastCueMerged: "Merged with next cue",
      btnUploadSrt: "📄 Import SRT",
      btnUploadSrtShort: "SRT",
      quickEditTitle: "Quick Edit Active Caption",
      quickEditHint: "Tip: wrap *word* for gold highlight • Ctrl+Enter save",
      btnCancel: "Cancel",
      btnSave: "Save",
      btnPrevCue: "Prev",
      btnNextCue: "Next",
      btnApplyShiftMs: "Apply ms",
      lblShiftFromPlayhead: "From Playhead",
      lblPoetryFormat: "Poetry Verses:",
      poetryTwoLines: "2 Balanced Lines (شطرين)",
      btnFormatPoetry: "Format Verses",
      personalPresetsTitle: "My Saved Presets",
      btnExportJson: "Export",
      btnImportJson: "Import",
      btnSavePreset: "Save Style",
      lblArabicFontBank: "Curated Arabic Font Bank (16 Fonts)",
      lblKeywordColor: "*Keyword* Accent:",
      lblDiacriticsColor: "Tashkeel Color:",
      animModeGoldShimmer: "Gold / Metallic Shimmer Sweep (بريق الذهب)",
      animModeFocusPull: "Cinematic Focus-Pull / Blur-In (ظهور ضبابي)",
      animModeCurtainReveal: "Masked Curtain Reveal (كشف خلف القناع)",
      atmosphereTitle: "Cinema Atmosphere Layer",
      lblCinemaBars: "Anamorphic Cinema Bars (2.35:1)",
      lblGoldDust: "Subtle Floating Gold Dust (Deterministic)",
      cornerTRShort: "TR",
      cornerTLShort: "TL",
      cornerCenterShort: "Ctr",
      cornerBRShort: "BR",
      cornerBLShort: "BL",
      cornerCenter: "Center",
      lblLogoX: "Logo X",
      lblLogoY: "Logo Y",
      lblLogoRotation: "Rotation",
      lblLogoShadow: "Drop Shadow",
      lblLogoShadowColor: "Shadow Color",
      lblLockLogo: "Lock Position",
      lblSnapGuides: "Magnetic Snap",
      toastPresetSaved: "Personal preset saved!",
      toastPresetApplied: "Personal preset applied!",
      toastPresetsImported: "Presets imported!",
      toastPoetryFormatted: "Poetry verses formatted!",
      toastQuickEditSaved: "Caption updated!",
      footerText: "© 2026 VantorKit. Fast, private, and free client-side web utilities. All processing happens locally in your browser."
    },
    ar: {
      toolTitle: "التسميات التوضيحية التلقائية واستوديو الترجمة",
      toolSubtitle: "توليد وتنسيق ودمج التسميات التوضيحية المتحركة (كاريوكي) في الفيديو عبر الذكاء الاصطناعي والمحاذاة القسرية محلياً 100% داخل المتصفح.",
      privacyPill: "الخصوصية أولاً • محلي 100% داخل المتصفح • لا يتم رفع أي فيديو",
      dropzoneTitle: "اسحب وأفلت ملف الفيديو هنا، أو تصفح جهازك",
      dropzoneSubtitle: "يدعم MP4 وMOV وWebM • حتى 500 ميجابايت • تتم المعالجة بالكامل في الذاكرة المؤقتة RAM",
      btnBrowse: "اختيار ملف فيديو",
      btnTestDemo: "تجربة فيديو توضيحي",
      privacyDropBadge: "🔒 خصوصية مطلقة: الفيديو والصوت لا يغادران جهازك نهائياً",
      videoSpecs: "تم تحميل الفيديو:",
      noAudioWarning: "⚠️ لم يتم اكتشاف مسار صوتي. لا يزال بإمكانك كتابة النص لمزامنة التسميات يدوياً.",
      transcriptTitle: "النص الأصلي والمحاذاة القسرية",
      transcriptDesc: "الصق النص المكتوب هنا كمصدر حقيقة مطلق. سيقوم الذكاء الاصطناعي بمحاذاة الكلمات دون المساس بإملائك.",
      transcriptPlaceholder: "الصق نص الفيديو هنا...\n\nمثال:\nمرحباً بكم في فانتوركيت، المنصة الشاملة للأدوات البرمجية الخاصة التي تعمل بالكامل داخل المتصفح وبأعلى درجات الخصوصية.",
      langSelectLabel: "لغة الحديث:",
      langAuto: "اكتشاف تلقائي",
      langEn: "English (الإنجليزية)",
      langAr: "العربية",
      langFr: "Français (الفرنسية)",
      langIt: "Italiano (الإيطالية)",
      lblModelSelect: "نموذج الذكاء الاصطناعي والدقة:",
      modelBase: "Whisper Base (~73 ميجابايت • دقة عالية / للشعر والنصوص المشكولة) [موصى به]",
      modelTiny: "Whisper Tiny (~34 ميجابايت • سريع وخفيف)",
      modelCardTitle: "محرك الذكاء الاصطناعي الصوتي المتعدد اللغات",
      modelCardDesc: "نموذج Whisper يعمل بالكامل داخل المتصفح (~73 / ~34 ميجابايت). يُحفظ دائماً في المتصفح للاستخدام بدون إنترنت.",
      modelDownloadBtn: "تحميل نموذج الذكاء الاصطناعي",
      modelCachedBadge: "✓ جاهز للعمل بدون إنترنت (محفوظ في المتصفح)",
      modelDownloading: "جارٍ تحميل النموذج: ",
      tapSyncTitle: "⏱️ المزامنة بالنقرة (معايرة حية للأبيات)",
      tapSyncDesc: "شغل الفيديو واضغط زر المسافة (Space) أو الزر أدناه عند بداية كل بيت لتسجيل توقيتات دقيقة وفورية.",
      btnTapNext: "نقرة: البيت التالي (Space)",
      btnUndoTap: "تراجع عن النقرة (Backspace)",
      btnResetTap: "إعادة ضبط",
      tapSyncReady: "جاهز: اضغط Space للمزامنة",
      tapSyncComplete: "تمت معايرة جميع الأبيات بنجاح!",
      btnSyncCaptions: "محاذاة وتوليد التسميات التوضيحية",
      btnTranscribeRaw: "تفريغ صوتي مباشر (بدون نص مسبق)",
      statusStep1: "الخطوة 1/3: استخراج الصوت وإعادة تشكيله بتردد 16 كيلوهرتز...",
      statusStep2: "الخطوة 2/3: التعرف على الكلام وتحليل التوقيتات...",
      statusStep3: "الخطوة 3/3: المحاذاة القسرية الديناميكية للكلمات...",
      studioTitle: "استوديو التسميات والمعاينة الحية",
      tabStyling: "المظهر والأنماط",
      tabTimeline: "الشريط الزمني والعبارات",
      tabExport: "التصدير والدمج",
      lblPreset: "النمط الجاهز:",
      presetPoetic: "شعر كلاسيكي سينمائي (Classical Poetic)",
      presetTiktok: "تيك توك بوب (Viral TikTok Pop)",
      presetNeon: "نيون متوهج (Cyber Neon)",
      presetClean: "مينيمال هادئ (Clean Minimal)",
      presetKaraoke: "تمييز كاريوكي (كلمة بكلمة)",
      presetBounce: "قفز تيك توك التفاعلي",
      presetYellow: "أصفر بارز (الأكثر انتشاراً)",
      lblFontFamily: "نوع الخط:",
      fontInter: "Inter",
      fontMontserrat: "Montserrat",
      fontPoppins: "Poppins",
      fontCairo: "Cairo (خط كايرو العربي)",
      fontBebas: "Bebas Neue",
      fontJetBrains: "JetBrains Mono",
      btnUploadFont: "+ رفع خط مخصص (.ttf, .otf, .woff2)",
      lblFontSize: "حجم الخط:",
      lblTextColor: "لون النص الأساسي:",
      lblHighlightColor: "لون تمييز الكلمة النشطة:",
      lblStroke: "الحدود الخارجية (Outline):",
      lblStrokeWidth: "عرض الحدود (Stroke):",
      lblStrokeColor: "لون الحدود:",
      lblGlowRadius: "التوهج السينمائي / الظل:",
      lblGlowColor: "لون التوهج والنيون:",
      lblEnable: "مفعل",
      lblAnimationSection: "الحركة والمؤثرات البصرية",
      lblAnimationMode: "نمط الحركة والتأثير:",
      animModeNone: "بدون (عرض ثابت)",
      animModeTypewriter: "كتابة كانفا التدريجية + مؤشر (Canva Typewriter)",
      animModePop: "ارتداد الكلمة النشطة (Submagic Word Pop)",
      animModeKaraokeSweep: "تدفق كاريوكي كاب كات الانسيابي (CapCut Karaoke)",
      animModeSlideUp: "صعود سينمائي وتلاشٍ ناعم (Cinematic Slide-Up)",
      animModeGlassPill: "كبسولة زجاجية انسيابية (Sliding Glass Pill)",
      animModeExtrusion: "ظل مجسم ثلاثي الأبعاد (3D Extrusion Shadow)",
      lblTypewriterCursor: "مؤشر الكتابة الخفاق (|)",
      descTypewriterCursor: "إظهار مؤشر الكتابة النشط أثناء الظهور",
      lblBounceIntensity: "شدة ارتداد الكلمة:",
      lblWordBounce: "قفز الكلمة الحركي (1.15x)",
      descWordBounce: "حركة بوب سلسة للكلمة المنطوقة",
      lblSlideUp: "دخول انسيابي صاعد (Fade & Slide)",
      descSlideUp: "حركة ناعمة للسطور الجديدة",
      lblBgStyle: "خلفية النص:",
      bgNone: "بدون خلفية",
      bgPill: "كبسولة دائرية (Pill)",
      bgRect: "صندوق كامل",
      lblBgOpacity: "شفافية الخلفية:",
      lblPosition: "الموقع الرأسي:",
      lblAspectRatio: "أبعاد الشاشة والمناطق الآمنة:",
      ratioOriginal: "الأبعاد الأصلية للفيديو",
      ratio916: "9:16 (تيك توك / ريلز / شورتس)",
      ratio11: "1:1 (مربع)",
      ratio45: "4:5 (منشورات طولية)",
      ratio169: "16:9 (عريض / يوتيوب)",
      safeZoneHint: "المناطق الآمنة مفعلة: تضمن بقاء الترجمة بعيدة عن واجهات تيك توك وإنستغرام.",
      timelineHeader: "عبارات الشريط الزمني",
      lblShiftAll: "⚡ إزاحة كل التوقيتات:",
      btnAddCue: "+ إضافة عبارة جديدة",
      btnSplitCue: "تقسيم",
      btnMergeCue: "دمج مع التالية",
      btnDeleteCue: "حذف",
      cueStart: "البداية",
      cueEnd: "النهاية",
      lblConfidence: "دقة المحاذاة:",
      btnPlayPause: "تشغيل / إيقاف مؤقت",
      exportHeader: "خيارات التصدير",
      btnExportSrt: "تنزيل ملف SubRip (.SRT)",
      btnExportVtt: "تنزيل ملف WebVTT (.VTT)",
      btnExportAss: "تنزيل ملف الترجمة (.ASS)",
      btnExportAssStyled: "تنزيل ملف المؤثرات الفوري (.ASS)",
      btnModalInstantAss: "⚡ تحميل ملف المؤثرات الفوري (.ASS)",
      btnInstantAssDesc: "مؤثرات بصرية فورية",
      btnBurnMp4: "دمج التسميات وتصدير فيديو MP4",
      btnCancelBurn: "إلغاء التصدير",
      btnCancelExport: "إلغاء التصدير",
      burnProgress: "جارٍ تشفير فيديو MP4: ",
      exportCancelled: "تم إلغاء التصدير بنجاح",
      exportModalTitle: "جارٍ تصدير الفيديو مع الترجمة...",
      exportLiveIndicator: "تشفير مباشر",
      engineGpuTurbo: "⚡ تشفير GPU سريع MP4",
      engineCompatMode: "وضع التوافق",
      exportStageDemux: "جارٍ قراءة ملف الفيديو...",
      exportStageAudio: "جارٍ تجهيز المسار الصوتي...",
      exportStageEncoding: "جارٍ التشفير",
      exportStageFinalizing: "جارٍ إنهاء ملف MP4...",
      exportComplete: "تم تصدير الفيديو بنجاح!",
      exportErrorPrefix: "فشل تصدير الفيديو: ",
      exportErrUnsupportedBrowser: "هذا المتصفح لا يدعم تشفير WebCodecs أو تسجيل الفيديو.",
      exportErrEmptyOutput: "ملف الفيديو الناتج فارغ أو غير صالح.",
      toastDownloaded: "تم تنزيل الملف بنجاح!",
      toastDemoLoaded: "تم إنشاء وتحميل فيديو توضيحي بنجاح!",
      toastFontLoaded: "تم تثبيت الخط المخصص في المتصفح!",
      toastAlignmentComplete: "اكتملت المحاذاة القسرية بنجاح!",
      errNoVideo: "يرجى تحميل ملف فيديو أولاً.",
      errNoTranscript: "يرجى لصق النص المكتوب أو اختيار التفريغ المباشر.",
      backLink: "الأدوات",
      autoSaveReady: "حفظ تلقائي",
      autoSavedNow: "✓ تم الحفظ",
      btnResetProject: "إعادة ضبط",
      btnTheater: "وضع المسرح",
      btnExitTheater: "إنهاء المسرح",
      btnTopExport: "تصدير MP4",
      btnSafeZones: "المناطق الآمنة",
      btnFullscreen: "ملء الشاشة",
      tabTextSync: "النص والمزامنة",
      tabStyleFx: "التنسيق والمؤثرات",
      tabColorLogo: "الألوان والشعار",
      tabExport: "التصدير",
      presetOrnate: "إطار ذهبي مزخرف ملكي",
      presetTypewriter: "كتابة تدريجية + مؤشر (Canva)",
      lblPositionX: "الموقع الأفقي X (أو اسحب على الفيديو):",
      bgOrnateGold: "إطار ذهبي مزخرف",
      bgGlassBox: "صندوق زجاجي ضبابي",
      colorGradingTitle: "تلوين سينمائي (Color Grading)",
      btnReset: "إعادة ضبط",
      colorOriginal: "أصلي",
      colorDesertGold: "ذهب الصحراء",
      colorMoodyObsidian: "أوبسيديان داكن",
      colorCrispDaylight: "ضوء نهاري نقي",
      colorVintageFilm: "فيلم كلاسيكي",
      lblBrightness: "السطوع",
      lblContrast: "التباين",
      lblSaturation: "التشبع اللوني",
      lblWarmth: "الدفء / الحرارة",
      lblVignette: "تظليل الحواف (Vignette)",
      watermarkTitle: "شعار القناة / العلامة المائية",
      watermarkDesc: "ارفع شعار PNG أو SVG شفاف. يُحفظ في الذاكرة الرسومية ويُدمج بدقة عالية في فيديو MP4.",
      btnUploadLogo: "+ رفع شعار (PNG / SVG)",
      btnRemoveLogo: "إزالة",
      lblLogoPosition: "موقع الشعار",
      cornerTopRight: "أعلى اليمين",
      cornerTopLeft: "أعلى اليسار",
      cornerBottomRight: "أسفل اليمين",
      cornerBottomLeft: "أسفل اليسار",
      lblLogoSize: "حجم الشعار",
      lblLogoOpacity: "الشفافية",
      videoExportTitle: "تصدير الفيديو المدمج (MP4)",
      lblExportEngineMode: "نمط التشفير:",
      modeTurboGpu: "⚡ تشفير GPU سريع (الأسرع)",
      modeStudioQuality: "🎬 جودة الاستوديو القصوى",
      lblExportFps: "معدل الإطارات:",
      fpsOriginal: "المعدل الأصلي (FPS)",
      fps30Fast: "30 إطار/ث (أسرع بمرتين لـ 60fps)",
      lblExportRes: "الدقة:",
      resOriginal: "الدقة الأصلية (1080p / 4K)",
      res720Fast: "HD سريع (720p)",
      lblStreamToDisk: "حفظ مباشر إلى القرص (بدون استهلاك RAM)",
      shortcutsTitle: "اختصارات المحترفين",
      timelineDockTitle: "الشريط الزمني",
      btnSplitPlayhead: "تقسيم (S)",
      btnAddCueShort: "إضافة عبارة",
      lblZoom: "تكبير",
      lblSpeed: "السرعة",
      lblElapsed: "المنقضي",
      lblEta: "المتبقي",
      toastLogoLoaded: "تم تحميل شعار القناة بنجاح!",
      toastProjectReset: "تمت إعادة ضبط المشروع",
      toastCueSplit: "تم تقسيم العبارة عند المؤشر",
      toastCueMerged: "تم الدمج مع العبارة التالية",
      btnUploadSrt: "📄 استيراد SRT",
      btnUploadSrtShort: "SRT",
      quickEditTitle: "تعديل سريع للعبارة الحالية",
      quickEditHint: "ضع *كلمة* لتمييزها بالذهبي • Ctrl+Enter للحفظ",
      btnCancel: "إلغاء",
      btnSave: "حفظ",
      btnPrevCue: "السابق",
      btnNextCue: "التالي",
      btnApplyShiftMs: "تطبيق ms",
      lblShiftFromPlayhead: "من المؤشر فصاعداً",
      lblPoetryFormat: "تنسيق الأبيات الشعرية:",
      poetryTwoLines: "شطرين متوازنين (سطران)",
      btnFormatPoetry: "تنسيق الأبيات",
      personalPresetsTitle: "قوالبي المحفوظة",
      btnExportJson: "تصدير",
      btnImportJson: "استيراد",
      btnSavePreset: "حفظ القالب",
      lblArabicFontBank: "مكتبة الخطوط العربية المختارة (16 خطاً)",
      lblKeywordColor: "تمييز *الكلمة*:",
      lblDiacriticsColor: "لون التشكيل:",
      animModeGoldShimmer: "بريق الذهب المتحرك (Metallic Shimmer)",
      animModeFocusPull: "ظهور ضبابي سينمائي (Focus-Pull)",
      animModeCurtainReveal: "كشف خلف القناع (Curtain Reveal)",
      atmosphereTitle: "طبقة الأجواء السينمائية",
      lblCinemaBars: "أشرطة سينمائية أنامورفيك (2.35:1)",
      lblGoldDust: "غبار ذهبي عائم خفيف (حتمي)",
      cornerTRShort: "أعلى يمين",
      cornerTLShort: "أعلى يسار",
      cornerCenterShort: "وسط",
      cornerBRShort: "أسفل يمين",
      cornerBLShort: "أسفل يسار",
      cornerCenter: "المنتصف",
      lblLogoX: "الموقع الأفقي X",
      lblLogoY: "الموقع الرأسي Y",
      lblLogoRotation: "الدوران",
      lblLogoShadow: "الظل الخلفي",
      lblLogoShadowColor: "لون الظل",
      lblLockLogo: "قفل موقع الشعار",
      lblSnapGuides: "محاذاة مغناطيسية",
      toastPresetSaved: "تم حفظ القالب الشخصي!",
      toastPresetApplied: "تم تطبيق القالب الشخصي!",
      toastPresetsImported: "تم استيراد القوالب بنجاح!",
      toastPoetryFormatted: "تم تنسيق الأبيات الشعرية!",
      toastQuickEditSaved: "تم تحديث العبارة بنجاح!",
      footerText: "© 2026 VantorKit. أدوات ويب خاصة وسريعة ومجانية تعمل بالكامل في متصفحك دون إرسال بيانات."
    },
    fr: {
      toolTitle: "Sous-Titres Automatiques & Studio Vidéo",
      toolSubtitle: "Générez, stylisez et incrustez des sous-titres animés karaoké avec alignement forcé par IA 100% dans le navigateur.",
      privacyPill: "Confidentialité Totale • 100% Navigateur • 0 Téléversement",
      dropzoneTitle: "Déposez votre vidéo ici, ou parcourez",
      dropzoneSubtitle: "Prend en charge MP4, MOV, WebM • Jusqu'à 500 Mo • Traitement direct en mémoire RAM",
      btnBrowse: "Choisir un fichier vidéo",
      btnTestDemo: "Tester une vidéo démo",
      privacyDropBadge: "🔒 Confidentialité Absolue : Votre vidéo et audio ne quittent jamais votre appareil",
      videoSpecs: "Vidéo chargée :",
      noAudioWarning: "⚠️ Aucune piste audio détectée. Vous pouvez toujours saisir un script pour synchroniser manuellement.",
      transcriptTitle: "Script & Alignement Forcé",
      transcriptDesc: "Collez votre transcription comme source absolue de vérité. L'IA aligne vos mots sans modifier votre orthographe.",
      transcriptPlaceholder: "Collez votre script ici...\n\nExemple :\nBienvenue sur VantorKit, la suite d'outils web confidentiels fonctionnant entièrement dans votre navigateur.",
      langSelectLabel: "Langue parlée :",
      langAuto: "Détection automatique",
      langEn: "Anglais",
      langAr: "Arabe",
      langFr: "Français",
      langIt: "Italien",
      lblModelSelect: "Modèle IA & Précision :",
      modelBase: "Whisper Base (~73 Mo • Haute Précision / Poésie) [Recommandé]",
      modelTiny: "Whisper Tiny (~34 Mo • Rapide & Léger)",
      modelCardTitle: "Moteur IA Vocal Multilingue",
      modelCardDesc: "Modèle Whisper dans le navigateur (~73 / ~34 Mo). Mis en cache de façon permanente pour une utilisation hors-ligne.",
      modelDownloadBtn: "Télécharger le modèle IA",
      modelCachedBadge: "✓ Prêt hors-ligne (en cache navigateur)",
      modelDownloading: "Téléchargement du modèle : ",
      tapSyncTitle: "⏱️ Synchronisation au Clic (Calibrage en Direct)",
      tapSyncDesc: "Lancez la vidéo et appuyez sur Espace (ou le bouton) au début de chaque vers pour caler le temps réel.",
      btnTapNext: "Clic : Vers Suivant (Espace)",
      btnUndoTap: "Annuler (Retour)",
      btnResetTap: "Réinitialiser",
      tapSyncReady: "Prêt : Espace pour caler",
      tapSyncComplete: "Tous les vers sont synchronisés !",
      btnSyncCaptions: "Aligner & Générer les Sous-Titres",
      btnTranscribeRaw: "Transcription brute (sans script)",
      statusStep1: "Étape 1/3 : Extraction audio 16 kHz mono...",
      statusStep2: "Étape 2/3 : Reconnaissance vocale et analyse des tokens...",
      statusStep3: "Étape 3/3 : Alignement forcé par programmation dynamique...",
      studioTitle: "Studio de Sous-Titres & Aperçu en Direct",
      tabStyling: "Styles & Préréglages",
      tabTimeline: "Chronologie & Segments",
      tabExport: "Export & Incrustation",
      lblPreset: "Style Prédéfini :",
      presetPoetic: "Poétique Classique (شعر كلاسيكي سينمائي)",
      presetTiktok: "TikTok Pop Viral (تيك توك بوب)",
      presetNeon: "Néon Cyber (نيون متوهج)",
      presetClean: "Minimal Épuré (مينيمال هادئ)",
      presetKaraoke: "Surlignage Karaoké",
      presetBounce: "Effet Pop TikTok",
      presetYellow: "Jaune Impact Viral",
      lblFontFamily: "Police d'écriture :",
      fontInter: "Inter",
      fontMontserrat: "Montserrat",
      fontPoppins: "Poppins",
      fontCairo: "Cairo (Optimisé Arabe)",
      fontBebas: "Bebas Neue",
      fontJetBrains: "JetBrains Mono",
      btnUploadFont: "+ Importer une police (.ttf, .otf, .woff2)",
      lblFontSize: "Taille de police :",
      lblTextColor: "Couleur du texte :",
      lblHighlightColor: "Couleur du mot actif :",
      lblStroke: "Contour du texte :",
      lblStrokeWidth: "Épaisseur du contour :",
      lblStrokeColor: "Couleur du contour :",
      lblGlowRadius: "Lueur cinématique / Ombre :",
      lblGlowColor: "Couleur du néon :",
      lblEnable: "Actif",
      lblAnimationSection: "Animations & Effets Cinétiques",
      lblAnimationMode: "Mode d'animation :",
      animModeNone: "Aucune (Affichage statique)",
      animModeTypewriter: "Machine à écrire Canva (+ Curseur)",
      animModePop: "Rebond de mot Submagic",
      animModeKaraokeSweep: "Balayage Karaoké CapCut",
      animModeSlideUp: "Glissement cinématique ascendant",
      animModeGlassPill: "Pilule de verre glissante",
      animModeExtrusion: "Ombre d'extrusion 3D",
      lblTypewriterCursor: "Curseur clignotant (|)",
      descTypewriterCursor: "Affiche le curseur de frappe actif",
      lblBounceIntensity: "Intensité du rebond cinétique :",
      lblWordBounce: "Rebond de mot (1.15x)",
      descWordBounce: "Animation cinétique sur le mot actif",
      lblSlideUp: "Entrée fluide vers le haut",
      descSlideUp: "Transition verticale subtile par ligne",
      lblBgStyle: "Fond du sous-titre :",
      bgNone: "Aucun",
      bgPill: "Pilule arrondie",
      bgRect: "Rectangle complet",
      lblBgOpacity: "Opacité du fond :",
      lblPosition: "Position verticale :",
      lblAspectRatio: "Format & Zones de Sécurité :",
      ratioOriginal: "Format original",
      ratio916: "9:16 (TikTok / Reels / Shorts)",
      ratio11: "1:1 (Carré)",
      ratio45: "4:5 (Portrait)",
      ratio169: "16:9 (Paysage)",
      safeZoneHint: "Zones de sécurité actives : préserve les sous-titres des boutons de l'interface mobile.",
      timelineHeader: "Segments de la Chronologie",
      lblShiftAll: "⚡ Décaler tous les sous-titres :",
      btnAddCue: "+ Ajouter un segment",
      btnSplitCue: "Diviser",
      btnMergeCue: "Fusionner suivant",
      btnDeleteCue: "Supprimer",
      cueStart: "Début",
      cueEnd: "Fin",
      lblConfidence: "Indice de confiance :",
      btnPlayPause: "Lecture / Pause",
      exportHeader: "Options d'Exportation",
      btnExportSrt: "Télécharger SubRip (.SRT)",
      btnExportVtt: "Télécharger WebVTT (.VTT)",
      btnExportAss: "Télécharger ASS (.ASS)",
      btnExportAssStyled: "Télécharger les effets (.ASS)",
      btnModalInstantAss: "⚡ Téléchargement instantané (.ASS)",
      btnInstantAssDesc: "Effets stylés instantanés",
      btnBurnMp4: "Incruster & Exporter en Vidéo MP4",
      btnCancelBurn: "Annuler l'export",
      btnCancelExport: "Annuler l'export",
      burnProgress: "Encodage vidéo MP4 : ",
      exportCancelled: "Exportation annulée",
      exportModalTitle: "Exportation de la vidéo sous-titrée...",
      exportLiveIndicator: "ENCODAGE EN DIRECT",
      engineGpuTurbo: "⚡ GPU Turbo MP4",
      engineCompatMode: "Mode Compatibilité",
      exportStageDemux: "Lecture du conteneur vidéo...",
      exportStageAudio: "Préparation de la piste audio...",
      exportStageEncoding: "Encodage",
      exportStageFinalizing: "Finalisation du MP4...",
      exportComplete: "Vidéo exportée avec succès !",
      exportErrorPrefix: "Échec de l'export vidéo : ",
      exportErrUnsupportedBrowser: "Ce navigateur ne prend pas en charge WebCodecs ni l'enregistrement vidéo.",
      exportErrEmptyOutput: "Le fichier vidéo généré est vide ou invalide.",
      toastDownloaded: "Fichier téléchargé avec succès !",
      toastDemoLoaded: "Vidéo démo générée et chargée !",
      toastFontLoaded: "Police personnalisée chargée !",
      toastAlignmentComplete: "Alignement forcé terminé avec succès !",
      errNoVideo: "Veuillez d'abord charger un fichier vidéo.",
      errNoTranscript: "Veuillez coller un script ou choisir la transcription brute.",
      backLink: "Outils",
      autoSaveReady: "Sauvegarde auto",
      autoSavedNow: "✓ Enregistré",
      btnResetProject: "Réinitialiser",
      btnTheater: "Théâtre",
      btnExitTheater: "Quitter Théâtre",
      btnTopExport: "Exporter MP4",
      btnSafeZones: "Zones sûres",
      btnFullscreen: "Plein écran",
      tabTextSync: "Texte & Sync",
      tabStyleFx: "Style & FX",
      tabColorLogo: "Couleur & Logo",
      tabExport: "Exporter",
      presetOrnate: "Cadre Doré Royal",
      presetTypewriter: "Machine à écrire (+ Curseur)",
      lblPositionX: "Position X (ou glisser sur la vidéo) :",
      bgOrnateGold: "Cadre Doré Orné",
      bgGlassBox: "Boîte Verre Dépoli",
      colorGradingTitle: "Étalonnage Cinéma",
      btnReset: "Réinitialiser",
      colorOriginal: "Original",
      colorDesertGold: "Or du Désert",
      colorMoodyObsidian: "Obsidienne Sombre",
      colorCrispDaylight: "Lumière du Jour",
      colorVintageFilm: "Film Vintage",
      lblBrightness: "Luminosité",
      lblContrast: "Contraste",
      lblSaturation: "Saturation",
      lblWarmth: "Chaleur / Temp",
      lblVignette: "Vignettage Cinéma",
      watermarkTitle: "Logo de Chaîne / Filigrane",
      watermarkDesc: "Importez un logo PNG ou SVG transparent. Mis en cache GPU et incrusté dans le MP4 exporté.",
      btnUploadLogo: "+ Importer Logo (PNG / SVG)",
      btnRemoveLogo: "Retirer",
      lblLogoPosition: "Position du Logo",
      cornerTopRight: "Haut-Droite",
      cornerTopLeft: "Haut-Gauche",
      cornerBottomRight: "Bas-Droite",
      cornerBottomLeft: "Bas-Gauche",
      lblLogoSize: "Taille du Logo",
      lblLogoOpacity: "Opacité",
      videoExportTitle: "Export Vidéo Incrustée (MP4)",
      lblExportEngineMode: "Préréglage d'encodage :",
      modeTurboGpu: "⚡ GPU Turbo (Plus rapide — Temps réel)",
      modeStudioQuality: "🎬 Qualité Studio Max",
      lblExportFps: "Images par seconde :",
      fpsOriginal: "FPS d'origine",
      fps30Fast: "30 fps (2x plus rapide sur 60fps)",
      lblExportRes: "Résolution :",
      resOriginal: "Origine (1080p / 4K)",
      res720Fast: "HD Rapide (720p)",
      lblStreamToDisk: "Flux direct sur disque (0 RAM pour 4K long)",
      shortcutsTitle: "Raccourcis Pro",
      timelineDockTitle: "Chronologie",
      btnSplitPlayhead: "Couper (S)",
      btnAddCueShort: "Ajouter",
      lblZoom: "Zoom",
      lblSpeed: "Vitesse",
      lblElapsed: "Écoulé",
      lblEta: "Restant",
      toastLogoLoaded: "Logo de chaîne chargé en GPU !",
      toastProjectReset: "Projet réinitialisé",
      toastCueSplit: "Segment coupé à la tête de lecture",
      toastCueMerged: "Fusionné avec le segment suivant",
      btnUploadSrt: "📄 Importer SRT",
      btnUploadSrtShort: "SRT",
      quickEditTitle: "Édition rapide du sous-titre",
      quickEditHint: "Astuce : *mot* pour surbrillance or • Ctrl+Entrée",
      btnCancel: "Annuler",
      btnSave: "Enregistrer",
      btnPrevCue: "Préc.",
      btnNextCue: "Suiv.",
      btnApplyShiftMs: "Appliquer ms",
      lblShiftFromPlayhead: "Depuis le curseur",
      lblPoetryFormat: "Vers poétiques :",
      poetryTwoLines: "2 lignes équilibrées",
      btnFormatPoetry: "Formater",
      personalPresetsTitle: "Mes préréglages",
      btnExportJson: "Exporter",
      btnImportJson: "Importer",
      btnSavePreset: "Sauvegarder",
      lblArabicFontBank: "Banque de 16 polices arabes",
      lblKeywordColor: "Accent *Mot-clé* :",
      lblDiacriticsColor: "Diacritiques :",
      animModeGoldShimmer: "Reflet d'or métallique (Shimmer)",
      animModeFocusPull: "Mise au point cinéma (Focus-Pull)",
      animModeCurtainReveal: "Révélation par rideau (Curtain)",
      atmosphereTitle: "Atmosphère cinématographique",
      lblCinemaBars: "Bandes anamorphiques (2.35:1)",
      lblGoldDust: "Poussière d'or flottante subtile",
      cornerTRShort: "HD",
      cornerTLShort: "HG",
      cornerCenterShort: "Ctr",
      cornerBRShort: "BD",
      cornerBLShort: "BG",
      cornerCenter: "Centre",
      lblLogoX: "Logo X",
      lblLogoY: "Logo Y",
      lblLogoRotation: "Rotation",
      lblLogoShadow: "Ombre portée",
      lblLogoShadowColor: "Couleur ombre",
      lblLockLogo: "Verrouiller",
      lblSnapGuides: "Alignement aimanté",
      toastPresetSaved: "Préréglage enregistré !",
      toastPresetApplied: "Préréglage appliqué !",
      toastPresetsImported: "Préréglages importés !",
      toastPoetryFormatted: "Vers poétiques formatés !",
      toastQuickEditSaved: "Sous-titre mis à jour !",
      footerText: "© 2026 VantorKit. Utilitaires web client-side rapides, privés et gratuits."
    },
    it: {
      toolTitle: "Sottotitoli Automatici & Studio Video",
      toolSubtitle: "Genera, personalizza e incidi sottotitoli karaoke animati nei video con allineamento forzato AI direttamente nel browser.",
      privacyPill: "Privacy Assoluta • 100% Nel Browser • Nessun Caricamento",
      dropzoneTitle: "Trascina qui il tuo video o seleziona un file",
      dropzoneSubtitle: "Supporta MP4, MOV, WebM • Fino a 500 MB • Elaborazione diretta in memoria RAM",
      btnBrowse: "Scegli File Video",
      btnTestDemo: "Prova Video Demo",
      privacyDropBadge: "🔒 Zero Trasmissione Dati: Il video e l'audio non lasciano mai il dispositivo",
      videoSpecs: "Video Caricato:",
      noAudioWarning: "⚠️ Nessuna traccia audio rilevata. Puoi comunque inserire il testo per sincronizzarlo manualmente.",
      transcriptTitle: "Script & Allineamento Forzato",
      transcriptDesc: "Incolla la trascrizione come fonte di verità assoluta. L'IA allinea le parole senza modificare la tua ortografia.",
      transcriptPlaceholder: "Incolla il testo del video qui...\n\nEsempio:\nBenvenuto su VantorKit, la suite di utilità web private che opera interamente nel tuo browser.",
      langSelectLabel: "Lingua Parlata:",
      langAuto: "Rilevamento automatico",
      langEn: "Inglese",
      langAr: "Arabo",
      langFr: "Francese",
      langIt: "Italiano",
      lblModelSelect: "Modello IA & Precisione:",
      modelBase: "Whisper Base (~73 MB • Alta Precisione / Poesia) [Consigliato]",
      modelTiny: "Whisper Tiny (~34 MB • Veloce e Leggero)",
      modelCardTitle: "Motore IA Vocale Multilingue",
      modelCardDesc: "Modello Whisper nel browser (~73 / ~34 MB). Salvato in cache per uso offline continuo.",
      modelDownloadBtn: "Scarica Modello IA",
      modelCachedBadge: "✓ Pronto Offline (in Cache Browser)",
      modelDownloading: "Download del modello in corso: ",
      tapSyncTitle: "⏱️ Sincronizzazione a Tocco (Calibrazione Versi dal Vivo)",
      tapSyncDesc: "Riproduci il video e premi Spazio (o il pulsante) all'inizio di ogni verso per calibrare il tempo esatto.",
      btnTapNext: "Tocco: Verso Successivo (Spazio)",
      btnUndoTap: "Annulla Tocco (Backspace)",
      btnResetTap: "Reimposta",
      tapSyncReady: "Pronto: Spazio per calibrare",
      tapSyncComplete: "Tutti i versi sono sincronizzati!",
      btnSyncCaptions: "Allinea & Genera Sottotitoli",
      btnTranscribeRaw: "Trascrizione Grezza (senza script)",
      statusStep1: "Fase 1/3: Estrazione e ricampionamento audio 16 kHz mono...",
      statusStep2: "Fase 2/3: Riconoscimento vocale e analisi token...",
      statusStep3: "Fase 3/3: Allineamento forzato a programmazione dinamica...",
      studioTitle: "Studio Sottotitoli & Anteprima Live",
      tabStyling: "Stile & Preimpostazioni",
      tabTimeline: "Sequenza Temporale & Segmenti",
      tabExport: "Esportazione & Incisione",
      lblPreset: "Stile Predefinito:",
      presetPoetic: "Poetico Classico (شعر كلاسيكي سينمائي)",
      presetTiktok: "TikTok Pop Virale (تيك توك بوب)",
      presetNeon: "Cyber Neon (نيون متوهج)",
      presetClean: "Minimale Pulito (مينيمال هادئ)",
      presetKaraoke: "Evidenziazione Karaoke",
      presetBounce: "Effetto Rimbalzo TikTok",
      presetYellow: "Giallo Impatto Virale",
      lblFontFamily: "Famiglia Carattere:",
      fontInter: "Inter",
      fontMontserrat: "Montserrat",
      fontPoppins: "Poppins",
      fontCairo: "Cairo (Ottimizzato Arabo)",
      fontBebas: "Bebas Neue",
      fontJetBrains: "JetBrains Mono",
      btnUploadFont: "+ Carica Font Personalizzato (.ttf, .otf, .woff2)",
      lblFontSize: "Dimensione Carattere:",
      lblTextColor: "Colore Testo:",
      lblHighlightColor: "Colore Parola Attiva:",
      lblStroke: "Bordo / Contorno:",
      lblStrokeWidth: "Spessore contorno:",
      lblStrokeColor: "Colore contorno:",
      lblGlowRadius: "Bagliore cinematografico / Ombra:",
      lblGlowColor: "Colore neon:",
      lblEnable: "Attivo",
      lblAnimationSection: "Animazioni & Effetti Cinetici",
      lblAnimationMode: "Modalità Animazione:",
      animModeNone: "Nessuna (Visualizzazione statica)",
      animModeTypewriter: "Macchina da scrivere Canva (+ Cursore)",
      animModePop: "Rimbalzo parola Submagic",
      animModeKaraokeSweep: "Scorrimento Karaoke CapCut",
      animModeSlideUp: "Scorrimento cinematografico fluido",
      animModeGlassPill: "Pillola di vetro scorrevole",
      animModeExtrusion: "Ombra di estrusione 3D",
      lblTypewriterCursor: "Cursore lampeggiante (|)",
      descTypewriterCursor: "Mostra il cursore di digitazione attivo",
      lblBounceIntensity: "Intensità del rimbalzo cinetico:",
      lblWordBounce: "Rimbalzo parola (1.15x)",
      descWordBounce: "Animazione cinetica sulla parola attiva",
      lblSlideUp: "Entrata verso l'alto fluida",
      descSlideUp: "Transizione verticale sottile per riga",
      lblBgStyle: "Sfondo Sottotitolo:",
      bgNone: "Nessuno",
      bgPill: "Pillola Arrotondata",
      bgRect: "Rettangolo Pieno",
      lblBgOpacity: "Opacità Sfondo:",
      lblPosition: "Posizione Verticale:",
      lblAspectRatio: "Formato & Zone di Sicurezza:",
      ratioOriginal: "Formato Originale",
      ratio916: "9:16 (TikTok / Reels / Shorts)",
      ratio11: "1:1 (Quadrato)",
      ratio45: "4:5 (Verticale)",
      ratio169: "16:9 (Orizzontale)",
      safeZoneHint: "Margini di sicurezza attivi: mantiene i sottotitoli visibili oltre i pulsanti delle app.",
      timelineHeader: "Segmenti Temporali",
      lblShiftAll: "⚡ Sposta tutti i segmenti:",
      btnAddCue: "+ Aggiungi Segmento",
      btnSplitCue: "Dividi",
      btnMergeCue: "Unisci Successivo",
      btnDeleteCue: "Elimina",
      cueStart: "Inizio",
      cueEnd: "Fine",
      lblConfidence: "Affidabilità Allineamento:",
      btnPlayPause: "Riproduci / Pausa",
      exportHeader: "Opzioni di Esportazione",
      btnExportSrt: "Scarica SubRip (.SRT)",
      btnExportVtt: "Scarica WebVTT (.VTT)",
      btnExportAss: "Scarica ASS (.ASS)",
      btnExportAssStyled: "Scarica effetti (.ASS)",
      btnModalInstantAss: "⚡ Download istantaneo (.ASS)",
      btnInstantAssDesc: "Effetti stilizzati istantanei",
      btnBurnMp4: "Incidi Sottotitoli & Esporta Video MP4",
      btnCancelBurn: "Annulla Esportazione",
      btnCancelExport: "Annulla Esportazione",
      burnProgress: "Codifica Video MP4: ",
      exportCancelled: "Esportazione annullata",
      exportModalTitle: "Esportazione video con sottotitoli...",
      exportLiveIndicator: "CODIFICA LIVE",
      engineGpuTurbo: "⚡ GPU Turbo MP4",
      engineCompatMode: "Modalità Compatibilità",
      exportStageDemux: "Lettura del contenitore video...",
      exportStageAudio: "Preparazione traccia audio...",
      exportStageEncoding: "Codifica",
      exportStageFinalizing: "Finalizzazione MP4...",
      exportComplete: "Video esportato con successo!",
      exportErrorPrefix: "Esportazione video non riuscita: ",
      exportErrUnsupportedBrowser: "Questo browser non supporta WebCodecs o la registrazione video.",
      exportErrEmptyOutput: "Il file video generato è vuoto o non valido.",
      toastDownloaded: "File scaricato con successo!",
      toastDemoLoaded: "Video demo generato e caricato!",
      toastFontLoaded: "Carattere personalizzato caricato!",
      toastAlignmentComplete: "Allineamento completato con successo!",
      errNoVideo: "Carica prima un file video.",
      errNoTranscript: "Incolla un testo o scegli la trascrizione grezza.",
      backLink: "Strumenti",
      autoSaveReady: "Salvataggio auto",
      autoSavedNow: "✓ Salvato",
      btnResetProject: "Reimposta",
      btnTheater: "Teatro",
      btnExitTheater: "Esci Teatro",
      btnTopExport: "Esporta MP4",
      btnSafeZones: "Zone Sicure",
      btnFullscreen: "Schermo Intero",
      tabTextSync: "Testo & Sync",
      tabStyleFx: "Stile & FX",
      tabColorLogo: "Colore & Logo",
      tabExport: "Esporta",
      presetOrnate: "Cornice Oro Reale",
      presetTypewriter: "Macchina da scrivere (+ Cursore)",
      lblPositionX: "Posizione X (o trascina sul video):",
      bgOrnateGold: "Cornice Oro Decorata",
      bgGlassBox: "Box Vetro Satinato",
      colorGradingTitle: "Color Grading Cinema",
      btnReset: "Reimposta",
      colorOriginal: "Originale",
      colorDesertGold: "Oro del Deserto",
      colorMoodyObsidian: "Ossidiana Cupa",
      colorCrispDaylight: "Luce Diurna Nitida",
      colorVintageFilm: "Pellicola Vintage",
      lblBrightness: "Luminosità",
      lblContrast: "Contrasto",
      lblSaturation: "Saturazione",
      lblWarmth: "Calore / Temp",
      lblVignette: "Vignettatura Cinema",
      watermarkTitle: "Logo Canale / Filigrana",
      watermarkDesc: "Carica un logo PNG o SVG trasparente. Pre-caricato su GPU e inciso nel video MP4 esportato.",
      btnUploadLogo: "+ Carica Logo (PNG / SVG)",
      btnRemoveLogo: "Rimuovi",
      lblLogoPosition: "Posizione Logo",
      cornerTopRight: "In Alto a Destra",
      cornerTopLeft: "In Alto a Sinistra",
      cornerBottomRight: "In Basso a Destra",
      cornerBottomLeft: "In Basso a Sinistra",
      lblLogoSize: "Dimensione Logo",
      lblLogoOpacity: "Opacità",
      videoExportTitle: "Esportazione Video Inciso (MP4)",
      lblExportEngineMode: "Profilo Encoder:",
      modeTurboGpu: "⚡ GPU Turbo (Più veloce — Realtime)",
      modeStudioQuality: "🎬 Qualità Studio Max",
      lblExportFps: "Frame Rate:",
      fpsOriginal: "FPS Originale",
      fps30Fast: "30 fps (2x più veloce su 60fps)",
      lblExportRes: "Risoluzione:",
      resOriginal: "Originale (1080p / 4K)",
      res720Fast: "HD Veloce (720p)",
      lblStreamToDisk: "Salvataggio diretto su disco (Zero RAM)",
      shortcutsTitle: "Scorciatoie Pro",
      timelineDockTitle: "Timeline",
      btnSplitPlayhead: "Dividi (S)",
      btnAddCueShort: "Aggiungi",
      lblZoom: "Zoom",
      lblSpeed: "Velocità",
      lblElapsed: "Trascorso",
      lblEta: "Rimanente",
      toastLogoLoaded: "Logo del canale caricato su GPU!",
      toastProjectReset: "Progetto reimpostato",
      toastCueSplit: "Segmento diviso alla testina",
      toastCueMerged: "Unito al segmento successivo",
      btnUploadSrt: "📄 Importa SRT",
      btnUploadSrtShort: "SRT",
      quickEditTitle: "Modifica rapida sottotitolo",
      quickEditHint: "Suggerimento: *parola* per oro • Ctrl+Invio salva",
      btnCancel: "Annulla",
      btnSave: "Salva",
      btnPrevCue: "Prec.",
      btnNextCue: "Succ.",
      btnApplyShiftMs: "Applica ms",
      lblShiftFromPlayhead: "Dalla testina",
      lblPoetryFormat: "Versi poetici:",
      poetryTwoLines: "2 righe bilanciate",
      btnFormatPoetry: "Formatta",
      personalPresetsTitle: "I miei preset",
      btnExportJson: "Esporta",
      btnImportJson: "Importa",
      btnSavePreset: "Salva stile",
      lblArabicFontBank: "Libreria 16 font arabi",
      lblKeywordColor: "Accento *Parola*:",
      lblDiacriticsColor: "Segni vocalici:",
      animModeGoldShimmer: "Bagliore oro metallico (Shimmer)",
      animModeFocusPull: "Messa a fuoco cinema (Focus-Pull)",
      animModeCurtainReveal: "Svelamento a tendina (Curtain)",
      atmosphereTitle: "Atmosfera cinematografica",
      lblCinemaBars: "Bande anamorfiche (2.35:1)",
      lblGoldDust: "Polvere d'oro fluttuante sottile",
      cornerTRShort: "AD",
      cornerTLShort: "AS",
      cornerCenterShort: "Ctr",
      cornerBRShort: "BD",
      cornerBLShort: "BS",
      cornerCenter: "Centro",
      lblLogoX: "Logo X",
      lblLogoY: "Logo Y",
      lblLogoRotation: "Rotazione",
      lblLogoShadow: "Ombra",
      lblLogoShadowColor: "Colore ombra",
      lblLockLogo: "Blocca posizione",
      lblSnapGuides: "Aggancio magnetico",
      toastPresetSaved: "Preset salvato!",
      toastPresetApplied: "Preset applicato!",
      toastPresetsImported: "Preset importati!",
      toastPoetryFormatted: "Versi formattati!",
      toastQuickEditSaved: "Sottotitolo aggiornato!",
      footerText: "© 2026 VantorKit. Utility web lato client veloci, private e gratuite."
    }
  };

  /* ==========================================================================
     2. APPLICATION STATE
     ========================================================================== */
  const state = {
    videoFile: null,
    videoUrl: null,
    videoDuration: 0,
    videoWidth: 1280,
    videoHeight: 720,
    audioBuffer: null,
    hasAudio: false,
    userTranscript: '',
    language: 'auto',
    selectedModel: 'base',
    tapSync: {
      active: false,
      lines: [],
      currentLineIndex: 0,
      taps: []
    },
    cues: [], // Array of { id, start, end, text, words: [{ text, start, end }], confidence, isInterpolated }
    activeCueIndex: -1,
    activeWordIndex: -1,
    aspectRatio: 'original',
    customFontFile: null,
    customFontName: null,
    customFontFamily: null,
    styling: {
      preset: 'poetic',
      animationMode: 'slide-up',
      typewriterCursor: true,
      bounceIntensity: 1.15,
      fontFamily: "'Cairo', sans-serif",
      customFontName: null,
      fontSize: 32, // computed base
      fontSizePercent: 5.5, // 5.5% of height
      textColor: '#fffdf5',
      highlightColor: '#fde047', // Warm gold accent
      outlineWidth: 3,
      outlineColor: '#000000',
      glowEnabled: true,
      glowRadius: 12,
      glowColor: '#d97706',
      wordBounce: true,
      slideUpFade: true,
      bgType: 'pill',
      bgColor: '#000000',
      bgOpacity: 0.60,
      positionX: 50, // 50% horizontal center
      positionY: 82, // 82% from top
      textAlign: 'center',
      keywordColor: '#FBBF24',
      keywordEmphasis: true,
      diacriticsAccentEnabled: false,
      diacriticsAccentColor: '#F59E0B',
      cinemaBarsEnabled: false,
      cinemaBarsHeight: 9,
      goldDustEnabled: false
    },
    colorGrade: {
      preset: 'original',
      brightness: 100,
      contrast: 100,
      saturation: 100,
      warmth: 0,
      vignette: 0
    },
    watermark: {
      imageBitmap: null,
      imageEl: null,
      fileName: '',
      corner: 'top-right',
      sizePercent: 12,
      logoX: 0.90,
      logoY: 0.14,
      logoScale: 0.12,
      opacity: 0.85,
      logoRotation: 0,
      logoShadowBlur: 0,
      logoShadowColor: '#000000',
      locked: false,
      snapEnabled: true
    },
    lastRenderedLogoBox: null,
    logoHovered: false,
    logoSelected: false,
    exportPrefs: {
      speedMode: 'realtime',
      targetFps: 'original',
      resolution: 'original',
      streamToDisk: false
    },
    timelineZoom: 1.0,
    globalSyncOffset: 0,
    safeZonesVisible: false,
    waveformPeaks: null,
    lastRenderedCaptionBox: null,
    isModelCached: false,
    isModelDownloading: false,
    isProcessing: false,
    isExporting: false,
    abortExport: false,
    playbackAnimId: null
  };

  // Dedicated responsive cancel & WebCodecs / MediaRecorder pipeline tracking
  let exportAbortController = null;
  let isExportCancelled = false;
  let activeVideoDecoder = null;
  let activeVideoEncoder = null;
  let activeAudioEncoder = null;
  let activeMediaRecorder = null;
  let activeExportAudioCtx = null;
  let activeExportVideo = null;
  let activeExportTimer = null;
  let activeWatchdogTimer = null;
  let activePipelineWakeup = null;
  let toastTimeoutId = null;

  /* ==========================================================================
     2.05 CURATED 16-FONT ARABIC TYPOGRAPHY BANK (ZERO MANUAL DOWNLOAD)
     ========================================================================== */
  const ARABIC_FONT_BANK = [
    // Category 1: Classical, Poetic & Calligraphic (شعر وتراث وخطوط فنية)
    { id: 'amiri', name: 'Amiri', css: "'Amiri', serif", arLabel: 'الأميري', arDesc: 'نسخ أدبي كلاسيكي', preview: 'الأميري — صدى القوافي', group: 'classical', googleSpec: 'Amiri:wght@400;700', weight: 700, preloaded: true },
    { id: 'aref-ruqaa', name: 'Aref Ruqaa', css: "'Aref Ruqaa', serif", arLabel: 'عارف رقعة', arDesc: 'خط الرقعة', preview: 'عارف رقعة — صدى القوافي', group: 'classical', googleSpec: 'Aref+Ruqaa:wght@400;700', weight: 700, preloaded: true },
    { id: 'reem-kufi', name: 'Reem Kufi', css: "'Reem Kufi', sans-serif", arLabel: 'ريم كوفي', arDesc: 'كوفي هندسي فاخر', preview: 'ريم كوفي — صدى القوافي', group: 'classical', googleSpec: 'Reem+Kufi:wght@500;700', weight: 700, preloaded: true },
    { id: 'scheherazade-new', name: 'Scheherazade New', css: "'Scheherazade New', serif", arLabel: 'شهرزاد', arDesc: 'نسخ مشكول دقيق', preview: 'شهرزاد — صَدَى القَوَافِي', group: 'classical', googleSpec: 'Scheherazade+New:wght@400;700', weight: 700, preloaded: false },
    { id: 'el-messiri', name: 'El Messiri', css: "'El Messiri', sans-serif", arLabel: 'المسيري', arDesc: 'خط أدبي عصري', preview: 'المسيري — صدى القوافي', group: 'classical', googleSpec: 'El+Messiri:wght@500;700', weight: 700, preloaded: false },
    { id: 'rakkas', name: 'Rakkas', css: "'Rakkas', serif", arLabel: 'ركّاز', arDesc: 'عناوين عربي عريض', preview: 'ركّاز — صدى القوافي', group: 'classical', googleSpec: 'Rakkas', weight: 400, preloaded: false },
    { id: 'lateef', name: 'Lateef', css: "'Lateef', serif", arLabel: 'لطيف', arDesc: 'نسخ ناعم للشعر', preview: 'لطيف — صدى القوافي', group: 'classical', googleSpec: 'Lateef:wght@400;700', weight: 700, preloaded: false },
    { id: 'lalezar', name: 'Lalezar', css: "'Lalezar', sans-serif", arLabel: 'لالازار', arDesc: 'خط بارز وقوي', preview: 'لالازار — صدى القوافي', group: 'classical', googleSpec: 'Lalezar', weight: 400, preloaded: false },
    // Category 2: Modern Bold & Creator Fonts (حديثة وعريضة للريلز والمونتاج)
    { id: 'cairo', name: 'Cairo', css: "'Cairo', sans-serif", arLabel: 'القاهرة', arDesc: 'القياسي', preview: 'القاهرة — صدى القوافي', group: 'modern', googleSpec: null, weight: 700, preloaded: true },
    { id: 'tajawal', name: 'Tajawal', css: "'Tajawal', sans-serif", arLabel: 'تجول', arDesc: 'نظيف وحديث', preview: 'تجول — صدى القوافي', group: 'modern', googleSpec: 'Tajawal:wght@500;700;800', weight: 700, preloaded: true },
    { id: 'almarai', name: 'Almarai', css: "'Almarai', sans-serif", arLabel: 'المراعي', arDesc: 'واضح ومقروء جداً', preview: 'المراعي — صدى القوافي', group: 'modern', googleSpec: 'Almarai:wght@400;700;800', weight: 700, preloaded: false },
    { id: 'ibm-plex-sans-arabic', name: 'IBM Plex Sans Arabic', css: "'IBM Plex Sans Arabic', sans-serif", arLabel: 'آي بي إم بليكس', arDesc: 'احترافي نقي', preview: 'بليكس — صدى القوافي', group: 'modern', googleSpec: 'IBM+Plex+Sans+Arabic:wght@500;700', weight: 700, preloaded: false },
    { id: 'readex-pro', name: 'Readex Pro', css: "'Readex Pro', sans-serif", arLabel: 'ريدكس برو', arDesc: 'هندسي فاخر', preview: 'ريدكس — صدى القوافي', group: 'modern', googleSpec: 'Readex+Pro:wght@500;700', weight: 700, preloaded: false },
    { id: 'changa', name: 'Changa', css: "'Changa', sans-serif", arLabel: 'شانغا', arDesc: 'عريض وجريء', preview: 'شانغا — صدى القوافي', group: 'modern', googleSpec: 'Changa:wght@500;700;800', weight: 700, preloaded: false },
    { id: 'noto-kufi-arabic', name: 'Noto Kufi Arabic', css: "'Noto Kufi Arabic', sans-serif", arLabel: 'نوتو كوفي', arDesc: 'متزن وعريض', preview: 'نوتو كوفي — صدى القوافي', group: 'modern', googleSpec: 'Noto+Kufi+Arabic:wght@500;700;800', weight: 700, preloaded: false },
    { id: 'marhey', name: 'Marhey', css: "'Marhey', sans-serif", arLabel: 'مرحي', arDesc: 'خط يدوي دافئ', preview: 'مرحي — صدى القوافي', group: 'modern', googleSpec: 'Marhey:wght@500;700', weight: 700, preloaded: false }
  ];

  const loadedGoogleFontIds = new Set(ARABIC_FONT_BANK.filter(f => f.preloaded).map(f => f.id));

  function findArabicBankEntry(fontFamilyCss) {
    if (!fontFamilyCss) return null;
    const norm = String(fontFamilyCss).toLowerCase();
    return ARABIC_FONT_BANK.find(f => norm.includes(f.name.toLowerCase())) || null;
  }

  function getSafeCanvasFontWeight(fontFamilyCss) {
    const entry = findArabicBankEntry(fontFamilyCss);
    if (entry && entry.weight) return entry.weight;
    return 800;
  }

  function injectGoogleFontStylesheet(entry) {
    if (!entry || !entry.googleSpec || loadedGoogleFontIds.has(entry.id)) return Promise.resolve();
    loadedGoogleFontIds.add(entry.id);
    return new Promise((resolve) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = `https://fonts.googleapis.com/css2?family=${entry.googleSpec}&display=swap`;
      link.onload = () => resolve();
      link.onerror = () => resolve();
      document.head.appendChild(link);
    });
  }

  async function ensureBuiltInArabicFontLoaded(fontFamilyCss) {
    const entry = findArabicBankEntry(fontFamilyCss);
    if (!entry) return true;
    const statusBadge = document.getElementById('activeFontStatusBadge');
    if (statusBadge) statusBadge.textContent = 'Loading...';
    try {
      await injectGoogleFontStylesheet(entry);
      if (document.fonts && typeof document.fonts.load === 'function') {
        const w = entry.weight || 700;
        await Promise.race([
          Promise.all([
            document.fonts.load(`${w} 48px "${entry.name}"`, 'صدى القوافي'),
            w !== 400 ? document.fonts.load(`400 48px "${entry.name}"`, 'صدى القوافي') : Promise.resolve()
          ]),
          new Promise(r => setTimeout(r, 2500))
        ]);
      }
      if (statusBadge) statusBadge.textContent = `✓ ${entry.name}`;
      return true;
    } catch (e) {
      if (statusBadge) statusBadge.textContent = entry.name;
      return false;
    }
  }

  function getSerializableWatermark() {
    const w = state.watermark || {};
    return {
      corner: w.corner || 'top-right',
      sizePercent: w.sizePercent || 12,
      logoX: w.logoX !== undefined ? w.logoX : 0.90,
      logoY: w.logoY !== undefined ? w.logoY : 0.14,
      logoScale: w.logoScale !== undefined ? w.logoScale : ((w.sizePercent || 12) / 100),
      opacity: w.opacity !== undefined ? w.opacity : 0.85,
      logoRotation: w.logoRotation || 0,
      logoShadowBlur: w.logoShadowBlur || 0,
      logoShadowColor: w.logoShadowColor || '#000000',
      locked: !!w.locked,
      snapEnabled: w.snapEnabled !== false
    };
  }

  /* ==========================================================================
     2.1 PRO UNDO / REDO ENGINE (50 STEPS) & LOCALSTORAGE AUTO-SAVE
     ========================================================================== */
  const SESSION_STORAGE_KEY = 'vantorkit_autocaptions_session_v1';
  const PERSONAL_PRESETS_KEY = 'vantorkit_autocaptions_presets_v1';
  let autoSaveTimer = null;

  function scheduleAutoSave() {
    if (autoSaveTimer) clearTimeout(autoSaveTimer);
    autoSaveTimer = setTimeout(() => {
      try {
        const payload = {
          cues: state.cues,
          styling: state.styling,
          colorGrade: state.colorGrade,
          watermarkTransform: getSerializableWatermark(),
          aspectRatio: state.aspectRatio,
          userTranscript: (document.getElementById('transcriptInput')?.value) || state.userTranscript || '',
          language: state.language,
          exportPrefs: state.exportPrefs
        };
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(payload));
        const badge = document.getElementById('autoSaveBadge');
        if (badge) {
          badge.textContent = getTranslation('autoSavedNow');
          badge.classList.add('saved');
          setTimeout(() => badge.classList.remove('saved'), 1400);
        }
      } catch (e) { }
    }, 350);
  }

  function restoreAutoSavedSession() {
    try {
      const raw = localStorage.getItem(SESSION_STORAGE_KEY);
      if (!raw) return false;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== 'object') return false;
      if (Array.isArray(saved.cues) && saved.cues.length > 0) state.cues = saved.cues;
      if (saved.styling && typeof saved.styling === 'object') {
        Object.assign(state.styling, saved.styling);
        if (state.styling.customFontName && !state.customFontFile) {
          state.styling.customFontName = null;
        }
      }
      if (saved.colorGrade && typeof saved.colorGrade === 'object') {
        Object.assign(state.colorGrade, saved.colorGrade);
      }
      if (saved.watermarkTransform && typeof saved.watermarkTransform === 'object') {
        Object.assign(state.watermark, saved.watermarkTransform);
      }
      if (saved.exportPrefs && typeof saved.exportPrefs === 'object') {
        Object.assign(state.exportPrefs, saved.exportPrefs);
      }
      if (typeof saved.aspectRatio === 'string') state.aspectRatio = saved.aspectRatio;
      if (typeof saved.language === 'string') state.language = saved.language;
      if (typeof saved.userTranscript === 'string') {
        state.userTranscript = saved.userTranscript;
        const tEl = document.getElementById('transcriptInput');
        if (tEl && !tEl.value) tEl.value = saved.userTranscript;
      }
      if (state.styling.fontFamily) {
        ensureBuiltInArabicFontLoaded(state.styling.fontFamily).then(() => {
          invalidateCaptionCaches();
          resizeStudioCanvas();
        });
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function snapshotProjectState() {
    return JSON.stringify({
      cues: state.cues,
      styling: state.styling,
      colorGrade: state.colorGrade,
      watermarkTransform: getSerializableWatermark()
    });
  }

  function applyProjectSnapshot(snapStr) {
    if (!snapStr) return false;
    try {
      const parsed = JSON.parse(snapStr);
      if (Array.isArray(parsed)) {
        state.cues = parsed;
      } else {
        if (Array.isArray(parsed.cues)) state.cues = parsed.cues;
        if (parsed.styling) Object.assign(state.styling, parsed.styling);
        if (parsed.colorGrade) Object.assign(state.colorGrade, parsed.colorGrade);
        if (parsed.watermarkTransform) Object.assign(state.watermark, parsed.watermarkTransform);
      }
      syncDOMFromState();
      invalidateCaptionCaches();
      renderTimelineCues();
      if (typeof renderVisualTimeline === 'function') renderVisualTimeline();
      applyPreviewColorFilter();
      resizeStudioCanvas();
      scheduleAutoSave();
      return true;
    } catch (e) {
      return false;
    }
  }

  const history = {
    undoStack: [],
    redoStack: [],
    maxHistory: 50,
    pushState() {
      this.undoStack.push(snapshotProjectState());
      if (this.undoStack.length > this.maxHistory) this.undoStack.shift();
      this.redoStack = [];
      this.updateButtons();
      scheduleAutoSave();
    },
    undo() {
      if (this.undoStack.length === 0) return null;
      this.redoStack.push(snapshotProjectState());
      const prevStr = this.undoStack.pop();
      this.updateButtons();
      applyProjectSnapshot(prevStr);
      return state.cues;
    },
    redo() {
      if (this.redoStack.length === 0) return null;
      this.undoStack.push(snapshotProjectState());
      const nextStr = this.redoStack.pop();
      this.updateButtons();
      applyProjectSnapshot(nextStr);
      return state.cues;
    },
    updateButtons() {
      const emptyUndo = this.undoStack.length === 0;
      const emptyRedo = this.redoStack.length === 0;
      ['btnUndoCue', 'btnTopUndo'].forEach(id => {
        const b = document.getElementById(id);
        if (b) b.disabled = emptyUndo;
      });
      ['btnRedoCue', 'btnTopRedo'].forEach(id => {
        const b = document.getElementById(id);
        if (b) b.disabled = emptyRedo;
      });
    }
  };

  /* ==========================================================================
     3. HELPER UTILITIES: TEXT NORMALIZATION & SEQUENCE ALIGNMENT
     ========================================================================== */
  function normalizeLatin(text) {
    return (text || '').toLowerCase().replace(/[^\w\s']/g, '').trim();
  }

  function normalizeArabic(text) {
    if (!text) return '';
    return text
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '') // Strip Harakat/Tashkeel & Tatweel
      .replace(/[إأآٱ]/g, 'ا')                    // Normalize Alef variants
      .replace(/ة/g, 'ه')                         // Normalize Taa Marbuta
      .replace(/ى/g, 'ي')                         // Normalize Alif Maqsura
      .replace(/[،؟؛«»"'.!?:;()\-–—]/g, '')       // Strip punctuation
      .trim();
  }

  function isArabicText(text) {
    return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/.test(text || '');
  }

  // Detects the true first spoken speech onset, rejecting pre-speech instrumental intro / noise transients (< 0.05 speech probability)
  function detectFirstSpokenTimestamp(bursts) {
    if (!bursts || bursts.length === 0) return 0;

    // Check if early bursts are transient clicks/intro instrument plucks
    for (let i = 0; i < bursts.length; i++) {
      const b = bursts[i];
      const next = bursts[i + 1];
      const gapToNext = next ? (next.start - b.end) : 0;

      // If a burst is very early (< 4.5s), short (< 0.55s), and followed by a large intro silence gap (> 1.2s),
      // it is pre-speech noise or instrumental intro note (< 0.05 speech probability)
      if (b.start < 4.5 && b.duration < 0.55 && gapToNext > 1.2) {
        continue;
      }
      return b.start;
    }
    return bursts[0].start;
  }

  // Detects acoustic speech bursts and pauses (> 280ms) for verse-level anchoring
  function detectAcousticSpeechBursts(audioBuffer, minPauseDuration = 0.28) {
    if (!audioBuffer) return [];
    const channelData = audioBuffer.getChannelData(0);
    const sampleRate = audioBuffer.sampleRate; // 16,000 Hz
    const frameSize = Math.floor(sampleRate * 0.04); // 40ms window
    const hopSize = Math.floor(sampleRate * 0.02);   // 20ms step
    const numFrames = Math.floor((channelData.length - frameSize) / hopSize);

    const energies = new Float32Array(numFrames);
    let maxEnergy = 0.0001;
    let minEnergy = 1.0;
    for (let f = 0; f < numFrames; f++) {
      let sum = 0;
      const offset = f * hopSize;
      for (let s = 0; s < frameSize; s++) {
        const val = channelData[offset + s];
        sum += val * val;
      }
      const rms = Math.sqrt(sum / frameSize);
      energies[f] = rms;
      if (rms > maxEnergy) maxEnergy = rms;
      if (rms < minEnergy) minEnergy = rms;
    }

    const threshold = Math.max(minEnergy * 1.5, maxEnergy * 0.12);
    const minSilenceFrames = Math.floor((minPauseDuration * sampleRate) / hopSize);
    const bursts = [];
    let inSpeech = false;
    let segStart = 0;
    let silenceCount = 0;

    for (let f = 0; f < numFrames; f++) {
      const time = (f * hopSize) / sampleRate;
      if (energies[f] >= threshold) {
        if (!inSpeech) {
          inSpeech = true;
          segStart = time;
        }
        silenceCount = 0;
      } else {
        if (inSpeech) {
          silenceCount++;
          if (silenceCount >= minSilenceFrames) {
            inSpeech = false;
            const segEnd = time - (silenceCount * hopSize / sampleRate);
            if (segEnd - segStart >= 0.25) {
              bursts.push({
                start: Math.round(segStart * 1000) / 1000,
                end: Math.round(segEnd * 1000) / 1000,
                duration: segEnd - segStart
              });
            }
            silenceCount = 0;
          }
        }
      }
    }
    if (inSpeech) {
      const totalDur = (numFrames * hopSize) / sampleRate;
      if (totalDur - segStart >= 0.25) {
        bursts.push({
          start: Math.round(segStart * 1000) / 1000,
          end: Math.round(totalDur * 1000) / 1000,
          duration: totalDur - segStart
        });
      }
    }
    return bursts;
  }

  // Anchors line-by-line verses to detected acoustic bursts, preventing cumulative timing drift and rejecting intro silence/music
  function anchorLinesToBursts(lines, bursts, totalDuration) {
    const firstSpokenTimestamp = arguments.length > 3 ? arguments[3] : null;
    const cues = [];
    const lineCount = lines.length;

    // Filter bursts: reject pre-speech audio energy before true speech onset
    const speechOnset = (firstSpokenTimestamp !== null && firstSpokenTimestamp !== undefined)
      ? firstSpokenTimestamp
      : (typeof detectFirstSpokenTimestamp === 'function' ? detectFirstSpokenTimestamp(bursts) : (bursts && bursts[0] ? bursts[0].start : 0));

    const validBursts = (bursts || []).filter(b => b.start >= Math.max(0, speechOnset - 0.15));
    const burstCount = validBursts.length;

    for (let i = 0; i < lineCount; i++) {
      const lineText = lines[i];
      const rawWords = lineText.split(/\s+/).filter(Boolean);

      let start, end;
      if (burstCount > 0 && i < burstCount) {
        start = validBursts[i].start;
        end = validBursts[i].end;
      } else if (burstCount > 0 && burstCount < lineCount) {
        const burstIdx = Math.min(burstCount - 1, Math.floor((i / lineCount) * burstCount));
        const subIdx = i % Math.max(1, Math.round(lineCount / burstCount));
        const subCount = Math.max(1, Math.round(lineCount / burstCount));
        const b = validBursts[burstIdx];
        const bDur = b.end - b.start;
        start = b.start + (subIdx / subCount) * bDur;
        end = b.start + ((subIdx + 1) / subCount) * bDur;
      } else {
        const startOffset = speechOnset || 0;
        const remaining = Math.max(1, totalDuration - startOffset);
        const step = remaining / lineCount;
        start = startOffset + (i * step);
        end = startOffset + ((i + 1) * step - 0.1);
      }

      const span = Math.max(0.3, end - start);
      const totalChars = rawWords.reduce((acc, w) => acc + Math.max(1, w.length), 0);
      let cur = start;
      const words = [];

      for (let w = 0; w < rawWords.length; w++) {
        const wText = rawWords[w];
        const charRatio = Math.max(1, wText.length) / totalChars;
        const wDur = span * charRatio;
        words.push({
          text: wText,
          start: Math.round(cur * 1000) / 1000,
          end: Math.round((cur + wDur * 0.92) * 1000) / 1000
        });
        cur += wDur;
      }

      cues.push({
        id: 'cue_' + (i + 1),
        start: Math.round(start * 1000) / 1000,
        end: Math.round(end * 1000) / 1000,
        text: lineText,
        words: words,
        confidence: burstCount > 0 ? 0.95 : 0.75,
        isInterpolated: false
      });
    }
    return cues;
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    const d = Array.from({ length: a.length + 1 }, () => new Int32Array(b.length + 1));
    for (let i = 0; i <= a.length; i++) d[i][0] = i;
    for (let j = 0; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      }
    }
    return d[a.length][b.length];
  }

  function tokenSimilarity(a, b) {
    if (!a || !b) return 0;
    const maxLen = Math.max(a.length, b.length);
    if (maxLen === 0) return 1;
    return 1 - levenshtein(a, b) / maxLen;
  }

  // Needleman-Wunsch Alignment
  function needlemanWunschAlign(userWords, asrTokens, lang) {
    const normFn = lang === 'ar' ? normalizeArabic : normalizeLatin;
    const uNorm = userWords.map(w => normFn(w.text));
    const aNorm = asrTokens.map(t => normFn(t.text));

    const n = uNorm.length;
    const m = aNorm.length;

    const MATCH = 3;
    const MISMATCH = -2;
    const GAP_USER = -2;
    const GAP_ASR = -1;

    const dp = Array.from({ length: n + 1 }, () => new Float32Array(m + 1));
    const traceback = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1));

    for (let i = 1; i <= n; i++) {
      dp[i][0] = dp[i - 1][0] + GAP_ASR;
      traceback[i][0] = 2; // Up
    }
    for (let j = 1; j <= m; j++) {
      dp[0][j] = dp[0][j - 1] + GAP_USER;
      traceback[0][j] = 3; // Left
    }

    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= m; j++) {
        const isExact = uNorm[i - 1] === aNorm[j - 1] && uNorm[i - 1].length > 0;
        const simScore = isExact ? MATCH : (tokenSimilarity(uNorm[i - 1], aNorm[j - 1]) > 0.7 ? 1 : MISMATCH);

        const scoreDiag = dp[i - 1][j - 1] + simScore;
        const scoreUp = dp[i - 1][j] + GAP_ASR;
        const scoreLeft = dp[i][j - 1] + GAP_USER;

        if (scoreDiag >= scoreUp && scoreDiag >= scoreLeft) {
          dp[i][j] = scoreDiag;
          traceback[i][j] = 1; // Diag
        } else if (scoreUp >= scoreLeft) {
          dp[i][j] = scoreUp;
          traceback[i][j] = 2; // Up
        } else {
          dp[i][j] = scoreLeft;
          traceback[i][j] = 3; // Left
        }
      }
    }

    let i = n;
    let j = m;
    const pairs = [];
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && traceback[i][j] === 1) {
        pairs.unshift({ uIdx: i - 1, aIdx: j - 1, type: 'match' });
        i--;
        j--;
      } else if (i > 0 && (j === 0 || traceback[i][j] === 2)) {
        pairs.unshift({ uIdx: i - 1, aIdx: null, type: 'unmatched_user' });
        i--;
      } else {
        j--;
      }
    }
    return pairs;
  }

  // Anchor Timestamp Interpolation (Absolute User Spelling Preservation)
  function interpolateAnchors(pairs, userWords, asrTokens, totalDuration) {
    const alignedWords = userWords.map(w => ({
      text: w.text, // Source of truth: Unaltered user text
      start: null,
      end: null,
      confidence: 0,
      isInterpolated: false
    }));

    // Step 1: Assign matched anchor timestamps
    for (const p of pairs) {
      if (p.aIdx !== null && p.type === 'match') {
        const asr = asrTokens[p.aIdx];
        alignedWords[p.uIdx].start = asr.start;
        alignedWords[p.uIdx].end = asr.end;
        alignedWords[p.uIdx].confidence = asr.confidence || 0.95;
        alignedWords[p.uIdx].isInterpolated = false;
      }
    }

    // Step 2: Proportionally interpolate gaps between anchors
    let k = 0;
    while (k < alignedWords.length) {
      if (alignedWords[k].start === null) {
        const prevAnchorIdx = k - 1;
        const prevEndTime = prevAnchorIdx >= 0 ? alignedWords[prevAnchorIdx].end : 0.0;

        let nextAnchorIdx = k;
        while (nextAnchorIdx < alignedWords.length && alignedWords[nextAnchorIdx].start === null) {
          nextAnchorIdx++;
        }
        const nextStartTime = nextAnchorIdx < alignedWords.length ? alignedWords[nextAnchorIdx].start : totalDuration;
        const spanDuration = Math.max(0.1, nextStartTime - prevEndTime);

        const segment = alignedWords.slice(k, nextAnchorIdx);
        const totalChars = segment.reduce((acc, item) => acc + Math.max(1, item.text.length), 0);

        let cursor = prevEndTime;
        for (let s = 0; s < segment.length; s++) {
          const idx = k + s;
          const charRatio = Math.max(1, alignedWords[idx].text.length) / totalChars;
          const dur = spanDuration * charRatio;

          alignedWords[idx].start = Math.round(cursor * 1000) / 1000;
          alignedWords[idx].end = Math.round((cursor + dur) * 1000) / 1000;
          alignedWords[idx].confidence = 0.5;
          alignedWords[idx].isInterpolated = true;
          cursor += dur;
        }
        k = nextAnchorIdx;
      } else {
        k++;
      }
    }
    return alignedWords;
  }

  // Chunk aligned words into natural subtitle cue blocks (3-6 words per block or max 2.8 seconds)
  function chunkWordsIntoCues(words) {
    if (!words || words.length === 0) return [];
    const cues = [];
    let currentCueWords = [];

    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      currentCueWords.push(w);

      const isLongEnough = currentCueWords.length >= 5;
      const duration = w.end - currentCueWords[0].start;
      const isTimeBreak = duration >= 2.5;
      const isPunctuationBreak = /[.!?؛؟]$/.test(w.text);
      const isNextGap = i < words.length - 1 && (words[i + 1].start - w.end > 0.6);

      if (isLongEnough || isTimeBreak || isPunctuationBreak || isNextGap || i === words.length - 1) {
        cues.push({
          id: 'cue_' + (cues.length + 1),
          start: currentCueWords[0].start,
          end: currentCueWords[currentCueWords.length - 1].end,
          text: currentCueWords.map(cw => cw.text).join(' '),
          words: currentCueWords.map(cw => ({ text: cw.text, start: cw.start, end: cw.end })),
          confidence: currentCueWords.some(cw => cw.isInterpolated) ? 0.65 : 0.95,
          isInterpolated: currentCueWords.some(cw => cw.isInterpolated)
        });
        currentCueWords = [];
      }
    }
    return cues;
  }

  /* ==========================================================================
     4. AUDIO DEMUXING & 16 KHZ RESAMPLING ENGINE
     ========================================================================== */
  async function extractAudio16kHz(file) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      throw new Error("Web Audio API is not supported in this browser.");
    }

    const audioCtx = new AudioContextClass();
    let arrayBuffer;
    try {
      arrayBuffer = await file.arrayBuffer();
    } catch (e) {
      audioCtx.close();
      throw new Error("Failed to read video file into browser memory.");
    }

    let decoded;
    try {
      decoded = await audioCtx.decodeAudioData(arrayBuffer);
    } catch (e) {
      audioCtx.close();
      // Graceful detection of video without audio track
      return null;
    }
    audioCtx.close();

    if (!decoded || decoded.numberOfChannels === 0 || decoded.duration === 0) {
      return null;
    }

    // Resample strictly to 16,000 Hz Mono in volatile memory
    const targetSampleRate = 16000;
    const targetLength = Math.ceil(decoded.duration * targetSampleRate);
    const offlineCtx = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(
      1,
      targetLength,
      targetSampleRate
    );

    const source = offlineCtx.createBufferSource();
    source.buffer = decoded;
    source.connect(offlineCtx.destination);
    source.start(0);

    const resampledBuffer = await offlineCtx.startRendering();
    return resampledBuffer;
  }

  /* ==========================================================================
     5. FAST CLIENT-SIDE SPEECH ENERGY & ASR ENGINE
     ========================================================================== */
  // Extracts Voice Activity & Energy Peaks to synthesize robust word anchor timestamps (Never emits empty text)
  function analyzeSpeechEnergyAnchors(audioBuffer, userWordsCount, userWords = []) {
    if (!audioBuffer) return [];
    const bursts = detectAcousticSpeechBursts(audioBuffer, 0.22);
    const targetWords = Math.max(1, userWordsCount);
    const anchors = [];

    const firstSpokenTimestamp = arguments.length > 3 ? arguments[3] : null;
    const speechOnset = (firstSpokenTimestamp !== null && firstSpokenTimestamp !== undefined)
      ? firstSpokenTimestamp
      : (typeof detectFirstSpokenTimestamp === 'function' ? detectFirstSpokenTimestamp(bursts) : (bursts && bursts[0] ? bursts[0].start : 0));

    const validBursts = (bursts || []).filter(b => b.start >= Math.max(0, speechOnset - 0.15));

    if (validBursts.length === 0) {
      const startOffset = speechOnset || 0;
      const remainingDur = Math.max(1, audioBuffer.duration - startOffset);
      const step = remainingDur / targetWords;
      for (let i = 0; i < targetWords; i++) {
        const wText = userWords[i] ? userWords[i].text : ('word_' + (i + 1));
        anchors.push({
          text: wText,
          start: Math.round((startOffset + i * step) * 1000) / 1000,
          end: Math.round((startOffset + (i + 1) * step - 0.05) * 1000) / 1000,
          confidence: 0.85
        });
      }
      return anchors;
    }

    const totalSpeechDuration = validBursts.reduce((acc, b) => acc + (b.end - b.start), 0);
    let wordIdx = 0;
    for (const b of validBursts) {
      const bDur = b.end - b.start;
      const numWordsInSeg = Math.max(1, Math.round((bDur / totalSpeechDuration) * targetWords));
      const wordDur = bDur / numWordsInSeg;

      for (let w = 0; w < numWordsInSeg && wordIdx < targetWords; w++) {
        const wStart = b.start + (w * wordDur);
        const wEnd = Math.min(b.end, wStart + wordDur * 0.88);
        const wText = userWords[wordIdx] ? userWords[wordIdx].text : ('word_' + (wordIdx + 1));
        anchors.push({
          text: wText,
          start: Math.round(wStart * 1000) / 1000,
          end: Math.round(wEnd * 1000) / 1000,
          confidence: 0.90
        });
        wordIdx++;
      }
    }

    while (anchors.length < targetWords) {
      const last = anchors[anchors.length - 1];
      const start = last ? last.end + 0.1 : speechOnset;
      const wText = userWords[anchors.length] ? userWords[anchors.length].text : ('word_' + (anchors.length + 1));
      anchors.push({
        text: wText,
        start: Math.round(start * 1000) / 1000,
        end: Math.round((start + 0.3) * 1000) / 1000,
        confidence: 0.8
      });
    }

    return anchors;
  }

  /* ==========================================================================
     6. MODEL STRATIFICATION & DOWNLOAD CONTROLLER (WHISPER BASE & TINY)
     ========================================================================== */
  const MODEL_CONFIGS = {
    base: {
      id: 'onnx-community/whisper-base',
      label: 'Whisper Base (~73 MB • High Accuracy)',
      cacheName: 'vantorkit-whisper-base-v1',
      sizeMb: 73,
      encoderUrl: 'https://huggingface.co/onnx-community/whisper-base/resolve/main/onnx/encoder_model_quantized.onnx',
      filesToCache: [
        'https://huggingface.co/onnx-community/whisper-base/resolve/main/onnx/encoder_model_quantized.onnx',
        'https://huggingface.co/onnx-community/whisper-base/resolve/main/onnx/decoder_model_merged_quantized.onnx',
        'https://huggingface.co/onnx-community/whisper-base/resolve/main/tokenizer.json',
        'https://huggingface.co/onnx-community/whisper-base/resolve/main/config.json'
      ]
    },
    tiny: {
      id: 'onnx-community/whisper-tiny',
      label: 'Whisper Tiny (~34 MB • Fast)',
      cacheName: 'vantorkit-whisper-tiny-v1',
      sizeMb: 34,
      encoderUrl: 'https://huggingface.co/onnx-community/whisper-tiny/resolve/main/onnx/encoder_model_quantized.onnx',
      filesToCache: [
        'https://huggingface.co/onnx-community/whisper-tiny/resolve/main/onnx/encoder_model_quantized.onnx',
        'https://huggingface.co/onnx-community/whisper-tiny/resolve/main/onnx/decoder_model_merged_quantized.onnx',
        'https://huggingface.co/onnx-community/whisper-tiny/resolve/main/tokenizer.json',
        'https://huggingface.co/onnx-community/whisper-tiny/resolve/main/config.json'
      ]
    }
  };

  async function checkModelCache() {
    const activeCfg = MODEL_CONFIGS[state.selectedModel] || MODEL_CONFIGS.base;
    try {
      if ('caches' in window) {
        const cache = await caches.open(activeCfg.cacheName);
        const hasEncoder = await cache.match(activeCfg.encoderUrl);
        if (hasEncoder) {
          state.isModelCached = true;
          updateModelUI();
          return true;
        }
      }
    } catch (e) {
      console.warn("Cache API inspection failed:", e);
    }
    state.isModelCached = false;
    updateModelUI();
    return false;
  }

  async function downloadModelWithProgress() {
    const activeCfg = MODEL_CONFIGS[state.selectedModel] || MODEL_CONFIGS.base;
    const btn = document.getElementById('modelDownloadBtn');
    const badge = document.getElementById('modelStatusBadge');
    if (state.isModelDownloading) return;

    const confirmed = window.confirm(`Download ${activeCfg.label} (~${activeCfg.sizeMb} MB)?\n\nThis neural network model will be cached permanently in your browser for offline forced alignment.`);
    if (!confirmed) return;

    state.isModelDownloading = true;
    if (btn) btn.disabled = true;

    try {
      const cache = await caches.open(activeCfg.cacheName);
      let downloadedFiles = 0;

      for (const url of activeCfg.filesToCache) {
        const existing = await cache.match(url);
        if (!existing) {
          if (badge) {
            badge.textContent = `${getTranslation('modelDownloading')} ${Math.round((downloadedFiles / activeCfg.filesToCache.length) * 100)}%`;
          }
          const response = await fetch(url);
          if (response.ok) {
            await cache.put(url, response.clone());
          }
        }
        downloadedFiles++;
      }

      state.isModelCached = true;
      state.isModelDownloading = false;
      showToast(getTranslation('toastDownloaded'));
      updateModelUI();
    } catch (err) {
      console.warn("Model download fallback to on-demand runtime:", err);
      state.isModelDownloading = false;
      if (btn) btn.disabled = false;
      if (badge) badge.textContent = "Offline Ready (Hybrid Mode)";
    }
  }

  function updateModelUI() {
    const btn = document.getElementById('modelDownloadBtn');
    const badge = document.getElementById('modelStatusBadge');
    if (!btn || !badge) return;

    const activeCfg = MODEL_CONFIGS[state.selectedModel] || MODEL_CONFIGS.base;

    if (state.isModelCached) {
      btn.style.display = 'none';
      badge.textContent = getTranslation('modelCachedBadge');
      badge.className = 'status-badge status-cached';
    } else {
      btn.style.display = 'inline-flex';
      btn.textContent = `${getTranslation('modelDownloadBtn')} (~${activeCfg.sizeMb} MB)`;
      btn.disabled = state.isModelDownloading;
      badge.textContent = `AI Speech Model Ready (~${activeCfg.sizeMb} MB)`;
      badge.className = 'status-badge status-ready';
    }
  }

  /* ==========================================================================
     7. HIGH PRECISION CANVAS RENDERER & DUAL-LAYER STUDIO
     ========================================================================== */
  function getActiveCueAndWord(currentTime) {
    let cueIdx = -1;
    let wordIdx = -1;

    if (!state.cues || state.cues.length === 0) {
      return { cueIdx, wordIdx };
    }

    const cue = state.cues.find((c, idx) => {
      if (currentTime >= c.start && currentTime <= c.end) {
        cueIdx = idx;
        return true;
      }
      return false;
    });

    if (cueIdx !== -1 && cue) {
      const words = (cue.words && cue.words.length > 0)
        ? cue.words
        : (cue.text ? cue.text.split(/\s+/).filter(Boolean).map(t => ({ text: t })) : []);

      if (words.length > 0) {
        const cueDuration = Math.max(0.001, cue.end - cue.start);
        for (let w = 0; w < words.length; w++) {
          const word = words[w];
          const wStart = (word.start !== undefined && word.start !== null)
            ? word.start
            : (cue.start + (w * (cueDuration / words.length)));
          const wEnd = (word.end !== undefined && word.end !== null)
            ? word.end
            : (wStart + (cueDuration / words.length));
          if (currentTime >= wStart && currentTime <= wEnd) {
            wordIdx = w;
            break;
          }
        }
        if (wordIdx === -1) {
          for (let w = words.length - 1; w >= 0; w--) {
            const word = words[w];
            const wStart = (word.start !== undefined && word.start !== null)
              ? word.start
              : (cue.start + (w * (cueDuration / words.length)));
            if (currentTime >= wStart) {
              wordIdx = w;
              break;
            }
          }
        }
        if (wordIdx === -1) {
          wordIdx = 0;
        }
      }
    }
    return { cueIdx, wordIdx };
  }

  /* --------------------------------------------------------------------------
     7.1 2-LAYER SMART CAPTION & ORNAMENT BITMAP CACHE + COLOR GRADING + WATERMARK
     Layer A: Pre-rendered static frame/ornament backgrounds (OffscreenCanvas LRU)
     Layer B: Active cue composed bitmap cache (deterministic hash -> <0.3ms blit)
     -------------------------------------------------------------------------- */
  function createFastOffscreen(w, h) {
    const cw = Math.max(2, Math.ceil(w));
    const ch = Math.max(2, Math.ceil(h));
    if (typeof OffscreenCanvas !== 'undefined') {
      return new OffscreenCanvas(cw, ch);
    }
    const c = document.createElement('canvas');
    c.width = cw;
    c.height = ch;
    return c;
  }

  let captionSubCanvas = null;
  let captionSubCtx = null;

  function getCaptionSubCanvas(w, h) {
    const neededW = Math.max(100, Math.ceil(w));
    const neededH = Math.max(60, Math.ceil(h));
    if (!captionSubCanvas || captionSubCanvas.width < neededW || captionSubCanvas.height < neededH) {
      captionSubCanvas = createFastOffscreen(Math.max(neededW, Math.ceil(w * 1.2)), Math.max(neededH, Math.ceil(h * 1.2)));
      captionSubCtx = captionSubCanvas.getContext('2d');
    }
    if (!captionSubCtx) {
      captionSubCtx = captionSubCanvas.getContext('2d');
    }
    return { subCanvas: captionSubCanvas, subCtx: captionSubCtx };
  }

  // Layer A Cache: Ornate Golden Borders / Frosted Glass / Pill Backgrounds (LRU max 16)
  const ornamentLayerCache = new Map();
  // Layer B Cache: Active Cue Composed Bitmap (single hot slot for current cue + style + anim step)
  let cueBitmapCache = { key: '', canvas: null, boxLeft: 0, boxTop: 0, boxW: 0, boxH: 0 };
  // Cached Cinema Vignette Offscreen Canvas
  let vignetteLayerCache = { key: '', canvas: null };

  function invalidateCaptionCaches() {
    cueBitmapCache.key = '';
    ornamentLayerCache.clear();
  }

  function getOrRenderFrameOrnament(bgType, bgW, bgH, bgColor, bgOpacity, glowColor, fontSize) {
    const w = Math.max(4, Math.ceil(bgW));
    const h = Math.max(4, Math.ceil(bgH));
    const pad = bgType === 'ornate-gold' ? 16 : 6;
    const totalW = w + pad * 2;
    const totalH = h + pad * 2;
    const key = `${bgType}|${w}x${h}|${bgColor}|${Number(bgOpacity).toFixed(2)}|${glowColor}|${Math.round(fontSize)}`;

    if (ornamentLayerCache.has(key)) {
      return { canvas: ornamentLayerCache.get(key), pad };
    }

    const oc = createFastOffscreen(totalW, totalH);
    const octx = oc.getContext('2d');
    const alpha = (bgOpacity !== undefined && bgOpacity !== null) ? bgOpacity : 0.6;

    if (bgType === 'ornate-gold') {
      // Royal Classical Ornate Golden Double-Border Frame (cached once on Layer A!)
      const r = Math.min(18, h * 0.22);
      octx.save();
      octx.globalAlpha = Math.max(0.45, alpha);
      const bgGrad = octx.createLinearGradient(pad, pad, pad, pad + h);
      bgGrad.addColorStop(0, 'rgba(12, 10, 8, 0.90)');
      bgGrad.addColorStop(1, 'rgba(20, 15, 10, 0.94)');
      octx.fillStyle = bgGrad;
      octx.beginPath();
      if (typeof octx.roundRect === 'function') octx.roundRect(pad, pad, w, h, r);
      else octx.rect(pad, pad, w, h);
      octx.fill();
      octx.restore();

      const goldGrad = octx.createLinearGradient(pad, pad, pad + w, pad + h);
      goldGrad.addColorStop(0, '#FDE68A');
      goldGrad.addColorStop(0.35, '#D97706');
      goldGrad.addColorStop(0.65, '#FCD34D');
      goldGrad.addColorStop(1, '#B45309');

      // Outer gold border
      octx.strokeStyle = goldGrad;
      octx.lineWidth = Math.max(2, Math.round(fontSize * 0.055));
      octx.beginPath();
      if (typeof octx.roundRect === 'function') octx.roundRect(pad, pad, w, h, r);
      else octx.rect(pad, pad, w, h);
      octx.stroke();

      // Inner filigree hairline border
      const inset = Math.max(4, Math.round(fontSize * 0.1));
      octx.strokeStyle = 'rgba(253, 230, 138, 0.55)';
      octx.lineWidth = 1.25;
      octx.beginPath();
      if (typeof octx.roundRect === 'function') octx.roundRect(pad + inset, pad + inset, w - inset * 2, h - inset * 2, Math.max(4, r - 4));
      else octx.rect(pad + inset, pad + inset, w - inset * 2, h - inset * 2);
      octx.stroke();

      // Corner diamond ornaments + top/bottom center medallions
      const dSize = Math.max(4, Math.round(fontSize * 0.11));
      const corners = [
        [pad + inset, pad + inset],
        [pad + w - inset, pad + inset],
        [pad + inset, pad + h - inset],
        [pad + w - inset, pad + h - inset],
        [pad + w / 2, pad],
        [pad + w / 2, pad + h]
      ];
      octx.fillStyle = '#FDE68A';
      for (let ci = 0; ci < corners.length; ci++) {
        const [cx, cy] = corners[ci];
        octx.beginPath();
        octx.moveTo(cx, cy - dSize);
        octx.lineTo(cx + dSize, cy);
        octx.lineTo(cx, cy + dSize);
        octx.lineTo(cx - dSize, cy);
        octx.closePath();
        octx.fill();
      }
    } else if (bgType === 'glass-box') {
      const r = Math.min(18, h / 2);
      octx.save();
      octx.globalAlpha = Math.max(0.35, alpha);
      octx.fillStyle = 'rgba(17, 19, 24, 0.72)';
      octx.beginPath();
      if (typeof octx.roundRect === 'function') octx.roundRect(pad, pad, w, h, r);
      else octx.rect(pad, pad, w, h);
      octx.fill();
      octx.globalAlpha = 0.9;
      octx.strokeStyle = 'rgba(255, 255, 255, 0.20)';
      octx.lineWidth = 1.5;
      octx.stroke();
      octx.restore();
    } else if (bgType === 'pill') {
      octx.save();
      octx.globalAlpha = alpha;
      octx.fillStyle = bgColor || '#000000';
      const r = h / 2;
      octx.beginPath();
      if (typeof octx.roundRect === 'function') octx.roundRect(pad, pad, w, h, r);
      else octx.rect(pad, pad, w, h);
      octx.fill();
      octx.restore();
    } else if (bgType === 'rect') {
      octx.save();
      octx.globalAlpha = alpha;
      octx.fillStyle = bgColor || '#000000';
      octx.fillRect(pad, pad, w, h);
      octx.restore();
    }

    if (ornamentLayerCache.size >= 16) {
      const firstKey = ornamentLayerCache.keys().next().value;
      ornamentLayerCache.delete(firstKey);
    }
    ornamentLayerCache.set(key, oc);
    return { canvas: oc, pad };
  }

  // Build GPU Canvas2D / CSS filter string for Cinema Color Grading
  function buildCanvasFilterString(cg) {
    if (!cg) return 'none';
    const b = cg.brightness !== undefined ? cg.brightness : 100;
    const c = cg.contrast !== undefined ? cg.contrast : 100;
    const s = cg.saturation !== undefined ? cg.saturation : 100;
    const w = cg.warmth !== undefined ? cg.warmth : 0;
    if (b === 100 && c === 100 && s === 100 && w === 0) return 'none';
    const parts = [];
    if (b !== 100) parts.push(`brightness(${(b / 100).toFixed(2)})`);
    if (c !== 100) parts.push(`contrast(${(c / 100).toFixed(2)})`);
    if (s !== 100) parts.push(`saturate(${(s / 100).toFixed(2)})`);
    if (w > 0) parts.push(`sepia(${(w / 140).toFixed(2)})`);
    if (w < 0) parts.push(`hue-rotate(${Math.round(w * 0.35)}deg)`);
    return parts.length > 0 ? parts.join(' ') : 'none';
  }

  function getCachedVignetteCanvas(w, h, vignetteStrength) {
    const key = `${w}x${h}|${Math.round(vignetteStrength)}`;
    if (vignetteLayerCache.key === key && vignetteLayerCache.canvas) {
      return vignetteLayerCache.canvas;
    }
    const oc = createFastOffscreen(w, h);
    const vctx = oc.getContext('2d');
    const cx = w / 2;
    const cy = h / 2;
    const innerR = Math.min(w, h) * 0.32;
    const outerR = Math.hypot(cx, cy);
    const alpha = Math.min(0.92, Math.max(0, (vignetteStrength / 100) * 0.95));
    const grad = vctx.createRadialGradient(cx, cy, innerR, cx, cy, outerR);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(0.65, `rgba(0,0,0,${(alpha * 0.32).toFixed(3)})`);
    grad.addColorStop(1, `rgba(0,0,0,${alpha.toFixed(3)})`);
    vctx.fillStyle = grad;
    vctx.fillRect(0, 0, w, h);
    vignetteLayerCache = { key, canvas: oc };
    return oc;
  }

  function applyColorGradingOverlay(ctx, w, h, cg) {
    if (!ctx || !cg) return;
    const warmth = cg.warmth || 0;
    if (warmth !== 0) {
      ctx.save();
      if (warmth > 0) {
        ctx.fillStyle = `rgba(255, 168, 56, ${Math.min(0.18, (warmth / 50) * 0.14).toFixed(3)})`;
      } else {
        ctx.fillStyle = `rgba(56, 189, 248, ${Math.min(0.18, (Math.abs(warmth) / 50) * 0.14).toFixed(3)})`;
      }
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }
    if (cg.vignette && cg.vignette > 0) {
      const vigCanvas = getCachedVignetteCanvas(w, h, cg.vignette);
      ctx.drawImage(vigCanvas, 0, 0, w, h);
    }
  }

  function applyPreviewColorFilter() {
    const video = document.getElementById('studioVideoPlayer');
    if (video) {
      video.style.filter = buildCanvasFilterString(state.colorGrade);
    }
  }

  // Reusable scratch canvas for Gold Shimmer metallic text mask (zero per-frame allocations)
  let shimmerScratchCanvas = null;
  let shimmerScratchCtx = null;
  function getShimmerScratchCanvas(w, h) {
    if (!shimmerScratchCanvas) {
      shimmerScratchCanvas = createFastOffscreen(Math.max(1, w), Math.max(1, h));
      shimmerScratchCtx = shimmerScratchCanvas.getContext('2d');
    } else if (shimmerScratchCanvas.width < w || shimmerScratchCanvas.height < h) {
      shimmerScratchCanvas.width = Math.max(shimmerScratchCanvas.width, w);
      shimmerScratchCanvas.height = Math.max(shimmerScratchCanvas.height, h);
    }
    return { canvas: shimmerScratchCanvas, ctx: shimmerScratchCtx };
  }

  // Deterministic Cinema Atmosphere Layer (Anamorphic 2.35:1 Bars + 28 Floating Gold Dust Motes)
  // Driven strictly by timeSec so preview and exported MP4 frames are 100% deterministic and lightweight.
  const GOLD_DUST_SEEDS = Array.from({ length: 28 }, (_, i) => ({
    x0: ((i * 37.618 + 13.7) % 100) / 100,
    y0: ((i * 61.389 + 29.3) % 100) / 100,
    vx: (((i % 7) - 3) * 0.0045) + 0.002,
    vy: -0.012 - ((i % 5) * 0.0055),
    radiusScale: 0.0014 + ((i % 4) * 0.00075),
    phase: i * 1.17,
    freq: 1.2 + (i % 5) * 0.45,
    hueWarm: (i % 3 === 0) ? '#FEF08A' : ((i % 3 === 1) ? '#FBBF24' : '#F59E0B')
  }));

  function renderAtmosphereLayer(ctx, w, h, timeSec, styling) {
    if (!ctx || !styling) return;
    const t = Number.isFinite(timeSec) ? timeSec : 0;

    // 1. Optional Anamorphic Cinema Bars (2.35:1 letterbox behind captions)
    if (styling.cinemaBarsEnabled && styling.cinemaBarsHeight > 0) {
      const pct = Math.max(0, Math.min(14, Number(styling.cinemaBarsHeight) || 0));
      const barH = Math.round(h * (pct / 100));
      if (barH > 0) {
        ctx.save();
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, w, barH);
        ctx.fillRect(0, h - barH, w, barH);
        ctx.restore();
      }
    }

    // 2. Optional Subtle Floating Gold Dust (28 deterministic glowing particles)
    if (styling.goldDustEnabled) {
      const baseDim = Math.min(w, h);
      ctx.save();
      for (let i = 0; i < GOLD_DUST_SEEDS.length; i++) {
        const p = GOLD_DUST_SEEDS[i];
        const rawX = p.x0 + p.vx * t + Math.sin(t * 0.7 + p.phase) * 0.014;
        const rawY = p.y0 + p.vy * t;
        const nx = ((rawX % 1) + 1) % 1;
        const ny = ((rawY % 1) + 1) % 1;
        const twinkle = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * p.freq + p.phase));
        const r = Math.max(1.2, baseDim * p.radiusScale);
        const px = nx * w;
        const py = ny * h;

        ctx.globalAlpha = twinkle * 0.55;
        ctx.fillStyle = p.hueWarm;
        ctx.beginPath();
        ctx.arc(px, py, r * 2.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = twinkle * 0.92;
        ctx.fillStyle = '#FFFBEB';
        ctx.beginPath();
        ctx.arc(px, py, r * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // Free-Form Interactive Channel Logo / Watermark Renderer (1:1 Preview === Export Parity)
  // drawSelectionUI MUST remain false during export so selection outlines & resize handles are never burned in!
  function renderWatermarkOverlay(ctx, w, h, wm, drawSelectionUI = false) {
    if (!ctx || !wm) {
      if (drawSelectionUI) state.lastRenderedLogoBox = null;
      return;
    }
    const imgSrc = wm.imageBitmap || wm.imageEl;
    if (!imgSrc) {
      if (drawSelectionUI) state.lastRenderedLogoBox = null;
      return;
    }
    const natW = imgSrc.width || imgSrc.naturalWidth || 0;
    const natH = imgSrc.height || imgSrc.naturalHeight || 0;
    if (!natW || !natH) return;

    const scale = Math.max(0.03, Math.min(0.45, wm.logoScale !== undefined ? wm.logoScale : ((wm.sizePercent || 12) / 100)));
    const targetW = Math.max(20, Math.round(w * scale));
    const targetH = Math.max(16, Math.round(targetW * (natH / natW)));

    let normX = wm.logoX;
    let normY = wm.logoY;
    if (!Number.isFinite(normX) || !Number.isFinite(normY)) {
      const corner = wm.corner || 'top-right';
      const padX = (Math.max(12, Math.min(w, h) * 0.032) + targetW / 2) / w;
      const padY = (Math.max(12, Math.min(w, h) * 0.032) + targetH / 2) / h;
      if (corner === 'top-left') { normX = padX; normY = padY; }
      else if (corner === 'bottom-right') { normX = 1 - padX; normY = 1 - padY; }
      else if (corner === 'bottom-left') { normX = padX; normY = 1 - padY; }
      else if (corner === 'center') { normX = 0.5; normY = 0.5; }
      else { normX = 1 - padX; normY = padY; }
    }

    const cx = Math.max(targetW * 0.25, Math.min(w - targetW * 0.25, normX * w));
    const cy = Math.max(targetH * 0.25, Math.min(h - targetH * 0.25, normY * h));
    const rotDeg = Math.max(-45, Math.min(45, Number(wm.logoRotation) || 0));
    const rotRad = (rotDeg * Math.PI) / 180;
    const shadowBlur = Math.max(0, Math.min(25, Number(wm.logoShadowBlur) || 0));

    ctx.save();
    ctx.translate(cx, cy);
    if (rotRad !== 0) ctx.rotate(rotRad);
    ctx.globalAlpha = Math.max(0.05, Math.min(1, wm.opacity !== undefined ? wm.opacity : 0.85));
    if (shadowBlur > 0) {
      ctx.shadowColor = wm.logoShadowColor || '#000000';
      ctx.shadowBlur = shadowBlur * (w / 1280);
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = Math.round(2 * (w / 1280));
    }
    ctx.drawImage(imgSrc, -targetW / 2, -targetH / 2, targetW, targetH);
    ctx.restore();

    const halfW = targetW / 2;
    const halfH = targetH / 2;
    const cosR = Math.cos(rotRad);
    const sinR = Math.sin(rotRad);
    const handleX = cx + (halfW * cosR - halfH * sinR);
    const handleY = cy + (halfW * sinR + halfH * cosR);

    if (drawSelectionUI || (ctx.canvas && ctx.canvas.id === 'studioCaptionCanvas')) {
      state.lastRenderedLogoBox = {
        cx,
        cy,
        halfW,
        halfH,
        left: cx - halfW,
        top: cy - halfH,
        right: cx + halfW,
        bottom: cy + halfH,
        rotationRad: rotRad,
        handleX,
        handleY
      };
    }

    // Preview-only selection outline & draggable corner resize handle (NEVER rendered in export!)
    if (drawSelectionUI) {
      ctx.save();
      ctx.translate(cx, cy);
      if (rotRad !== 0) ctx.rotate(rotRad);
      ctx.strokeStyle = wm.locked ? 'rgba(245, 158, 11, 0.85)' : 'rgba(124, 127, 242, 0.92)';
      ctx.lineWidth = Math.max(1.5, w * 0.0016);
      ctx.setLineDash([6, 4]);
      ctx.strokeRect(-halfW - 4, -halfH - 4, targetW + 8, targetH + 8);
      ctx.setLineDash([]);

      if (!wm.locked) {
        const hr = Math.max(6, Math.round(w * 0.0065));
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#7C7FF2';
        ctx.lineWidth = Math.max(2, w * 0.0018);
        ctx.beginPath();
        ctx.arc(halfW + 4, halfH + 4, hr, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // Parse cue text into multi-line word tokens supporting inline *keyword* accent markup
  function parseCueLinesWithKeywords(cue) {
    const rawText = (cue && cue.text) ? String(cue.text) : '';
    const rawLines = rawText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const linesToParse = rawLines.length > 0 ? rawLines : [rawText.trim()];
    const existingWords = (cue && Array.isArray(cue.words)) ? cue.words : [];
    const cueStart = (cue && Number.isFinite(cue.start)) ? cue.start : 0;
    const cueEnd = (cue && Number.isFinite(cue.end)) ? cue.end : (cueStart + 2);
    const cueDur = Math.max(0.001, cueEnd - cueStart);

    const parsedLines = [];
    let flatWordIdx = 0;
    let totalWordCount = 0;

    for (let li = 0; li < linesToParse.length; li++) {
      const lineStr = linesToParse[li];
      const segments = [];
      const regex = /\*([^*]+)\*/g;
      let lastIdx = 0;
      let match;
      while ((match = regex.exec(lineStr)) !== null) {
        if (match.index > lastIdx) {
          segments.push({ text: lineStr.slice(lastIdx, match.index), isKeyword: false });
        }
        segments.push({ text: match[1], isKeyword: true });
        lastIdx = regex.lastIndex;
      }
      if (lastIdx < lineStr.length) {
        segments.push({ text: lineStr.slice(lastIdx), isKeyword: false });
      }

      const lineTokens = [];
      for (let si = 0; si < segments.length; si++) {
        const seg = segments[si];
        const parts = seg.text.split(/\s+/).filter(Boolean);
        for (let pi = 0; pi < parts.length; pi++) {
          const cleanWord = parts[pi].replace(/\*/g, '');
          if (!cleanWord) continue;
          lineTokens.push({ text: cleanWord, isKeyword: seg.isKeyword });
          totalWordCount++;
        }
      }
      if (lineTokens.length > 0) parsedLines.push(lineTokens);
    }

    const flatWords = [];
    for (let li = 0; li < parsedLines.length; li++) {
      const lineTokens = parsedLines[li];
      for (let wi = 0; wi < lineTokens.length; wi++) {
        const tok = lineTokens[wi];
        const refWord = existingWords[flatWordIdx];
        const fallbackStart = cueStart + (flatWordIdx * (cueDur / Math.max(1, totalWordCount)));
        const fallbackEnd = fallbackStart + (cueDur / Math.max(1, totalWordCount));
        const wObj = {
          text: tok.text,
          isKeyword: tok.isKeyword,
          globalIdx: flatWordIdx,
          start: (refWord && Number.isFinite(refWord.start)) ? refWord.start : fallbackStart,
          end: (refWord && Number.isFinite(refWord.end)) ? refWord.end : fallbackEnd
        };
        lineTokens[wi] = wObj;
        flatWords.push(wObj);
        flatWordIdx++;
      }
    }

    return { lines: parsedLines, flatWords };
  }

  const ARABIC_DIACRITICS_RE = /[\u064B-\u065F\u0670]/;
  const ARABIC_DIACRITICS_STRIP_RE = /[\u064B-\u065F\u0670]/g;

  // Unicode Grapheme Cluster Splitter strictly preserving Arabic Harakat & Tashkeel
  function getGraphemeClusters(text) {
    if (!text) return [];
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
      try {
        const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
        return Array.from(segmenter.segment(text), s => s.segment);
      } catch (e) { }
    }
    const matches = text.match(/[\s\S][\u0300-\u036F\u064B-\u065F\u0670\u0640\u06D6-\u06ED]*/g);
    return matches || text.split('');
  }

  // Single Source of Truth for Caption Presentation Time (Preview === Export)
  function getEffectiveCaptionTimeSec(rawTimeSec) {
    const t = Number.isFinite(rawTimeSec) ? rawTimeSec : 0;
    const offset = Number.isFinite(state.globalSyncOffset) ? state.globalSyncOffset : 0;
    return t + offset;
  }

  // Master Unified Caption & Kinetic FX Renderer with 2-Layer Smart GPU Bitmap Caching
  function renderCaptionsAtTime(ctx, canvasWidth, canvasHeight, timeSec, styleState, clearBeforeDraw = false) {
    if (!ctx || !canvasWidth || !canvasHeight) return;

    if (clearBeforeDraw) {
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    }

    const currentTimeSeconds = Number.isFinite(timeSec) ? timeSec : 0;
    const styling = styleState || state.styling || {};

    // STEP 0: Render Cinema Atmosphere Layer (Anamorphic 2.35:1 Bars + Deterministic Floating Gold Dust)
    renderAtmosphereLayer(ctx, canvasWidth, canvasHeight, currentTimeSeconds, styling);

    if (!state.cues || state.cues.length === 0) {
      state.lastRenderedCaptionBox = null;
      return;
    }

    const cue = state.cues.find(c => currentTimeSeconds >= c.start && currentTimeSeconds <= c.end);
    if (!cue) {
      state.lastRenderedCaptionBox = null;
      return;
    }

    const isArabic = isArabicText(cue.text) || state.language === 'ar' || (document.getElementById('spokenLangSelect') && document.getElementById('spokenLangSelect').value === 'ar') || (document.documentElement.getAttribute('lang') === 'ar');
    const isRtl = isArabic || document.documentElement.getAttribute('dir') === 'rtl';

    const fontSize = Math.max(18, Math.round(((styling.fontSizePercent || 5.5) / 100) * canvasHeight));
    let fontName = styling.customFontName;
    if (!fontName) {
      if (isArabic) {
        fontName = (styling.fontFamily && !styling.fontFamily.includes('Plus Jakarta')) ? styling.fontFamily : "'Cairo', sans-serif";
      } else {
        fontName = styling.fontFamily || "'Cairo', sans-serif";
      }
    } else if (isArabic && fontName.includes('Plus Jakarta')) {
      fontName = "'Cairo', sans-serif";
    }
    const fontWeight = styling.customFontName ? 700 : getSafeCanvasFontWeight(fontName);
    const fontStyle = `${fontWeight} ${fontSize}px ${fontName}, -apple-system, sans-serif`;

    const { lines: parsedLines, flatWords: words } = parseCueLinesWithKeywords(cue);
    if (words.length === 0 || parsedLines.length === 0) return;

    const cueDuration = Math.max(0.001, cue.end - cue.start);
    const cueElapsed = currentTimeSeconds - cue.start;
    const cueRemaining = cue.end - currentTimeSeconds;
    const cueProgress = Math.min(1, Math.max(0, cueElapsed / cueDuration));

    let wordIdx = -1;
    for (let w = 0; w < words.length; w++) {
      const word = words[w];
      if (currentTimeSeconds >= word.start && currentTimeSeconds <= word.end) {
        wordIdx = w;
        break;
      }
    }
    if (wordIdx === -1) {
      for (let w = words.length - 1; w >= 0; w--) {
        if (currentTimeSeconds >= words[w].start) { wordIdx = w; break; }
      }
    }
    if (wordIdx === -1) wordIdx = 0;

    const animMode = styling.animationMode || 'slide-up';
    const isGoldShimmer = animMode === 'gold-shimmer';
    const isFocusPull = animMode === 'focus-pull';
    const isCurtainReveal = animMode === 'curtain-reveal';
    const isSlideUpActive = (animMode === 'slide-up') || (styling.slideUpFade && animMode !== 'none' && !isFocusPull && !isCurtainReveal);
    const inSlideIntro = isSlideUpActive && cueElapsed >= 0 && cueElapsed < 0.25;
    const introStep = inSlideIntro ? Math.round(cueElapsed * 40) : -1;

    // Focus-Pull timing: smooth blur/scale/fade entry over 280ms, cached sharp middle, gentle 180ms fade-out
    const focusInProgress = isFocusPull ? Math.min(1, Math.max(0, cueElapsed / 0.28)) : 1;
    const focusOutProgress = (isFocusPull && cueDuration > 0.5 && cueRemaining < 0.18)
      ? Math.min(1, Math.max(0, cueRemaining / 0.18))
      : 1;
    const inFocusAnim = isFocusPull && (focusInProgress < 1 || focusOutProgress < 1);
    const focusStep = inFocusAnim ? `${Math.round(focusInProgress * 22)}_${Math.round(focusOutProgress * 14)}` : 'sharp';

    // Masked Curtain Reveal timing: clipped vertical rise over 340ms, cached static after
    const curtainProgress = isCurtainReveal ? Math.min(1, Math.max(0, cueElapsed / 0.34)) : 1;
    const curtainStep = (isCurtainReveal && curtainProgress < 1) ? Math.round(curtainProgress * 26) : -1;

    // Gold Shimmer sweep phase (loops smoothly every 2.4s, quantized to 32 steps)
    const shimmerPhase = isGoldShimmer ? ((currentTimeSeconds % 2.4) / 2.4) : 0;
    const shimmerStep = isGoldShimmer ? Math.round(shimmerPhase * 32) : -1;

    const activeWordObj = words[wordIdx] || words[0];
    const activeWProgress = Math.min(1, Math.max(0, (currentTimeSeconds - activeWordObj.start) / Math.max(0.001, activeWordObj.end - activeWordObj.start)));

    let animStepKey = 'static';
    if (animMode === 'none') {
      animStepKey = `s:w${wordIdx}`;
    } else if (animMode === 'slide-up') {
      animStepKey = inSlideIntro ? `in:${introStep}:w${wordIdx}` : `st:w${wordIdx}`;
    } else if (isGoldShimmer) {
      animStepKey = `sh:${shimmerStep}:in:${introStep}:w${wordIdx}`;
    } else if (isFocusPull) {
      animStepKey = `fp:${focusStep}:w${wordIdx}`;
    } else if (isCurtainReveal) {
      animStepKey = `cr:${curtainStep}:w${wordIdx}`;
    } else if (animMode === 'pop') {
      animStepKey = `in:${introStep}:w${wordIdx}:p${Math.round(activeWProgress * 18)}`;
    } else if (animMode === 'karaoke-sweep') {
      animStepKey = `in:${introStep}:w${wordIdx}:k${Math.round(activeWProgress * 28)}`;
    } else if (animMode === 'typewriter') {
      const caretStep = styling.typewriterCursor ? Math.round((0.5 + 0.5 * Math.sin(currentTimeSeconds * Math.PI * 4)) * 6) : 0;
      animStepKey = `in:${introStep}:tw${Math.round(cueProgress * 45)}:c${caretStep}`;
    } else {
      animStepKey = `in:${introStep}:w${wordIdx}`;
    }

    const posXPct = styling.positionX !== undefined ? styling.positionX : 50;
    const posYPct = styling.positionY !== undefined ? styling.positionY : 82;
    const kwColor = styling.keywordColor || '#FBBF24';
    const kwEmph = styling.keywordEmphasis !== false ? 1 : 0;
    const diacOn = styling.diacriticsAccentEnabled ? 1 : 0;
    const diacColor = styling.diacriticsAccentColor || '#F59E0B';

    const styleHash = `${fontName}|${fontWeight}|${fontSize}|${posXPct}|${posYPct}|${styling.textColor}|${styling.highlightColor}|${kwColor}|${kwEmph}|${diacOn}|${diacColor}|${styling.outlineWidth}|${styling.outlineColor}|${styling.glowEnabled ? 1 : 0}|${styling.glowRadius}|${styling.glowColor}|${styling.bgType}|${styling.bgColor}|${styling.bgOpacity}|${animMode}|${styling.bounceIntensity}|${isRtl ? 1 : 0}`;
    const renderKey = `${cue.id}|${cue.start}|${cue.end}|${cue.text}|${canvasWidth}x${canvasHeight}|${styleHash}|${animStepKey}`;

    // LAYER B CACHE HIT: Single GPU blit (< 0.3ms!) — zero text shaping, zero shadowBlur!
    if (cueBitmapCache.key === renderKey && cueBitmapCache.canvas) {
      ctx.drawImage(
        cueBitmapCache.canvas,
        0, 0, cueBitmapCache.boxW, cueBitmapCache.boxH,
        cueBitmapCache.boxLeft, cueBitmapCache.boxTop, cueBitmapCache.boxW, cueBitmapCache.boxH
      );
      state.lastRenderedCaptionBox = {
        left: cueBitmapCache.boxLeft,
        top: cueBitmapCache.boxTop,
        right: cueBitmapCache.boxLeft + cueBitmapCache.boxW,
        bottom: cueBitmapCache.boxTop + cueBitmapCache.boxH
      };
      return;
    }

    // CACHE MISS: Measure multiline tokens and rasterize inside cropped caption sub-canvas
    ctx.font = fontStyle;
    const spaceWidth = Math.max(ctx.measureText(' ').width, Math.round(fontSize * (isRtl ? 0.42 : 0.28)));
    const lineMetrics = parsedLines.map(lineWords => {
      const widths = lineWords.map(w => {
        const m = ctx.measureText(w.text);
        let wWidth = m.width;
        if (isRtl) {
          const diacritics = (w.text.match(/[\u064B-\u065F\u0670\u0640]/g) || []).length;
          if (diacritics > 0) {
            const bboxWidth = (m.actualBoundingBoxRight !== undefined && m.actualBoundingBoxLeft !== undefined)
              ? (m.actualBoundingBoxRight + m.actualBoundingBoxLeft)
              : wWidth;
            wWidth = Math.max(wWidth, bboxWidth) + Math.min(Math.round(fontSize * 0.12), diacritics * 3);
          }
        }
        if (w.isKeyword && kwEmph) wWidth *= 1.07;
        return wWidth;
      });
      const totalW = widths.reduce((a, b) => a + b, 0) + (spaceWidth * Math.max(0, lineWords.length - 1));
      return { words: lineWords, widths, totalW };
    });

    const maxLineWidth = Math.max(...lineMetrics.map(lm => lm.totalW), 1);
    const lineHeightPx = Math.round(fontSize * (isRtl ? 1.52 : 1.32));
    const totalTextBlockH = parsedLines.length > 1
      ? (fontSize + (parsedLines.length - 1) * lineHeightPx)
      : fontSize;

    let lineAlpha = 1.0;
    let lineOffsetY = 0;
    let focusBlurPx = 0;
    let focusScale = 1.0;

    if (inSlideIntro) {
      const t = Math.min(1, Math.max(0, cueElapsed / 0.25));
      const easeOut = 1 - Math.pow(1 - t, 3);
      lineAlpha = easeOut;
      lineOffsetY = (1 - easeOut) * (12 * (canvasHeight / 720));
    }
    if (isFocusPull) {
      const easeIn = 1 - Math.pow(1 - focusInProgress, 3);
      lineAlpha = easeIn * focusOutProgress;
      focusBlurPx = (1 - easeIn) * (10 * (canvasHeight / 720));
      focusScale = 1.0 + (1 - easeIn) * 0.045;
    }
    let curtainRevealY = 0;
    if (isCurtainReveal && curtainProgress < 1) {
      const easeCurtain = 1 - Math.pow(1 - curtainProgress, 3);
      curtainRevealY = (1 - easeCurtain) * (totalTextBlockH + fontSize * 0.6);
      lineAlpha = Math.min(1, curtainProgress * 3.5);
    }

    const anchorCenterX = (posXPct / 100) * canvasWidth;
    const posY = (posYPct / 100) * canvasHeight;
    const effectivePosY = posY + lineOffsetY;

    const padX = Math.round(fontSize * (styling.bgType === 'ornate-gold' ? 0.72 : 0.48));
    const padY = isRtl ? Math.round(fontSize * (styling.bgType === 'ornate-gold' ? 0.68 : 0.55)) : Math.round(fontSize * 0.42);
    const bgWidth = maxLineWidth + (padX * 2);
    const bgHeight = totalTextBlockH + (padY * 2);
    const clampedCenterX = Math.max(bgWidth / 2 + 8, Math.min(canvasWidth - bgWidth / 2 - 8, anchorCenterX));
    const blockStartX = clampedCenterX - (maxLineWidth / 2);
    const bgX = blockStartX - padX;
    const bgY = effectivePosY - (bgHeight / 2);

    const bounceIntensity = styling.bounceIntensity || 1.15;
    const bounceMargin = Math.round(fontSize * (bounceIntensity - 1.0) * 1.5) + 18;
    const glowRadius = (styling.glowEnabled && styling.glowRadius > 0) ? styling.glowRadius : 0;
    const outlineW = (styling.outlineWidth || 0) * 2;
    const blurPad = Math.ceil(focusBlurPx * 2.5);
    const margin = Math.ceil(Math.max(padX + 24, glowRadius * 2 + outlineW + bounceMargin + blurPad + 26));

    const boxLeft = Math.max(0, Math.floor(blockStartX - padX - margin));
    const boxRight = Math.min(canvasWidth, Math.ceil(blockStartX + maxLineWidth + padX + margin));
    const boxTop = Math.max(0, Math.floor(posY - (bgHeight / 2) - margin));
    const boxBottom = Math.min(canvasHeight, Math.ceil(posY + lineOffsetY + (bgHeight / 2) + margin));
    const boxW = Math.max(1, boxRight - boxLeft);
    const boxH = Math.max(1, boxBottom - boxTop);

    const { subCanvas, subCtx } = getCaptionSubCanvas(boxW, boxH);
    subCtx.setTransform(1, 0, 0, 1, 0, 0);
    subCtx.clearRect(0, 0, boxW, boxH);

    let textTargetCtx = subCtx;
    let shimmerScratch = null;
    if (isGoldShimmer) {
      shimmerScratch = getShimmerScratchCanvas(boxW, boxH);
      shimmerScratch.ctx.setTransform(1, 0, 0, 1, 0, 0);
      shimmerScratch.ctx.clearRect(0, 0, boxW, boxH);
      textTargetCtx = shimmerScratch.ctx;
    }

    subCtx.save();
    try {
      subCtx.translate(-boxLeft, -boxTop);
      if (focusScale !== 1.0) {
        subCtx.translate(clampedCenterX, effectivePosY);
        subCtx.scale(focusScale, focusScale);
        subCtx.translate(-clampedCenterX, -effectivePosY);
      }
      if (focusBlurPx > 0.15) {
        subCtx.filter = `blur(${focusBlurPx.toFixed(1)}px)`;
      }

      // LAYER A: Composite pre-cached static frame / ornament background in < 0.1ms
      const effectiveBgType = animMode === 'glass-pill' ? 'glass-box' : (styling.bgType || 'none');
      if (effectiveBgType !== 'none') {
        const { canvas: ornCanvas, pad: ornPad } = getOrRenderFrameOrnament(
          effectiveBgType,
          bgWidth,
          bgHeight,
          styling.bgColor || '#000000',
          styling.bgOpacity,
          styling.glowColor || '#d97706',
          fontSize
        );
        subCtx.save();
        subCtx.globalAlpha = lineAlpha;
        subCtx.drawImage(ornCanvas, bgX - ornPad, bgY - ornPad);
        subCtx.restore();
      }

      textTargetCtx.save();
      if (isGoldShimmer) {
        textTargetCtx.translate(-boxLeft, -boxTop);
      }

      // Masked Curtain Reveal: clip strictly to caption text bounds
      if (isCurtainReveal && curtainProgress < 1) {
        textTargetCtx.beginPath();
        textTargetCtx.rect(bgX - 24, effectivePosY - (totalTextBlockH / 2) - fontSize * 0.45, bgWidth + 48, totalTextBlockH + fontSize * 0.9);
        textTargetCtx.clip();
      }

      textTargetCtx.font = fontStyle;
      textTargetCtx.textBaseline = 'middle';
      textTargetCtx.direction = isRtl ? 'rtl' : 'ltr';
      textTargetCtx.textAlign = 'center';
      textTargetCtx.globalAlpha = lineAlpha;

      const isTypewriter = animMode === 'typewriter';
      const isWordPop = animMode === 'pop';
      const isKaraokeSweep = animMode === 'karaoke-sweep';
      const isExtrusion = animMode === 'extrusion';

      const allWordClusters = words.map(w => getGraphemeClusters(w.text));
      const totalCueClusters = allWordClusters.reduce((sum, cl) => sum + cl.length, 0);
      const targetTypewriterClusters = Math.floor(cueProgress * totalCueClusters);
      let cumulativeClusterCount = 0;
      let activeCaretPos = null;
      let activeCaretY = effectivePosY;

      const firstLineCenterY = effectivePosY - ((parsedLines.length - 1) * lineHeightPx) / 2 + curtainRevealY;

      for (let li = 0; li < lineMetrics.length; li++) {
        const lm = lineMetrics[li];
        const lineCenterY = firstLineCenterY + (li * lineHeightPx);
        const lineStartX = clampedCenterX - (lm.totalW / 2);
        let currentEdge = isRtl ? (lineStartX + lm.totalW) : lineStartX;

        for (let wi = 0; wi < lm.words.length; wi++) {
          const w = lm.words[wi];
          const i = w.globalIdx;
          const wWidth = lm.widths[wi];
          const clusters = allWordClusters[i];
          const isWordActive = (i === wordIdx);

          const wordProgress = Math.min(1, Math.max(0, (currentTimeSeconds - w.start) / Math.max(0.001, w.end - w.start)));
          const wordCenterX = isRtl ? (currentEdge - (wWidth / 2)) : (currentEdge + (wWidth / 2));

          let drawText = w.text;
          let isVisible = true;
          if (isTypewriter) {
            let revealedClustersCount = 0;
            const hasWordTimings = w.start !== undefined && w.end !== undefined && w.end > w.start;
            if (hasWordTimings) {
              if (currentTimeSeconds < wStartSafe(w)) revealedClustersCount = 0;
              else if (currentTimeSeconds >= w.end) revealedClustersCount = clusters.length;
              else revealedClustersCount = Math.min(clusters.length, Math.max(1, Math.floor(wordProgress * clusters.length)));
            } else {
              const wordStartCluster = cumulativeClusterCount;
              const wordEndCluster = cumulativeClusterCount + clusters.length;
              if (targetTypewriterClusters >= wordEndCluster) revealedClustersCount = clusters.length;
              else if (targetTypewriterClusters <= wordStartCluster) revealedClustersCount = 0;
              else revealedClustersCount = Math.max(0, targetTypewriterClusters - wordStartCluster);
            }
            cumulativeClusterCount += clusters.length;

            if (revealedClustersCount === 0) isVisible = false;
            else drawText = clusters.slice(0, revealedClustersCount).join('');

            if (isVisible && activeCaretPos === null && (revealedClustersCount < clusters.length || i === words.length - 1 || currentTimeSeconds < w.end)) {
              textTargetCtx.font = fontStyle;
              const drawnWidth = textTargetCtx.measureText(drawText).width;
              activeCaretPos = isRtl ? (currentEdge - drawnWidth) : (currentEdge + drawnWidth);
              activeCaretY = lineCenterY;
            }
          }

          if (isVisible) {
            textTargetCtx.save();
            let scale = (w.isKeyword && kwEmph) ? 1.10 : 1.0;
            if ((isWordPop || (styling.wordBounce && animMode !== 'typewriter' && animMode !== 'none' && !isFocusPull && !isCurtainReveal)) && isWordActive) {
              if (wordProgress >= 0 && wordProgress <= 1.0) {
                scale *= (1.0 + (bounceIntensity - 1.0) * Math.sin(wordProgress * Math.PI));
              }
            }
            if (scale !== 1.0) {
              textTargetCtx.translate(wordCenterX, lineCenterY);
              textTargetCtx.scale(scale, scale);
              textTargetCtx.translate(-wordCenterX, -lineCenterY);
            }

            textTargetCtx.direction = isRtl ? 'rtl' : 'ltr';
            textTargetCtx.textAlign = 'center';
            textTargetCtx.textBaseline = 'middle';

            let fillStyle = w.isKeyword
              ? kwColor
              : (isWordActive ? (styling.highlightColor || '#fde047') : (styling.textColor || '#fffdf5'));

            if (isKaraokeSweep && !w.isKeyword) {
              if (i < wordIdx) fillStyle = styling.highlightColor || '#fde047';
              else if (i > wordIdx) fillStyle = styling.textColor || '#fffdf5';
              else {
                const wordLeft = wordCenterX - (wWidth / 2);
                const wordRight = wordCenterX + (wWidth / 2);
                if (Math.abs(wordRight - wordLeft) > 1) {
                  const grad = isRtl
                    ? textTargetCtx.createLinearGradient(wordRight, 0, wordLeft, 0)
                    : textTargetCtx.createLinearGradient(wordLeft, 0, wordRight, 0);
                  const p0 = Math.max(0, Math.min(1, wordProgress - 0.05));
                  const p1 = Math.min(1, Math.max(p0, wordProgress + 0.05));
                  grad.addColorStop(0, styling.highlightColor || '#fde047');
                  grad.addColorStop(p0, styling.highlightColor || '#fde047');
                  grad.addColorStop(p1, styling.textColor || '#fffdf5');
                  grad.addColorStop(1, styling.textColor || '#fffdf5');
                  fillStyle = grad;
                }
              }
            }

            if (styling.glowEnabled && styling.glowRadius > 0) {
              textTargetCtx.shadowColor = w.isKeyword
                ? kwColor
                : ((isWordActive && isKaraokeSweep) ? (styling.highlightColor || styling.glowColor || '#d97706') : (styling.glowColor || '#d97706'));
              textTargetCtx.shadowBlur = (isWordActive || w.isKeyword) ? styling.glowRadius * 1.2 : styling.glowRadius;
              textTargetCtx.shadowOffsetX = 0;
              textTargetCtx.shadowOffsetY = 0;
            } else {
              textTargetCtx.shadowBlur = 0;
              textTargetCtx.shadowColor = 'transparent';
            }

            if (isExtrusion) {
              const extrusionColor = styling.outlineColor || '#000000';
              for (let el = 4; el >= 1; el--) {
                textTargetCtx.save();
                textTargetCtx.globalAlpha = lineAlpha * (0.18 + el * 0.06);
                textTargetCtx.fillStyle = extrusionColor;
                textTargetCtx.shadowBlur = 0;
                textTargetCtx.shadowColor = 'transparent';
                textTargetCtx.fillText(drawText, wordCenterX + el, lineCenterY + el);
                textTargetCtx.restore();
              }
            }

            if (styling.outlineWidth > 0 && !isExtrusion) {
              textTargetCtx.strokeStyle = styling.outlineColor || '#000000';
              textTargetCtx.lineWidth = styling.outlineWidth * 2;
              textTargetCtx.lineJoin = 'round';
              textTargetCtx.lineCap = 'round';
              textTargetCtx.miterLimit = 2;
              textTargetCtx.strokeText(drawText, wordCenterX, lineCenterY);
            } else if (styling.outlineWidth > 0 && isExtrusion) {
              textTargetCtx.strokeStyle = styling.outlineColor || '#000000';
              textTargetCtx.lineWidth = Math.max(1, styling.outlineWidth * 0.75);
              textTargetCtx.lineJoin = 'round';
              textTargetCtx.strokeText(drawText, wordCenterX, lineCenterY);
            }

            // Independent Arabic Diacritics Accent (Ligature-Safe 2-Pass Composite)
            if (diacOn && ARABIC_DIACRITICS_RE.test(drawText)) {
              textTargetCtx.fillStyle = diacColor;
              textTargetCtx.fillText(drawText, wordCenterX, lineCenterY);
              const baseOnly = drawText.replace(ARABIC_DIACRITICS_STRIP_RE, '');
              textTargetCtx.shadowBlur = 0;
              textTargetCtx.shadowColor = 'transparent';
              textTargetCtx.fillStyle = fillStyle;
              textTargetCtx.fillText(baseOnly, wordCenterX, lineCenterY);
            } else {
              textTargetCtx.fillStyle = fillStyle;
              textTargetCtx.fillText(drawText, wordCenterX, lineCenterY);
            }

            textTargetCtx.restore();
          }

          currentEdge += isRtl ? -(wWidth + spaceWidth) : (wWidth + spaceWidth);
        }
      }

      if (isTypewriter && styling.typewriterCursor) {
        if (activeCaretPos === null) {
          activeCaretPos = isRtl
            ? (cueProgress >= 1 ? (blockStartX - 6) : (blockStartX + maxLineWidth))
            : (cueProgress >= 1 ? (blockStartX + maxLineWidth + 6) : blockStartX);
        }
        const caretAlpha = Math.max(0.12, 0.5 + 0.5 * Math.sin(currentTimeSeconds * Math.PI * 4));
        textTargetCtx.save();
        textTargetCtx.globalAlpha = lineAlpha * caretAlpha;
        textTargetCtx.fillStyle = styling.highlightColor || '#38bdf8';
        const caretW = Math.max(2.5, Math.round(fontSize * 0.08));
        const caretH = Math.round(fontSize * 0.90);
        const caretY = activeCaretY - (caretH / 2);
        if (typeof textTargetCtx.roundRect === 'function') {
          textTargetCtx.beginPath();
          textTargetCtx.roundRect(activeCaretPos - (caretW / 2), caretY, caretW, caretH, caretW / 2);
          textTargetCtx.fill();
        } else {
          textTargetCtx.fillRect(activeCaretPos - (caretW / 2), caretY, caretW, caretH);
        }
        textTargetCtx.restore();
      }

      textTargetCtx.restore();

      // Gold / Metallic Shimmer Sweep: composite angled specular light glint strictly across text pixels via source-atop
      if (isGoldShimmer && shimmerScratch) {
        const sctx = shimmerScratch.ctx;
        const sweepStart = -boxW * 0.35;
        const sweepSpan = boxW * 1.70;
        const bandCenterX = sweepStart + shimmerPhase * sweepSpan;
        const bandW = Math.max(54, boxW * 0.22);

        sctx.save();
        sctx.globalCompositeOperation = 'source-atop';
        const g = sctx.createLinearGradient(bandCenterX - bandW, 0, bandCenterX + bandW, boxH * 0.55);
        g.addColorStop(0.00, 'rgba(255, 245, 190, 0)');
        g.addColorStop(0.32, 'rgba(251, 191, 36, 0.45)');
        g.addColorStop(0.50, 'rgba(255, 253, 240, 0.92)');
        g.addColorStop(0.68, 'rgba(251, 191, 36, 0.45)');
        g.addColorStop(1.00, 'rgba(255, 245, 190, 0)');
        sctx.fillStyle = g;
        sctx.fillRect(0, 0, boxW, boxH);
        sctx.restore();

        subCtx.drawImage(shimmerScratch.canvas, 0, 0, boxW, boxH, boxLeft, boxTop, boxW, boxH);
      }

      subCtx.filter = 'none';
    } finally {
      subCtx.restore();
    }

    // Store composed bitmap in Layer B cache (reuses subCanvas with zero per-frame allocations)
    cueBitmapCache = {
      key: renderKey,
      canvas: subCanvas,
      boxLeft,
      boxTop,
      boxW,
      boxH
    };

    state.lastRenderedCaptionBox = {
      left: boxLeft,
      top: boxTop,
      right: boxLeft + boxW,
      bottom: boxTop + boxH
    };

    ctx.drawImage(subCanvas, 0, 0, boxW, boxH, boxLeft, boxTop, boxW, boxH);
  }

  function wStartSafe(w) {
    return (w && Number.isFinite(w.start)) ? w.start : 0;
  }

  // Live preview stage composite: color grading overlay + atmosphere + 2-layer cached captions + interactive watermark
  function renderCaptionsOnContext(ctx, canvasWidth, canvasHeight, currentTimeSeconds, clearBeforeDraw = true) {
    if (!ctx || !canvasWidth || !canvasHeight) return;
    if (clearBeforeDraw) {
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    }
    applyColorGradingOverlay(ctx, canvasWidth, canvasHeight, state.colorGrade);
    const captionTimeSec = getEffectiveCaptionTimeSec(currentTimeSeconds);
    renderCaptionsAtTime(ctx, canvasWidth, canvasHeight, captionTimeSec, state.styling, false);
    const showLogoHandles = !!(state.logoHovered || state.logoSelected);
    renderWatermarkOverlay(ctx, canvasWidth, canvasHeight, state.watermark, showLogoHandles);
  }

  const renderCaptionsOnCanvas = renderCaptionsOnContext;

  // Animation Loop for Dual-Layer Preview using requestVideoFrameCallback (fallback rAF)
  let rfcHandle = null;
  function startPlaybackCanvasLoop() {
    const video = document.getElementById('studioVideoPlayer');
    const canvas = document.getElementById('studioCaptionCanvas');
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d');

    function onVideoFrame(now, metadata) {
      if (video.paused || video.ended) return;
      const mediaTime = metadata && typeof metadata.mediaTime === 'number'
        ? metadata.mediaTime
        : video.currentTime;
      renderCaptionsOnCanvas(ctx, canvas.width, canvas.height, mediaTime);
      highlightTimelineCue(mediaTime);
      updateTransportUI(mediaTime, video.duration);

      if ('requestVideoFrameCallback' in video) {
        rfcHandle = video.requestVideoFrameCallback(onVideoFrame);
      } else {
        state.playbackAnimId = requestAnimationFrame(() => onVideoFrame(performance.now(), null));
      }
    }

    if ('requestVideoFrameCallback' in video) {
      if (rfcHandle !== null && 'cancelVideoFrameCallback' in video) {
        video.cancelVideoFrameCallback(rfcHandle);
      }
      rfcHandle = video.requestVideoFrameCallback(onVideoFrame);
    } else {
      if (state.playbackAnimId) cancelAnimationFrame(state.playbackAnimId);
      state.playbackAnimId = requestAnimationFrame(() => onVideoFrame(performance.now(), null));
    }
  }

  function stopPlaybackCanvasLoop() {
    const video = document.getElementById('studioVideoPlayer');
    if (video && 'cancelVideoFrameCallback' in video && rfcHandle !== null) {
      try { video.cancelVideoFrameCallback(rfcHandle); } catch (e) { }
      rfcHandle = null;
    }
    if (state.playbackAnimId) {
      cancelAnimationFrame(state.playbackAnimId);
      state.playbackAnimId = null;
    }
  }

  // Downscale live preview canvas to displayed client rect * DPR, eliminating 1080p GPU lag
  function resizeStudioCanvas() {
    const video = document.getElementById('studioVideoPlayer');
    const canvas = document.getElementById('studioCaptionCanvas');
    if (!video || !canvas) return;

    const rect = video.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      const ctx = canvas.getContext('2d');
      renderCaptionsOnCanvas(ctx, canvas.width, canvas.height, video.currentTime);
    }
  }

  /* ==========================================================================
     8. SYNTHETIC DEMO VIDEO GENERATOR (OFFLINE TEST ENGINE)
     ========================================================================== */
  async function generateOfflineDemoVideo() {
    const duration = 5.0; // 5 seconds clip
    const width = 1080;
    const height = 1920; // 9:16 mobile format
    const fps = 30;
    const totalFrames = duration * fps;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    // Create Synthetic Audio Context with harmonic speech chime
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const dest = audioCtx.createMediaStreamDestination();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 2.5);
    osc.connect(gain);
    gain.connect(dest);
    gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);

    const stream = canvas.captureStream(fps);
    if (dest.stream.getAudioTracks().length > 0) {
      stream.addTrack(dest.stream.getAudioTracks()[0]);
    }

    // MediaRecorder to package sample clip
    const mediaRecorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
    const chunks = [];
    mediaRecorder.ondataavailable = e => { if (e.data.size > 0) chunks.push(e.data); };

    const demoText = "VantorKit Auto Captions\nClient-Side Studio";
    let frame = 0;

    const recordPromise = new Promise(resolve => {
      mediaRecorder.onstop = () => {
        audioCtx.close();
        const blob = new Blob(chunks, { type: 'video/webm' });
        resolve(new File([blob], 'vantorkit-demo-clip.webm', { type: 'video/webm' }));
      };
    });

    mediaRecorder.start();

    // Render frames into canvas stream
    const interval = setInterval(() => {
      if (frame >= totalFrames) {
        clearInterval(interval);
        mediaRecorder.stop();
        return;
      }

      const progress = frame / totalFrames;
      // Gradient background
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, '#020617');
      grad.addColorStop(0.5, '#0f172a');
      grad.addColorStop(1, '#06b6d4');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Rotating neon badge
      ctx.save();
      ctx.translate(width / 2, height / 2 - 100);
      ctx.rotate(progress * Math.PI * 2);
      ctx.fillStyle = 'rgba(6, 182, 212, 0.4)';
      ctx.fillRect(-150, -150, 300, 300);
      ctx.restore();

      // Heading Text
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 64px -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(demoText.split('\n')[0], width / 2, height / 2 + 100);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '700 48px -apple-system, sans-serif';
      ctx.fillText(demoText.split('\n')[1], width / 2, height / 2 + 180);

      frame++;
    }, 1000 / fps);

    return await recordPromise;
  }

  /* ==========================================================================
     9. SUBTITLE EXPORT GENERATORS (.SRT, .VTT, .ASS)
     ========================================================================== */
  function formatTimestampSrt(seconds) {
    const pad = (n, len = 2) => String(Math.floor(n)).padStart(len, '0');
    const h = pad(seconds / 3600);
    const m = pad((seconds % 3600) / 60);
    const s = pad(seconds % 60);
    const ms = pad((seconds % 1) * 1000, 3);
    return `${h}:${m}:${s},${ms}`;
  }

  function formatTimestampVtt(seconds) {
    return formatTimestampSrt(seconds).replace(',', '.');
  }

  function formatTimestampAss(seconds) {
    const pad = (n, len = 2) => String(Math.floor(n)).padStart(len, '0');
    const h = String(Math.floor(seconds / 3600));
    const m = pad((seconds % 3600) / 60);
    const s = pad(seconds % 60);
    const cs = pad((seconds % 1) * 100, 2);
    return `${h}:${m}:${s}.${cs}`;
  }

  function generateSrt(cues) {
    return cues.map((cue, idx) => {
      return `${idx + 1}\n${formatTimestampSrt(cue.start)} --> ${formatTimestampSrt(cue.end)}\n${cue.text}\n`;
    }).join('\n');
  }

  function generateVtt(cues) {
    let out = 'WEBVTT - Generated by VantorKit Auto Captions\n\n';
    cues.forEach((cue, idx) => {
      out += `${idx + 1}\n${formatTimestampVtt(cue.start)} --> ${formatTimestampVtt(cue.end)}\n${cue.text}\n\n`;
    });
    return out;
  }

  /**
   * Reads current live values directly from the DOM inputs/selects
   * and synchronizes them into state.styling.
   */
  function syncStylingFromDOM() {
    if (!state.styling) {
      state.styling = {};
    }

    const presetSelect = document.getElementById('stylePresetSelect');
    if (presetSelect && presetSelect.value) {
      state.styling.preset = presetSelect.value;
    }

    const fontSelect = document.getElementById('fontFamilySelect');
    if (fontSelect && !state.styling.customFontName && fontSelect.value) {
      state.styling.fontFamily = fontSelect.value;
    }

    const fontSizeSlider = document.getElementById('fontSizeSlider');
    if (fontSizeSlider) {
      const pct = parseFloat(fontSizeSlider.value) || 5.5;
      state.styling.fontSizePercent = pct;
      state.styling.fontSize = Math.round(pct * 8.2);
    }

    const posYSlider = document.getElementById('positionYSlider');
    if (posYSlider) {
      state.styling.positionY = parseFloat(posYSlider.value) || 82;
    }
    const posXSlider = document.getElementById('positionXSlider');
    if (posXSlider) {
      state.styling.positionX = parseFloat(posXSlider.value) || 50;
    }

    const textColorPicker = document.getElementById('textColorPicker');
    if (textColorPicker && textColorPicker.value) {
      state.styling.textColor = textColorPicker.value;
    }

    const highlightColorPicker = document.getElementById('highlightColorPicker');
    if (highlightColorPicker && highlightColorPicker.value) {
      state.styling.highlightColor = highlightColorPicker.value;
    }

    const strokeWidthSlider = document.getElementById('strokeWidthSlider');
    if (strokeWidthSlider) {
      state.styling.outlineWidth = parseFloat(strokeWidthSlider.value);
    }

    const strokeColorPicker = document.getElementById('strokeColorPicker');
    if (strokeColorPicker && strokeColorPicker.value) {
      state.styling.outlineColor = strokeColorPicker.value;
    }

    const toggleGlow = document.getElementById('toggleGlow');
    if (toggleGlow) {
      state.styling.glowEnabled = toggleGlow.checked;
    }

    const glowRadiusSlider = document.getElementById('glowRadiusSlider');
    if (glowRadiusSlider) {
      state.styling.glowRadius = parseFloat(glowRadiusSlider.value) || 12;
    }

    const glowColorPicker = document.getElementById('glowColorPicker');
    if (glowColorPicker && glowColorPicker.value) {
      state.styling.glowColor = glowColorPicker.value;
    }

    const animationModeSelect = document.getElementById('animationModeSelect');
    if (animationModeSelect && animationModeSelect.value) {
      state.styling.animationMode = animationModeSelect.value;
    }

    const toggleTypewriterCursor = document.getElementById('toggleTypewriterCursor');
    if (toggleTypewriterCursor) {
      state.styling.typewriterCursor = toggleTypewriterCursor.checked;
    }

    const toggleSlideUp = document.getElementById('toggleSlideUp');
    if (toggleSlideUp) {
      state.styling.slideUpFade = toggleSlideUp.checked;
    }

    const bounceIntensitySlider = document.getElementById('bounceIntensitySlider');
    if (bounceIntensitySlider) {
      state.styling.bounceIntensity = parseFloat(bounceIntensitySlider.value) || 1.15;
    }

    const bgTypeSelect = document.getElementById('bgTypeSelect');
    if (bgTypeSelect && bgTypeSelect.value) {
      state.styling.bgType = bgTypeSelect.value;
    }

    const bgOpacitySlider = document.getElementById('bgOpacitySlider');
    if (bgOpacitySlider) {
      state.styling.bgOpacity = parseFloat(bgOpacitySlider.value);
    }

    const kwColor = document.getElementById('keywordColorPicker');
    if (kwColor && kwColor.value) state.styling.keywordColor = kwColor.value;
    const kwEmph = document.getElementById('toggleKeywordEmphasis');
    if (kwEmph) state.styling.keywordEmphasis = !!kwEmph.checked;

    const diacToggle = document.getElementById('toggleDiacriticsAccent');
    if (diacToggle) state.styling.diacriticsAccentEnabled = !!diacToggle.checked;
    const diacColor = document.getElementById('diacriticsColorPicker');
    if (diacColor && diacColor.value) state.styling.diacriticsAccentColor = diacColor.value;

    const barsToggle = document.getElementById('toggleCinemaBars');
    if (barsToggle) state.styling.cinemaBarsEnabled = !!barsToggle.checked;
    const barsSlider = document.getElementById('cinemaBarsSlider');
    if (barsSlider) state.styling.cinemaBarsHeight = parseFloat(barsSlider.value) || 0;
    const dustToggle = document.getElementById('toggleGoldDust');
    if (dustToggle) state.styling.goldDustEnabled = !!dustToggle.checked;

    return state.styling;
  }

  /**
   * Converts Hex color (#rrggbb) to ASS &HAABBGGRR& color format.
   * In SubStation Alpha (.ass), colors MUST be formatted as &HAABBGGRR& where AA = 00 is 100% OPAQUE
   * and AA = FF is 100% TRANSPARENT, and channels are reversed (BBGGRR, NOT RRGGBB!).
   */
  function hexToAss(hex, transparency = 0) {
    let clean = String(hex || '#FFFFFF').replace('#', '').trim();
    if (clean.length === 3) {
      clean = clean.split('').map(c => c + c).join('');
    }
    const r = clean.substring(0, 2) || 'FF';
    const g = clean.substring(2, 4) || 'FF';
    const b = clean.substring(4, 6) || 'FF';
    let a = '00';
    if (typeof transparency === 'number') {
      a = Math.max(0, Math.min(255, Math.round(transparency * 255)))
        .toString(16).padStart(2, '0').toUpperCase();
    } else if (typeof transparency === 'string') {
      a = transparency.replace('&H', '').replace('&', '').padStart(2, '0').toUpperCase();
    }
    return `&H${a}${b}${g}${r}&`.toUpperCase();
  }

  function hexToAssColor(hex, alphaHexOrPercent = '00') {
    return hexToAss(hex, alphaHexOrPercent);
  }

  /**
   * Generates High-Fidelity Advanced SubStation Alpha (.ass) subtitles with full kinetic FX.
   * Maps Cairo Arabic typography, Harakat, and all kinetic animations to native ASS override tags.
   */
  function generateStyledAssSubtitles(cues, styling, videoWidth = 1920, videoHeight = 1080) {
    if (!cues || cues.length === 0) return '';
    styling = styling || state.styling || {};

    const animMode = styling.animationMode || 'slide-up';
    const isRtl = cues.some(c => isArabicText(c.text)) || state.language === 'ar';

    // Font selection: Custom uploaded font (if provided) or Cairo for Arabic typography & bundled TTF
    let font = styling.customFontName || (typeof state !== 'undefined' && (state.customFontFamily || state.customFontName)) || 'Cairo';

    // 1080p Resolution Scaling:
    // Multiply UI fontSize by 2.35 (minimum 92 for 1080p)
    // Multiply strokeWidth by 2.2 (minimum 4.5)
    const uiFontSize = styling.fontSize || Math.round(((styling.fontSizePercent || 5.5) / 100) * 800) || 45;
    const assFontSize = Math.max(92, Math.round(uiFontSize * 2.35));

    const uiStroke = (styling.outlineWidth !== undefined && styling.outlineWidth !== null) ? styling.outlineWidth : 3;
    const scaledStroke = Math.max(4.5, Math.round(uiStroke * 2.2 * 10) / 10);

    // Map vertical position accurately to 1080p
    const posYPercent = (styling.positionY !== undefined && styling.positionY !== null) ? styling.positionY : (styling.posY !== undefined ? styling.posY : 82);
    const assY = Math.round((posYPercent / 100) * videoHeight);
    const centerX = Math.round(videoWidth / 2); // 960 for 1920

    // Colors in ASS &HAABBGGRR& format
    const assTextColor = hexToAss(styling.textColor || '#fffdf5', 0);
    const assActiveColor = hexToAss(styling.highlightColor || '#fde047', 0);
    const assStrokeColor = hexToAss(styling.outlineColor || '#000000', 0);
    const assGlowColor = hexToAss(styling.glowColor || '#d97706', 0);
    const backAlpha = 1 - (styling.bgOpacity !== undefined ? styling.bgOpacity : 0.6);
    const assBackColor = hexToAss(styling.bgColor || '#000000', backAlpha);

    // Scaled Glow Blur and Border
    const glowRadius = (styling.glowRadius !== undefined && styling.glowRadius !== null) ? styling.glowRadius : 12;
    const scaledGlowBord = Math.round(scaledStroke + Math.max(6, glowRadius * 1.5));
    const scaledGlowBlur = Math.round(Math.max(8, glowRadius * 1.8));

    const isGlowActive = !!(
      styling.glowEnabled ||
      styling.preset === 'poetic' ||
      styling.preset === 'neon' ||
      (styling.glowRadius && styling.glowRadius > 0 && styling.glowEnabled !== false)
    );

    const borderStyle = (styling.bgType && styling.bgType !== 'none') ? 3 : 1;
    const marginV = Math.max(20, Math.round(videoHeight * (1 - posYPercent / 100)));

    let out = `[Script Info]
Title: VantorKit Kinetic Subtitles (Libass Ultra-Fidelity)
ScriptType: v4.00+
WrapStyle: 0
ScaledBorderAndShadow: yes
YCbCr Matrix: TV.709
PlayResX: ${videoWidth}
PlayResY: ${videoHeight}

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: MainStyle,${font},${assFontSize},${assTextColor},${assActiveColor},${assStrokeColor},${assBackColor},-1,0,0,0,100,100,0,0,${borderStyle},${scaledStroke},0,2,30,30,${marginV},-1
Style: Default,${font},${assFontSize},${assTextColor},${assActiveColor},${assStrokeColor},${assBackColor},-1,0,0,0,100,100,0,0,${borderStyle},${scaledStroke},0,2,30,30,${marginV},-1
Style: GlowStyle,${font},${assFontSize},${assGlowColor},${assGlowColor},${assGlowColor},&HFF000000&,-1,0,0,0,100,100,0,0,1,${scaledGlowBord},0,2,30,30,${marginV},-1
Style: Glow,${font},${assFontSize},${assGlowColor},${assGlowColor},${assGlowColor},&HFF000000&,-1,0,0,0,100,100,0,0,1,${scaledGlowBord},0,2,30,30,${marginV},-1
Style: KaraokeStyle,${font},${assFontSize},${assActiveColor},${assTextColor},${assStrokeColor},${assBackColor},-1,0,0,0,100,100,0,0,${borderStyle},${scaledStroke},0,2,30,30,${marginV},-1
Style: ExtrusionStyle,${font},${assFontSize},${assStrokeColor},${assStrokeColor},${assStrokeColor},&HFF000000&,-1,0,0,0,100,100,0,0,1,${scaledStroke},0,2,30,30,${marginV},-1
Style: Extrusion,${font},${assFontSize},${assStrokeColor},${assStrokeColor},${assStrokeColor},&HFF000000&,-1,0,0,0,100,100,0,0,1,${scaledStroke},0,2,30,30,${marginV},-1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
`;

    cues.forEach(cue => {
      const start = formatTimestampAss(cue.start);
      const end = formatTimestampAss(cue.end);
      const cueDur = Math.max(0.1, cue.end - cue.start);
      const cueText = (cue.text || '').replace(/[\r\n]+/g, ' ').trim();
      if (!cueText) return;

      const isCueRtl = isRtl || isArabicText(cueText);
      const rlm = isCueRtl ? '\u200F' : '';

      const words = cue.words && cue.words.length > 0
        ? cue.words
        : cueText.split(/\s+/).map((w, idx, arr) => ({
          text: w,
          start: cue.start + (idx / arr.length) * cueDur,
          end: cue.start + ((idx + 1) / arr.length) * cueDur
        }));

      // Effect 1: Royal Poetic Glow / Cinematic Slide-Up (Dual-Layer Entry)
      if (animMode === 'slide-up' || animMode === 'royal-glow' || (!animMode && styling.preset === 'poetic')) {
        const moveTag = (styling.slideUpFade !== false)
          ? `\\move(${centerX},${assY + 35},${centerX},${assY},0,240)\\fad(220,160)`
          : `\\pos(${centerX},${assY})`;
        if (isGlowActive) {
          out += `Dialogue: 0,${start},${end},GlowStyle,,0,0,0,,{${moveTag}\\bord${scaledGlowBord}\\blur${scaledGlowBlur}\\1c${assGlowColor}\\3c${assGlowColor}\\4c${assGlowColor}}${rlm}${cueText}\n`;
        }
        out += `Dialogue: 1,${start},${end},MainStyle,,0,0,0,,{${moveTag}\\bord${scaledStroke}\\blur0.6\\1c${assTextColor}\\3c${assStrokeColor}}${rlm}${cueText}\n`;
        return;
      }

      // Effect 2: Canva Typewriter (Progressive Reveal + Blinking Accent Caret)
      if (animMode === 'typewriter') {
        const showCursor = styling.typewriterCursor !== false;
        for (let wi = 0; wi < words.length; wi++) {
          const wStart = formatTimestampAss(words[wi].start);
          const wEnd = formatTimestampAss((wi < words.length - 1) ? words[wi + 1].start : cue.end);
          const subText = words.slice(0, wi + 1).map(w => w.text).join(' ');
          const cursorTag = (showCursor && wi < words.length - 1) ? `{\\1c${assActiveColor}}|{\\1c${assTextColor}}` : '';
          if (isGlowActive) {
            out += `Dialogue: 0,${wStart},${wEnd},GlowStyle,,0,0,0,,{\\pos(${centerX},${assY})\\bord${scaledGlowBord}\\blur${scaledGlowBlur}\\1c${assGlowColor}\\3c${assGlowColor}\\4c${assGlowColor}}${rlm}${subText}\n`;
          }
          out += `Dialogue: 1,${wStart},${wEnd},MainStyle,,0,0,0,,{\\pos(${centerX},${assY})\\bord${scaledStroke}\\blur0.6\\1c${assTextColor}\\3c${assStrokeColor}}${rlm}${subText}${cursorTag}\n`;
        }
        return;
      }

      // Effect 3: Submagic Word Pop / Bounce / Glass Pill (Word-by-Word Kinetic Pop)
      if (animMode === 'pop' || animMode === 'bounce' || animMode === 'word-pop' || animMode === 'glass-pill') {
        for (let wi = 0; wi < words.length; wi++) {
          const w = words[wi];
          const wStart = formatTimestampAss(w.start);
          const wEnd = formatTimestampAss((wi < words.length - 1) ? Math.max(w.start + 0.08, words[wi + 1].start) : cue.end);

          const lineWords = words.map((currW, ci) => {
            if (ci === wi) {
              return `{\\1c${assActiveColor}\\fscx125\\fscy125\\t(0,180,\\fscx108\\fscy108)}${currW.text}{\\rMainStyle\\bord${scaledStroke}\\blur0.6\\1c${assTextColor}\\3c${assStrokeColor}}`;
            }
            return currW.text;
          }).join(' ');

          if (isGlowActive) {
            out += `Dialogue: 0,${wStart},${wEnd},GlowStyle,,0,0,0,,{\\pos(${centerX},${assY})\\bord${scaledGlowBord}\\blur${scaledGlowBlur}\\1c${assGlowColor}\\3c${assGlowColor}\\4c${assGlowColor}}${rlm}${cueText}\n`;
          }
          out += `Dialogue: 1,${wStart},${wEnd},MainStyle,,0,0,0,,{\\pos(${centerX},${assY})\\bord${scaledStroke}\\blur0.6\\1c${assTextColor}\\3c${assStrokeColor}}${rlm}${lineWords}\n`;
        }
        return;
      }

      // Effect 4: CapCut RTL Karaoke Sweep (\kf Fill Tags)
      if (animMode === 'karaoke-sweep' || animMode === 'karaoke') {
        const karaokeWords = words.map(w => {
          const cs = Math.max(1, Math.round((Math.max(w.start + 0.05, w.end) - w.start) * 100));
          return `{\\kf${cs}}${w.text}`;
        }).join(' ');

        if (isGlowActive) {
          out += `Dialogue: 0,${start},${end},GlowStyle,,0,0,0,,{\\pos(${centerX},${assY})\\bord${scaledGlowBord}\\blur${scaledGlowBlur}\\1c${assGlowColor}\\3c${assGlowColor}\\4c${assGlowColor}}${rlm}${cueText}\n`;
        }
        out += `Dialogue: 1,${start},${end},KaraokeStyle,,0,0,0,,{\\pos(${centerX},${assY})\\bord${scaledStroke}\\blur0.6}${rlm}${karaokeWords}\n`;
        return;
      }

      // Effect 5: 3D Extrusion Shadow
      if (animMode === 'extrusion') {
        out += `Dialogue: 0,${start},${end},ExtrusionStyle,,0,0,0,,{\\pos(${centerX + 5},${assY + 5})\\bord${scaledStroke}\\1c${assStrokeColor}\\3c${assStrokeColor}}${rlm}${cueText}\n`;
        out += `Dialogue: 1,${start},${end},MainStyle,,0,0,0,,{\\pos(${centerX},${assY})\\bord${scaledStroke}\\blur0.6\\1c${assTextColor}\\3c${assStrokeColor}}${rlm}${cueText}\n`;
        return;
      }

      // Default: Clean Static Display
      if (isGlowActive) {
        out += `Dialogue: 0,${start},${end},GlowStyle,,0,0,0,,{\\pos(${centerX},${assY})\\bord${scaledGlowBord}\\blur${scaledGlowBlur}\\1c${assGlowColor}\\3c${assGlowColor}\\4c${assGlowColor}}${rlm}${cueText}\n`;
      }
      out += `Dialogue: 1,${start},${end},MainStyle,,0,0,0,,{\\pos(${centerX},${assY})\\bord${scaledStroke}\\blur0.6\\1c${assTextColor}\\3c${assStrokeColor}}${rlm}${cueText}\n`;
    });

    return out;
  }

  function generateAss(cues, styling) {
    return generateStyledAssSubtitles(cues, styling, 1920, 1080);
  }

  function triggerDownload(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(getTranslation('toastDownloaded'));
  }

  /* ==========================================================================
     9.5 SUBTITLE FILE IMPORT ENGINE (.SRT / .VTT / .ASS)
     ========================================================================== */

  /**
   * Decode ArrayBuffer to string with fail-safe Arabic & UTF-8 handling.
   * Eliminates "ط / ظ" mojibake by decoding UTF-8 first and only falling back to windows-1256 on \uFFFD.
   */
  async function decodeSubtitleBuffer(buffer) {
    const bytes = new Uint8Array(buffer);
    // Check for explicit UTF-16 BOMs
    if (bytes[0] === 0xFF && bytes[1] === 0xFE) {
      return new TextDecoder('utf-16le').decode(buffer).replace(/^\uFEFF/, '');
    }
    if (bytes[0] === 0xFE && bytes[1] === 0xFF) {
      return new TextDecoder('utf-16be').decode(buffer).replace(/^\uFEFF/, '');
    }

    // 1. Decode FIRST using standard non-fatal UTF-8
    let text = new TextDecoder('utf-8', { fatal: false }).decode(buffer);
    // 2. Strip UTF-8 BOM if present
    text = text.replace(/^\uFEFF/, '');
    // 3. ONLY fallback to windows-1256 if text contains replacement characters (\uFFFD)
    if (text.includes('\uFFFD')) {
      try {
        const winText = new TextDecoder('windows-1256').decode(buffer);
        if (winText && !winText.includes('\uFFFD')) {
          text = winText;
        } else if (winText) {
          text = winText;
        }
      } catch (err) {
        console.warn("windows-1256 decoding fallback error:", err);
      }
    }
    return text;
  }

  /**
   * Parse SRT timestamp: HH:MM:SS,mmm or HH:MM:SS.mmm -> seconds.
   */
  function parseSrtTimestamp(ts) {
    if (!ts) return 0;
    const m = ts.trim().match(/^(\d+):(\d{2}):(\d{2})[,\.](\d{1,3})$/);
    if (!m) return 0;
    return parseInt(m[1]) * 3600 + parseInt(m[2]) * 60 + parseInt(m[3]) + parseInt(m[4].padEnd(3, '0')) / 1000;
  }

  /**
   * Parse VTT timestamp: [HH:]MM:SS.mmm -> seconds.
   */
  function parseVttTimestamp(ts) {
    if (!ts) return 0;
    const parts = ts.trim().split(':');
    if (parts.length === 3) {
      return parseInt(parts[0]) * 3600 + parseInt(parts[1]) * 60 + parseFloat(parts[2]);
    } else if (parts.length === 2) {
      return parseInt(parts[0]) * 60 + parseFloat(parts[1]);
    }
    return 0;
  }

  /**
   * Strip inline formatting tags from subtitle text.
   * Handles SRT HTML tags, ASS override blocks, and VTT cue settings.
   */
  function stripSubtitleTags(text) {
    if (!text) return '';
    return text
      .replace(/\{[^}]*\}/g, '')          // ASS override blocks {\an8}, {\pos(...)}, etc.
      .replace(/<[^>]+>/g, '')             // HTML tags <b>, <i>, <font color="...">...
      .replace(/\{\\N\}/gi, ' ')           // ASS hard line break
      .replace(/\{\\n\}/gi, ' ')           // ASS soft line break
      .replace(/\\N/g, ' ')               // ASS \N in text
      .replace(/\\n/g, ' ')               // ASS \n in text
      .replace(/  +/g, ' ')               // collapse double spaces
      .trim();
  }

  /**
   * Build cue word timings by proportional character-length interpolation.
   */
  function buildWordTimings(text, start, end) {
    const rawWords = (text || '').split(/\s+/).filter(Boolean);
    if (rawWords.length === 0) return [];
    const span = Math.max(0.1, end - start);
    const totalChars = rawWords.reduce((acc, w) => acc + Math.max(1, w.length), 0);
    let cur = start;
    return rawWords.map(wText => {
      const ratio = Math.max(1, wText.length) / totalChars;
      const wDur = span * ratio;
      const wStart = Math.round(cur * 1000) / 1000;
      const wEnd = Math.round((cur + wDur * 0.92) * 1000) / 1000;
      cur += wDur;
      return { text: wText, start: wStart, end: wEnd };
    });
  }

  /**
   * Parse SRT file text -> array of cue objects.
   */
  function parseSrt(text) {
    const cues = [];
    const blocks = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split(/\n{2,}/);
    for (const block of blocks) {
      const lines = block.trim().split('\n');
      if (lines.length < 2) continue;
      // Find timestamp line
      let tsLine = -1;
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].includes('-->')) { tsLine = i; break; }
      }
      if (tsLine < 0) continue;
      const tsParts = lines[tsLine].split('-->');
      if (tsParts.length < 2) continue;
      const start = parseSrtTimestamp(tsParts[0].trim());
      // Also handle end timestamps with position tags: 00:00:01,000 --> 00:00:02,000 X1:0 ...
      const endRaw = tsParts[1].trim().split(/\s+/)[0];
      const end = parseSrtTimestamp(endRaw);
      if (end <= 0 && start <= 0) continue;
      const textLines = lines.slice(tsLine + 1).map(l => stripSubtitleTags(l)).filter(Boolean);
      if (textLines.length === 0) continue;
      const cueText = textLines.join(' ');
      cues.push({
        id: 'srt_cue_' + (cues.length + 1),
        start,
        end: Math.max(start + 0.1, end),
        text: cueText,
        words: buildWordTimings(cueText, start, Math.max(start + 0.1, end)),
        confidence: 0.95,
        isInterpolated: false
      });
    }
    return cues;
  }

  /**
   * Parse WebVTT file text -> array of cue objects.
   */
  function parseVtt(text) {
    const cues = [];
    const normalized = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    const blocks = normalized.split(/\n{2,}/);
    for (const block of blocks) {
      const lines = block.trim().split('\n');
      if (!lines.length) continue;
      // Skip header/meta blocks
      const firstLine = lines[0].trim();
      if (
        firstLine.startsWith('WEBVTT') ||
        firstLine.startsWith('NOTE') ||
        firstLine.startsWith('STYLE') ||
        firstLine.startsWith('REGION')
      ) continue;
      // Find timestamp line
      let tsLine = -1;
      for (let i = 0; i < lines.length; i++) {
        if (lines[i].includes('-->')) { tsLine = i; break; }
      }
      if (tsLine < 0) continue;
      const tsParts = lines[tsLine].split('-->');
      if (tsParts.length < 2) continue;
      const start = parseVttTimestamp(tsParts[0].trim());
      // VTT end part may have cue settings appended
      const endRaw = tsParts[1].trim().split(/\s+/)[0];
      const end = parseVttTimestamp(endRaw);
      const textLines = lines.slice(tsLine + 1).map(l => stripSubtitleTags(l)).filter(Boolean);
      if (textLines.length === 0) continue;
      const cueText = textLines.join(' ');
      cues.push({
        id: 'vtt_cue_' + (cues.length + 1),
        start,
        end: Math.max(start + 0.1, end),
        text: cueText,
        words: buildWordTimings(cueText, start, Math.max(start + 0.1, end)),
        confidence: 0.95,
        isInterpolated: false
      });
    }
    return cues;
  }

  /**
   * Parse ASS/SSA file text -> array of cue objects.
   * Reads only the [Events] section -> Dialogue: lines.
   */
  function parseAss(text) {
    const cues = [];
    const normalized = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    const inEventsSection = { active: false };
    let formatKeys = [];
    for (const line of normalized.split('\n')) {
      const trimmed = line.trim();
      if (/^\[Events\]/i.test(trimmed)) {
        inEventsSection.active = true;
        continue;
      }
      if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
        inEventsSection.active = false;
        continue;
      }
      if (!inEventsSection.active) continue;

      if (/^Format:/i.test(trimmed)) {
        formatKeys = trimmed.replace(/^Format:/i, '').split(',').map(k => k.trim().toLowerCase());
        continue;
      }

      if (/^Dialogue:/i.test(trimmed)) {
        const raw = trimmed.replace(/^Dialogue:/i, '').trim();
        // Split only up to formatKeys.length fields; the last field (Text) may contain commas
        const parts = raw.split(',');
        const numFields = formatKeys.length;
        if (parts.length < numFields) continue;

        const fieldMap = {};
        for (let fi = 0; fi < numFields - 1; fi++) {
          fieldMap[formatKeys[fi]] = parts[fi].trim();
        }
        // Last field (Text) is everything after the (numFields-1)th comma
        const textParts = parts.slice(numFields - 1);
        fieldMap[formatKeys[numFields - 1]] = textParts.join(',');

        const startRaw = fieldMap['start'] || '';
        const endRaw = fieldMap['end'] || '';
        const rawText = fieldMap['text'] || '';
        const cueText = stripSubtitleTags(rawText);
        if (!cueText) continue;

        // ASS timestamps: H:MM:SS.cc
        const parseAssTs = ts => {
          const m = (ts || '').trim().match(/^(\d+):(\d{2}):(\d{2})\.(\d{2})$/);
          if (!m) return 0;
          return parseInt(m[1]) * 3600 + parseInt(m[2]) * 60 + parseInt(m[3]) + parseInt(m[4]) / 100;
        };
        const start = parseAssTs(startRaw);
        const end = parseAssTs(endRaw);
        cues.push({
          id: 'ass_cue_' + (cues.length + 1),
          start,
          end: Math.max(start + 0.1, end),
          text: cueText,
          words: buildWordTimings(cueText, start, Math.max(start + 0.1, end)),
          confidence: 0.95,
          isInterpolated: false
        });
      }
    }
    // Sort by start time (ASS files can have out-of-order dialogue lines)
    cues.sort((a, b) => a.start - b.start);
    return cues;
  }

  /**
   * Master subtitle import handler.
   * Accepts a File object (SRT, VTT, ASS/SSA, TXT treated as SRT).
   * On success, replaces state.cues, shows studio, re-renders timeline.
   */
  async function importSubtitleFile(file) {
    if (!file) return;
    const ext = file.name.toLowerCase().split('.').pop();
    try {
      const buffer = await file.arrayBuffer();
      const text = await decodeSubtitleBuffer(buffer);
      let parsed = [];

      if (ext === 'vtt') {
        parsed = parseVtt(text);
      } else if (ext === 'ass' || ext === 'ssa') {
        parsed = parseAss(text);
      } else {
        // SRT or TXT — try SRT first
        parsed = parseSrt(text);
        if (parsed.length === 0) {
          // Fallback: treat as plain text lines, distribute equally
          const lines = text.split(/\r?\n+/).map(l => stripSubtitleTags(l).trim()).filter(Boolean);
          const step = 3.0;
          lines.forEach((lineText, i) => {
            const start = i * step;
            const end = start + step - 0.1;
            parsed.push({
              id: 'txt_cue_' + (i + 1),
              start,
              end,
              text: lineText,
              words: buildWordTimings(lineText, start, end),
              confidence: 0.80,
              isInterpolated: true
            });
          });
        }
      }

      if (parsed.length === 0) {
        showToast('No subtitle cues found in file. Verify format.');
        return;
      }

      history.pushState(state.cues);
      state.cues = parsed;
      renderTimelineCues();

      if (typeof renderVisualTimeline === 'function') renderVisualTimeline();
      scheduleAutoSave();
      resizeStudioCanvas();
      showToast(`Imported ${parsed.length} cues from ${file.name}`);
    } catch (err) {
      console.error('Subtitle import error:', err);
      showToast('Failed to parse subtitle file. Verify encoding and format.');
    }
  }

  /* ==========================================================================
     10. ZERO-DECAY TURBO GPU WEBCODECS MP4 EXPORT & GUARANTEED FALLBACK
     - Incremental 2 MB Streaming MP4Box Demux + Immediate releaseUsedSamples
     - Event-Driven ondequeue Backpressure (Zero Windows setTimeout Clamping)
     - 2-Layer Smart Caption/Ornament Bitmap Cache + Color Grading + Watermark
     - Optional FileSystemWritableFileStreamTarget Disk Streaming (Zero-RAM)
     ========================================================================== */

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  function createFallbackError(reason) {
    const err = new Error(reason);
    err.isFallback = true;
    return err;
  }

  function getSanitizedVideoBaseName(file) {
    const raw = (file && file.name) ? file.name.replace(/\.[^/.]+$/, '') : 'video';
    const cleaned = raw.replace(/[<>:"/\\|?*\x00-\x1F]+/g, '_').trim();
    return cleaned || 'video';
  }

  function triggerBlobDownload(blob, filename, toastMessage) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => {
      try { URL.revokeObjectURL(url); } catch (e) { }
    }, 5000);
    showToast(toastMessage || getTranslation('exportComplete'), false);
  }

  async function waitForFontsReady(timeoutMs = 2000) {
    if (!document.fonts) return;
    let timerId = null;
    try {
      const activeFont = (state.styling && !state.styling.customFontName) ? state.styling.fontFamily : null;
      await Promise.race([
        Promise.all([
          activeFont ? ensureBuiltInArabicFontLoaded(activeFont) : Promise.resolve(),
          document.fonts.ready || Promise.resolve()
        ]),
        new Promise(resolve => { timerId = setTimeout(resolve, timeoutMs); })
      ]);
    } catch (e) {
    } finally {
      if (timerId !== null) clearTimeout(timerId);
    }
  }

  function drawContainedPreview(modalCtx, modalCanvas, srcCanvas) {
    if (!modalCtx || !modalCanvas || !srcCanvas || !srcCanvas.width || !srcCanvas.height) return;
    const cw = modalCanvas.width;
    const ch = modalCanvas.height;
    modalCtx.fillStyle = '#000000';
    modalCtx.fillRect(0, 0, cw, ch);
    const scale = Math.min(cw / srcCanvas.width, ch / srcCanvas.height);
    const drawW = Math.round(srcCanvas.width * scale);
    const drawH = Math.round(srcCanvas.height * scale);
    const dx = Math.round((cw - drawW) / 2);
    const dy = Math.round((ch - drawH) / 2);
    modalCtx.drawImage(srcCanvas, 0, 0, srcCanvas.width, srcCanvas.height, dx, dy, drawW, drawH);
  }

  async function safeFlushCodec(codec, label, timeoutMs = 5000) {
    if (!codec || codec.state !== 'configured') return;
    let timerId = null;
    try {
      await Promise.race([
        codec.flush(),
        new Promise((_, reject) => {
          timerId = setTimeout(() => reject(new Error(label + ' flush timeout after ' + timeoutMs + 'ms')), timeoutMs);
        })
      ]);
    } catch (err) {
      console.warn(label + ' flush warning:', err);
    } finally {
      if (timerId !== null) clearTimeout(timerId);
    }
  }

  async function getFullFidelityAudioBuffer(fileOrUrl) {
    if (!fileOrUrl) return null;
    try {
      let arrayBuffer;
      if (fileOrUrl instanceof Blob || (typeof File !== 'undefined' && fileOrUrl instanceof File)) {
        arrayBuffer = await fileOrUrl.arrayBuffer();
      } else if (typeof fileOrUrl === 'string') {
        const res = await fetch(fileOrUrl);
        arrayBuffer = await res.arrayBuffer();
      } else {
        return null;
      }
      const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtxClass) return null;
      const audioCtx = new AudioCtxClass();
      try {
        return await audioCtx.decodeAudioData(arrayBuffer.slice(0));
      } finally {
        try { await audioCtx.close(); } catch (e) { }
      }
    } catch (e) {
      console.warn('Audio extraction or decoding failed:', e);
      return null;
    }
  }

  // Immediate Responsive Cancel Handler (< 200ms guaranteed)
  function cancelExport() {
    isExportCancelled = true;
    state.abortExport = true;
    state.isExporting = false;

    if (activePipelineWakeup) {
      try { activePipelineWakeup(); } catch (e) { }
      activePipelineWakeup = null;
    }
    if (activeExportTimer) {
      clearInterval(activeExportTimer);
      activeExportTimer = null;
    }
    if (activeWatchdogTimer) {
      clearInterval(activeWatchdogTimer);
      activeWatchdogTimer = null;
    }
    if (exportAbortController) {
      try { exportAbortController.abort(); } catch (e) { }
      exportAbortController = null;
    }
    if (activeVideoDecoder) {
      try {
        if (activeVideoDecoder.state !== 'closed') {
          activeVideoDecoder.reset();
          activeVideoDecoder.close();
        }
      } catch (e) { }
      activeVideoDecoder = null;
    }
    if (activeVideoEncoder) {
      try {
        if (activeVideoEncoder.state !== 'closed') {
          activeVideoEncoder.reset();
          activeVideoEncoder.close();
        }
      } catch (e) { }
      activeVideoEncoder = null;
    }
    if (activeAudioEncoder) {
      try {
        if (activeAudioEncoder.state !== 'closed') {
          activeAudioEncoder.reset();
          activeAudioEncoder.close();
        }
      } catch (e) { }
      activeAudioEncoder = null;
    }
    if (activeMediaRecorder) {
      try {
        if (activeMediaRecorder.state !== 'inactive') activeMediaRecorder.stop();
      } catch (e) { }
      activeMediaRecorder = null;
    }
    if (activeExportAudioCtx) {
      try { activeExportAudioCtx.close(); } catch (e) { }
      activeExportAudioCtx = null;
    }
    if (activeExportVideo) {
      try {
        activeExportVideo.pause();
        activeExportVideo.removeAttribute('src');
        activeExportVideo.load();
        if (activeExportVideo.parentNode) activeExportVideo.parentNode.removeChild(activeExportVideo);
      } catch (e) { }
      activeExportVideo = null;
    }

    cleanupExportUI();
    showToast(getTranslation('exportCancelled'), false);
  }

  function formatSecondsToTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function setExportEngineBadge(mode) {
    const badge = document.getElementById('exportModalBadge');
    if (!badge) return;
    if (mode === 'gpu') {
      badge.textContent = getTranslation('engineGpuTurbo');
      badge.className = 'status-badge status-cached';
    } else {
      badge.textContent = getTranslation('engineCompatMode');
      badge.className = 'status-badge status-ready';
    }
  }

  function updateExportProgress(pct, currentTime, totalDuration, opts = {}) {
    const clampedPct = Math.max(0, Math.min(100, Math.round(pct || 0)));
    const progressFill = document.getElementById('burnProgressFill');
    const progressText = document.getElementById('burnProgressText');
    const modalProgressFill = document.getElementById('exportModalProgressFill');
    const modalProgressBar = document.getElementById('exportModalProgressBar');
    const modalProgressText = document.getElementById('exportModalProgressText');
    const modalSpeedText = document.getElementById('exportModalSpeedText');
    const modalElapsedText = document.getElementById('exportModalElapsedText');
    const modalEtaText = document.getElementById('exportModalEtaText');
    const modalTimeText = document.getElementById('exportModalTimeText');

    const safeCurrent = Number.isFinite(currentTime) && currentTime >= 0 ? currentTime : 0;
    const safeTotal = Number.isFinite(totalDuration) && totalDuration > 0 ? totalDuration : Math.max(1, safeCurrent);
    const curStr = formatSecondsToTime(safeCurrent);
    const totStr = formatSecondsToTime(safeTotal);
    const stageText = opts.stageText || `${getTranslation('exportStageEncoding')}: ${clampedPct}%`;

    if (progressFill) progressFill.style.width = clampedPct + '%';
    if (progressText) {
      progressText.textContent = opts.stageText
        ? `${opts.stageText} (${clampedPct}%)`
        : `${getTranslation('burnProgress')}${clampedPct}% (${safeCurrent.toFixed(1)}s / ${safeTotal.toFixed(1)}s)`;
    }
    if (modalProgressFill) modalProgressFill.style.width = clampedPct + '%';
    if (modalProgressBar) modalProgressBar.setAttribute('aria-valuenow', String(clampedPct));
    if (modalProgressText) modalProgressText.textContent = stageText;

    if (modalSpeedText) {
      if (typeof opts.fps === 'number' && Number.isFinite(opts.fps) && opts.fps > 0) {
        const fpsInt = Math.round(opts.fps);
        const speedStr = (typeof opts.speedX === 'number' && Number.isFinite(opts.speedX) && opts.speedX > 0)
          ? ` • ${opts.speedX.toFixed(1)}x`
          : '';
        modalSpeedText.textContent = `${fpsInt} fps${speedStr}`;
      } else if (opts.speedLabel) {
        modalSpeedText.textContent = opts.speedLabel;
      }
    }

    if (modalElapsedText && typeof opts.elapsedSec === 'number' && Number.isFinite(opts.elapsedSec)) {
      modalElapsedText.textContent = formatSecondsToTime(opts.elapsedSec);
    }
    if (modalEtaText) {
      if (typeof opts.etaSec === 'number' && Number.isFinite(opts.etaSec) && opts.etaSec >= 0) {
        modalEtaText.textContent = formatSecondsToTime(opts.etaSec);
      } else if (clampedPct >= 100) {
        modalEtaText.textContent = '00:00';
      }
    }
    if (modalTimeText) {
      modalTimeText.textContent = `${curStr} / ${totStr}`;
    }
  }

  /* --------------------------------------------------------------------------
     SMART H.264 HARDWARE NEGOTIATION (REALTIME TURBO VS STUDIO QUALITY)
     -------------------------------------------------------------------------- */
  async function negotiateVideoEncoderConfig(evenWidth, evenHeight, estimatedFps, latencyMode = 'realtime') {
    const maxDim = Math.max(evenWidth, evenHeight);
    const pixels = evenWidth * evenHeight;
    let bitrate = 5_000_000;
    if (maxDim >= 3840 || pixels >= 3840 * 2160 * 0.75) {
      bitrate = latencyMode === 'quality' ? 20_000_000 : 16_000_000;
    } else if (maxDim >= 1920 || pixels >= 1920 * 1080 * 0.75) {
      bitrate = latencyMode === 'quality' ? 10_000_000 : 8_000_000;
    } else if (maxDim >= 1280 || pixels >= 1280 * 720 * 0.75) {
      bitrate = 5_000_000;
    }

    const candidates = [
      { codec: 'avc1.64002a', hardwareAcceleration: 'prefer-hardware', latencyMode },
      { codec: 'avc1.640028', hardwareAcceleration: 'prefer-hardware', latencyMode },
      { codec: 'avc1.4d002a', hardwareAcceleration: 'no-preference', latencyMode },
      { codec: 'avc1.420028', hardwareAcceleration: 'no-preference', latencyMode }
    ];

    if (maxDim > 2048) {
      candidates.push(
        { codec: 'avc1.640033', hardwareAcceleration: 'prefer-hardware', latencyMode },
        { codec: 'avc1.640033', hardwareAcceleration: 'no-preference', latencyMode }
      );
    }

    candidates.push(
      { codec: 'avc1.64002a', hardwareAcceleration: 'no-preference', latencyMode: 'quality' },
      { codec: 'avc1.42E01E', hardwareAcceleration: 'no-preference', latencyMode: 'quality' }
    );

    if (typeof VideoEncoder.isConfigSupported !== 'function') {
      return {
        codec: 'avc1.64002a',
        width: evenWidth,
        height: evenHeight,
        bitrate,
        framerate: estimatedFps,
        hardwareAcceleration: 'prefer-hardware',
        latencyMode,
        avc: { format: 'avc' }
      };
    }

    for (let i = 0; i < candidates.length; i++) {
      const cand = candidates[i];
      const testCfg = {
        codec: cand.codec,
        width: evenWidth,
        height: evenHeight,
        bitrate,
        framerate: estimatedFps,
        hardwareAcceleration: cand.hardwareAcceleration,
        latencyMode: cand.latencyMode,
        avc: { format: 'avc' }
      };
      try {
        const res = await VideoEncoder.isConfigSupported(testCfg);
        if (res && res.supported) {
          const accepted = Object.assign({}, res.config || testCfg);
          accepted.width = evenWidth;
          accepted.height = evenHeight;
          accepted.avc = { format: 'avc' };
          return accepted;
        }
      } catch (e) { }
    }

    throw createFallbackError('No supported H.264 VideoEncoder profile found');
  }

  // Parse ISO-BMFF Edit List (edts / elst) to map track media CTS to true HTML5 <video>.currentTime
  function parseTrackEditList(trak, trackTimescale, mvhdTimescale) {
    const res = {
      hasElst: false,
      mediaStartUs: 0,    // Leading media pre-roll skipped (media_time > 0 in track timescale)
      emptyDelayUs: 0,    // Leading empty edit delay (media_time === -1 in movie mvhd timescale)
      entriesCount: 0
    };
    const entries = trak && trak.edts && trak.edts.elst && Array.isArray(trak.edts.elst.entries)
      ? trak.edts.elst.entries
      : null;
    if (!entries || entries.length === 0) return res;

    res.hasElst = true;
    res.entriesCount = entries.length;
    const mScale = (Number.isFinite(mvhdTimescale) && mvhdTimescale > 0) ? mvhdTimescale : 1000;
    const tScale = (Number.isFinite(trackTimescale) && trackTimescale > 0) ? trackTimescale : 90000;

    for (let i = 0; i < entries.length; i++) {
      const e = entries[i];
      if (!e) continue;
      const mediaTime = Number(e.media_time);
      const segDur = Number(e.segment_duration);
      if (mediaTime < 0 || mediaTime === 0xFFFFFFFF) {
        if (Number.isFinite(segDur) && segDur > 0) {
          res.emptyDelayUs += Math.round((segDur / mScale) * 1_000_000);
        }
      } else {
        if (Number.isFinite(mediaTime) && mediaTime > 0) {
          res.mediaStartUs = Math.round((mediaTime / tScale) * 1_000_000);
        }
        break;
      }
    }
    return res;
  }

  // Compute accurate median sample duration in microseconds from parsed stts metadata (exact for 23.976/24/25/29.97/30/60fps & VFR)
  function computeMedianSampleDurationUs(samples, timescale, fallbackUs) {
    if (!Array.isArray(samples) || samples.length === 0 || !timescale || timescale <= 0) {
      return fallbackUs;
    }
    const durs = [];
    const limit = Math.min(samples.length, 60);
    for (let i = 0; i < limit; i++) {
      const s = samples[i];
      if (s && Number.isFinite(s.duration) && s.duration > 0) {
        durs.push(Math.round((s.duration / timescale) * 1_000_000));
      }
    }
    if (durs.length === 0) return fallbackUs;
    durs.sort((a, b) => a - b);
    return durs[Math.floor(durs.length / 2)] || fallbackUs;
  }

  /* --------------------------------------------------------------------------
     TIER 1: ZERO-DECAY TURBO GPU WEBCODECS ENGINE (INCREMENTAL 2MB STREAMING)
     -------------------------------------------------------------------------- */
  async function exportWithWebCodecsMp4(sourceFile, liveStyleState, liveColorGrade, liveWatermark, exportPrefs, diskWritable) {
    const hasWebCodecs = typeof window.VideoDecoder === 'function' &&
      typeof window.VideoEncoder === 'function' &&
      typeof window.VideoFrame === 'function' &&
      typeof window.EncodedVideoChunk === 'function' &&
      typeof window.Mp4Muxer !== 'undefined' &&
      typeof window.MP4Box !== 'undefined';

    if (!hasWebCodecs) {
      throw createFallbackError('WebCodecs API or MP4Box/Mp4Muxer not available');
    }
    if (!sourceFile || !(sourceFile instanceof Blob) || sourceFile.size < 16) {
      throw createFallbackError('Invalid source video file');
    }

    // Fast magic-byte sniff: detect WebM/MKV EBML header immediately
    const headBuf = await sourceFile.slice(0, 16).arrayBuffer();
    const head = new Uint8Array(headBuf);
    if (head[0] === 0x1A && head[1] === 0x45 && head[2] === 0xDF && head[3] === 0xA3) {
      throw createFallbackError('WebM/MKV container detected — routing to Compatibility Mode');
    }

    setExportEngineBadge('gpu');
    const approxDuration = state.videoDuration || 1.0;
    updateExportProgress(0, 0, approxDuration, {
      stageText: getTranslation('exportStageDemux'),
      speedLabel: 'MP4Box Stream',
      elapsedSec: 0
    });

    const DataStreamCtor = (window.MP4Box && window.MP4Box.DataStream) || window.DataStream;
    let mp4boxfile = window.MP4Box.createFile();

    let readyInfo = null;
    let videoTrack = null;
    let audioTrack = null;
    let videoDescription = null;
    let pendingVideoConfigBox = null;
    let audioDescription = null;
    let videoRotation = 0;
    let mp4Error = null;
    let mvhdTimescale = 1000;
    let videoEdit = { hasElst: false, mediaStartUs: 0, emptyDelayUs: 0, entriesCount: 0 };
    let audioEdit = { hasElst: false, mediaStartUs: 0, emptyDelayUs: 0, entriesCount: 0 };
    let firstKeptVideoPtsUs = 0;
    let firstKeptAudioPtsUs = Infinity;
    let medianVideoFrameDurUs = 33333;
    let hasAnySyncVideoSample = false;

    // Compact streaming FIFO queues (drained per 2MB chunk so RAM stays flat < 150MB!)
    let pendingVideoSamples = [];
    let pendingAudioSamples = [];

    mp4boxfile.onError = (e) => { mp4Error = e; };
    mp4boxfile.onReady = (info) => {
      readyInfo = info;
      if (!info || !info.videoTracks || info.videoTracks.length === 0) {
        mp4Error = new Error('No video track found in MP4');
        return;
      }
      videoTrack = info.videoTracks[0];
      audioTrack = (info.audioTracks && info.audioTracks.length > 0) ? info.audioTracks[0] : null;
      mvhdTimescale = (mp4boxfile.moov && mp4boxfile.moov.mvhd && mp4boxfile.moov.mvhd.timescale) || info.timescale || 1000;

      const vTrak = mp4boxfile.getTrackById(videoTrack.id);
      if (vTrak) {
        const vTs = videoTrack.timescale || (vTrak.mdia && vTrak.mdia.mdhd && vTrak.mdia.mdhd.timescale) || 90000;
        videoEdit = parseTrackEditList(vTrak, vTs, mvhdTimescale);
        medianVideoFrameDurUs = computeMedianSampleDurationUs(vTrak.samples, vTs, 33333);

        // Compute exact first kept video presentation timestamp (post-elst, accounting for B-frame reorder)
        if (Array.isArray(vTrak.samples) && vTrak.samples.length > 0) {
          const firstSyncIdx = vTrak.samples.findIndex(s => s && s.is_sync);
          hasAnySyncVideoSample = firstSyncIdx >= 0;
          const scanStart = firstSyncIdx >= 0 ? firstSyncIdx : 0;
          let minKept = Infinity;
          let keptCount = 0;
          for (let si = scanStart; si < vTrak.samples.length && keptCount < 60; si++) {
            const s = vTrak.samples[si];
            if (!s) continue;
            const rawCtsUs = Math.round((s.cts / vTs) * 1_000_000);
            const truePtsUs = rawCtsUs - videoEdit.mediaStartUs + videoEdit.emptyDelayUs;
            if (truePtsUs >= -16000) {
              const clamped = Math.max(0, truePtsUs);
              if (clamped < minKept) minKept = clamped;
              keptCount++;
            }
          }
          if (Number.isFinite(minKept)) firstKeptVideoPtsUs = minKept;
        }

        if (vTrak.tkhd && Array.isArray(vTrak.tkhd.matrix) && vTrak.tkhd.matrix.length >= 6) {
          const m = vTrak.tkhd.matrix;
          const deg = Math.round(Math.atan2(m[1] / 65536, m[0] / 65536) * (180 / Math.PI));
          const normDeg = ((deg % 360) + 360) % 360;
          if (normDeg === 90 || normDeg === 180 || normDeg === 270) videoRotation = normDeg;
        }
        const vEntries = (vTrak.mdia && vTrak.mdia.minf && vTrak.mdia.minf.stbl && vTrak.mdia.minf.stbl.stsd)
          ? vTrak.mdia.minf.stbl.stsd.entries
          : [];
        for (let ei = 0; ei < vEntries.length; ei++) {
          const entry = vEntries[ei];
          const configBox = entry.avcC || entry.hvcC || entry.vpcC || entry.av1C;
          if (configBox) {
            if (DataStreamCtor && typeof configBox.write === 'function') {
              try {
                const stream = new DataStreamCtor(undefined, 0, DataStreamCtor.BIG_ENDIAN);
                configBox.write(stream);
                if (stream.buffer && stream.buffer.byteLength > 8) {
                  videoDescription = new Uint8Array(stream.buffer, 8).slice();
                }
              } catch (e) { }
            }
            if (!videoDescription) pendingVideoConfigBox = configBox;
            break;
          }
        }
      }

      if (audioTrack) {
        const aTrak = mp4boxfile.getTrackById(audioTrack.id);
        const aTs = audioTrack.timescale || (aTrak && aTrak.mdia && aTrak.mdia.mdhd && aTrak.mdia.mdhd.timescale) || (audioTrack.audio && audioTrack.audio.sample_rate) || 48000;
        if (aTrak) {
          audioEdit = parseTrackEditList(aTrak, aTs, mvhdTimescale);
          if (Array.isArray(aTrak.samples) && aTrak.samples.length > 0) {
            for (let si = 0; si < aTrak.samples.length; si++) {
              const s = aTrak.samples[si];
              if (!s) continue;
              const rawCtsUs = Math.round((s.cts / aTs) * 1_000_000);
              const durUs = Math.max(0, Math.round((s.duration / aTs) * 1_000_000));
              const truePtsUs = rawCtsUs - audioEdit.mediaStartUs + audioEdit.emptyDelayUs;
              if (truePtsUs + durUs > 0) {
                firstKeptAudioPtsUs = Math.max(0, truePtsUs);
                break;
              }
            }
          }
        }
        const aEntries = (aTrak && aTrak.mdia && aTrak.mdia.minf && aTrak.mdia.minf.stbl && aTrak.mdia.minf.stbl.stsd)
          ? aTrak.mdia.minf.stbl.stsd.entries
          : [];
        for (let ai = 0; ai < aEntries.length; ai++) {
          const entry = aEntries[ai];
          if (entry.esds && entry.esds.esd && Array.isArray(entry.esds.esd.descs)) {
            for (const desc of entry.esds.esd.descs) {
              if (desc && Array.isArray(desc.descs)) {
                for (const sub of desc.descs) {
                  if (sub && sub.data && sub.data.byteLength >= 2 && sub.data.byteLength <= 32) {
                    audioDescription = new Uint8Array(sub.data).slice();
                    break;
                  }
                }
              }
              if (audioDescription) break;
            }
          }
          if (audioDescription) break;
        }
      }
    };

    // CRITICAL RAM LEAK FIX: Immediately release processed sample buffers from MP4Box!
    mp4boxfile.onSamples = (trackId, user, samples) => {
      if (!samples || samples.length === 0) return;
      if (user === 'video') {
        const fallbackScale = videoTrack ? videoTrack.timescale : 90000;
        for (let i = 0; i < samples.length; i++) {
          const s = samples[i];
          pendingVideoSamples.push({
            data: s.data instanceof Uint8Array ? s.data : new Uint8Array(s.data),
            is_sync: !!s.is_sync,
            cts: s.cts,
            duration: s.duration,
            timescale: s.timescale || fallbackScale
          });
        }
      } else if (user === 'audio') {
        const fallbackScale = audioTrack ? audioTrack.timescale : 48000;
        for (let i = 0; i < samples.length; i++) {
          const s = samples[i];
          pendingAudioSamples.push({
            data: s.data instanceof Uint8Array ? s.data : new Uint8Array(s.data),
            cts: s.cts,
            duration: s.duration,
            timescale: s.timescale || fallbackScale
          });
        }
      }
      try {
        mp4boxfile.releaseUsedSamples(trackId, (samples[samples.length - 1].number || 0) + 1);
      } catch (e) { }
    };

    // Phase 1: Stream incremental 2MB slices until moov/onReady arrives
    const CHUNK_SIZE = 2 * 1024 * 1024;
    let fileOffset = 0;
    while (fileOffset < sourceFile.size && !readyInfo && !mp4Error) {
      if (isExportCancelled || state.abortExport) return false;
      const end = Math.min(fileOffset + CHUNK_SIZE, sourceFile.size);
      const sliceBuf = await sourceFile.slice(fileOffset, end).arrayBuffer();
      sliceBuf.fileStart = fileOffset;
      mp4boxfile.appendBuffer(sliceBuf);
      fileOffset = end;
    }

    if (mp4Error) {
      throw createFallbackError('MP4Box parse error: ' + (mp4Error.message || String(mp4Error)));
    }
    if (!readyInfo || !videoTrack) {
      mp4boxfile.flush();
      if (!readyInfo || !videoTrack) {
        throw createFallbackError('Could not locate MP4 moov header or video track');
      }
    }

    // Raw-box fallback for hvcC / vpcC / av1C
    if (!videoDescription && pendingVideoConfigBox && typeof pendingVideoConfigBox.start === 'number' && typeof pendingVideoConfigBox.size === 'number') {
      const hdrSize = pendingVideoConfigBox.hdr_size || 8;
      const payloadStart = pendingVideoConfigBox.start + hdrSize;
      const payloadEnd = pendingVideoConfigBox.start + pendingVideoConfigBox.size;
      if (payloadEnd > payloadStart && payloadEnd <= sourceFile.size) {
        videoDescription = new Uint8Array(await sourceFile.slice(payloadStart, payloadEnd).arrayBuffer());
      }
    }

    const rawCodedWidth = (videoTrack.video && videoTrack.video.width) || state.videoWidth || 1280;
    const rawCodedHeight = (videoTrack.video && videoTrack.video.height) || state.videoHeight || 720;
    const displayW = (videoRotation === 90 || videoRotation === 270) ? rawCodedHeight : rawCodedWidth;
    const displayH = (videoRotation === 90 || videoRotation === 270) ? rawCodedWidth : rawCodedHeight;

    // Apply optional 720p Fast HD downscale while preserving aspect ratio & even pixel dims
    let targetW = displayW;
    let targetH = displayH;
    if (exportPrefs && exportPrefs.resolution === '720p') {
      const shortSide = Math.min(displayW, displayH);
      if (shortSide > 720) {
        const scale = 720 / shortSide;
        targetW = Math.round(displayW * scale);
        targetH = Math.round(displayH * scale);
      }
    }
    const exportWidth = Math.max(2, Math.floor(targetW) & ~1);
    const exportHeight = Math.max(2, Math.floor(targetH) & ~1);

    const rawTrackDurSec = (videoTrack.duration && videoTrack.timescale)
      ? (videoTrack.duration / videoTrack.timescale)
      : (state.videoDuration || 1.0);
    const presentedTrackDurSec = Math.max(
      0.1,
      rawTrackDurSec - (videoEdit.mediaStartUs / 1_000_000) + (videoEdit.emptyDelayUs / 1_000_000)
    );
    const totalDuration = (Number.isFinite(presentedTrackDurSec) && presentedTrackDurSec > 0)
      ? presentedTrackDurSec
      : (state.videoDuration || 1.0);
    const totalVideoSamples = Math.max(1, videoTrack.nb_samples || Math.round(rawTrackDurSec * 30));

    // Exact source frame duration & FPS from parsed stts (never hardcoded to 30fps!)
    const defaultFrameDurUs = Math.max(4000, Math.min(200000, medianVideoFrameDurUs || Math.round((rawTrackDurSec * 1_000_000) / totalVideoSamples) || 33333));
    const exactSourceFps = 1_000_000 / defaultFrameDurUs;
    const sourceFps = Math.max(12, Math.min(120, Math.round(exactSourceFps * 1000) / 1000));
    const skipTo30Fps = !!(exportPrefs && exportPrefs.targetFps === '30' && sourceFps > 35);
    const targetFps = skipTo30Fps ? 30 : Math.min(60, Math.round(sourceFps));

    // Single Shared Timeline Origin across BOTH Video & Audio tracks
    const minTrackStartUs = Number.isFinite(firstKeptAudioPtsUs)
      ? Math.min(firstKeptVideoPtsUs, firstKeptAudioPtsUs)
      : firstKeptVideoPtsUs;
    const baseOriginUs = (Number.isFinite(minTrackStartUs) && minTrackStartUs > 50_000)
      ? minTrackStartUs
      : 0;
    const effectiveAudioStartDelayUs = Number.isFinite(firstKeptAudioPtsUs)
      ? Math.max(0, firstKeptAudioPtsUs - baseOriginUs)
      : 0;
    const effectiveVideoStartDelayUs = Math.max(0, firstKeptVideoPtsUs - baseOriginUs);

    // Probe VideoDecoder support
    const decoderConfig = {
      codec: videoTrack.codec,
      codedWidth: rawCodedWidth,
      codedHeight: rawCodedHeight,
      optimizeForLatency: false
    };
    if (videoDescription && videoDescription.byteLength > 0) {
      decoderConfig.description = videoDescription;
    }
    if (typeof VideoDecoder.isConfigSupported === 'function') {
      const decSup = await VideoDecoder.isConfigSupported(decoderConfig);
      if (!decSup || !decSup.supported) {
        throw createFallbackError('VideoDecoder unsupported codec: ' + videoTrack.codec);
      }
    }

    // Negotiate H.264 encoder with latencyMode ('realtime' Turbo GPU vs 'quality' Studio Max)
    const latencyMode = (exportPrefs && exportPrefs.speedMode === 'quality') ? 'quality' : 'realtime';
    const encoderConfig = await negotiateVideoEncoderConfig(exportWidth, exportHeight, targetFps, latencyMode);

    const hasAudioTrack = !!(audioTrack && (audioTrack.nb_samples === undefined || audioTrack.nb_samples > 0));
    const rawIsSourceAac = hasAudioTrack && /^mp4a/i.test(audioTrack.codec || '');
    // If AAC has an intentional empty-edit silence delay >= 250ms, re-encode with exact prepended silence if AudioEncoder is supported
    const needsDelayedAacPadding = rawIsSourceAac && effectiveAudioStartDelayUs >= 250_000 && typeof window.AudioEncoder === 'function' && typeof window.AudioData === 'function';
    const isSourceAac = rawIsSourceAac && !needsDelayedAacPadding;
    let decodedNonAacBuffer = null;
    let audioEncoderConfig = null;
    let audioSilencePrependSec = 0;

    if (hasAudioTrack && !isSourceAac) {
      if (typeof window.AudioEncoder !== 'function' || typeof window.AudioData !== 'function') {
        throw createFallbackError('AudioEncoder unsupported for non-AAC audio');
      }
      updateExportProgress(2, 0, totalDuration, { stageText: getTranslation('exportStageAudio') });
      decodedNonAacBuffer = await getFullFidelityAudioBuffer(sourceFile);
      if (isExportCancelled || state.abortExport) return false;
      if (decodedNonAacBuffer && decodedNonAacBuffer.numberOfChannels > 0) {
        if (needsDelayedAacPadding) {
          const expectedDur = totalDuration;
          const delaySec = effectiveAudioStartDelayUs / 1_000_000;
          // Only prepend silence if decodeAudioData did not already include the empty-edit silence
          if (decodedNonAacBuffer.duration + (delaySec * 0.5) < expectedDur) {
            audioSilencePrependSec = delaySec;
          }
        }
        const candAudio = {
          codec: 'mp4a.40.2',
          sampleRate: decodedNonAacBuffer.sampleRate,
          numberOfChannels: Math.min(2, decodedNonAacBuffer.numberOfChannels),
          bitrate: 192_000
        };
        if (typeof AudioEncoder.isConfigSupported === 'function') {
          const aSup = await AudioEncoder.isConfigSupported(candAudio);
          if (!aSup || !aSup.supported) {
            throw createFallbackError('AudioEncoder AAC unsupported on host OS');
          }
          audioEncoderConfig = aSup.config || candAudio;
        } else {
          audioEncoderConfig = candAudio;
        }
      }
    }

    // Setup Muxer Target (FileSystemWritableFileStreamTarget for disk streaming OR ArrayBufferTarget)
    // CRITICAL SYNC FIX: Use firstTimestampBehavior: 'strict' so mp4-muxer NEVER shifts Video & Audio independently!
    const useDiskStreaming = !!(diskWritable && typeof window.Mp4Muxer.FileSystemWritableFileStreamTarget === 'function');
    const muxerTarget = useDiskStreaming
      ? new window.Mp4Muxer.FileSystemWritableFileStreamTarget(diskWritable)
      : new window.Mp4Muxer.ArrayBufferTarget();

    const muxerOptions = {
      target: muxerTarget,
      video: { codec: 'avc', width: exportWidth, height: exportHeight },
      fastStart: useDiskStreaming ? false : 'in-memory',
      firstTimestampBehavior: 'strict'
    };
    if (isSourceAac) {
      muxerOptions.audio = {
        codec: 'aac',
        numberOfChannels: (audioTrack.audio && audioTrack.audio.channel_count) || 2,
        sampleRate: (audioTrack.audio && audioTrack.audio.sample_rate) || 48000
      };
    } else if (decodedNonAacBuffer && audioEncoderConfig) {
      muxerOptions.audio = {
        codec: 'aac',
        numberOfChannels: audioEncoderConfig.numberOfChannels,
        sampleRate: audioEncoderConfig.sampleRate
      };
    }

    const mp4Muxer = new window.Mp4Muxer.Muxer(muxerOptions);

    // Pre-initialize native export canvas, caches, and static Color Grade filter string
    invalidateCaptionCaches();
    // CRITICAL SYNC FIX: NEVER use desynchronized: true on exportCanvas!
    // desynchronized disables Canvas2D copy-on-write, causing rapid WebCodecs frames to overwrite
    // the GPU backing texture before VideoEncoder reads it (burning future captions seconds early!).
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = exportWidth;
    exportCanvas.height = exportHeight;
    const exportCtx = exportCanvas.getContext('2d', { alpha: false });
    const modalCanvas = document.getElementById('exportLivePreviewCanvas');
    const modalCtx = modalCanvas ? modalCanvas.getContext('2d') : null;

    const filterStr = buildCanvasFilterString(liveColorGrade);
    const hasFilter = filterStr !== 'none';
    const hasColorOverlay = !!(liveColorGrade && ((liveColorGrade.warmth && liveColorGrade.warmth !== 0) || (liveColorGrade.vignette && liveColorGrade.vignette > 0)));
    if (liveColorGrade && liveColorGrade.vignette > 0) {
      // Pre-warm Vignette cache ONCE before frame loop
      getCachedVignetteCanvas(exportWidth, exportHeight, liveColorGrade.vignette);
    }
    const hasWatermark = !!(liveWatermark && (liveWatermark.imageBitmap || liveWatermark.imageEl));

    let videoDecoder = null;
    let videoEncoder = null;
    let audioEncoder = null;
    let fatalError = null;
    let encodedVideoChunkCount = 0;

    // Telemetry & Zero-Decay Benchmark Tracking
    const exportStartMs = performance.now();
    const fpsWindow = [];
    const benchmarkCheckpoints = {};
    window.__vkExportMetrics = {
      engine: 'GPU Turbo MP4',
      latencyMode,
      resolution: `${exportWidth}x${exportHeight}`,
      checkpoints: benchmarkCheckpoints,
      totalFrames: 0,
      avgFps: 0
    };

    let audioTrackFirstPtsUs = null;
    let audioTrackLastPtsUs = null;
    let audioTrackLastDurUs = 0;
    let videoTrackFirstPtsUs = null;
    let videoTrackLastPtsUs = null;
    let videoTrackLastDurUs = 0;
    let skippedPreRollVideoFrames = 0;
    let skippedPreRollAudioPackets = 0;
    let muxedAudioPackets = 0;
    const activeGlobalSyncOffset = Number.isFinite(state.globalSyncOffset) ? state.globalSyncOffset : 0;

    console.info('[ExportSync] Pipeline Init:', {
      video: {
        codec: videoTrack.codec,
        fps: sourceFps,
        defaultFrameDurUs,
        timescale: videoTrack.timescale,
        elst: videoEdit,
        firstKeptVideoPtsUs
      },
      audio: audioTrack ? {
        codec: audioTrack.codec,
        sampleRate: (audioTrack.audio && audioTrack.audio.sample_rate) || 48000,
        timescale: audioTrack.timescale,
        mode: isSourceAac ? 'raw-aac-passthrough' : 'audio-encoder-aac',
        elst: audioEdit,
        firstKeptAudioPtsUs: Number.isFinite(firstKeptAudioPtsUs) ? firstKeptAudioPtsUs : null
      } : null,
      sharedBaseOriginUs: baseOriginUs,
      firstTimestampBehavior: muxerOptions.firstTimestampBehavior,
      globalSyncOffsetSec: activeGlobalSyncOffset
    });

    try {
      // Non-AAC audio path (or AAC with >=250ms empty-edit silence delay) via event-driven AudioEncoder
      if (decodedNonAacBuffer && audioEncoderConfig) {
        let audioDequeueRes = null;
        audioEncoder = new AudioEncoder({
          output: (chunk, meta) => {
            if (!isExportCancelled && mp4Muxer) {
              try {
                if (audioTrackFirstPtsUs === null) audioTrackFirstPtsUs = chunk.timestamp;
                audioTrackLastPtsUs = chunk.timestamp;
                audioTrackLastDurUs = chunk.duration || 0;
                muxedAudioPackets++;
                mp4Muxer.addAudioChunk(chunk, meta);
              } catch (e) { fatalError = fatalError || e; }
            }
          },
          error: (e) => { fatalError = fatalError || e; }
        });
        audioEncoder.ondequeue = () => {
          if (audioDequeueRes) { const r = audioDequeueRes; audioDequeueRes = null; r(); }
        };
        activeAudioEncoder = audioEncoder;
        audioEncoder.configure(audioEncoderConfig);

        const sr = decodedNonAacBuffer.sampleRate;
        const ch = audioEncoderConfig.numberOfChannels;
        const chData = [];
        for (let c = 0; c < ch; c++) chData.push(decodedNonAacBuffer.getChannelData(Math.min(c, decodedNonAacBuffer.numberOfChannels - 1)));

        const audioChunkSize = 2048;
        const prependFrames = audioSilencePrependSec > 0 ? Math.round(audioSilencePrependSec * sr) : 0;
        let emittedSamples = 0;

        // Prepend exact zero-PCM silence if audio had an empty edit delay >= 250ms
        for (let sOff = 0; sOff < prependFrames; sOff += audioChunkSize) {
          if (isExportCancelled || state.abortExport || fatalError) break;
          if (audioEncoder.encodeQueueSize > 12) {
            await new Promise(resolve => {
              const t = setTimeout(resolve, 25);
              audioDequeueRes = () => { clearTimeout(t); resolve(); };
            });
          }
          if (isExportCancelled || state.abortExport || fatalError) break;
          const n = Math.min(audioChunkSize, prependFrames - sOff);
          const silentPlanar = new Float32Array(n * ch);
          const ad = new AudioData({
            format: 'f32-planar',
            sampleRate: sr,
            numberOfFrames: n,
            numberOfChannels: ch,
            timestamp: Math.round((emittedSamples / sr) * 1_000_000),
            data: silentPlanar
          });
          try { audioEncoder.encode(ad); } finally { ad.close(); }
          emittedSamples += n;
        }

        const totalAudioFrames = decodedNonAacBuffer.length;
        for (let off = 0; off < totalAudioFrames; off += audioChunkSize) {
          if (isExportCancelled || state.abortExport || fatalError) break;
          if (audioEncoder.encodeQueueSize > 12) {
            await new Promise(resolve => {
              const t = setTimeout(resolve, 25);
              audioDequeueRes = () => { clearTimeout(t); resolve(); };
            });
          }
          if (isExportCancelled || state.abortExport || fatalError) break;
          const n = Math.min(audioChunkSize, totalAudioFrames - off);
          const planar = new Float32Array(n * ch);
          for (let c = 0; c < ch; c++) planar.set(chData[c].subarray(off, off + n), c * n);
          const ad = new AudioData({
            format: 'f32-planar',
            sampleRate: sr,
            numberOfFrames: n,
            numberOfChannels: ch,
            timestamp: Math.round((emittedSamples / sr) * 1_000_000),
            data: planar
          });
          try { audioEncoder.encode(ad); } finally { ad.close(); }
          emittedSamples += n;
        }
        if (isExportCancelled || state.abortExport) return false;
        if (fatalError) throw createFallbackError('AudioEncoder error: ' + (fatalError.message || String(fatalError)));
        await safeFlushCodec(audioEncoder, 'AudioEncoder', 5000);
        try { if (audioEncoder) { audioEncoder.ondequeue = null; if (audioEncoder.state !== 'closed') audioEncoder.close(); } } catch (e) {}
        activeAudioEncoder = null;
        audioEncoder = null;
        decodedNonAacBuffer = null;
      }

      // Event-driven WebCodecs Pipeline Backpressure (Zero setTimeout Clamping!)
      let pipelineWaiter = null;
      const wakePipeline = () => {
        if (pipelineWaiter) {
          const w = pipelineWaiter;
          pipelineWaiter = null;
          w();
        }
      };
      activePipelineWakeup = wakePipeline;

      const waitForPipelineSlot = () => {
        if (isExportCancelled || state.abortExport || fatalError) return Promise.resolve();
        if (videoDecoder.decodeQueueSize <= 12 && videoEncoder.encodeQueueSize <= 12) {
          return Promise.resolve();
        }
        return new Promise((resolve) => {
          let done = false;
          const finish = () => {
            if (done) return;
            done = true;
            clearTimeout(safetyTimer);
            resolve();
          };
          const safetyTimer = setTimeout(finish, 30);
          pipelineWaiter = finish;
        });
      };

      videoEncoder = new VideoEncoder({
        output: (chunk, metadata) => {
          if (!isExportCancelled && mp4Muxer) {
            try {
              mp4Muxer.addVideoChunk(chunk, metadata);
              encodedVideoChunkCount++;
            } catch (e) {
              fatalError = fatalError || e;
            }
          }
        },
        error: (e) => { fatalError = fatalError || e; wakePipeline(); }
      });
      videoEncoder.ondequeue = () => {
        if (!videoDecoder || !videoEncoder) return;
        if (videoDecoder.decodeQueueSize <= 12 && videoEncoder.encodeQueueSize <= 12) {
          wakePipeline();
        }
      };
      activeVideoEncoder = videoEncoder;
      videoEncoder.configure(encoderConfig);

      let processedFrames = 0;
      let encodedFrames = 0;
      let lastMuxedVideoPtsUs = -1000;
      let lastEncodedSourcePtsUs = -Infinity;

      videoDecoder = new VideoDecoder({
        output: (decodedFrame) => {
          let frameClosed = false;
          try {
            if (isExportCancelled || state.abortExport || fatalError) {
              decodedFrame.close();
              frameClosed = true;
              return;
            }

            const rawFrameCtsUs = Number.isFinite(decodedFrame.timestamp)
              ? decodedFrame.timestamp
              : (processedFrames * defaultFrameDurUs);
            const actualFrameDurUs = (Number.isFinite(decodedFrame.duration) && decodedFrame.duration > 0)
              ? Math.round(decodedFrame.duration)
              : defaultFrameDurUs;

            processedFrames++;

            // 1. Apply MP4 Edit List (edts / elst) to match HTML5 <video>.currentTime 1:1
            const trueVideoPtsUs = rawFrameCtsUs - videoEdit.mediaStartUs + videoEdit.emptyDelayUs;

            // CRITICAL: Pre-roll frames before edit-list cut point were decoded to keep H.264 refs intact,
            // now close and skip encoding/muxing so video & captions start cleanly at t=0!
            if (trueVideoPtsUs < -16000) {
              decodedFrame.close();
              frameClosed = true;
              skippedPreRollVideoFrames++;
              return;
            }

            // 2. Normalize against the SINGLE shared A/V timeline origin (never independent track shift)
            const finalVideoPtsUs = Math.max(0, trueVideoPtsUs - baseOriginUs);

            // Optional 30fps cap on 60fps videos: skip alternate frames while preserving exact finalVideoPtsUs (1.0x speed!)
            if (skipTo30Fps && encodedFrames > 0 && (finalVideoPtsUs - lastEncodedSourcePtsUs) < 33000) {
              decodedFrame.close();
              frameClosed = true;
              return;
            }
            lastEncodedSourcePtsUs = finalVideoPtsUs;

            // Handle intentional leading empty-edit delay on video (>=50ms empty edit or >=250ms start delay)
            if (encodedFrames === 0 && (videoEdit.emptyDelayUs >= 50_000 || finalVideoPtsUs >= 250_000)) {
              exportCtx.fillStyle = '#000000';
              exportCtx.fillRect(0, 0, exportWidth, exportHeight);
              renderCaptionsAtTime(exportCtx, exportWidth, exportHeight, getEffectiveCaptionTimeSec(0), liveStyleState, false);
              if (hasWatermark) renderWatermarkOverlay(exportCtx, exportWidth, exportHeight, liveWatermark);
              const holdFrame = new VideoFrame(exportCanvas, {
                timestamp: 0,
                duration: Math.max(actualFrameDurUs, finalVideoPtsUs)
              });
              try {
                videoEncoder.encode(holdFrame, { keyFrame: true });
              } finally {
                holdFrame.close();
              }
              videoTrackFirstPtsUs = 0;
              lastMuxedVideoPtsUs = 0;
              encodedFrames++;
            }

            const timeSec = finalVideoPtsUs / 1_000_000;
            const captionTimeSec = getEffectiveCaptionTimeSec(timeSec);

            // 3. Draw GPU video frame onto exportCanvas (applying Cinema Color Grade filter ONLY to video pixels)
            if (hasFilter) exportCtx.filter = filterStr;
            if (videoRotation === 0) {
              exportCtx.drawImage(decodedFrame, 0, 0, exportWidth, exportHeight);
            } else {
              exportCtx.save();
              exportCtx.translate(exportWidth / 2, exportHeight / 2);
              exportCtx.rotate((videoRotation * Math.PI) / 180);
              if (videoRotation === 90 || videoRotation === 270) {
                exportCtx.drawImage(decodedFrame, -exportHeight / 2, -exportWidth / 2, exportHeight, exportWidth);
              } else {
                exportCtx.drawImage(decodedFrame, -exportWidth / 2, -exportHeight / 2, exportWidth, exportHeight);
              }
              exportCtx.restore();
            }
            if (hasFilter) exportCtx.filter = 'none';

            // 4. Immediately release GPU frame memory
            decodedFrame.close();
            frameClosed = true;

            // 5. Apply cached Cinema Vignette / Warmth overlay
            if (hasColorOverlay) {
              applyColorGradingOverlay(exportCtx, exportWidth, exportHeight, liveColorGrade);
            }

            // 6. Composite 2-Layer Smart Cached Captions using exact preview-matched captionTimeSec
            renderCaptionsAtTime(exportCtx, exportWidth, exportHeight, captionTimeSec, liveStyleState, false);

            // 7. Composite Pre-Cached Channel Watermark ImageBitmap
            if (hasWatermark) {
              renderWatermarkOverlay(exportCtx, exportWidth, exportHeight, liveWatermark);
            }

            // 8. Stamp true source frame PTS (anchored at 0 on first kept frame for strict muxer, exact finalVideoPtsUs on 1..N)
            let muxVideoPtsUs;
            if (encodedFrames === 0) {
              muxVideoPtsUs = 0;
              videoTrackFirstPtsUs = finalVideoPtsUs;
            } else {
              muxVideoPtsUs = Math.max(lastMuxedVideoPtsUs + 1000, finalVideoPtsUs);
            }
            const outDurUs = skipTo30Fps ? Math.max(actualFrameDurUs, 33333) : actualFrameDurUs;
            lastMuxedVideoPtsUs = muxVideoPtsUs;
            videoTrackLastPtsUs = muxVideoPtsUs;
            videoTrackLastDurUs = outDurUs;

            // 9. Encode VideoFrame & close immediately
            const outFrame = new VideoFrame(exportCanvas, {
              timestamp: muxVideoPtsUs,
              duration: outDurUs
            });
            try {
              videoEncoder.encode(outFrame, { keyFrame: (encodedFrames % 60 === 0) });
            } finally {
              outFrame.close();
            }
            encodedFrames++;

            // 10. Live Windowed FPS, Speed Multiplier, Elapsed & ETA Telemetry
            const nowMs = performance.now();
            fpsWindow.push({ f: processedFrames, t: nowMs });
            if (fpsWindow.length > 24) fpsWindow.shift();

            const pct = Math.min(99, Math.round((processedFrames / totalVideoSamples) * 100));
            const elapsedSec = Math.max(0.05, (nowMs - exportStartMs) / 1000);
            let liveFps = processedFrames / elapsedSec;
            if (fpsWindow.length >= 4) {
              const dtW = (fpsWindow[fpsWindow.length - 1].t - fpsWindow[0].t) / 1000;
              const dfW = fpsWindow[fpsWindow.length - 1].f - fpsWindow[0].f;
              if (dtW > 0.05 && dfW > 0) liveFps = dfW / dtW;
            }

            // Record benchmark checkpoints at 25%, 50%, 75%
            for (const mark of [25, 50, 75]) {
              if (pct >= mark && benchmarkCheckpoints[mark] === undefined) {
                benchmarkCheckpoints[mark] = Math.round(liveFps * 10) / 10;
              }
            }

            if (processedFrames === 1 || processedFrames % 10 === 0 || processedFrames >= totalVideoSamples) {
              const speedX = liveFps / Math.max(1, sourceFps);
              const remainingFrames = Math.max(0, totalVideoSamples - processedFrames);
              const etaSec = liveFps > 0.5 ? (remainingFrames / liveFps) : 0;
              updateExportProgress(pct, timeSec, totalDuration, {
                fps: liveFps,
                speedX,
                elapsedSec,
                etaSec
              });
            }

            // Throttle modal preview thumbnail readback to once every 30 frames (~1 update/sec)
            if ((encodedFrames === 1 || encodedFrames % 30 === 0) && modalCtx && modalCanvas) {
              drawContainedPreview(modalCtx, modalCanvas, exportCanvas);
            }
          } catch (cbErr) {
            fatalError = fatalError || cbErr;
            wakePipeline();
          } finally {
            if (!frameClosed) {
              try { decodedFrame.close(); } catch (e) { }
            }
          }
        },
        error: (e) => { fatalError = fatalError || e; wakePipeline(); }
      });
      videoDecoder.ondequeue = () => {
        if (!videoDecoder || !videoEncoder) return;
        if (videoDecoder.decodeQueueSize <= 12 && videoEncoder.encodeQueueSize <= 12) {
          wakePipeline();
        }
      };
      activeVideoDecoder = videoDecoder;
      videoDecoder.configure(decoderConfig);

      // Prepare streaming AAC passthrough metadata & edts/elst-aligned monotonic tracking
      const aSampleRate = (audioTrack && audioTrack.audio && audioTrack.audio.sample_rate) || 48000;
      const aChannels = (audioTrack && audioTrack.audio && audioTrack.audio.channel_count) || 2;
      const aTimescale = (audioTrack && audioTrack.timescale) || aSampleRate;
      const defaultAudioDurUs = Math.round((1024 * 1_000_000) / aSampleRate);
      const audioMeta = (audioDescription && audioDescription.byteLength >= 2 && audioDescription.byteLength <= 32)
        ? {
          decoderConfig: {
            codec: (audioTrack && audioTrack.codec) || 'mp4a.40.2',
            numberOfChannels: aChannels,
            sampleRate: aSampleRate,
            description: audioDescription
          }
        }
        : undefined;

      let audioStarted = false;
      let lastAudioTsUs = -1;
      let videoStarted = false;
      let queuedVideoCount = 0;

      const drainAudioQueue = () => {
        if (!isSourceAac || pendingAudioSamples.length === 0) {
          pendingAudioSamples.length = 0;
          return;
        }
        const batch = pendingAudioSamples;
        pendingAudioSamples = [];
        for (let i = 0; i < batch.length; i++) {
          if (isExportCancelled || state.abortExport) break;
          const s = batch[i];
          const tsScale = s.timescale || aTimescale || aSampleRate;
          const rawAudioCtsUs = Math.round((s.cts / tsScale) * 1_000_000);
          const durUs = Math.max(0, Math.round((s.duration / tsScale) * 1_000_000) || defaultAudioDurUs);
          const trueAudioPtsUs = rawAudioCtsUs - audioEdit.mediaStartUs + audioEdit.emptyDelayUs;

          // Skip pre-roll AAC packets before edit-list cut point (including standard 21ms AAC priming)
          if (trueAudioPtsUs + durUs <= 0) {
            skippedPreRollAudioPackets++;
            batch[i] = null;
            continue;
          }

          const finalAudioPtsUs = Math.max(0, trueAudioPtsUs - baseOriginUs);
          let muxAudioPtsUs;
          if (!audioStarted) {
            audioStarted = true;
            // Anchor first packet at 0 for mp4-muxer strict mode; packets 1..N stay locked to exact finalAudioPtsUs
            muxAudioPtsUs = 0;
            audioTrackFirstPtsUs = finalAudioPtsUs;
          } else {
            muxAudioPtsUs = Math.max(lastAudioTsUs + 1, finalAudioPtsUs);
          }

          mp4Muxer.addAudioChunkRaw(s.data, 'key', muxAudioPtsUs, durUs, muxedAudioPackets === 0 ? audioMeta : undefined);
          lastAudioTsUs = muxAudioPtsUs;
          audioTrackLastPtsUs = muxAudioPtsUs;
          audioTrackLastDurUs = durUs;
          muxedAudioPackets++;
          batch[i] = null;
        }
      };

      // Zero-clamping event-loop yield using MessageChannel (avoids Windows 15.6ms setTimeout clamp)
      const yieldChannel = typeof MessageChannel === 'function' ? new MessageChannel() : null;
      const yieldToEventLoop = () => {
        if (!yieldChannel) return sleep(0);
        return new Promise((resolve) => {
          yieldChannel.port1.onmessage = () => resolve();
          yieldChannel.port2.postMessage(null);
        });
      };

      const drainVideoQueue = async () => {
        if (pendingVideoSamples.length === 0) return;
        const batch = pendingVideoSamples;
        pendingVideoSamples = [];

        for (let i = 0; i < batch.length; i++) {
          if (isExportCancelled || state.abortExport || fatalError) break;

          const s = batch[i];
          if (!s) continue;
          if (!videoStarted && hasAnySyncVideoSample && !s.is_sync) {
            batch[i] = null;
            continue;
          }

          // Event-driven GPU pipeline backpressure (zero setTimeout clamping!)
          if (videoDecoder.decodeQueueSize > 12 || videoEncoder.encodeQueueSize > 12) {
            await waitForPipelineSlot();
          }
          if (isExportCancelled || state.abortExport || fatalError) break;

          const tsScale = s.timescale || videoTrack.timescale || 90000;
          // Feed exact raw presentation CTS (never DTS, never arbitrarily shifted!) so B-frames reorder cleanly
          // and VideoDecoder.output applies exact edts/elst math.
          const chunkRawCtsUs = Math.round((s.cts / tsScale) * 1_000_000);
          const chunkDurUs = Math.max(1, Math.round((s.duration / tsScale) * 1_000_000) || defaultFrameDurUs);
          const chunkType = (!videoStarted || s.is_sync) ? 'key' : 'delta';
          videoStarted = true;

          videoDecoder.decode(new EncodedVideoChunk({
            type: chunkType,
            timestamp: chunkRawCtsUs,
            duration: chunkDurUs,
            data: s.data
          }));
          batch[i] = null;
          queuedVideoCount++;

          // Yield briefly via MessageChannel (~0.05ms, zero setTimeout clamp) so Cancel stays instant
          if (queuedVideoCount % 30 === 0) {
            await yieldToEventLoop();
          }
        }
      };

      // Phase 2: Start incremental MP4Box extraction & pump remaining 2MB file slices
      mp4boxfile.setExtractionOptions(videoTrack.id, 'video', { nbSamples: 60 });
      if (isSourceAac && audioTrack) {
        mp4boxfile.setExtractionOptions(audioTrack.id, 'audio', { nbSamples: 120 });
      }
      mp4boxfile.start();

      // Drain initial samples emitted from already-buffered slice(s)
      drainAudioQueue();
      await drainVideoQueue();

      while (fileOffset < sourceFile.size && !isExportCancelled && !state.abortExport && !fatalError) {
        const end = Math.min(fileOffset + CHUNK_SIZE, sourceFile.size);
        const sliceBuf = await sourceFile.slice(fileOffset, end).arrayBuffer();
        sliceBuf.fileStart = fileOffset;
        mp4boxfile.appendBuffer(sliceBuf);
        fileOffset = end;
        drainAudioQueue();
        await drainVideoQueue();
      }

      if (!isExportCancelled && !state.abortExport && !fatalError) {
        mp4boxfile.flush();
        drainAudioQueue();
        await drainVideoQueue();
      }
      mp4boxfile = null;

      if (isExportCancelled || state.abortExport) return false;
      if (fatalError) {
        throw createFallbackError('WebCodecs decode/encode error: ' + (fatalError.message || String(fatalError)));
      }

      // Phase 3: Safe Finalization & Instant Download / Disk Stream Close
      const preFinalElapsed = Math.max(0.05, (performance.now() - exportStartMs) / 1000);
      updateExportProgress(100, totalDuration, totalDuration, {
        stageText: getTranslation('exportStageFinalizing'),
        elapsedSec: preFinalElapsed,
        etaSec: 0
      });

      await safeFlushCodec(videoDecoder, 'VideoDecoder', 5000);
      if (isExportCancelled || state.abortExport) return false;
      if (fatalError) throw createFallbackError('VideoDecoder flush error: ' + (fatalError.message || String(fatalError)));

      await safeFlushCodec(videoEncoder, 'VideoEncoder', 5000);
      if (isExportCancelled || state.abortExport) return false;
      if (fatalError) throw createFallbackError('VideoEncoder flush error: ' + (fatalError.message || String(fatalError)));

      try { if (videoDecoder) { videoDecoder.ondequeue = null; if (videoDecoder.state !== 'closed') videoDecoder.close(); } } catch (e) { }
      activeVideoDecoder = null;
      videoDecoder = null;

      try { if (videoEncoder) { videoEncoder.ondequeue = null; if (videoEncoder.state !== 'closed') videoEncoder.close(); } } catch (e) { }
      activeVideoEncoder = null;
      videoEncoder = null;

      if (encodedVideoChunkCount === 0) {
        throw createFallbackError('WebCodecs produced zero encoded frames');
      }

      mp4Muxer.finalize();

      const totalElapsedSec = Math.max(0.05, (performance.now() - exportStartMs) / 1000);
      const finalAvgFps = Math.round((processedFrames / totalElapsedSec) * 10) / 10;
      const videoEndUs = (videoTrackLastPtsUs !== null) ? (videoTrackLastPtsUs + videoTrackLastDurUs) : 0;
      const audioEndUs = (audioTrackLastPtsUs !== null) ? (audioTrackLastPtsUs + audioTrackLastDurUs) : null;
      const endDeltaMs = (audioEndUs !== null) ? Math.round(((videoEndUs - audioEndUs) / 1000) * 10) / 10 : null;
      const syncSummary = {
        sourceFps,
        videoTimescale: videoTrack.timescale,
        videoElst: videoEdit,
        audioSampleRate: audioTrack ? ((audioTrack.audio && audioTrack.audio.sample_rate) || 48000) : null,
        audioTimescale: audioTrack ? audioTrack.timescale : null,
        audioElst: audioTrack ? audioEdit : null,
        sharedBaseOriginUs: baseOriginUs,
        skippedPreRollVideoFrames,
        skippedPreRollAudioPackets,
        firstVideoPtsUs: videoTrackFirstPtsUs,
        lastVideoPtsUs: videoTrackLastPtsUs,
        videoDurationMs: Math.round((videoEndUs / 1000) * 10) / 10,
        firstAudioPtsUs: audioTrackFirstPtsUs,
        lastAudioPtsUs: audioTrackLastPtsUs,
        audioDurationMs: audioEndUs !== null ? Math.round((audioEndUs / 1000) * 10) / 10 : null,
        endDurationDeltaMs: endDeltaMs,
        globalSyncOffsetSec: activeGlobalSyncOffset
      };
      console.info('[ExportSync] Finalized:', syncSummary);

      benchmarkCheckpoints[100] = finalAvgFps;
      window.__vkExportMetrics.totalFrames = processedFrames;
      window.__vkExportMetrics.encodedFrames = encodedFrames;
      window.__vkExportMetrics.avgFps = finalAvgFps;
      window.__vkExportMetrics.elapsedSec = Math.round(totalElapsedSec * 100) / 100;
      window.__vkExportMetrics.sync = syncSummary;

      if (useDiskStreaming) {
        await diskWritable.close();
        showToast(getTranslation('exportComplete'), false);
        return true;
      }

      const outBuffer = muxerTarget && muxerTarget.buffer ? muxerTarget.buffer : null;
      const blob = outBuffer ? new Blob([outBuffer], { type: 'video/mp4' }) : null;
      if (!blob || blob.size <= 1024) {
        throw createFallbackError(getTranslation('exportErrEmptyOutput'));
      }

      const baseName = getSanitizedVideoBaseName(sourceFile);
      triggerBlobDownload(blob, `captioned_${baseName}.mp4`, getTranslation('exportComplete'));
      return true;

    } finally {
      activePipelineWakeup = null;
      if (videoDecoder) { try { videoDecoder.ondequeue = null; if (videoDecoder.state !== 'closed') videoDecoder.close(); } catch (e) { } }
      if (videoEncoder) { try { videoEncoder.ondequeue = null; if (videoEncoder.state !== 'closed') videoEncoder.close(); } catch (e) { } }
      if (audioEncoder) { try { audioEncoder.ondequeue = null; if (audioEncoder.state !== 'closed') audioEncoder.close(); } catch (e) { } }
      activeVideoDecoder = null;
      activeVideoEncoder = null;
      activeAudioEncoder = null;
      pendingVideoSamples.length = 0;
      pendingAudioSamples.length = 0;
      exportCanvas.width = 0;
      exportCanvas.height = 0;
    }
  }

  /* --------------------------------------------------------------------------
     TIER 2: GUARANTEED FALLBACK (NON-MP4 / FIREFOX / UNSUPPORTED CODECS)
     -------------------------------------------------------------------------- */
  async function exportWithMediaRecorderFallback(liveStyleState, liveColorGrade, liveWatermark) {
    if (typeof window.MediaRecorder === 'undefined') {
      throw new Error(getTranslation('exportErrUnsupportedBrowser'));
    }

    setExportEngineBadge('compat');
    const approxDuration = state.videoDuration || 1.0;
    updateExportProgress(0, 0, approxDuration, {
      stageText: getTranslation('exportStageEncoding') + ': 0%',
      speedLabel: '1.0x',
      elapsedSec: 0
    });

    const exportVideo = document.createElement('video');
    exportVideo.style.cssText = 'position: fixed; top: 0; left: 0; width: 320px; height: 180px; opacity: 0.01; pointer-events: none; z-index: -9999;';
    exportVideo.src = state.videoUrl;
    exportVideo.playsInline = true;
    exportVideo.preload = 'auto';
    exportVideo.crossOrigin = 'anonymous';
    exportVideo.playbackRate = 1.0;
    exportVideo.muted = false;
    exportVideo.volume = 1.0;
    document.body.appendChild(exportVideo);
    activeExportVideo = exportVideo;

    let audioCtx = null;
    let exportCanvas = null;
    let combinedStream = null;
    let recorder = null;

    try {
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(resolve, 5000);
        const onReady = () => {
          clearTimeout(timeout);
          exportVideo.removeEventListener('loadeddata', onReady);
          exportVideo.removeEventListener('canplay', onReady);
          resolve();
        };
        exportVideo.addEventListener('loadeddata', onReady, { once: true });
        exportVideo.addEventListener('canplay', onReady, { once: true });
        exportVideo.onerror = () => {
          clearTimeout(timeout);
          reject(new Error('Failed to load video stream for Compatibility Mode'));
        };
        if (exportVideo.readyState >= 2) { clearTimeout(timeout); resolve(); }
        else exportVideo.load();
      });

      if (isExportCancelled || state.abortExport) return false;

      const rawW = exportVideo.videoWidth || state.videoWidth || 1280;
      const rawH = exportVideo.videoHeight || state.videoHeight || 720;
      const evenWidth = Math.max(2, Math.floor(rawW) & ~1);
      const evenHeight = Math.max(2, Math.floor(rawH) & ~1);
      const totalDuration = (Number.isFinite(exportVideo.duration) && exportVideo.duration > 0)
        ? exportVideo.duration
        : (state.videoDuration || 1.0);

      exportCanvas = document.createElement('canvas');
      exportCanvas.width = evenWidth;
      exportCanvas.height = evenHeight;
      const exportCtx = exportCanvas.getContext('2d', { alpha: false });
      const modalCanvas = document.getElementById('exportLivePreviewCanvas');
      const modalCtx = modalCanvas ? modalCanvas.getContext('2d') : null;

      const filterStr = buildCanvasFilterString(liveColorGrade);
      const hasFilter = filterStr !== 'none';

      const canvasStream = exportCanvas.captureStream(30);
      const tracks = [...canvasStream.getVideoTracks()];

      const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
      if (AudioCtxClass) {
        try {
          audioCtx = new AudioCtxClass();
          activeExportAudioCtx = audioCtx;
          if (audioCtx.state === 'suspended') await audioCtx.resume();
          const sourceNode = audioCtx.createMediaElementSource(exportVideo);
          const mediaDest = audioCtx.createMediaStreamDestination();
          sourceNode.connect(mediaDest);
          const audioTracks = mediaDest.stream.getAudioTracks();
          if (audioTracks.length > 0) tracks.push(audioTracks[0]);
        } catch (e) { }
      }

      combinedStream = new MediaStream(tracks);

      const mimeCandidates = [
        'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
        'video/mp4;codecs=avc1',
        'video/mp4',
        'video/webm;codecs=vp9,opus',
        'video/webm;codecs=vp8,opus',
        'video/webm'
      ];
      let selectedMime = '';
      if (typeof MediaRecorder.isTypeSupported === 'function') {
        for (const m of mimeCandidates) {
          if (MediaRecorder.isTypeSupported(m)) { selectedMime = m; break; }
        }
      }

      const maxDim = Math.max(evenWidth, evenHeight);
      const videoBitsPerSecond = maxDim >= 3840 ? 16_000_000 : (maxDim >= 1920 ? 8_000_000 : 5_000_000);
      recorder = new MediaRecorder(combinedStream, selectedMime ? { mimeType: selectedMime, videoBitsPerSecond } : { videoBitsPerSecond });
      activeMediaRecorder = recorder;

      const chunks = [];
      recorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
      const stopPromise = new Promise((resolve, reject) => {
        recorder.onstop = () => resolve();
        recorder.onerror = (ev) => reject(ev.error || new Error('MediaRecorder encoding error'));
      });

      try { exportVideo.currentTime = 0; } catch (e) { }
      recorder.start(250);

      let frameCount = 0;
      const startMs = performance.now();

      const drawFrame = () => {
        if (isExportCancelled || state.abortExport) return;
        const curTime = exportVideo.currentTime || 0;
        if (hasFilter) exportCtx.filter = filterStr;
        exportCtx.drawImage(exportVideo, 0, 0, evenWidth, evenHeight);
        if (hasFilter) exportCtx.filter = 'none';
        applyColorGradingOverlay(exportCtx, evenWidth, evenHeight, liveColorGrade);
        renderCaptionsAtTime(exportCtx, evenWidth, evenHeight, getEffectiveCaptionTimeSec(curTime), liveStyleState, false);
        renderWatermarkOverlay(exportCtx, evenWidth, evenHeight, liveWatermark);
        frameCount++;

        if ((frameCount === 1 || frameCount % 30 === 0) && modalCtx && modalCanvas) {
          drawContainedPreview(modalCtx, modalCanvas, exportCanvas);
        }

        const pct = Math.min(99, Math.round((curTime / Math.max(0.05, totalDuration)) * 100));
        const elapsedSec = Math.max(0.05, (performance.now() - startMs) / 1000);
        const etaSec = Math.max(0, totalDuration - curTime);
        updateExportProgress(pct, curTime, totalDuration, {
          fps: frameCount / elapsedSec,
          speedX: curTime / elapsedSec,
          elapsedSec,
          etaSec
        });
      };

      drawFrame();

      await new Promise((resolve, reject) => {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          if (activeExportTimer) { clearInterval(activeExportTimer); activeExportTimer = null; }
          try { exportVideo.pause(); } catch (e) { }
          resolve();
        };
        exportVideo.onended = finish;
        exportVideo.onerror = () => {
          if (!done) {
            done = true;
            if (activeExportTimer) { clearInterval(activeExportTimer); activeExportTimer = null; }
            reject(new Error('Playback error during Compatibility Mode export'));
          }
        };
        activeExportTimer = setInterval(() => {
          if (isExportCancelled || state.abortExport || exportVideo.ended || exportVideo.currentTime >= totalDuration - 0.03) {
            if (!isExportCancelled && !state.abortExport) drawFrame();
            finish();
            return;
          }
          drawFrame();
        }, 33);

        exportVideo.playbackRate = 1.0;
        exportVideo.play().catch(async (playErr) => {
          try { exportVideo.muted = true; await exportVideo.play(); }
          catch (e2) {
            if (!done) {
              done = true;
              if (activeExportTimer) { clearInterval(activeExportTimer); activeExportTimer = null; }
              reject(playErr);
            }
          }
        });
      });

      if (recorder.state !== 'inactive') { try { recorder.stop(); } catch (e) { } }
      await stopPromise;
      if (isExportCancelled || state.abortExport) return false;

      const finalMime = (selectedMime || recorder.mimeType || 'video/webm').split(';')[0];
      const blob = new Blob(chunks, { type: finalMime });
      if (blob.size <= 1024) throw new Error(getTranslation('exportErrEmptyOutput'));

      updateExportProgress(100, totalDuration, totalDuration, {
        stageText: getTranslation('exportStageFinalizing'),
        etaSec: 0
      });

      const ext = finalMime.includes('mp4') ? 'mp4' : 'webm';
      const baseName = getSanitizedVideoBaseName(state.videoFile);
      triggerBlobDownload(blob, `captioned_${baseName}.${ext}`, getTranslation('exportComplete'));
      return true;
    } finally {
      if (activeExportTimer) { clearInterval(activeExportTimer); activeExportTimer = null; }
      if (recorder && recorder.state !== 'inactive') { try { recorder.stop(); } catch (e) { } }
      activeMediaRecorder = null;
      if (combinedStream) { try { combinedStream.getTracks().forEach(t => t.stop()); } catch (e) { } }
      if (audioCtx) { try { await audioCtx.close(); } catch (e) { } }
      activeExportAudioCtx = null;
      if (exportVideo) {
        try {
          exportVideo.pause();
          exportVideo.removeAttribute('src');
          exportVideo.load();
          if (exportVideo.parentNode) exportVideo.parentNode.removeChild(exportVideo);
        } catch (e) { }
      }
      activeExportVideo = null;
      if (exportCanvas) { exportCanvas.width = 0; exportCanvas.height = 0; }
    }
  }

  /* --------------------------------------------------------------------------
     MASTER VIDEO EXPORT ORCHESTRATOR (ZERO SERVER, ZERO .SRT FALLBACK)
     -------------------------------------------------------------------------- */
  async function burnCaptionsToMp4() {
    if (state.isExporting) return;
    const video = document.getElementById('studioVideoPlayer');
    if (!state.videoFile && !state.videoUrl) {
      showToast(getTranslation('errNoVideo'), true);
      return;
    }

    if (video && !video.paused) {
      try { video.pause(); } catch (e) { }
    }

    // Read export preferences directly from DOM
    const speedSel = document.getElementById('exportSpeedModeSelect');
    const fpsSel = document.getElementById('exportFpsSelect');
    const resSel = document.getElementById('exportResSelect');
    const diskToggle = document.getElementById('toggleStreamToDisk');
    const liveExportPrefs = {
      speedMode: speedSel ? speedSel.value : (state.exportPrefs.speedMode || 'realtime'),
      targetFps: fpsSel ? fpsSel.value : (state.exportPrefs.targetFps || 'original'),
      resolution: resSel ? resSel.value : (state.exportPrefs.resolution || 'original'),
      streamToDisk: diskToggle ? !!diskToggle.checked : false
    };
    Object.assign(state.exportPrefs, liveExportPrefs);

    // Optional showSaveFilePicker disk streaming (must run while user gesture is active)
    let diskWritable = null;
    if (liveExportPrefs.streamToDisk && typeof window.showSaveFilePicker === 'function' && typeof window.Mp4Muxer?.FileSystemWritableFileStreamTarget === 'function') {
      try {
        const baseName = getSanitizedVideoBaseName(state.videoFile);
        const handle = await window.showSaveFilePicker({
          suggestedName: `captioned_${baseName}.mp4`,
          types: [{ description: 'MP4 Video', accept: { 'video/mp4': ['.mp4'] } }]
        });
        diskWritable = await handle.createWritable();
      } catch (pickerErr) {
        if (pickerErr && pickerErr.name === 'AbortError') return; // User closed file picker
        diskWritable = null;
      }
    }

    isExportCancelled = false;
    state.isExporting = true;
    state.abortExport = false;
    exportAbortController = new AbortController();

    const burnBtn = document.getElementById('btnBurnMp4');
    const cancelBtn1 = document.getElementById('btnCancelExport');
    const progressBar = document.getElementById('burnProgressContainer');
    const progressFill = document.getElementById('burnProgressFill');
    const progressText = document.getElementById('burnProgressText');
    const exportModal = document.getElementById('exportProgressModal');
    const exportModalTitle = document.getElementById('exportModalTitle');

    if (burnBtn) burnBtn.style.display = 'none';
    if (cancelBtn1) cancelBtn1.style.display = 'inline-flex';
    if (progressBar) progressBar.style.display = 'block';
    if (progressFill) progressFill.style.width = '0%';
    if (progressText) progressText.textContent = `${getTranslation('burnProgress')}0%`;
    if (exportModalTitle) exportModalTitle.textContent = getTranslation('exportModalTitle');
    if (exportModal) exportModal.classList.add('show');
    updateExportProgress(0, 0, state.videoDuration || 1.0, { speedLabel: '0 fps • 0.0x', elapsedSec: 0 });

    try {
      const currentLiveStyleState = Object.assign({}, syncStylingFromDOM());
      const currentLiveColorGrade = Object.assign({}, state.colorGrade);
      const currentLiveWatermark = Object.assign({}, state.watermark);
      await waitForFontsReady(1500);
      if (isExportCancelled || state.abortExport) return;

      let sourceFile = state.videoFile;
      if (!sourceFile && state.videoUrl) {
        const res = await fetch(state.videoUrl);
        sourceFile = await res.blob();
      }

      let exported = false;
      let tier1Error = null;
      try {
        exported = await exportWithWebCodecsMp4(sourceFile, currentLiveStyleState, currentLiveColorGrade, currentLiveWatermark, liveExportPrefs, diskWritable);
      } catch (err) {
        if (isExportCancelled || state.abortExport || (err && err.message === 'EXPORT_CANCELLED')) {
          if (diskWritable) { try { await diskWritable.abort(); } catch (e) { } }
          return;
        }
        tier1Error = err;
        if (diskWritable) { try { await diskWritable.abort(); } catch (e) { } diskWritable = null; }
        console.warn('Tier 1 WebCodecs MP4 unavailable, routing to Tier 2 Compatibility Mode:', err);
      }

      if (isExportCancelled || state.abortExport) return;

      if (!exported) {
        try {
          exported = await exportWithMediaRecorderFallback(currentLiveStyleState, currentLiveColorGrade, currentLiveWatermark);
        } catch (tier2Err) {
          if (isExportCancelled || state.abortExport) return;
          const reason = (tier2Err && tier2Err.message)
            || (tier1Error && tier1Error.message)
            || getTranslation('exportErrUnsupportedBrowser');
          console.error('Video export failed across Tier 1 & Tier 2:', { tier1Error, tier2Err });
          showToast(getTranslation('exportErrorPrefix') + reason, true);
        }
      }
    } catch (unexpectedErr) {
      if (!isExportCancelled && !state.abortExport) {
        const reason = (unexpectedErr && unexpectedErr.message) || 'Unknown export error';
        console.error('Unexpected export error:', unexpectedErr);
        showToast(getTranslation('exportErrorPrefix') + reason, true);
      }
    } finally {
      if (!isExportCancelled) {
        cleanupExportUI();
      }
    }
  }

  function cleanupExportUI() {
    state.isExporting = false;
    const exportModal = document.getElementById('exportProgressModal');
    if (exportModal) exportModal.classList.remove('show');
    const burnBtn = document.getElementById('btnBurnMp4');
    const cancelBtn1 = document.getElementById('btnCancelExport');
    const progressBar = document.getElementById('burnProgressContainer');
    const progressFill = document.getElementById('burnProgressFill');
    const progressText = document.getElementById('burnProgressText');
    const modalProgressFill = document.getElementById('exportModalProgressFill');
    const modalProgressBar = document.getElementById('exportModalProgressBar');
    const modalSpeedText = document.getElementById('exportModalSpeedText');
    const modalElapsedText = document.getElementById('exportModalElapsedText');
    const modalEtaText = document.getElementById('exportModalEtaText');

    if (burnBtn) { burnBtn.style.display = 'inline-flex'; burnBtn.disabled = false; }
    if (cancelBtn1) cancelBtn1.style.display = 'none';
    if (progressBar) progressBar.style.display = 'none';
    if (progressFill) progressFill.style.width = '0%';
    if (progressText) progressText.textContent = `${getTranslation('burnProgress')}0%`;
    if (modalProgressFill) modalProgressFill.style.width = '0%';
    if (modalProgressBar) modalProgressBar.setAttribute('aria-valuenow', '0');
    if (modalSpeedText) modalSpeedText.textContent = '0 fps • 0.0x';
    if (modalElapsedText) modalElapsedText.textContent = '00:00';
    if (modalEtaText) modalEtaText.textContent = '--:--';
  }

  /* ==========================================================================
     11. UI WIRING & TIMELINE INTERACTIONS
     ========================================================================== */
  function getTranslation(key) {
    const currentLang = document.documentElement.getAttribute('lang') || 'en';
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    return dict[key] || TRANSLATIONS.en[key] || key;
  }

  function updateAllTranslations() {
    const currentLang = document.documentElement.getAttribute('lang') || 'en';
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    if (currentLang === 'ar' && !state.styling.customFontName && !findArabicBankEntry(state.styling.fontFamily)) {
      state.styling.fontFamily = "'Cairo', sans-serif";
      const fontSelect = document.getElementById('fontFamilySelect');
      if (fontSelect) fontSelect.value = "'Cairo', sans-serif";
    }

    const langLabel = document.getElementById('currentLangLabel');
    if (langLabel) {
      langLabel.textContent = currentLang.toUpperCase();
    }

    updateModelUI();
    renderTimelineCues();
    if (typeof renderVisualTimeline === 'function') renderVisualTimeline();
  }

  function showToast(msg, isError = false) {
    const toast = document.getElementById('toastNotification');
    const text = document.getElementById('toastMessage');
    const icon = document.getElementById('toastIcon');
    if (!toast || !text) return;
    if (toastTimeoutId) {
      clearTimeout(toastTimeoutId);
      toastTimeoutId = null;
    }
    text.textContent = msg;
    toast.classList.toggle('toast-error', !!isError);
    if (icon) {
      icon.setAttribute('stroke', isError ? '#ef4444' : '#10b981');
    }
    toast.classList.add('show');
    toastTimeoutId = setTimeout(() => {
      toast.classList.remove('show');
      toastTimeoutId = null;
    }, isError ? 5200 : 3200);
  }

  function setStatus(msg, stepNum) {
    const statusContainer = document.getElementById('studioStatusContainer');
    const statusText = document.getElementById('studioStatusText');
    const stepBadge = document.getElementById('studioStepBadge');
    if (!statusContainer || !statusText) return;

    if (!msg) {
      statusContainer.style.display = 'none';
      return;
    }
    statusContainer.style.display = 'flex';
    statusText.textContent = msg;
    if (stepBadge && stepNum) stepBadge.textContent = `Step ${stepNum}/3`;
  }

  let cachedCueElements = [];
  function cacheCueElements() {
    cachedCueElements = Array.from(document.querySelectorAll('.timeline-cue-item'));
  }

  function renderTimelineCues() {
    const list = document.getElementById('timelineCueList');
    if (!list) return;

    list.innerHTML = '';
    if (state.cues.length === 0) {
      list.innerHTML = `<div class="empty-cues-hint">No captions yet. Click "Align & Generate Captions" or "+ Add New Cue".</div>`;
      cacheCueElements();
      return;
    }

    state.cues.forEach((cue, idx) => {
      const item = document.createElement('div');
      item.className = 'timeline-cue-item' + (idx === state.activeCueIndex ? ' active-cue' : '');
      item.id = `cue_item_${idx}`;

      const pad = (n) => String(Math.floor(n)).padStart(2, '0');
      const timeFmt = (s) => `${pad(s / 60)}:${pad(s % 60)}.${Math.floor((s % 1) * 10)}`;

      const conf = cue.confidence || 0.9;
      const confClass = conf >= 0.85 ? 'conf-high' : (conf >= 0.65 ? 'conf-med' : 'conf-low');
      const confBadge = `<span class="cue-conf-badge ${confClass}">${Math.round(conf * 100)}%</span>`;

      item.innerHTML = `
        <div class="cue-meta-row">
          <div class="cue-time-badges">
            <span class="cue-time-pill">${timeFmt(cue.start)}</span>
            <span class="cue-time-arrow">→</span>
            <span class="cue-time-pill">${timeFmt(cue.end)}</span>
            <span class="cue-dur-tag">${(cue.end - cue.start).toFixed(2)}s</span>
            ${confBadge}
          </div>
          <div class="cue-actions">
            <button type="button" class="cue-btn-nudge" data-action="nudge-start-minus" title="-100ms start">-0.1s</button>
            <button type="button" class="cue-btn-nudge" data-action="nudge-start-plus" title="+100ms start">+0.1s</button>
            <button type="button" class="cue-btn-split" data-action="split" title="Split cue">✂</button>
            <button type="button" class="cue-btn-delete" data-action="delete" title="Delete cue">×</button>
          </div>
        </div>
        <div class="cue-text-input-wrap">
          <textarea class="cue-text-input" dir="auto" rows="${(cue.text || '').includes('\n') ? 2 : 1}" aria-label="Edit caption text"></textarea>
        </div>
      `;

      // Event Listeners on Cue Item
      const input = item.querySelector('.cue-text-input');
      input.value = cue.text || '';
      let initialVal = cue.text;
      input.addEventListener('focus', () => { initialVal = cue.text; });
      input.addEventListener('blur', () => {
        if (cue.text !== initialVal) {
          history.pushState(state.cues);
        }
      });
      input.addEventListener('input', e => {
        cue.text = e.target.value;
        cue.words = cue.text.split(/\s+/).map((t, wi) => {
          const wDur = (cue.end - cue.start) / Math.max(1, cue.text.split(/\s+/).length);
          return { text: t, start: cue.start + (wi * wDur), end: cue.start + ((wi + 1) * wDur) };
        });
        resizeStudioCanvas();
      });

      item.addEventListener('click', e => {
        const action = e.target.getAttribute('data-action');
        if (action === 'delete') {
          history.pushState(state.cues);
          state.cues.splice(idx, 1);
          invalidateCaptionCaches();
          renderTimelineCues();
          if (typeof renderVisualTimeline === 'function') renderVisualTimeline();
          resizeStudioCanvas();
        } else if (action === 'nudge-start-minus') {
          history.pushState(state.cues);
          cue.start = Math.max(0, cue.start - 0.1);
          invalidateCaptionCaches();
          renderTimelineCues();
          if (typeof renderVisualTimeline === 'function') renderVisualTimeline();
          resizeStudioCanvas();
        } else if (action === 'nudge-start-plus') {
          history.pushState(state.cues);
          cue.start = Math.min(cue.end - 0.1, cue.start + 0.1);
          invalidateCaptionCaches();
          renderTimelineCues();
          if (typeof renderVisualTimeline === 'function') renderVisualTimeline();
          resizeStudioCanvas();
        } else if (action === 'split') {
          history.pushState(state.cues);
          splitCueAtHalf(idx);
          if (typeof renderVisualTimeline === 'function') renderVisualTimeline();
        } else if (!e.target.classList.contains('cue-text-input')) {
          const video = document.getElementById('studioVideoPlayer');
          if (video) video.currentTime = cue.start;
        }
      });

      list.appendChild(item);
    });

    cacheCueElements();
  }

  function splitCueAtHalf(idx) {
    const cue = state.cues[idx];
    const words = cue.text.split(/\s+/);
    if (words.length <= 1) return;

    const mid = Math.ceil(words.length / 2);
    const midTime = cue.start + (cue.end - cue.start) / 2;

    const cue1 = {
      id: cue.id + '_a',
      start: cue.start,
      end: midTime,
      text: words.slice(0, mid).join(' '),
      words: [],
      confidence: cue.confidence,
      isInterpolated: cue.isInterpolated
    };
    const cue2 = {
      id: cue.id + '_b',
      start: midTime,
      end: cue.end,
      text: words.slice(mid).join(' '),
      words: [],
      confidence: cue.confidence,
      isInterpolated: cue.isInterpolated
    };

    state.cues.splice(idx, 1, cue1, cue2);
    renderTimelineCues();
    resizeStudioCanvas();
  }

  // High-performance DOM-cached cue highlighter eliminating layout thrashing
  function highlightTimelineCue(time) {
    const { cueIdx } = getActiveCueAndWord(time);
    if (cueIdx === state.activeCueIndex) return;

    const prevIdx = state.activeCueIndex;
    state.activeCueIndex = cueIdx;

    if (prevIdx >= 0 && cachedCueElements[prevIdx]) {
      cachedCueElements[prevIdx].classList.remove('active-cue');
    }
    if (cueIdx >= 0 && cachedCueElements[cueIdx]) {
      const el = cachedCueElements[cueIdx];
      el.classList.add('active-cue');

      const container = document.getElementById('timelineCueList');
      if (container) {
        const elTop = el.offsetTop - container.offsetTop;
        const elBottom = elTop + el.offsetHeight;
        if (elTop < container.scrollTop || elBottom > container.scrollTop + container.clientHeight) {
          container.scrollTo({ top: Math.max(0, elTop - 16), behavior: 'smooth' });
        }
      }
    }
  }

  /* ==========================================================================
     11.1 TAP TO SYNC (GROUND-TRUTH INTERACTIVE CALIBRATION)
     ========================================================================== */
  function initTapSync(rawText) {
    const lines = (rawText || '').split(/\r?\n+/).map(l => l.trim()).filter(Boolean);
    if (lines.length === 0) return;
    state.tapSync.lines = lines;
    state.tapSync.currentLineIndex = 0;
    state.tapSync.taps = [];
    state.tapSync.active = true;
    updateTapSyncUI();
  }

  function recordTapSync() {
    const video = document.getElementById('studioVideoPlayer');
    if (!video) return;
    const curTime = video.currentTime;
    const lines = state.tapSync.lines;
    const curIdx = state.tapSync.currentLineIndex;
    if (curIdx >= lines.length) return;

    state.tapSync.taps.push({
      lineIndex: curIdx,
      start: curTime,
      text: lines[curIdx]
    });

    if (curIdx > 0 && state.tapSync.taps[curIdx - 1]) {
      const prev = state.tapSync.taps[curIdx - 1];
      prev.end = Math.max(prev.start + 0.5, curTime - 0.2);
    }

    state.tapSync.currentLineIndex++;
    if (state.tapSync.currentLineIndex >= lines.length) {
      const last = state.tapSync.taps[state.tapSync.taps.length - 1];
      if (last) last.end = Math.min(video.duration || (last.start + 6.0), last.start + 5.0);
      showToast(getTranslation('tapSyncComplete') || "All verses synced!");
    }

    state.cues = generateCuesFromTapSync();
    renderTimelineCues();
    resizeStudioCanvas();
    updateTapSyncUI();
  }

  function undoTapSync() {
    if (state.tapSync.taps.length === 0) return;
    state.tapSync.taps.pop();
    state.tapSync.currentLineIndex = Math.max(0, state.tapSync.currentLineIndex - 1);
    state.cues = generateCuesFromTapSync();
    renderTimelineCues();
    resizeStudioCanvas();
    updateTapSyncUI();
  }

  function resetTapSync() {
    state.tapSync.taps = [];
    state.tapSync.currentLineIndex = 0;
    updateTapSyncUI();
  }

  function generateCuesFromTapSync() {
    const cues = [];
    const taps = state.tapSync.taps;
    taps.forEach((tap, idx) => {
      const lineText = tap.text;
      const rawWords = lineText.split(/\s+/).filter(Boolean);
      const start = tap.start;
      const end = tap.end || (start + 4.0);
      const span = Math.max(0.2, end - start);
      const totalChars = rawWords.reduce((acc, w) => acc + Math.max(1, w.length), 0);
      let cur = start;
      const words = [];

      for (let w = 0; w < rawWords.length; w++) {
        const wText = rawWords[w];
        const charRatio = Math.max(1, wText.length) / totalChars;
        const wDur = span * charRatio;
        words.push({
          text: wText,
          start: Math.round(cur * 1000) / 1000,
          end: Math.round((cur + wDur * 0.92) * 1000) / 1000
        });
        cur += wDur;
      }

      cues.push({
        id: 'tap_cue_' + (idx + 1),
        start: Math.round(start * 1000) / 1000,
        end: Math.round(end * 1000) / 1000,
        text: lineText,
        words: words,
        confidence: 0.99,
        isInterpolated: false
      });
    });
    return cues;
  }

  function updateTapSyncUI() {
    const badge = document.getElementById('tapSyncStatusBadge');
    const preview = document.getElementById('tapSyncQueuePreview');
    const undoBtn = document.getElementById('btnUndoTap');
    const curIdx = state.tapSync.currentLineIndex;
    const totalLines = state.tapSync.lines.length;

    if (undoBtn) undoBtn.disabled = state.tapSync.taps.length === 0;

    if (badge) {
      if (totalLines === 0) {
        badge.textContent = getTranslation('tapSyncReady') || "Ready: Space to Tap";
        badge.className = 'status-badge status-ready';
      } else if (curIdx < totalLines) {
        badge.textContent = `Syncing Verse ${curIdx + 1}/${totalLines}`;
        badge.className = 'status-badge status-ready';
      } else {
        badge.textContent = `✓ All ${totalLines} Verses Synced`;
        badge.className = 'status-badge status-cached';
      }
    }

    if (preview) {
      if (totalLines === 0) {
        preview.textContent = "Paste a script and click Align to initialize Tap to Sync.";
      } else if (curIdx < totalLines) {
        preview.innerHTML = `<strong>Next Verse (${curIdx + 1}/${totalLines}):</strong> ${state.tapSync.lines[curIdx]}`;
      } else {
        preview.innerHTML = `<strong>Completed:</strong> All ${totalLines} verses anchored to ground truth!`;
      }
    }
  }

  /* ==========================================================================
     12. FULL PROCESSING PIPELINE (SYNC & ALIGN TRIGGER)
     ========================================================================== */
  async function runCaptionPipeline() {
    if (state.isProcessing) return;
    if (!state.videoFile) {
      showToast(getTranslation('errNoVideo'));
      return;
    }

    state.isProcessing = true;
    const syncBtn = document.getElementById('btnSyncCaptions');
    if (syncBtn) syncBtn.disabled = true;

    try {
      // Step 1: Extract & Resample Audio
      setStatus(getTranslation('statusStep1'), 1);
      state.audioBuffer = await extractAudio16kHz(state.videoFile);
      state.hasAudio = state.audioBuffer !== null;

      const noAudioAlert = document.getElementById('noAudioWarning');
      if (noAudioAlert) {
        noAudioAlert.style.display = state.hasAudio ? 'none' : 'block';
      }

      // Step 2: Speech Energy & ASR Token Generation
      setStatus(getTranslation('statusStep2'), 2);
      const rawText = (document.getElementById('transcriptInput')?.value || '').trim();
      const rawLines = rawText.split(/\r?\n+/).map(l => l.trim()).filter(Boolean);
      const isMultiLineVerse = rawLines.length > 1;

      // Initialize Tap-to-Sync queue
      initTapSync(rawText);

      // Check if user has recorded Tap-to-Sync anchors
      if (state.tapSync.taps.length > 0 && state.tapSync.lines.length > 0) {
        state.cues = generateCuesFromTapSync();
      } else if (isMultiLineVerse && state.hasAudio) {
        // Line-level verse anchoring: isolate verses to acoustic bursts, preventing cumulative 10s drift and rejecting intro silence/music
        const bursts = detectAcousticSpeechBursts(state.audioBuffer, 0.28);
        const firstSpoken = detectFirstSpokenTimestamp(bursts);
        state.cues = anchorLinesToBursts(rawLines, bursts, state.videoDuration, firstSpoken);
      } else {
        const userWords = rawText ? rawText.split(/\s+/).filter(Boolean).map(t => ({ text: t })) : [];
        let asrTokens = [];
        if (state.hasAudio) {
          const bursts = detectAcousticSpeechBursts(state.audioBuffer, 0.22);
          const firstSpoken = detectFirstSpokenTimestamp(bursts);
          asrTokens = analyzeSpeechEnergyAnchors(state.audioBuffer, Math.max(userWords.length, 12), userWords, firstSpoken);
        } else {
          // Equal distribution across duration if silent
          const step = state.videoDuration / Math.max(userWords.length, 1);
          asrTokens = userWords.map((w, i) => ({
            text: w.text,
            start: i * step,
            end: (i + 1) * step - 0.05,
            confidence: 0.8
          }));
        }

        // Step 3: Sequence Alignment (Needleman-Wunsch)
        setStatus(getTranslation('statusStep3'), 3);
        if (userWords.length > 0) {
          const lang = state.language === 'ar' ? 'ar' : 'en';
          const alignedPairs = needlemanWunschAlign(userWords, asrTokens, lang);
          const finalWords = interpolateAnchors(alignedPairs, userWords, asrTokens, state.videoDuration);
          state.cues = chunkWordsIntoCues(finalWords);
        } else {
          // Fallback demo cue if nothing typed
          state.cues = [
            {
              id: 'cue_1',
              start: 0.5,
              end: Math.min(state.videoDuration, 3.5),
              text: "Welcome to VantorKit Auto Captions",
              words: [
                { text: "Welcome", start: 0.5, end: 1.1 },
                { text: "to", start: 1.1, end: 1.5 },
                { text: "VantorKit", start: 1.5, end: 2.3 },
                { text: "Auto", start: 2.3, end: 2.8 },
                { text: "Captions", start: 2.8, end: 3.5 }
              ],
              confidence: 0.95,
              isInterpolated: false
            }
          ];
        }
      }

      renderTimelineCues();
      resizeStudioCanvas();
      setStatus(null);

      if (typeof renderVisualTimeline === 'function') renderVisualTimeline();
      if (typeof renderWaveformCanvas === 'function') renderWaveformCanvas();
      scheduleAutoSave();

      showToast(getTranslation('toastAlignmentComplete'));

    } catch (err) {
      console.error("Caption pipeline error:", err);
      setStatus(null);
      showToast("Alignment encountered an error. Please verify input.");
    } finally {
      state.isProcessing = false;
      if (syncBtn) syncBtn.disabled = false;
    }
  }

  /* ==========================================================================
     12.5 PRO NLE STUDIO CONTROLLERS (TABS, RESIZER, THEATER, FULLSCREEN,
          TIMELINE, WAVEFORM, ON-CANVAS DRAG, COLOR GRADING, WATERMARK)
     ========================================================================== */

  const COLOR_PRESETS = {
    'original': { brightness: 100, contrast: 100, saturation: 100, warmth: 0, vignette: 0 },
    'desert-gold': { brightness: 104, contrast: 112, saturation: 118, warmth: 26, vignette: 28 },
    'moody-obsidian': { brightness: 92, contrast: 122, saturation: 82, warmth: -14, vignette: 48 },
    'crisp-daylight': { brightness: 106, contrast: 108, saturation: 112, warmth: -6, vignette: 10 },
    'vintage-film': { brightness: 98, contrast: 106, saturation: 76, warmth: 32, vignette: 40 }
  };

  function syncDOMFromState() {
    const setVal = (id, v) => { const el = document.getElementById(id); if (el && v !== undefined && v !== null) el.value = v; };
    const setChk = (id, v) => { const el = document.getElementById(id); if (el) el.checked = !!v; };
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };

    const st = state.styling;
    setVal('stylePresetSelect', st.preset);
    if (!st.customFontName) setVal('fontFamilySelect', st.fontFamily);
    setVal('fontSizeSlider', st.fontSizePercent);
    setTxt('fontSizeVal', (st.fontSizePercent || 5.5) + '%');
    setVal('positionYSlider', st.positionY);
    setTxt('posYVal', Math.round(st.positionY || 82) + '%');
    setVal('positionXSlider', st.positionX !== undefined ? st.positionX : 50);
    setTxt('posXVal', Math.round(st.positionX !== undefined ? st.positionX : 50) + '%');
    setVal('textColorPicker', st.textColor);
    setVal('highlightColorPicker', st.highlightColor);
    setVal('strokeWidthSlider', st.outlineWidth);
    setTxt('strokeWidthVal', (st.outlineWidth || 0) + 'px');
    setVal('strokeColorPicker', st.outlineColor);
    setChk('toggleGlow', st.glowEnabled);
    setVal('glowRadiusSlider', st.glowRadius);
    setVal('glowColorPicker', st.glowColor);
    setVal('bgTypeSelect', st.bgType);
    setVal('bgOpacitySlider', st.bgOpacity);
    setTxt('bgOpacityVal', Math.round((st.bgOpacity !== undefined ? st.bgOpacity : 0.6) * 100) + '%');
    setVal('animationModeSelect', st.animationMode);
    setChk('toggleTypewriterCursor', st.typewriterCursor);
    setChk('toggleSlideUp', st.slideUpFade);
    setVal('bounceIntensitySlider', st.bounceIntensity);
    setTxt('bounceIntensityValue', (st.bounceIntensity || 1.15).toFixed(2) + 'x');
    setVal('keywordColorPicker', st.keywordColor || '#FBBF24');
    setChk('toggleKeywordEmphasis', st.keywordEmphasis !== false);
    setChk('toggleDiacriticsAccent', !!st.diacriticsAccentEnabled);
    setVal('diacriticsColorPicker', st.diacriticsAccentColor || '#F59E0B');
    setChk('toggleCinemaBars', !!st.cinemaBarsEnabled);
    setVal('cinemaBarsSlider', st.cinemaBarsHeight !== undefined ? st.cinemaBarsHeight : 9);
    setTxt('cinemaBarsVal', (st.cinemaBarsHeight !== undefined ? st.cinemaBarsHeight : 9) + '%');
    setChk('toggleGoldDust', !!st.goldDustEnabled);

    // Sync active swatch highlight inside 16-font Arabic bank
    document.querySelectorAll('.font-swatch-btn').forEach(btn => {
      btn.classList.toggle('active', !st.customFontName && btn.dataset.fontCss === st.fontFamily);
    });

    const wm = state.watermark || {};
    const lxPct = Math.round((wm.logoX !== undefined ? wm.logoX : 0.90) * 1000) / 10;
    const lyPct = Math.round((wm.logoY !== undefined ? wm.logoY : 0.14) * 1000) / 10;
    const lScalePct = Math.round((wm.logoScale !== undefined ? wm.logoScale : ((wm.sizePercent || 12) / 100)) * 1000) / 10;
    setVal('logoPosXSlider', lxPct); setTxt('logoPosXVal', Math.round(lxPct) + '%');
    setVal('logoPosYSlider', lyPct); setTxt('logoPosYVal', Math.round(lyPct) + '%');
    setVal('watermarkSizeSlider', lScalePct); setTxt('watermarkSizeVal', lScalePct + '%');
    setVal('watermarkOpacitySlider', wm.opacity !== undefined ? wm.opacity : 0.85);
    setTxt('watermarkOpacityVal', Math.round((wm.opacity !== undefined ? wm.opacity : 0.85) * 100) + '%');
    setVal('logoRotationSlider', wm.logoRotation || 0); setTxt('logoRotationVal', (wm.logoRotation || 0) + '°');
    setVal('logoShadowBlurSlider', wm.logoShadowBlur || 0); setTxt('logoShadowBlurVal', (wm.logoShadowBlur || 0) + 'px');
    setVal('logoShadowColorPicker', wm.logoShadowColor || '#000000');
    setChk('toggleLockLogo', !!wm.locked);
    setChk('toggleLogoSnap', wm.snapEnabled !== false);
    setVal('watermarkCornerSelect', wm.corner || 'top-right');
    document.querySelectorAll('[data-logo-corner]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.logoCorner === (wm.corner || 'top-right'));
    });

    const cg = state.colorGrade;
    setVal('cgBrightness', cg.brightness); setTxt('cgBrightnessVal', cg.brightness + '%');
    setVal('cgContrast', cg.contrast); setTxt('cgContrastVal', cg.contrast + '%');
    setVal('cgSaturation', cg.saturation); setTxt('cgSaturationVal', cg.saturation + '%');
    setVal('cgWarmth', cg.warmth); setTxt('cgWarmthVal', String(cg.warmth));
    setVal('cgVignette', cg.vignette); setTxt('cgVignetteVal', cg.vignette + '%');
    document.querySelectorAll('[data-color-preset]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-color-preset') === cg.preset);
    });

    setVal('aspectRatioSelect', state.aspectRatio);
    const wrap = document.getElementById('studioVideoWrap');
    if (wrap) wrap.setAttribute('data-aspect', state.aspectRatio);
    const sz = document.getElementById('safeZoneOverlay');
    if (sz) sz.setAttribute('data-mode', state.aspectRatio);

    setVal('exportSpeedModeSelect', state.exportPrefs.speedMode);
    setVal('exportFpsSelect', state.exportPrefs.targetFps);
    setVal('exportResSelect', state.exportPrefs.resolution);
    setChk('toggleStreamToDisk', state.exportPrefs.streamToDisk);
  }

  function updateTransportUI(currentTime, duration) {
    const video = document.getElementById('studioVideoPlayer');
    const cur = Number.isFinite(currentTime) ? currentTime : (video ? video.currentTime : 0);
    const dur = Number.isFinite(duration) && duration > 0 ? duration : (video && Number.isFinite(video.duration) && video.duration > 0 ? video.duration : (state.videoDuration || 0));

    const seekBar = document.getElementById('transportSeekBar');
    if (seekBar && dur > 0) {
      seekBar.max = String(dur);
      seekBar.value = String(Math.min(dur, Math.max(0, cur)));
    }
    const tc = document.getElementById('transportTimecode');
    if (tc) {
      const fmt = (s) => {
        const m = Math.floor(s / 60);
        const rem = Math.floor(s % 60);
        return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
      };
      tc.textContent = `${fmt(cur)} / ${fmt(dur)}`;
    }
    const playIcon = document.getElementById('transportPlayIcon');
    if (playIcon && video) {
      if (video.paused || video.ended) {
        playIcon.innerHTML = '<polygon points="5 3 19 12 5 21 5 3"></polygon>';
      } else {
        playIcon.innerHTML = '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>';
      }
    }
    updateTimelinePlayhead(cur, dur);
  }

  function updateTimelinePlayhead(curTime, totalDur) {
    const playhead = document.getElementById('timelinePlayhead');
    const stage = document.getElementById('timelineCanvasStage');
    if (!playhead || !stage) return;
    const dur = (Number.isFinite(totalDur) && totalDur > 0) ? totalDur : Math.max(1, state.videoDuration || 5);
    const ratio = Math.max(0, Math.min(1, (curTime || 0) / dur));
    const px = Math.round(ratio * stage.offsetWidth);
    playhead.style.left = px + 'px';
  }

  function computeWaveformPeaks(audioBuffer, numBars = 240) {
    if (!audioBuffer) return null;
    const data = audioBuffer.getChannelData(0);
    const step = Math.max(1, Math.floor(data.length / numBars));
    const peaks = new Float32Array(numBars);
    let maxPeak = 0.01;
    for (let i = 0; i < numBars; i++) {
      let max = 0;
      const start = i * step;
      const end = Math.min(data.length, start + step);
      for (let j = start; j < end; j += Math.max(1, Math.floor(step / 32))) {
        const a = Math.abs(data[j]);
        if (a > max) max = a;
      }
      peaks[i] = max;
      if (max > maxPeak) maxPeak = max;
    }
    for (let i = 0; i < numBars; i++) peaks[i] /= maxPeak;
    return peaks;
  }

  function renderWaveformCanvas() {
    const canvas = document.getElementById('timelineWaveformCanvas');
    const stage = document.getElementById('timelineCanvasStage');
    if (!canvas || !stage) return;
    const w = Math.max(300, stage.offsetWidth || 1000);
    const h = 66;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, w, h);

    // Center baseline
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    const peaks = state.waveformPeaks;
    if (!peaks || peaks.length === 0) return;

    const barCount = peaks.length;
    const barW = w / barCount;
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(124, 127, 242, 0.72)');
    grad.addColorStop(0.5, 'rgba(34, 211, 238, 0.52)');
    grad.addColorStop(1, 'rgba(124, 127, 242, 0.72)');
    ctx.fillStyle = grad;

    for (let i = 0; i < barCount; i++) {
      const amp = Math.max(0.06, peaks[i]) * (h * 0.84);
      const x = i * barW;
      const y = (h - amp) / 2;
      ctx.fillRect(x, y, Math.max(1.5, barW - 1), amp);
    }
  }

  function renderVisualTimeline() {
    const viewport = document.getElementById('timelineViewport');
    const stage = document.getElementById('timelineCanvasStage');
    const ruler = document.getElementById('timelineRuler');
    const cuesTrack = document.getElementById('timelineCuesTrack');
    if (!viewport || !stage || !ruler || !cuesTrack) return;

    const dur = Math.max(1, state.videoDuration || (state.cues.length > 0 ? Math.max(...state.cues.map(c => c.end)) : 10));
    const baseW = Math.max(600, viewport.clientWidth || 900);
    const stageW = Math.round(baseW * (state.timelineZoom || 1));
    stage.style.width = stageW + 'px';

    // Render time ruler ticks
    ruler.replaceChildren();
    const tickInterval = dur / (8 * (state.timelineZoom || 1));
    const niceStep = tickInterval <= 1 ? 1 : (tickInterval <= 2 ? 2 : (tickInterval <= 5 ? 5 : (tickInterval <= 10 ? 10 : (tickInterval <= 30 ? 30 : 60))));
    for (let t = 0; t <= dur; t += niceStep) {
      const tick = document.createElement('div');
      tick.className = 'timeline-tick';
      tick.style.left = Math.round((t / dur) * stageW) + 'px';
      tick.textContent = formatSecondsToTime(t);
      ruler.appendChild(tick);
    }

    // Render draggable & trimmable cue blocks
    cuesTrack.replaceChildren();
    state.cues.forEach((cue, idx) => {
      const block = document.createElement('div');
      block.className = 'tl-cue-block' + (idx === state.activeCueIndex ? ' active' : '');
      block.dataset.cueIndex = String(idx);
      const leftPx = (cue.start / dur) * stageW;
      const widthPx = Math.max(24, ((cue.end - cue.start) / dur) * stageW);
      block.style.left = leftPx + 'px';
      block.style.width = widthPx + 'px';
      block.title = `${cue.text} (${cue.start.toFixed(2)}s - ${cue.end.toFixed(2)}s)`;

      const leftHandle = document.createElement('div');
      leftHandle.className = 'tl-trim-handle left';
      leftHandle.dataset.edge = 'left';

      const textSpan = document.createElement('span');
      textSpan.className = 'tl-cue-text';
      textSpan.textContent = cue.text;

      const rightHandle = document.createElement('div');
      rightHandle.className = 'tl-trim-handle right';
      rightHandle.dataset.edge = 'right';

      block.append(leftHandle, textSpan, rightHandle);

      // Drag body (move) OR edge handle (trim start/end) with live tooltip
      block.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        const edge = e.target.dataset ? e.target.dataset.edge : null;
        const mode = edge === 'left' ? 'trim-left' : (edge === 'right' ? 'trim-right' : 'move');
        const startClientX = e.clientX;
        const origStart = cue.start;
        const origEnd = cue.end;
        const span = origEnd - origStart;
        const tooltip = document.getElementById('timelineDragTooltip');
        let moved = false;

        block.setPointerCapture(e.pointerId);
        block.classList.add('dragging');

        const onMove = (ev) => {
          const dx = ev.clientX - startClientX;
          if (Math.abs(dx) > 3) moved = true;
          const dtSec = (dx / stageW) * dur;

          if (mode === 'move') {
            let newStart = Math.max(0, Math.min(dur - span, origStart + dtSec));
            cue.start = Math.round(newStart * 100) / 100;
            cue.end = Math.round((newStart + span) * 100) / 100;
          } else if (mode === 'trim-left') {
            cue.start = Math.round(Math.max(0, Math.min(origEnd - 0.15, origStart + dtSec)) * 100) / 100;
          } else if (mode === 'trim-right') {
            cue.end = Math.round(Math.max(origStart + 0.15, Math.min(dur, origEnd + dtSec)) * 100) / 100;
          }

          cue.words = buildWordTimings(cue.text, cue.start, cue.end);
          block.style.left = ((cue.start / dur) * stageW) + 'px';
          block.style.width = Math.max(24, ((cue.end - cue.start) / dur) * stageW) + 'px';

          if (tooltip) {
            tooltip.style.display = 'block';
            tooltip.style.left = Math.min(window.innerWidth - 150, ev.clientX + 12) + 'px';
            tooltip.style.top = Math.max(10, ev.clientY - 34) + 'px';
            tooltip.textContent = `${cue.start.toFixed(2)}s → ${cue.end.toFixed(2)}s`;
          }
          invalidateCaptionCaches();
          resizeStudioCanvas();
        };

        const onUp = () => {
          block.classList.remove('dragging');
          block.removeEventListener('pointermove', onMove);
          block.removeEventListener('pointerup', onUp);
          block.removeEventListener('pointercancel', onUp);
          if (tooltip) tooltip.style.display = 'none';

          if (moved) {
            state.cues.sort((a, b) => a.start - b.start);
            history.pushState();
            renderTimelineCues();
            renderVisualTimeline();
          } else {
            const vid = document.getElementById('studioVideoPlayer');
            if (vid) vid.currentTime = cue.start;
            highlightTimelineCue(cue.start);
          }
        };

        block.addEventListener('pointermove', onMove);
        block.addEventListener('pointerup', onUp);
        block.addEventListener('pointercancel', onUp);
      });

      cuesTrack.appendChild(block);
    });

    renderWaveformCanvas();
    const vid = document.getElementById('studioVideoPlayer');
    updateTimelinePlayhead(vid ? vid.currentTime : 0, dur);
  }

  function splitActiveCueAtPlayhead() {
    const vid = document.getElementById('studioVideoPlayer');
    const t = vid ? vid.currentTime : 0;
    const idx = state.cues.findIndex(c => t > c.start + 0.1 && t < c.end - 0.1);
    if (idx < 0) {
      if (state.activeCueIndex >= 0 && state.cues[state.activeCueIndex]) {
        history.pushState();
        splitCueAtHalf(state.activeCueIndex);
        renderVisualTimeline();
        showToast(getTranslation('toastCueSplit'));
      }
      return;
    }
    const cue = state.cues[idx];
    const words = cue.text.split(/\s+/).filter(Boolean);
    const ratio = (t - cue.start) / Math.max(0.1, cue.end - cue.start);
    const splitWordIdx = Math.max(1, Math.min(words.length - 1, Math.round(words.length * ratio)));
    const text1 = words.length > 1 ? words.slice(0, splitWordIdx).join(' ') : cue.text;
    const text2 = words.length > 1 ? words.slice(splitWordIdx).join(' ') : cue.text;
    const tSplit = Math.round(t * 100) / 100;

    history.pushState();
    const c1 = { id: cue.id + '_a', start: cue.start, end: tSplit, text: text1, words: buildWordTimings(text1, cue.start, tSplit), confidence: cue.confidence, isInterpolated: cue.isInterpolated };
    const c2 = { id: cue.id + '_b', start: tSplit, end: cue.end, text: text2, words: buildWordTimings(text2, tSplit, cue.end), confidence: cue.confidence, isInterpolated: cue.isInterpolated };
    state.cues.splice(idx, 1, c1, c2);
    invalidateCaptionCaches();
    renderTimelineCues();
    renderVisualTimeline();
    resizeStudioCanvas();
    showToast(getTranslation('toastCueSplit'));
  }

  function mergeActiveCueWithNext() {
    const idx = state.activeCueIndex >= 0 ? state.activeCueIndex : 0;
    if (idx < 0 || idx >= state.cues.length - 1) return;
    history.pushState();
    const a = state.cues[idx];
    const b = state.cues[idx + 1];
    const mergedText = `${a.text} ${b.text}`.trim();
    const merged = {
      id: a.id,
      start: Math.min(a.start, b.start),
      end: Math.max(a.end, b.end),
      text: mergedText,
      words: buildWordTimings(mergedText, Math.min(a.start, b.start), Math.max(a.end, b.end)),
      confidence: Math.min(a.confidence || 0.9, b.confidence || 0.9),
      isInterpolated: !!(a.isInterpolated || b.isInterpolated)
    };
    state.cues.splice(idx, 2, merged);
    invalidateCaptionCaches();
    renderTimelineCues();
    renderVisualTimeline();
    resizeStudioCanvas();
    showToast(getTranslation('toastCueMerged'));
  }

  function resetProjectSession() {
    try { localStorage.removeItem(SESSION_STORAGE_KEY); } catch (e) { }
    state.cues = [];
    state.styling = {
      preset: 'poetic',
      animationMode: 'slide-up',
      typewriterCursor: true,
      bounceIntensity: 1.15,
      fontFamily: "'Cairo', sans-serif",
      customFontName: null,
      fontSize: 32,
      fontSizePercent: 5.5,
      textColor: '#fffdf5',
      highlightColor: '#fde047',
      outlineWidth: 3,
      outlineColor: '#000000',
      glowEnabled: true,
      glowRadius: 12,
      glowColor: '#d97706',
      wordBounce: true,
      slideUpFade: true,
      bgType: 'pill',
      bgColor: '#000000',
      bgOpacity: 0.60,
      positionX: 50,
      positionY: 82,
      textAlign: 'center',
      keywordColor: '#FBBF24',
      keywordEmphasis: true,
      diacriticsAccentEnabled: false,
      diacriticsAccentColor: '#F59E0B',
      cinemaBarsEnabled: false,
      cinemaBarsHeight: 9,
      goldDustEnabled: false
    };
    state.colorGrade = Object.assign({ preset: 'original' }, COLOR_PRESETS.original);
    if (state.watermark.imageBitmap && typeof state.watermark.imageBitmap.close === 'function') {
      try { state.watermark.imageBitmap.close(); } catch (e) { }
    }
    state.watermark = {
      imageBitmap: null,
      imageEl: null,
      fileName: '',
      corner: 'top-right',
      sizePercent: 12,
      logoX: 0.90,
      logoY: 0.14,
      logoScale: 0.12,
      opacity: 0.85,
      logoRotation: 0,
      logoShadowBlur: 0,
      logoShadowColor: '#000000',
      locked: false,
      snapEnabled: true
    };
    state.lastRenderedLogoBox = null;
    state.logoHovered = false;
    state.logoSelected = false;
    const wmReadout = document.getElementById('watermarkFileReadout');
    if (wmReadout) wmReadout.style.display = 'none';
    const wmRemove = document.getElementById('btnRemoveWatermark');
    if (wmRemove) wmRemove.style.display = 'none';
    const tEl = document.getElementById('transcriptInput');
    if (tEl) tEl.value = '';

    history.undoStack = [];
    history.redoStack = [];
    history.updateButtons();
    syncDOMFromState();
    invalidateCaptionCaches();
    applyPreviewColorFilter();
    renderTimelineCues();
    renderVisualTimeline();
    resizeStudioCanvas();
    showToast(getTranslation('toastProjectReset'));
  }

  function initProNleControllers() {
    // 1. Accessible 4-Tab Inspector (Click + Arrow Keys)
    const tablist = document.getElementById('inspectorTablist');
    const tabs = tablist ? Array.from(tablist.querySelectorAll('[role="tab"]')) : [];
    const activateTab = (targetTab) => {
      tabs.forEach(tab => {
        const isSel = tab === targetTab;
        tab.setAttribute('aria-selected', isSel ? 'true' : 'false');
        tab.tabIndex = isSel ? 0 : -1;
        const panel = document.getElementById(tab.dataset.panel);
        if (panel) panel.hidden = !isSel;
      });
    };
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activateTab(tab));
      tab.addEventListener('keydown', (e) => {
        const isRtlDir = document.documentElement.getAttribute('dir') === 'rtl';
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const dir = (e.key === 'ArrowRight') ? (isRtlDir ? -1 : 1) : (isRtlDir ? 1 : -1);
          const next = tabs[(idx + dir + tabs.length) % tabs.length];
          activateTab(next);
          next.focus();
        } else if (e.key === 'Home') {
          e.preventDefault(); activateTab(tabs[0]); tabs[0].focus();
        } else if (e.key === 'End') {
          e.preventDefault(); activateTab(tabs[tabs.length - 1]); tabs[tabs.length - 1].focus();
        }
      });
    });

    // Top bar Export CTA opens Export tab directly (or starts export if video loaded & cues ready)
    const topExportBtn = document.getElementById('btnTopExport');
    if (topExportBtn) {
      topExportBtn.addEventListener('click', () => {
        const exportTab = document.getElementById('tab-export');
        if (exportTab) activateTab(exportTab);
        if (state.videoFile) {
          burnCaptionsToMp4();
        } else {
          showToast(getTranslation('errNoVideo'), true);
        }
      });
    }

    // Top bar Undo / Redo / Reset
    const topUndo = document.getElementById('btnTopUndo');
    if (topUndo) topUndo.addEventListener('click', () => history.undo());
    const topRedo = document.getElementById('btnTopRedo');
    if (topRedo) topRedo.addEventListener('click', () => history.redo());
    const resetProjBtn = document.getElementById('btnResetProject');
    if (resetProjBtn) resetProjBtn.addEventListener('click', resetProjectSession);

    // Upload Font button (replaces inline onclick for clean CSP)
    const uploadFontBtn = document.getElementById('btnUploadFont');
    const fontInput = document.getElementById('fontFileInput');
    if (uploadFontBtn && fontInput) {
      uploadFontBtn.addEventListener('click', () => fontInput.click());
    }

    // Stage Browse & Empty Overlay Buttons
    const fileInput = document.getElementById('videoFileInput');
    ['btnStageBrowse', 'btnStageEmptyBrowse', 'btnBrowseFiles'].forEach(id => {
      const b = document.getElementById(id);
      if (b && fileInput) {
        b.addEventListener('click', (e) => { e.stopPropagation(); fileInput.click(); });
      }
    });
    const stageEmptyOverlay = document.getElementById('stageEmptyOverlay');
    if (stageEmptyOverlay && fileInput) {
      stageEmptyOverlay.addEventListener('click', () => fileInput.click());
      ['dragenter', 'dragover'].forEach(ev => stageEmptyOverlay.addEventListener(ev, e => e.preventDefault()));
      stageEmptyOverlay.addEventListener('drop', e => {
        e.preventDefault();
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
          loadVideoFile(e.dataTransfer.files[0]);
        }
      });
    }
    const stageEmptyDemo = document.getElementById('btnStageEmptyDemo');
    if (stageEmptyDemo) {
      stageEmptyDemo.addEventListener('click', (e) => {
        e.stopPropagation();
        const demoBtn = document.getElementById('btnLoadDemoVideo');
        if (demoBtn) demoBtn.click();
      });
    }

    // 2. Draggable Vertical Split Resizer Handle (LTR & RTL Aware)
    const resizer = document.getElementById('nleSplitResizer');
    const inspectorPane = document.getElementById('nleInspectorPane');
    if (resizer && inspectorPane) {
      resizer.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        resizer.setPointerCapture(e.pointerId);
        resizer.classList.add('resizing');
        const startX = e.clientX;
        const startW = inspectorPane.offsetWidth;
        const isRtlDir = document.documentElement.getAttribute('dir') === 'rtl';

        const onMove = (ev) => {
          const dx = ev.clientX - startX;
          const delta = isRtlDir ? dx : -dx;
          const newW = Math.max(320, Math.min(620, startW + delta));
          inspectorPane.style.width = newW + 'px';
          resizeStudioCanvas();
          renderVisualTimeline();
        };
        const onUp = () => {
          resizer.classList.remove('resizing');
          resizer.removeEventListener('pointermove', onMove);
          resizer.removeEventListener('pointerup', onUp);
          resizer.removeEventListener('pointercancel', onUp);
        };
        resizer.addEventListener('pointermove', onMove);
        resizer.addEventListener('pointerup', onUp);
        resizer.addEventListener('pointercancel', onUp);
      });
    }

    // 3. Theater / Expand Mode & True Fullscreen on Video Stage Wrapper (NEVER <video>!)
    const workspace = document.getElementById('studioWorkspace');
    const theaterBtn = document.getElementById('btnTheaterMode');
    const exitTheaterBtn = document.getElementById('btnExitTheater');
    const toggleTheater = () => {
      if (!workspace) return;
      const isNowTheater = workspace.classList.toggle('theater-mode');
      if (theaterBtn) theaterBtn.classList.toggle('active', isNowTheater);
      requestAnimationFrame(() => {
        resizeStudioCanvas();
        if (!isNowTheater) renderVisualTimeline();
      });
    };
    if (theaterBtn) theaterBtn.addEventListener('click', toggleTheater);
    if (exitTheaterBtn) exitTheaterBtn.addEventListener('click', toggleTheater);

    const toggleStageFullscreen = async () => {
      const stageWrapper = document.getElementById('nleVideoStageWrapper');
      if (!stageWrapper) return;
      try {
        if (!document.fullscreenElement && !document.webkitFullscreenElement) {
          if (stageWrapper.requestFullscreen) await stageWrapper.requestFullscreen();
          else if (stageWrapper.webkitRequestFullscreen) stageWrapper.webkitRequestFullscreen();
        } else {
          if (document.exitFullscreen) await document.exitFullscreen();
          else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        }
      } catch (e) {
        console.warn('Fullscreen toggle warning:', e);
      }
    };
    const fsBtn = document.getElementById('btnFullscreenStage');
    const fsTransportBtn = document.getElementById('btnTransportFullscreen');
    if (fsBtn) fsBtn.addEventListener('click', toggleStageFullscreen);
    if (fsTransportBtn) fsTransportBtn.addEventListener('click', toggleStageFullscreen);

    ['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => {
      document.addEventListener(ev, () => {
        setTimeout(() => resizeStudioCanvas(), 60);
      });
    });

    // Safe Zones Toggle
    const safeZonesBtn = document.getElementById('toggleSafeZones');
    const safeZonesOverlay = document.getElementById('safeZoneOverlay');
    if (safeZonesBtn && safeZonesOverlay) {
      safeZonesBtn.addEventListener('click', () => {
        state.safeZonesVisible = !state.safeZonesVisible;
        safeZonesOverlay.classList.toggle('visible', state.safeZonesVisible);
        safeZonesBtn.classList.toggle('active', state.safeZonesVisible);
        safeZonesBtn.setAttribute('aria-pressed', state.safeZonesVisible ? 'true' : 'false');
      });
    }

    // 4. Custom Cinema Transport Bar
    const vid = document.getElementById('studioVideoPlayer');
    const playBtn = document.getElementById('btnTransportPlay');
    const back5Btn = document.getElementById('btnTransportBack5');
    const fwd5Btn = document.getElementById('btnTransportFwd5');
    const seekBar = document.getElementById('transportSeekBar');
    const muteBtn = document.getElementById('btnTransportMute');
    const volSlider = document.getElementById('transportVolumeSlider');

    const togglePlayPause = () => {
      if (!vid || !vid.src) return;
      if (vid.paused || vid.ended) {
        vid.play().catch(() => { });
      } else {
        vid.pause();
      }
    };
    if (playBtn) playBtn.addEventListener('click', togglePlayPause);
    if (back5Btn && vid) back5Btn.addEventListener('click', () => { vid.currentTime = Math.max(0, vid.currentTime - 5); updateTransportUI(); });
    if (fwd5Btn && vid) fwd5Btn.addEventListener('click', () => { vid.currentTime = Math.min(vid.duration || state.videoDuration || 0, vid.currentTime + 5); updateTransportUI(); });

    // Prev Cue / Next Cue Transport Jump Buttons
    const prevCueBtn = document.getElementById('btnPrevCue');
    const nextCueBtn = document.getElementById('btnNextCue');
    const jumpToCue = (dir) => {
      if (!vid || !state.cues || state.cues.length === 0) return;
      const cur = vid.currentTime || 0;
      let targetCue = null;
      if (dir < 0) {
        for (let i = state.cues.length - 1; i >= 0; i--) {
          if (state.cues[i].start < cur - 0.12) { targetCue = state.cues[i]; break; }
        }
        if (!targetCue) targetCue = state.cues[0];
      } else {
        for (let i = 0; i < state.cues.length; i++) {
          if (state.cues[i].start > cur + 0.08) { targetCue = state.cues[i]; break; }
        }
        if (!targetCue) targetCue = state.cues[state.cues.length - 1];
      }
      if (targetCue) {
        vid.currentTime = targetCue.start + 0.02;
        updateTransportUI(vid.currentTime);
        highlightTimelineCue(vid.currentTime);
        resizeStudioCanvas();
      }
    };
    if (prevCueBtn) prevCueBtn.addEventListener('click', () => jumpToCue(-1));
    if (nextCueBtn) nextCueBtn.addEventListener('click', () => jumpToCue(1));
    if (seekBar && vid) {
      seekBar.addEventListener('input', (e) => {
        vid.currentTime = parseFloat(e.target.value) || 0;
        updateTransportUI(vid.currentTime);
      });
    }
    if (muteBtn && vid) {
      muteBtn.addEventListener('click', () => {
        vid.muted = !vid.muted;
        if (volSlider) volSlider.value = vid.muted ? '0' : String(vid.volume);
      });
    }
    if (volSlider && vid) {
      volSlider.addEventListener('input', (e) => {
        const v = parseFloat(e.target.value);
        vid.volume = v;
        vid.muted = v === 0;
      });
    }
    if (vid) {
      ['timeupdate', 'play', 'pause', 'ended', 'seeked', 'loadedmetadata'].forEach(ev => {
        vid.addEventListener(ev, () => updateTransportUI());
      });
    }

    // 5. Interactive Visual Timeline Controls (Collapse, Zoom, Scrubbing, Split, Add, Merge)
    const dock = document.getElementById('nleTimelineDock');
    const toggleDockBtn = document.getElementById('btnToggleTimelineDock');
    const dockChevron = document.getElementById('timelineDockChevron');
    if (toggleDockBtn && dock) {
      toggleDockBtn.addEventListener('click', () => {
        const isCollapsed = dock.classList.toggle('collapsed');
        if (dockChevron) dockChevron.textContent = isCollapsed ? '▸' : '▾';
        requestAnimationFrame(() => resizeStudioCanvas());
      });
    }

    const zoomSlider = document.getElementById('timelineZoomSlider');
    const zoomVal = document.getElementById('timelineZoomVal');
    if (zoomSlider) {
      zoomSlider.addEventListener('input', (e) => {
        state.timelineZoom = parseFloat(e.target.value) || 1;
        if (zoomVal) zoomVal.textContent = state.timelineZoom.toFixed(1) + 'x';
        renderVisualTimeline();
      });
    }

    const splitBtn = document.getElementById('btnSplitAtPlayhead');
    if (splitBtn) splitBtn.addEventListener('click', splitActiveCueAtPlayhead);
    const tlAddBtn = document.getElementById('btnTimelineAddCue');
    if (tlAddBtn) {
      tlAddBtn.addEventListener('click', () => {
        const mainAdd = document.getElementById('btnAddCue');
        if (mainAdd) mainAdd.click();
        renderVisualTimeline();
      });
    }
    const mergeBtn = document.getElementById('btnMergeNextCue');
    if (mergeBtn) mergeBtn.addEventListener('click', mergeActiveCueWithNext);

    // Scrubbing playhead by clicking/dragging ruler or waveform track
    const scrubTimeline = (clientX) => {
      const stage = document.getElementById('timelineCanvasStage');
      if (!stage || !vid) return;
      const rect = stage.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
      const dur = vid.duration || state.videoDuration || 1;
      vid.currentTime = ratio * dur;
      updateTransportUI(vid.currentTime, dur);
    };
    ['timelineRuler', 'timelineWaveTrack'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('pointerdown', (e) => {
        el.setPointerCapture(e.pointerId);
        scrubTimeline(e.clientX);
        const onMove = (ev) => scrubTimeline(ev.clientX);
        const onUp = () => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerup', onUp);
          el.removeEventListener('pointercancel', onUp);
        };
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerup', onUp);
        el.addEventListener('pointercancel', onUp);
      });
    });

    // 6. Direct On-Canvas Interactive Stage: Free-Drag Logo + Resize Handle + Snap Guides + Caption Drag + Double-Click Quick Edit
    const capCanvas = document.getElementById('studioCaptionCanvas');
    const snapV = document.getElementById('snapGuideV');
    const snapH = document.getElementById('snapGuideH');
    const snapML = document.getElementById('snapMarginL');
    const snapMR = document.getElementById('snapMarginR');
    const snapMT = document.getElementById('snapMarginT');
    const snapMB = document.getElementById('snapMarginB');

    const clearAllSnapGuides = () => {
      [snapV, snapH, snapML, snapMR, snapMT, snapMB].forEach(el => { if (el) el.classList.remove('active'); });
    };

    const hitTestLogo = (cx, cy, scaleX) => {
      const lb = state.lastRenderedLogoBox;
      if (!lb || !(state.watermark.imageBitmap || state.watermark.imageEl)) return null;
      const handleRadius = Math.max(16, 16 * scaleX);
      if (!state.watermark.locked && Math.hypot(cx - lb.handleX, cy - lb.handleY) <= handleRadius) {
        return 'resize';
      }
      // Rotate pointer into logo's local unrotated space for accurate rotated hit-testing
      const dx = cx - lb.cx;
      const dy = cy - lb.cy;
      const cosR = Math.cos(-lb.rotationRad);
      const sinR = Math.sin(-lb.rotationRad);
      const localX = dx * cosR - dy * sinR;
      const localY = dx * sinR + dy * cosR;
      const pad = 10 * scaleX;
      if (Math.abs(localX) <= lb.halfW + pad && Math.abs(localY) <= lb.halfH + pad) {
        return 'body';
      }
      return null;
    };

    const hitTestCaption = (cx, cy, scaleX) => {
      const box = state.lastRenderedCaptionBox;
      if (!box) return false;
      const hitPad = 24 * scaleX;
      return (cx >= box.left - hitPad && cx <= box.right + hitPad && cy >= box.top - hitPad && cy <= box.bottom + hitPad);
    };

    // Inline Floating Caption Quick-Edit Popover (Double-Click Caption on Video)
    const quickEditBox = document.getElementById('canvasQuickEditBox');
    const quickEditInput = document.getElementById('canvasQuickEditInput');
    const quickEditTimeBadge = document.getElementById('quickEditTimeBadge');
    const quickEditSaveBtn = document.getElementById('btnQuickEditSave');
    const quickEditCancelBtn = document.getElementById('btnQuickEditCancel');
    let quickEditCueIdx = -1;

    const closeQuickEdit = () => {
      if (quickEditBox) quickEditBox.classList.remove('open');
      quickEditCueIdx = -1;
    };

    const commitQuickEdit = () => {
      if (quickEditCueIdx < 0 || !state.cues[quickEditCueIdx] || !quickEditInput) {
        closeQuickEdit();
        return;
      }
      const nextText = quickEditInput.value.trim();
      const cue = state.cues[quickEditCueIdx];
      if (nextText && nextText !== cue.text) {
        history.pushState();
        cue.text = nextText;
        cue.words = buildWordTimings(nextText.replace(/\*/g, '').replace(/\r?\n/g, ' '), cue.start, cue.end);
        invalidateCaptionCaches();
        renderTimelineCues();
        renderVisualTimeline();
        resizeStudioCanvas();
        scheduleAutoSave();
        showToast(getTranslation('toastQuickEditSaved'));
      }
      closeQuickEdit();
    };

    const openQuickEditForActiveCue = () => {
      if (!quickEditBox || !quickEditInput || !state.cues || state.cues.length === 0) return;
      const t = vid ? vid.currentTime : 0;
      let idx = state.cues.findIndex(c => t >= c.start && t <= c.end);
      if (idx < 0 && state.activeCueIndex >= 0 && state.cues[state.activeCueIndex]) idx = state.activeCueIndex;
      if (idx < 0) return;
      if (vid && !vid.paused) vid.pause();
      quickEditCueIdx = idx;
      const cue = state.cues[idx];
      quickEditInput.value = cue.text || '';
      if (quickEditTimeBadge) quickEditTimeBadge.textContent = `${cue.start.toFixed(2)}s → ${cue.end.toFixed(2)}s`;
      quickEditBox.classList.add('open');
      requestAnimationFrame(() => { quickEditInput.focus(); quickEditInput.select(); });
    };

    if (quickEditSaveBtn) quickEditSaveBtn.addEventListener('click', commitQuickEdit);
    if (quickEditCancelBtn) quickEditCancelBtn.addEventListener('click', closeQuickEdit);
    if (quickEditInput) {
      quickEditInput.addEventListener('keydown', (ev) => {
        if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') {
          ev.preventDefault();
          commitQuickEdit();
        } else if (ev.key === 'Escape') {
          ev.preventDefault();
          closeQuickEdit();
        }
      });
    }

    if (capCanvas) {
      // Hover detection for interactive logo outline & cursor hints
      capCanvas.addEventListener('pointermove', (e) => {
        if (e.buttons !== 0) return;
        const rect = capCanvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const scaleX = capCanvas.width / rect.width;
        const scaleY = capCanvas.height / rect.height;
        const cx = (e.clientX - rect.left) * scaleX;
        const cy = (e.clientY - rect.top) * scaleY;

        const logoHit = hitTestLogo(cx, cy, scaleX);
        const capHit = !logoHit && hitTestCaption(cx, cy, scaleX);
        const nextHover = !!logoHit;
        if (nextHover !== state.logoHovered) {
          state.logoHovered = nextHover;
          resizeStudioCanvas();
        }
        if (logoHit === 'resize') capCanvas.style.cursor = 'nwse-resize';
        else if (logoHit === 'body') capCanvas.style.cursor = state.watermark.locked ? 'not-allowed' : 'grab';
        else if (capHit) capCanvas.style.cursor = 'move';
        else capCanvas.style.cursor = 'default';
      });

      capCanvas.addEventListener('pointerleave', () => {
        if (state.logoHovered) {
          state.logoHovered = false;
          resizeStudioCanvas();
        }
      });

      // Double-click caption on canvas -> open inline Quick-Edit popover
      capCanvas.addEventListener('dblclick', (e) => {
        const rect = capCanvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const scaleX = capCanvas.width / rect.width;
        const scaleY = capCanvas.height / rect.height;
        const cx = (e.clientX - rect.left) * scaleX;
        const cy = (e.clientY - rect.top) * scaleY;
        if (hitTestCaption(cx, cy, scaleX)) {
          e.preventDefault();
          e.stopPropagation();
          openQuickEditForActiveCue();
        }
      });

      capCanvas.addEventListener('pointerdown', (e) => {
        if (quickEditBox && quickEditBox.classList.contains('open')) closeQuickEdit();
        const rect = capCanvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const scaleX = capCanvas.width / rect.width;
        const scaleY = capCanvas.height / rect.height;
        const cx = (e.clientX - rect.left) * scaleX;
        const cy = (e.clientY - rect.top) * scaleY;

        const logoHit = hitTestLogo(cx, cy, scaleX);

        // Priority 1: Free-Form Logo Drag OR Corner Resize Handle
        if (logoHit) {
          e.preventDefault();
          e.stopPropagation();
          state.logoSelected = true;
          resizeStudioCanvas();
          if (state.watermark.locked) return;

          capCanvas.setPointerCapture(e.pointerId);
          const downClientX = e.clientX;
          const downClientY = e.clientY;
          const startLogoX = state.watermark.logoX !== undefined ? state.watermark.logoX : 0.90;
          const startLogoY = state.watermark.logoY !== undefined ? state.watermark.logoY : 0.14;
          const startScale = state.watermark.logoScale !== undefined ? state.watermark.logoScale : 0.12;
          const lbStart = state.lastRenderedLogoBox;
          const startDist = lbStart ? Math.max(12, Math.hypot(cx - lbStart.cx, cy - lbStart.cy)) : 50;
          let changed = false;

          const onLogoMove = (ev) => {
            if (logoHit === 'resize' && lbStart) {
              const curX = (ev.clientX - rect.left) * scaleX;
              const curY = (ev.clientY - rect.top) * scaleY;
              const curDist = Math.max(12, Math.hypot(curX - lbStart.cx, curY - lbStart.cy));
              const nextScale = Math.max(0.03, Math.min(0.45, Math.round((startScale * (curDist / startDist)) * 200) / 200));
              if (Math.abs(nextScale - startScale) > 0.002) changed = true;
              state.watermark.logoScale = nextScale;
              state.watermark.sizePercent = Math.round(nextScale * 1000) / 10;
              syncDOMFromState();
              resizeStudioCanvas();
            } else {
              const dxNorm = (ev.clientX - downClientX) / rect.width;
              const dyNorm = (ev.clientY - downClientY) / rect.height;
              if (Math.abs(dxNorm) > 0.003 || Math.abs(dyNorm) > 0.003) changed = true;

              let nextX = Math.max(0.0, Math.min(1.0, startLogoX + dxNorm));
              let nextY = Math.max(0.0, Math.min(1.0, startLogoY + dyNorm));
              const allowSnap = state.watermark.snapEnabled !== false && !ev.altKey;

              clearAllSnapGuides();
              if (allowSnap) {
                const halfWFrac = lbStart ? (lbStart.halfW / capCanvas.width) : 0.06;
                const halfHFrac = lbStart ? (lbStart.halfH / capCanvas.height) : 0.06;
                const thr = 0.018;
                if (Math.abs(nextX - 0.5) <= thr) { nextX = 0.5; if (snapV) snapV.classList.add('active'); }
                else if (Math.abs((nextX - halfWFrac) - 0.05) <= thr) { nextX = 0.05 + halfWFrac; if (snapML) snapML.classList.add('active'); }
                else if (Math.abs((nextX + halfWFrac) - 0.95) <= thr) { nextX = 0.95 - halfWFrac; if (snapMR) snapMR.classList.add('active'); }

                if (Math.abs(nextY - 0.5) <= thr) { nextY = 0.5; if (snapH) snapH.classList.add('active'); }
                else if (Math.abs((nextY - halfHFrac) - 0.05) <= thr) { nextY = 0.05 + halfHFrac; if (snapMT) snapMT.classList.add('active'); }
                else if (Math.abs((nextY + halfHFrac) - 0.95) <= thr) { nextY = 0.95 - halfHFrac; if (snapMB) snapMB.classList.add('active'); }
              }

              state.watermark.logoX = Math.round(nextX * 1000) / 1000;
              state.watermark.logoY = Math.round(nextY * 1000) / 1000;
              state.watermark.corner = 'custom';
              syncDOMFromState();
              resizeStudioCanvas();
            }
          };

          const onLogoUp = () => {
            clearAllSnapGuides();
            capCanvas.removeEventListener('pointermove', onLogoMove);
            capCanvas.removeEventListener('pointerup', onLogoUp);
            capCanvas.removeEventListener('pointercancel', onLogoUp);
            if (changed) history.pushState();
          };

          capCanvas.addEventListener('pointermove', onLogoMove);
          capCanvas.addEventListener('pointerup', onLogoUp);
          capCanvas.addEventListener('pointercancel', onLogoUp);
          return;
        }

        // Clicking outside logo clears logo selection highlight
        if (state.logoSelected) {
          state.logoSelected = false;
          resizeStudioCanvas();
        }

        // Priority 2: Caption Drag
        if (!hitTestCaption(cx, cy, scaleX)) {
          togglePlayPause();
          return;
        }

        e.preventDefault();
        e.stopPropagation();
        capCanvas.setPointerCapture(e.pointerId);
        capCanvas.classList.add('dragging-caption');

        const startXPct = state.styling.positionX !== undefined ? state.styling.positionX : 50;
        const startYPct = state.styling.positionY !== undefined ? state.styling.positionY : 82;
        const downClientX = e.clientX;
        const downClientY = e.clientY;
        let dragged = false;

        const onMove = (ev) => {
          const dxPct = ((ev.clientX - downClientX) / rect.width) * 100;
          const dyPct = ((ev.clientY - downClientY) / rect.height) * 100;
          if (Math.abs(dxPct) > 0.5 || Math.abs(dyPct) > 0.5) dragged = true;

          let nextX = Math.max(15, Math.min(85, startXPct + dxPct));
          let nextY = Math.max(10, Math.min(95, startYPct + dyPct));

          const snappedV = !ev.altKey && Math.abs(nextX - 50) <= 2.2;
          const snappedH = !ev.altKey && Math.abs(nextY - 50) <= 2.2;
          if (snappedV) nextX = 50;
          if (snappedH) nextY = 50;
          if (snapV) snapV.classList.toggle('active', snappedV);
          if (snapH) snapH.classList.toggle('active', snappedH);

          state.styling.positionX = Math.round(nextX);
          state.styling.positionY = Math.round(nextY);
          const pxSlider = document.getElementById('positionXSlider');
          const pySlider = document.getElementById('positionYSlider');
          if (pxSlider) pxSlider.value = String(state.styling.positionX);
          if (pySlider) pySlider.value = String(state.styling.positionY);
          const pxVal = document.getElementById('posXVal');
          const pyVal = document.getElementById('posYVal');
          if (pxVal) pxVal.textContent = state.styling.positionX + '%';
          if (pyVal) pyVal.textContent = state.styling.positionY + '%';

          invalidateCaptionCaches();
          resizeStudioCanvas();
        };

        const onUp = () => {
          capCanvas.classList.remove('dragging-caption');
          clearAllSnapGuides();
          capCanvas.removeEventListener('pointermove', onMove);
          capCanvas.removeEventListener('pointerup', onUp);
          capCanvas.removeEventListener('pointercancel', onUp);
          if (dragged) {
            history.pushState();
          }
        };

        capCanvas.addEventListener('pointermove', onMove);
        capCanvas.addEventListener('pointerup', onUp);
        capCanvas.addEventListener('pointercancel', onUp);
      });
    }

    // 6.5 Curated 16-Font Arabic Bank Swatch Picker + Instant Font Loading
    const selectStudioFont = async (fontCss) => {
      if (!fontCss) return;
      state.styling.fontFamily = fontCss;
      if (state.customFontName && fontCss === state.customFontName) {
        state.styling.customFontName = state.customFontName;
      } else {
        state.styling.customFontName = null;
      }
      const fSel = document.getElementById('fontFamilySelect');
      if (fSel && fSel.value !== fontCss) fSel.value = fontCss;
      document.querySelectorAll('.font-swatch-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.fontCss === fontCss);
      });
      await ensureBuiltInArabicFontLoaded(fontCss);
      invalidateCaptionCaches();
      resizeStudioCanvas();
      scheduleAutoSave();
    };

    const renderArabicFontSwatches = (query = '') => {
      const list = document.getElementById('arabicFontSwatchList');
      if (!list) return;
      const q = (query || '').trim().toLowerCase();
      list.replaceChildren();

      const groups = [
        { key: 'classical', title: 'شعر وتراث وخطوط فنية • Classical & Poetic' },
        { key: 'modern', title: 'حديثة وعريضة • Modern Bold & Creator' }
      ];

      groups.forEach(grp => {
        const items = ARABIC_FONT_BANK.filter(f => {
          if (f.group !== grp.key) return false;
          if (!q) return true;
          return f.name.toLowerCase().includes(q) || f.arLabel.includes(q) || f.arDesc.includes(q);
        });
        if (items.length === 0) return;

        const lbl = document.createElement('div');
        lbl.className = 'font-bank-group-lbl';
        lbl.textContent = grp.title;
        list.appendChild(lbl);

        items.forEach(entry => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'font-swatch-btn' + (!state.styling.customFontName && state.styling.fontFamily === entry.css ? ' active' : '');
          btn.dataset.fontCss = entry.css;
          btn.dataset.fontId = entry.id;

          const previewSpan = document.createElement('span');
          previewSpan.className = 'font-swatch-preview';
          previewSpan.style.fontFamily = entry.css;
          previewSpan.style.fontWeight = String(entry.weight || 700);
          previewSpan.textContent = entry.preview;

          const metaSpan = document.createElement('span');
          metaSpan.className = 'font-swatch-meta';
          metaSpan.textContent = entry.name;

          btn.append(previewSpan, metaSpan);
          btn.addEventListener('pointerenter', () => {
            if (!loadedGoogleFontIds.has(entry.id)) injectGoogleFontStylesheet(entry);
          }, { once: true });
          btn.addEventListener('click', () => {
            history.pushState();
            selectStudioFont(entry.css);
          });
          list.appendChild(btn);
        });
      });
    };

    renderArabicFontSwatches('');
    const fontSearchInput = document.getElementById('arabicFontSearchInput');
    if (fontSearchInput) {
      fontSearchInput.addEventListener('input', (e) => renderArabicFontSwatches(e.target.value));
    }
    const fontSelectMain = document.getElementById('fontFamilySelect');
    if (fontSelectMain) {
      fontSelectMain.addEventListener('change', (e) => {
        selectStudioFont(e.target.value);
      });
    }

    // 6.6 Inline *Keyword*, Diacritics Accent & Cinema Atmosphere Controls
    const wireStyleControl = (id, evName, fn) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener(evName, () => {
        fn(el);
        syncStylingFromDOM();
        invalidateCaptionCaches();
        resizeStudioCanvas();
        scheduleAutoSave();
      });
    };
    wireStyleControl('keywordColorPicker', 'input', el => { state.styling.keywordColor = el.value; });
    wireStyleControl('toggleKeywordEmphasis', 'change', el => { state.styling.keywordEmphasis = !!el.checked; });
    wireStyleControl('toggleDiacriticsAccent', 'change', el => { state.styling.diacriticsAccentEnabled = !!el.checked; });
    wireStyleControl('diacriticsColorPicker', 'input', el => { state.styling.diacriticsAccentColor = el.value; });
    wireStyleControl('toggleCinemaBars', 'change', el => { state.styling.cinemaBarsEnabled = !!el.checked; });
    wireStyleControl('cinemaBarsSlider', 'input', el => {
      state.styling.cinemaBarsHeight = parseFloat(el.value) || 0;
      const lbl = document.getElementById('cinemaBarsVal');
      if (lbl) lbl.textContent = state.styling.cinemaBarsHeight + '%';
    });
    wireStyleControl('toggleGoldDust', 'change', el => { state.styling.goldDustEnabled = !!el.checked; });

    // 6.7 Personal Preset Manager (قوالبي المحفوظة — Save / Apply / Delete / Export / Import JSON)
    const loadPersonalPresets = () => {
      try {
        const raw = localStorage.getItem(PERSONAL_PRESETS_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) { return []; }
    };
    const savePersonalPresets = (arr) => {
      try { localStorage.setItem(PERSONAL_PRESETS_KEY, JSON.stringify(arr)); } catch (e) {}
    };
    const renderPersonalPresetsList = () => {
      const container = document.getElementById('personalPresetsList');
      if (!container) return;
      const presets = loadPersonalPresets();
      container.replaceChildren();
      if (presets.length === 0) {
        const empty = document.createElement('div');
        empty.style.cssText = 'font-size:0.72rem;color:var(--text-muted);text-align:center;padding:6px;';
        empty.textContent = document.documentElement.getAttribute('lang') === 'ar'
          ? 'لا توجد قوالب محفوظة بعد — احفظ تنسيقك الحالي أعلاه.'
          : 'No saved presets yet — save your current style above.';
        container.appendChild(empty);
        return;
      }
      presets.forEach((p, idx) => {
        const row = document.createElement('div');
        row.className = 'personal-preset-item';
        const nameEl = document.createElement('span');
        nameEl.className = 'personal-preset-name';
        nameEl.textContent = p.name || `Preset ${idx + 1}`;

        const applyBtn = document.createElement('button');
        applyBtn.type = 'button';
        applyBtn.className = 'btn-secondary';
        applyBtn.style.cssText = 'padding:2px 8px;font-size:0.68rem;';
        applyBtn.textContent = document.documentElement.getAttribute('lang') === 'ar' ? 'تطبيق' : 'Apply';
        applyBtn.addEventListener('click', async () => {
          history.pushState();
          if (p.styling) Object.assign(state.styling, p.styling);
          if (p.colorGrade) Object.assign(state.colorGrade, p.colorGrade);
          if (p.watermarkTransform) Object.assign(state.watermark, p.watermarkTransform);
          if (state.styling.fontFamily) await ensureBuiltInArabicFontLoaded(state.styling.fontFamily);
          syncDOMFromState();
          applyPreviewColorFilter();
          invalidateCaptionCaches();
          resizeStudioCanvas();
          scheduleAutoSave();
          showToast(getTranslation('toastPresetApplied'));
        });

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn-secondary';
        delBtn.style.cssText = 'padding:2px 6px;font-size:0.68rem;color:var(--danger);';
        delBtn.textContent = '×';
        delBtn.addEventListener('click', () => {
          const next = loadPersonalPresets();
          next.splice(idx, 1);
          savePersonalPresets(next);
          renderPersonalPresetsList();
        });

        row.append(nameEl, applyBtn, delBtn);
        container.appendChild(row);
      });
    };

    const btnSavePersonalPreset = document.getElementById('btnSavePersonalPreset');
    const presetNameInput = document.getElementById('personalPresetNameInput');
    if (btnSavePersonalPreset) {
      btnSavePersonalPreset.addEventListener('click', () => {
        syncStylingFromDOM();
        const presets = loadPersonalPresets();
        const name = (presetNameInput && presetNameInput.value.trim()) || `Studio Preset ${presets.length + 1}`;
        presets.unshift({
          id: 'pp_' + Date.now(),
          name,
          styling: Object.assign({}, state.styling),
          colorGrade: Object.assign({}, state.colorGrade),
          watermarkTransform: getSerializableWatermark()
        });
        savePersonalPresets(presets.slice(0, 30));
        if (presetNameInput) presetNameInput.value = '';
        renderPersonalPresetsList();
        showToast(getTranslation('toastPresetSaved'));
      });
    }
    const btnExportPresetsJson = document.getElementById('btnExportPresetsJson');
    if (btnExportPresetsJson) {
      btnExportPresetsJson.addEventListener('click', () => {
        const json = JSON.stringify(loadPersonalPresets(), null, 2);
        triggerDownload(json, 'vantorkit-studio-presets.json', 'application/json;charset=utf-8');
      });
    }
    const btnImportPresetsJson = document.getElementById('btnImportPresetsJson');
    const presetsJsonFileInput = document.getElementById('presetsJsonFileInput');
    if (btnImportPresetsJson && presetsJsonFileInput) {
      btnImportPresetsJson.addEventListener('click', () => presetsJsonFileInput.click());
      presetsJsonFileInput.addEventListener('change', async (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        try {
          const parsed = JSON.parse(await f.text());
          if (Array.isArray(parsed)) {
            const merged = [...parsed, ...loadPersonalPresets()].slice(0, 40);
            savePersonalPresets(merged);
            renderPersonalPresetsList();
            showToast(getTranslation('toastPresetsImported'));
          }
        } catch (err) {
          showToast('Invalid preset JSON file', true);
        }
        e.target.value = '';
      });
    }
    renderPersonalPresetsList();

    // 6.8 Poetry Hemistich Auto-Formatter (تنسيق الأبيات الشعرية)
    const btnFormatPoetry = document.getElementById('btnFormatPoetry');
    const poetryDividerSel = document.getElementById('poetryDividerSelect');
    if (btnFormatPoetry) {
      btnFormatPoetry.addEventListener('click', () => {
        if (!state.cues || state.cues.length === 0) {
          showToast('No cues to format yet.');
          return;
        }
        history.pushState();
        const mode = poetryDividerSel ? poetryDividerSel.value : 'newline';
        const sep = mode === 'newline' ? '\n' : mode;
        const explicitSplitRe = /\s*(?:\*{3}|\.{3}|[|\/—–✦۞])\s*|\s{3,}|\r?\n/;

        state.cues.forEach(cue => {
          const raw = (cue.text || '').trim();
          if (!raw) return;
          let hemistichA = '';
          let hemistichB = '';
          const explicitParts = raw.split(explicitSplitRe).map(s => s.trim()).filter(Boolean);
          if (explicitParts.length >= 2) {
            hemistichA = explicitParts[0];
            hemistichB = explicitParts.slice(1).join(' ');
          } else {
            const wordsArr = raw.split(/\s+/).filter(Boolean);
            if (wordsArr.length >= 6) {
              const mid = Math.ceil(wordsArr.length / 2);
              hemistichA = wordsArr.slice(0, mid).join(' ');
              hemistichB = wordsArr.slice(mid).join(' ');
            } else {
              return;
            }
          }
          cue.text = `${hemistichA}${sep}${hemistichB}`;
          cue.words = buildWordTimings(cue.text.replace(/\*/g, '').replace(/\r?\n/g, ' '), cue.start, cue.end);
        });

        invalidateCaptionCaches();
        renderTimelineCues();
        renderVisualTimeline();
        resizeStudioCanvas();
        scheduleAutoSave();
        showToast(getTranslation('toastPoetryFormatted'));
      });
    }

    // Horizontal Position X slider & value readout updates
    const posXSlider = document.getElementById('positionXSlider');
    if (posXSlider) {
      posXSlider.addEventListener('input', (e) => {
        state.styling.positionX = parseFloat(e.target.value) || 50;
        const v = document.getElementById('posXVal');
        if (v) v.textContent = Math.round(state.styling.positionX) + '%';
        invalidateCaptionCaches();
        resizeStudioCanvas();
        scheduleAutoSave();
      });
    }
    const wireSliderLabel = (sliderId, valId, suffix, mul = 1) => {
      const s = document.getElementById(sliderId);
      const l = document.getElementById(valId);
      if (s && l) {
        s.addEventListener('input', () => {
          l.textContent = Math.round(parseFloat(s.value) * mul * 10) / 10 + suffix;
          invalidateCaptionCaches();
          scheduleAutoSave();
        });
      }
    };
    wireSliderLabel('fontSizeSlider', 'fontSizeVal', '%');
    wireSliderLabel('positionYSlider', 'posYVal', '%');
    wireSliderLabel('strokeWidthSlider', 'strokeWidthVal', 'px');
    wireSliderLabel('bgOpacitySlider', 'bgOpacityVal', '%', 100);

    // 7. Cinema Color Grading Presets & Sliders
    const applyColorPreset = (name) => {
      const preset = COLOR_PRESETS[name] || COLOR_PRESETS.original;
      state.colorGrade = Object.assign({ preset: name }, preset);
      syncDOMFromState();
      applyPreviewColorFilter();
      resizeStudioCanvas();
      history.pushState();
    };
    document.querySelectorAll('[data-color-preset]').forEach(btn => {
      btn.addEventListener('click', () => applyColorPreset(btn.getAttribute('data-color-preset')));
    });
    const resetCgBtn = document.getElementById('btnResetColorGrade');
    if (resetCgBtn) resetCgBtn.addEventListener('click', () => applyColorPreset('original'));

    [
      ['cgBrightness', 'brightness', 'cgBrightnessVal', '%'],
      ['cgContrast', 'contrast', 'cgContrastVal', '%'],
      ['cgSaturation', 'saturation', 'cgSaturationVal', '%'],
      ['cgWarmth', 'warmth', 'cgWarmthVal', ''],
      ['cgVignette', 'vignette', 'cgVignetteVal', '%']
    ].forEach(([id, prop, valId, suf]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => {
        state.colorGrade[prop] = parseFloat(el.value);
        state.colorGrade.preset = 'custom';
        const vEl = document.getElementById(valId);
        if (vEl) vEl.textContent = state.colorGrade[prop] + suf;
        document.querySelectorAll('[data-color-preset]').forEach(b => b.classList.remove('active'));
        applyPreviewColorFilter();
        resizeStudioCanvas();
        scheduleAutoSave();
      });
    });

    // 8. Channel Watermark / Logo Overlay (Pre-cached as GPU ImageBitmap)
    const wmBtn = document.getElementById('btnUploadWatermark');
    const wmInput = document.getElementById('watermarkFileInput');
    const wmRemoveBtn = document.getElementById('btnRemoveWatermark');
    const wmReadout = document.getElementById('watermarkFileReadout');

    if (wmBtn && wmInput) {
      wmBtn.addEventListener('click', () => wmInput.click());
      wmInput.addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        try {
          let bmp = null;
          let imgEl = null;
          if (typeof createImageBitmap === 'function' && file.type !== 'image/svg+xml') {
            bmp = await createImageBitmap(file);
          } else {
            const url = URL.createObjectURL(file);
            imgEl = await new Promise((resolve, reject) => {
              const img = new Image();
              img.onload = () => resolve(img);
              img.onerror = reject;
              img.src = url;
            });
            if (typeof createImageBitmap === 'function') {
              try { bmp = await createImageBitmap(imgEl); } catch (e2) { }
            }
            URL.revokeObjectURL(url);
          }
          if (state.watermark.imageBitmap && typeof state.watermark.imageBitmap.close === 'function') {
            try { state.watermark.imageBitmap.close(); } catch (e2) { }
          }
          state.watermark.imageBitmap = bmp;
          state.watermark.imageEl = imgEl;
          state.watermark.fileName = file.name;
          if (wmReadout) { wmReadout.textContent = '✓ ' + file.name; wmReadout.style.display = 'block'; }
          if (wmRemoveBtn) wmRemoveBtn.style.display = 'inline-flex';
          resizeStudioCanvas();
          showToast(getTranslation('toastLogoLoaded'));
        } catch (err) {
          console.error('Logo load error:', err);
          showToast('Failed to load logo image', true);
        }
      });
    }
    if (wmRemoveBtn) {
      wmRemoveBtn.addEventListener('click', () => {
        if (state.watermark.imageBitmap && typeof state.watermark.imageBitmap.close === 'function') {
          try { state.watermark.imageBitmap.close(); } catch (e) { }
        }
        state.watermark.imageBitmap = null;
        state.watermark.imageEl = null;
        state.watermark.fileName = '';
        if (wmReadout) wmReadout.style.display = 'none';
        wmRemoveBtn.style.display = 'none';
        resizeStudioCanvas();
      });
    }

    const LOGO_CORNER_MAP = {
      'top-right': { x: 0.90, y: 0.14 },
      'top-left': { x: 0.10, y: 0.14 },
      'center': { x: 0.50, y: 0.50 },
      'bottom-right': { x: 0.90, y: 0.86 },
      'bottom-left': { x: 0.10, y: 0.86 }
    };
    const applyLogoCornerShortcut = (corner) => {
      const coords = LOGO_CORNER_MAP[corner] || LOGO_CORNER_MAP['top-right'];
      state.watermark.corner = corner;
      state.watermark.logoX = coords.x;
      state.watermark.logoY = coords.y;
      syncDOMFromState();
      resizeStudioCanvas();
      history.pushState();
    };
    document.querySelectorAll('[data-logo-corner]').forEach(btn => {
      btn.addEventListener('click', () => applyLogoCornerShortcut(btn.dataset.logoCorner));
    });
    const wmCorner = document.getElementById('watermarkCornerSelect');
    if (wmCorner) wmCorner.addEventListener('change', () => applyLogoCornerShortcut(wmCorner.value));

    const logoXSlider = document.getElementById('logoPosXSlider');
    if (logoXSlider) logoXSlider.addEventListener('input', () => {
      state.watermark.logoX = Math.max(0, Math.min(1, (parseFloat(logoXSlider.value) || 0) / 100));
      state.watermark.corner = 'custom';
      const v = document.getElementById('logoPosXVal');
      if (v) v.textContent = Math.round(state.watermark.logoX * 100) + '%';
      resizeStudioCanvas();
      scheduleAutoSave();
    });
    const logoYSlider = document.getElementById('logoPosYSlider');
    if (logoYSlider) logoYSlider.addEventListener('input', () => {
      state.watermark.logoY = Math.max(0, Math.min(1, (parseFloat(logoYSlider.value) || 0) / 100));
      state.watermark.corner = 'custom';
      const v = document.getElementById('logoPosYVal');
      if (v) v.textContent = Math.round(state.watermark.logoY * 100) + '%';
      resizeStudioCanvas();
      scheduleAutoSave();
    });
    const wmSize = document.getElementById('watermarkSizeSlider');
    if (wmSize) wmSize.addEventListener('input', () => {
      const pct = Math.max(3, Math.min(45, parseFloat(wmSize.value) || 12));
      state.watermark.sizePercent = pct;
      state.watermark.logoScale = pct / 100;
      const v = document.getElementById('watermarkSizeVal');
      if (v) v.textContent = pct + '%';
      resizeStudioCanvas();
      scheduleAutoSave();
    });
    const wmOp = document.getElementById('watermarkOpacitySlider');
    if (wmOp) wmOp.addEventListener('input', () => {
      state.watermark.opacity = Math.max(0.05, Math.min(1, parseFloat(wmOp.value) || 0.85));
      const v = document.getElementById('watermarkOpacityVal');
      if (v) v.textContent = Math.round(state.watermark.opacity * 100) + '%';
      resizeStudioCanvas();
      scheduleAutoSave();
    });
    const logoRotSlider = document.getElementById('logoRotationSlider');
    if (logoRotSlider) logoRotSlider.addEventListener('input', () => {
      state.watermark.logoRotation = parseFloat(logoRotSlider.value) || 0;
      const v = document.getElementById('logoRotationVal');
      if (v) v.textContent = state.watermark.logoRotation + '°';
      resizeStudioCanvas();
      scheduleAutoSave();
    });
    const logoShadowSlider = document.getElementById('logoShadowBlurSlider');
    if (logoShadowSlider) logoShadowSlider.addEventListener('input', () => {
      state.watermark.logoShadowBlur = parseFloat(logoShadowSlider.value) || 0;
      const v = document.getElementById('logoShadowBlurVal');
      if (v) v.textContent = state.watermark.logoShadowBlur + 'px';
      resizeStudioCanvas();
      scheduleAutoSave();
    });
    const logoShadowColor = document.getElementById('logoShadowColorPicker');
    if (logoShadowColor) logoShadowColor.addEventListener('input', () => {
      state.watermark.logoShadowColor = logoShadowColor.value;
      resizeStudioCanvas();
      scheduleAutoSave();
    });
    const lockLogoChk = document.getElementById('toggleLockLogo');
    if (lockLogoChk) lockLogoChk.addEventListener('change', () => {
      state.watermark.locked = !!lockLogoChk.checked;
      resizeStudioCanvas();
      scheduleAutoSave();
    });
    const snapLogoChk = document.getElementById('toggleLogoSnap');
    if (snapLogoChk) snapLogoChk.addEventListener('change', () => {
      state.watermark.snapEnabled = !!snapLogoChk.checked;
      scheduleAutoSave();
    });

    // Hide Stream-to-Disk option if showSaveFilePicker is unsupported
    const streamDiskRow = document.getElementById('streamDiskRow');
    if (streamDiskRow && typeof window.showSaveFilePicker !== 'function') {
      streamDiskRow.style.display = 'none';
    }

    // 9. Pro NLE Keyboard Shortcuts (Auto-Disabled inside text inputs/textareas/selects)
    document.addEventListener('keydown', (e) => {
      const ae = document.activeElement;
      const isEditing = ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.tagName === 'SELECT' || ae.isContentEditable);
      if (isEditing) return;

      if (e.key === 'Escape') {
        if (state.isExporting) { e.preventDefault(); cancelExport(); }
        else if (workspace && workspace.classList.contains('theater-mode')) { e.preventDefault(); toggleTheater(); }
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const k = e.key.toLowerCase();
      if (k === 'f') {
        e.preventDefault();
        toggleStageFullscreen();
      } else if (k === 's') {
        e.preventDefault();
        splitActiveCueAtPlayhead();
      } else if (k === 'j' && vid) {
        e.preventDefault();
        vid.currentTime = Math.max(0, vid.currentTime - 5);
        updateTransportUI();
      } else if (k === 'k' && vid) {
        e.preventDefault();
        vid.pause();
        updateTransportUI();
      } else if (k === 'l' && vid) {
        e.preventDefault();
        vid.currentTime = Math.min(vid.duration || state.videoDuration || 0, vid.currentTime + 5);
        updateTransportUI();
      } else if (e.key === 'ArrowLeft' && vid) {
        e.preventDefault();
        vid.pause();
        vid.currentTime = Math.max(0, vid.currentTime - (1 / 30));
        updateTransportUI();
      } else if (e.key === 'ArrowRight' && vid) {
        e.preventDefault();
        vid.pause();
        vid.currentTime = Math.min(vid.duration || state.videoDuration || 0, vid.currentTime + (1 / 30));
        updateTransportUI();
      }
    });

    // Restore any auto-saved session cleanly
    restoreAutoSavedSession();
    syncDOMFromState();
    applyPreviewColorFilter();
    renderTimelineCues();
    renderVisualTimeline();
    history.updateButtons();
  }

  /* ==========================================================================
     13. INITIALIZATION & DOM ATTACHMENT
     ========================================================================== */
  function loadVideoFile(file) {
    if (!file) return;
    state.videoFile = file;
    if (state.videoUrl) {
      try { URL.revokeObjectURL(state.videoUrl); } catch (e) { }
    }
    state.videoUrl = URL.createObjectURL(file);

    const video = document.getElementById('studioVideoPlayer');
    if (video) {
      video.muted = false;
      video.defaultMuted = false;
      video.volume = 1.0;
      video.src = state.videoUrl;
      video.load();
      video.onloadedmetadata = () => {
        state.videoDuration = video.duration || 5.0;
        state.videoWidth = video.videoWidth || 1280;
        state.videoHeight = video.videoHeight || 720;
        video.muted = false;
        video.defaultMuted = false;
        video.volume = 1.0;

        const emptyOverlay = document.getElementById('stageEmptyOverlay');
        if (emptyOverlay) emptyOverlay.classList.add('hidden');
        const specsEl = document.getElementById('videoLoadedSpecs');
        if (specsEl) {
          specsEl.textContent = `${file.name} • ${state.videoWidth}x${state.videoHeight} • ${video.duration.toFixed(1)}s`;
          specsEl.style.display = 'inline-flex';
        }
        applyPreviewColorFilter();
        updateTransportUI(0, state.videoDuration);
        renderVisualTimeline();
        resizeStudioCanvas();

        // Extract lightweight waveform peaks in background (non-blocking)
        extractAudio16kHz(file).then(buf => {
          if (buf && state.videoFile === file) {
            state.audioBuffer = buf;
            state.hasAudio = true;
            state.waveformPeaks = computeWaveformPeaks(buf, 220);
            renderWaveformCanvas();
          }
        }).catch(() => { });
      };
    }
  }

  function initDOM() {
    // Dropzone
    const dropzone = document.getElementById('autoCaptionsDropzone');
    const fileInput = document.getElementById('videoFileInput');

    if (dropzone && fileInput) {
      dropzone.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', e => {
        if (e.target.files && e.target.files[0]) {
          loadVideoFile(e.target.files[0]);
        }
      });

      ['dragenter', 'dragover'].forEach(ev => {
        dropzone.addEventListener(ev, e => {
          e.preventDefault();
          dropzone.classList.add('drag-active');
        });
      });

      ['dragleave', 'drop'].forEach(ev => {
        dropzone.addEventListener(ev, e => {
          e.preventDefault();
          dropzone.classList.remove('drag-active');
        });
      });

      dropzone.addEventListener('drop', e => {
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
          loadVideoFile(e.dataTransfer.files[0]);
        }
      });
    }

    // Demo Video Button
    const demoBtn = document.getElementById('btnLoadDemoVideo');
    if (demoBtn) {
      demoBtn.addEventListener('click', async () => {
        demoBtn.disabled = true;
        demoBtn.textContent = 'Generating Demo Clip...';
        try {
          const demoFile = await generateOfflineDemoVideo();
          loadVideoFile(demoFile);
          showToast(getTranslation('toastDemoLoaded'));
        } catch (e) {
          console.error(e);
        } finally {
          demoBtn.disabled = false;
          demoBtn.textContent = getTranslation('btnTestDemo');
        }
      });
    }

    // Model Select
    const modelSelect = document.getElementById('whisperModelSelect');
    if (modelSelect) {
      modelSelect.value = state.selectedModel;
      modelSelect.addEventListener('change', e => {
        state.selectedModel = e.target.value;
        checkModelCache();
        updateModelUI();
      });
    }

    // Model Download Trigger
    const modelBtn = document.getElementById('modelDownloadBtn');
    if (modelBtn) {
      modelBtn.addEventListener('click', downloadModelWithProgress);
    }

    // Tap-to-Sync Controls
    const btnTapNext = document.getElementById('btnTapNextVerse');
    if (btnTapNext) {
      btnTapNext.addEventListener('click', recordTapSync);
    }
    const btnUndoTap = document.getElementById('btnUndoTap');
    if (btnUndoTap) {
      btnUndoTap.addEventListener('click', undoTapSync);
    }
    const btnResetTap = document.getElementById('btnResetTap');
    if (btnResetTap) {
      btnResetTap.addEventListener('click', resetTapSync);
    }

    function forceArabicFont() {
      if (!state.styling.customFontName) {
        state.styling.fontFamily = "'Cairo', sans-serif";
        const fontSelect = document.getElementById('fontFamilySelect');
        if (fontSelect) fontSelect.value = "'Cairo', sans-serif";
        resizeStudioCanvas();
      }
    }

    const transcriptInput = document.getElementById('transcriptInput');
    if (transcriptInput) {
      transcriptInput.addEventListener('input', e => {
        initTapSync(e.target.value);
        if (isArabicText(e.target.value)) {
          forceArabicFont();
        }
      });
    }

    const spokenLangSelect = document.getElementById('spokenLangSelect');
    if (spokenLangSelect) {
      spokenLangSelect.addEventListener('change', e => {
        state.language = e.target.value;
        if (state.language === 'ar') {
          forceArabicFont();
        }
      });
    }

    // Global Keydown Handler: Spacebar (Tap Verse when video playing/in sync), Backspace (Undo)
    window.addEventListener('keydown', e => {
      const activeEl = document.activeElement;
      const isInput = activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.isContentEditable);
      if (isInput) return;

      if (e.code === 'Space' || e.key === ' ') {
        const video = document.getElementById('studioVideoPlayer');
        const textTabActive = document.getElementById('tab-text')?.getAttribute('aria-selected') === 'true';
        if (textTabActive && state.tapSync.active && state.tapSync.lines.length > 0 && state.tapSync.currentLineIndex < state.tapSync.lines.length && state.tapSync.taps.length > 0) {
          e.preventDefault();
          if (video && video.paused) {
            video.muted = false;
            video.play().catch(err => console.warn('Playback error:', err));
          }
          recordTapSync();
        } else if (video && video.src) {
          e.preventDefault();
          if (video.paused || video.ended) video.play().catch(() => { });
          else video.pause();
          updateTransportUI();
        }
      } else if (e.key === 'Backspace') {
        if (state.tapSync.taps && state.tapSync.taps.length > 0) {
          e.preventDefault();
          undoTapSync();
        }
      }
    });

    // Generate Captions Button
    const syncBtn = document.getElementById('btnSyncCaptions');
    if (syncBtn) {
      syncBtn.addEventListener('click', runCaptionPipeline);
    }

    // Video Player & Canvas Resize
    const video = document.getElementById('studioVideoPlayer');
    if (video) {
      video.muted = false;
      video.defaultMuted = false;
      video.volume = 1.0;

      const redrawStudioFrame = () => {
        const canvas = document.getElementById('studioCaptionCanvas');
        if (canvas) {
          const ctx = canvas.getContext('2d');
          renderCaptionsOnCanvas(ctx, canvas.width, canvas.height, video.currentTime);
          highlightTimelineCue(video.currentTime);
        }
      };

      video.addEventListener('timeupdate', redrawStudioFrame);
      video.addEventListener('seeking', redrawStudioFrame);
      video.addEventListener('seeked', redrawStudioFrame);
      video.addEventListener('play', () => {
        video.muted = false;
        startPlaybackCanvasLoop();
      });
      video.addEventListener('playing', () => {
        video.muted = false;
        startPlaybackCanvasLoop();
      });
      video.addEventListener('pause', stopPlaybackCanvasLoop);
      video.addEventListener('ended', stopPlaybackCanvasLoop);


    }
    window.addEventListener('resize', resizeStudioCanvas);

    // Styling Controls (fontFamilySelect is wired via selectStudioFont inside initProNleControllers)

    function applyPreset(val) {
      state.styling.preset = val;
      if (val === 'ornate') {
        state.styling.fontFamily = "'Cairo', sans-serif";
        state.styling.textColor = '#fffdf5';
        state.styling.highlightColor = '#fde047';
        state.styling.outlineWidth = 2.5;
        state.styling.outlineColor = '#000000';
        state.styling.glowEnabled = true;
        state.styling.glowRadius = 10;
        state.styling.glowColor = '#d97706';
        state.styling.animationMode = 'slide-up';
        state.styling.typewriterCursor = false;
        state.styling.bounceIntensity = 1.12;
        state.styling.wordBounce = false;
        state.styling.slideUpFade = true;
        state.styling.bgType = 'ornate-gold';
        state.styling.bgColor = '#08090B';
        state.styling.bgOpacity = 0.85;
      } else if (val === 'poetic') {
        state.styling.fontFamily = "'Cairo', sans-serif";
        state.styling.textColor = '#fffdf5';
        state.styling.highlightColor = '#fde047';
        state.styling.outlineWidth = 3;
        state.styling.outlineColor = '#000000';
        state.styling.glowEnabled = true;
        state.styling.glowRadius = 14;
        state.styling.glowColor = '#d97706';
        state.styling.animationMode = 'slide-up';
        state.styling.typewriterCursor = false;
        state.styling.bounceIntensity = 1.15;
        state.styling.wordBounce = false;
        state.styling.slideUpFade = true;
        state.styling.bgType = 'pill';
        state.styling.bgColor = '#050811';
        state.styling.bgOpacity = 0.60;
      } else if (val === 'typewriter') {
        state.styling.fontFamily = "'Cairo', sans-serif";
        state.styling.textColor = '#ffffff';
        state.styling.highlightColor = '#f59e0b';
        state.styling.outlineWidth = 3;
        state.styling.outlineColor = '#000000';
        state.styling.glowEnabled = true;
        state.styling.glowRadius = 12;
        state.styling.glowColor = '#f59e0b';
        state.styling.animationMode = 'typewriter';
        state.styling.typewriterCursor = true;
        state.styling.bounceIntensity = 1.15;
        state.styling.wordBounce = false;
        state.styling.slideUpFade = true;
        state.styling.bgType = 'none';
      } else if (val === 'tiktok' || val === 'bounce') {
        state.styling.fontFamily = "'Plus Jakarta Sans', sans-serif";
        state.styling.textColor = '#ffffff';
        state.styling.highlightColor = '#22d3ee';
        state.styling.outlineWidth = 5;
        state.styling.outlineColor = '#000000';
        state.styling.glowEnabled = true;
        state.styling.glowRadius = 8;
        state.styling.glowColor = '#0284c7';
        state.styling.animationMode = 'pop';
        state.styling.typewriterCursor = false;
        state.styling.bounceIntensity = 1.20;
        state.styling.wordBounce = true;
        state.styling.slideUpFade = true;
        state.styling.bgType = 'none';
      } else if (val === 'karaoke') {
        state.styling.fontFamily = "'Plus Jakarta Sans', sans-serif";
        state.styling.textColor = '#ffffff';
        state.styling.highlightColor = '#22d3ee';
        state.styling.outlineWidth = 5;
        state.styling.outlineColor = '#000000';
        state.styling.glowEnabled = true;
        state.styling.glowRadius = 8;
        state.styling.glowColor = '#0284c7';
        state.styling.animationMode = 'karaoke-sweep';
        state.styling.typewriterCursor = false;
        state.styling.bounceIntensity = 1.15;
        state.styling.wordBounce = true;
        state.styling.slideUpFade = true;
        state.styling.bgType = 'none';
      } else if (val === 'neon') {
        state.styling.fontFamily = "'Cairo', sans-serif";
        state.styling.textColor = '#22d3ee';
        state.styling.highlightColor = '#38bdf8';
        state.styling.outlineWidth = 2;
        state.styling.outlineColor = '#082f49';
        state.styling.glowEnabled = true;
        state.styling.glowRadius = 18;
        state.styling.glowColor = '#06b6d4';
        state.styling.animationMode = 'typewriter';
        state.styling.typewriterCursor = true;
        state.styling.bounceIntensity = 1.15;
        state.styling.wordBounce = false;
        state.styling.slideUpFade = true;
        state.styling.bgType = 'pill';
        state.styling.bgColor = '#020617';
        state.styling.bgOpacity = 0.70;
      } else if (val === 'clean') {
        state.styling.fontFamily = "'Cairo', sans-serif";
        state.styling.textColor = '#ffffff';
        state.styling.highlightColor = '#e2e8f0';
        state.styling.outlineWidth = 0;
        state.styling.outlineColor = '#000000';
        state.styling.glowEnabled = true;
        state.styling.glowRadius = 4;
        state.styling.glowColor = '#000000';
        state.styling.animationMode = 'none';
        state.styling.typewriterCursor = false;
        state.styling.bounceIntensity = 1.15;
        state.styling.wordBounce = false;
        state.styling.slideUpFade = false;
        state.styling.bgType = 'none';
      } else if (val === 'yellow') {
        state.styling.fontFamily = "'Plus Jakarta Sans', sans-serif";
        state.styling.textColor = '#facc15';
        state.styling.highlightColor = '#ffffff';
        state.styling.outlineWidth = 4;
        state.styling.outlineColor = '#000000';
        state.styling.glowEnabled = true;
        state.styling.glowRadius = 8;
        state.styling.glowColor = '#ca8a04';
        state.styling.animationMode = 'pop';
        state.styling.typewriterCursor = false;
        state.styling.bounceIntensity = 1.22;
        state.styling.wordBounce = true;
        state.styling.slideUpFade = true;
        state.styling.bgType = 'none';
      }

      // Sync form input controls with current preset
      const fSel = document.getElementById('fontFamilySelect');
      if (fSel && !state.styling.customFontName) fSel.value = state.styling.fontFamily;
      const tColor = document.getElementById('textColorPicker');
      if (tColor) tColor.value = state.styling.textColor.startsWith('#') ? state.styling.textColor : '#ffffff';
      const hColor = document.getElementById('highlightColorPicker');
      if (hColor) hColor.value = state.styling.highlightColor.startsWith('#') ? state.styling.highlightColor : '#22d3ee';
      const sWidth = document.getElementById('strokeWidthSlider');
      if (sWidth) sWidth.value = state.styling.outlineWidth;
      const sColor = document.getElementById('strokeColorPicker');
      if (sColor) sColor.value = state.styling.outlineColor.startsWith('#') ? state.styling.outlineColor : '#000000';
      const gRadius = document.getElementById('glowRadiusSlider');
      if (gRadius) gRadius.value = state.styling.glowRadius;
      const gToggle = document.getElementById('toggleGlow');
      if (gToggle) gToggle.checked = state.styling.glowEnabled;
      const gColor = document.getElementById('glowColorPicker');
      if (gColor) gColor.value = state.styling.glowColor.startsWith('#') ? state.styling.glowColor : '#06b6d4';
      const aMode = document.getElementById('animationModeSelect');
      if (aMode) aMode.value = state.styling.animationMode || 'slide-up';
      const twCur = document.getElementById('toggleTypewriterCursor');
      if (twCur) twCur.checked = !!state.styling.typewriterCursor;
      const bIntensity = document.getElementById('bounceIntensitySlider');
      if (bIntensity) bIntensity.value = state.styling.bounceIntensity || 1.15;
      const bVal = document.getElementById('bounceIntensityValue');
      if (bVal) bVal.textContent = (state.styling.bounceIntensity || 1.15).toFixed(2) + 'x';
      const twRow = document.getElementById('typewriterCursorRow');
      if (twRow) twRow.style.opacity = (state.styling.animationMode === 'typewriter') ? '1' : '0.5';
      const bounceRow = document.getElementById('bounceIntensityRow');
      if (bounceRow) bounceRow.style.opacity = (state.styling.animationMode === 'pop') ? '1' : '0.7';
      const wBounce = document.getElementById('toggleWordBounce');
      if (wBounce) wBounce.checked = state.styling.wordBounce;
      const sUp = document.getElementById('toggleSlideUp');
      if (sUp) sUp.checked = state.styling.slideUpFade;
      const bgSel = document.getElementById('bgTypeSelect');
      if (bgSel) bgSel.value = state.styling.bgType;
      const bgOp = document.getElementById('bgOpacitySlider');
      if (bgOp) bgOp.value = state.styling.bgOpacity;

      syncStylingFromDOM();
      syncDOMFromState();
      invalidateCaptionCaches();
      resizeStudioCanvas();
      history.pushState();
    }

    const presetSelect = document.getElementById('stylePresetSelect');
    if (presetSelect) {
      presetSelect.addEventListener('change', e => {
        applyPreset(e.target.value);
      });
    }

    const fontSizeSlider = document.getElementById('fontSizeSlider');
    if (fontSizeSlider) {
      fontSizeSlider.addEventListener('input', e => {
        state.styling.fontSizePercent = parseFloat(e.target.value);
        state.styling.fontSize = Math.round(state.styling.fontSizePercent * 8.2);
        syncStylingFromDOM();
        resizeStudioCanvas();
      });
    }

    const posYSlider = document.getElementById('positionYSlider');
    if (posYSlider) {
      posYSlider.addEventListener('input', e => {
        state.styling.positionY = parseFloat(e.target.value);
        syncStylingFromDOM();
        resizeStudioCanvas();
      });
    }

    const textColorPicker = document.getElementById('textColorPicker');
    if (textColorPicker) {
      textColorPicker.addEventListener('input', e => {
        state.styling.textColor = e.target.value;
        syncStylingFromDOM();
        resizeStudioCanvas();
      });
    }

    const highlightColorPicker = document.getElementById('highlightColorPicker');
    if (highlightColorPicker) {
      highlightColorPicker.addEventListener('input', e => {
        state.styling.highlightColor = e.target.value;
        syncStylingFromDOM();
        resizeStudioCanvas();
      });
    }

    const strokeWidthSlider = document.getElementById('strokeWidthSlider');
    if (strokeWidthSlider) {
      strokeWidthSlider.addEventListener('input', e => {
        state.styling.outlineWidth = parseFloat(e.target.value);
        syncStylingFromDOM();
        resizeStudioCanvas();
      });
    }

    const strokeColorPicker = document.getElementById('strokeColorPicker');
    if (strokeColorPicker) {
      strokeColorPicker.addEventListener('input', e => {
        state.styling.outlineColor = e.target.value;
        syncStylingFromDOM();
        resizeStudioCanvas();
      });
    }

    const glowRadiusSlider = document.getElementById('glowRadiusSlider');
    if (glowRadiusSlider) {
      glowRadiusSlider.addEventListener('input', e => {
        state.styling.glowRadius = parseFloat(e.target.value);
        syncStylingFromDOM();
        resizeStudioCanvas();
      });
    }

    const toggleGlow = document.getElementById('toggleGlow');
    if (toggleGlow) {
      toggleGlow.addEventListener('change', e => {
        state.styling.glowEnabled = e.target.checked;
        syncStylingFromDOM();
        resizeStudioCanvas();
      });
    }

    const glowColorPicker = document.getElementById('glowColorPicker');
    if (glowColorPicker) {
      glowColorPicker.addEventListener('input', e => {
        state.styling.glowColor = e.target.value;
        syncStylingFromDOM();
        resizeStudioCanvas();
      });
    }

    const toggleWordBounce = document.getElementById('toggleWordBounce');
    if (toggleWordBounce) {
      toggleWordBounce.addEventListener('change', e => {
        state.styling.wordBounce = e.target.checked;
        syncStylingFromDOM();
        resizeStudioCanvas();
      });
    }

    const toggleSlideUp = document.getElementById('toggleSlideUp');
    if (toggleSlideUp) {
      toggleSlideUp.addEventListener('change', e => {
        state.styling.slideUpFade = e.target.checked;
        syncStylingFromDOM();
        resizeStudioCanvas();
      });
    }

    const animModeSelect = document.getElementById('animationModeSelect');
    if (animModeSelect) {
      animModeSelect.addEventListener('change', e => {
        state.styling.animationMode = e.target.value;
        const twRow = document.getElementById('typewriterCursorRow');
        if (twRow) twRow.style.opacity = (e.target.value === 'typewriter') ? '1' : '0.5';
        const bounceRow = document.getElementById('bounceIntensityRow');
        if (bounceRow) bounceRow.style.opacity = (e.target.value === 'pop') ? '1' : '0.7';
        syncStylingFromDOM();
        resizeStudioCanvas();
      });
    }

    const toggleTypewriterCursor = document.getElementById('toggleTypewriterCursor');
    if (toggleTypewriterCursor) {
      toggleTypewriterCursor.addEventListener('change', e => {
        state.styling.typewriterCursor = e.target.checked;
        syncStylingFromDOM();
        resizeStudioCanvas();
      });
    }

    const bounceIntensitySlider = document.getElementById('bounceIntensitySlider');
    if (bounceIntensitySlider) {
      bounceIntensitySlider.addEventListener('input', e => {
        const val = parseFloat(e.target.value);
        state.styling.bounceIntensity = val;
        const bVal = document.getElementById('bounceIntensityValue');
        if (bVal) bVal.textContent = val.toFixed(2) + 'x';
        syncStylingFromDOM();
        resizeStudioCanvas();
      });
    }

    const bgTypeSelect = document.getElementById('bgTypeSelect');
    if (bgTypeSelect) {
      bgTypeSelect.addEventListener('change', e => {
        state.styling.bgType = e.target.value;
        syncStylingFromDOM();
        resizeStudioCanvas();
      });
    }

    const bgOpacitySlider = document.getElementById('bgOpacitySlider');
    if (bgOpacitySlider) {
      bgOpacitySlider.addEventListener('input', e => {
        state.styling.bgOpacity = parseFloat(e.target.value);
        syncStylingFromDOM();
        resizeStudioCanvas();
      });
    }

    const aspectRatioSelect = document.getElementById('aspectRatioSelect');
    if (aspectRatioSelect) {
      aspectRatioSelect.addEventListener('change', e => {
        state.aspectRatio = e.target.value;
        const studioVideoWrap = document.getElementById('studioVideoWrap');
        if (studioVideoWrap) {
          studioVideoWrap.setAttribute('data-aspect', state.aspectRatio);
        }
        const safeZoneEl = document.getElementById('safeZoneOverlay');
        if (safeZoneEl) {
          safeZoneEl.setAttribute('data-mode', state.aspectRatio);
        }
        resizeStudioCanvas();
        scheduleAutoSave();
      });
    }

    // Custom Font Upload
    const fontFileInput = document.getElementById('fontFileInput');
    if (fontFileInput) {
      fontFileInput.addEventListener('change', async e => {
        if (e.target.files && e.target.files[0]) {
          const file = e.target.files[0];
          const fontName = file.name.replace(/\.[^/.]+$/, "").replace(/[^\w]/g, '_') || ('CustomFont_' + Date.now());
          try {
            const buffer = await file.arrayBuffer();
            const fontFace = new FontFace(fontName, buffer);
            await fontFace.load();
            document.fonts.add(fontFace);

            state.customFontFile = file;
            state.customFontName = fontName;
            state.customFontFamily = fontName;
            state.styling.customFontName = fontName;
            state.styling.fontFamily = fontName;
            const fontSelect = document.getElementById('fontFamilySelect');
            if (fontSelect) {
              const opt = document.createElement('option');
              opt.value = fontName;
              opt.textContent = `★ ${file.name}`;
              opt.selected = true;
              fontSelect.appendChild(opt);
            }
            showToast(getTranslation('toastFontLoaded'));
            resizeStudioCanvas();
          } catch (err) {
            console.error("Font loading error:", err);
            showToast("Failed to load font. Please verify format (.ttf, .otf, .woff2).");
          }
        }
      });
    }

    // Undo / Redo Buttons & Shortcuts
    const undoBtn = document.getElementById('btnUndoCue');
    if (undoBtn) {
      undoBtn.addEventListener('click', () => {
        const prev = history.undo();
        if (prev) {
          state.cues = prev;
          renderTimelineCues();
          resizeStudioCanvas();
        }
      });
    }

    const redoBtn = document.getElementById('btnRedoCue');
    if (redoBtn) {
      redoBtn.addEventListener('click', () => {
        const next = history.redo();
        if (next) {
          state.cues = next;
          renderTimelineCues();
          resizeStudioCanvas();
        }
      });
    }

    // Keyboard Shortcuts: Escape (Cancel active export), Ctrl+Z / Cmd+Z (Undo) and Ctrl+Y / Cmd+Shift+Z (Redo)
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && state.isExporting) {
        e.preventDefault();
        cancelExport();
        return;
      }
      const ae = document.activeElement;
      const isEditing = ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.tagName === 'SELECT' || ae.isContentEditable);
      if (isEditing) return;

      if ((e.ctrlKey || e.metaKey) && (e.key === 'z' || e.key === 'Z')) {
        if (e.shiftKey) {
          const next = history.redo();
          if (next) { state.cues = next; renderTimelineCues(); resizeStudioCanvas(); e.preventDefault(); }
        } else {
          const prev = history.undo();
          if (prev) { state.cues = prev; renderTimelineCues(); resizeStudioCanvas(); e.preventDefault(); }
        }
      } else if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || e.key === 'Y')) {
        const next = history.redo();
        if (next) { state.cues = next; renderTimelineCues(); resizeStudioCanvas(); e.preventDefault(); }
      }
    });

    // Export Triggers
    const exportSrtBtn = document.getElementById('btnExportSrt');
    if (exportSrtBtn) {
      exportSrtBtn.addEventListener('click', () => {
        const srt = generateSrt(state.cues);
        triggerDownload(srt, 'captions.srt', 'text/plain;charset=utf-8');
      });
    }

    const exportVttBtn = document.getElementById('btnExportVtt');
    if (exportVttBtn) {
      exportVttBtn.addEventListener('click', () => {
        const vtt = generateVtt(state.cues);
        triggerDownload(vtt, 'captions.vtt', 'text/vtt;charset=utf-8');
      });
    }

    const exportAssBtn = document.getElementById('btnExportAss');
    if (exportAssBtn) {
      exportAssBtn.addEventListener('click', () => {
        syncStylingFromDOM();
        const ass = generateAss(state.cues, state.styling);
        triggerDownload(ass, 'captions.ass', 'text/plain;charset=utf-8');
      });
    }

    const exportAssStyledBtn = document.getElementById('btnExportAssStyled');
    if (exportAssStyledBtn) {
      exportAssStyledBtn.addEventListener('click', () => {
        syncStylingFromDOM();
        const ass = generateStyledAssSubtitles(state.cues, state.styling, 1920, 1080);
        triggerDownload(ass, 'captions-styled.ass', 'text/plain;charset=utf-8');
      });
    }

    const modalInstantAssBtn = document.getElementById('btnModalInstantAss');
    if (modalInstantAssBtn) {
      modalInstantAssBtn.addEventListener('click', () => {
        syncStylingFromDOM();
        const ass = generateStyledAssSubtitles(state.cues, state.styling, 1920, 1080);
        triggerDownload(ass, 'captions-styled.ass', 'text/plain;charset=utf-8');
      });
    }

    const burnMp4Btn = document.getElementById('btnBurnMp4');
    if (burnMp4Btn) {
      burnMp4Btn.addEventListener('click', burnCaptionsToMp4);
    }

    const cancelExportBtn = document.getElementById('btnCancelExport');
    if (cancelExportBtn) {
      cancelExportBtn.addEventListener('click', cancelExport);
    }

    const cancelBurnBtn = document.getElementById('btnCancelBurn');
    if (cancelBurnBtn && cancelBurnBtn !== cancelExportBtn) {
      cancelBurnBtn.addEventListener('click', cancelExport);
    }

    const cancelModalBtn = document.getElementById('btnCancelModalExport');
    if (cancelModalBtn) {
      cancelModalBtn.addEventListener('click', cancelExport);
    }

    const addCueBtn = document.getElementById('btnAddCue');
    if (addCueBtn) {
      addCueBtn.addEventListener('click', () => {
        history.pushState(state.cues);
        const video = document.getElementById('studioVideoPlayer');
        const curTime = video ? video.currentTime : 0;
        state.cues.push({
          id: 'cue_' + (state.cues.length + 1),
          start: Math.round(curTime * 10) / 10,
          end: Math.round((curTime + 2.5) * 10) / 10,
          text: "New Caption Text",
          words: [{ text: "New", start: curTime, end: curTime + 0.8 }, { text: "Caption", start: curTime + 0.8, end: curTime + 1.6 }, { text: "Text", start: curTime + 1.6, end: curTime + 2.5 }],
          confidence: 1.0,
          isInterpolated: false
        });
        state.cues.sort((a, b) => a.start - b.start);
        invalidateCaptionCaches();
        renderTimelineCues();
        if (typeof renderVisualTimeline === 'function') renderVisualTimeline();
        resizeStudioCanvas();
        scheduleAutoSave();
      });
    }

    // Global Timeline Shift Helper & Buttons (Supports All Cues OR From Playhead Onward + Custom ms)
    function shiftAllCues(delta) {
      if (!state.cues || state.cues.length === 0) {
        showToast("No cues to shift yet.");
        return;
      }
      history.pushState(state.cues);
      const maxDur = state.videoDuration || 999999;
      const fromPlayhead = !!document.getElementById('toggleShiftFromPlayhead')?.checked;
      const vidEl = document.getElementById('studioVideoPlayer');
      const pivotSec = (fromPlayhead && vidEl) ? (vidEl.currentTime || 0) : -1;
      let shiftedCount = 0;

      state.cues.forEach(cue => {
        if (fromPlayhead && cue.end < pivotSec - 0.05) return;
        cue.start = Math.max(0, Math.round((cue.start + delta) * 1000) / 1000);
        cue.end = Math.max(cue.start + 0.1, Math.min(maxDur, Math.round((cue.end + delta) * 1000) / 1000));
        if (cue.words && cue.words.length > 0) {
          cue.words.forEach(w => {
            w.start = Math.max(0, Math.round((w.start + delta) * 1000) / 1000);
            w.end = Math.max(w.start + 0.05, Math.min(maxDur, Math.round((w.end + delta) * 1000) / 1000));
          });
        }
        shiftedCount++;
      });

      invalidateCaptionCaches();
      renderTimelineCues();
      if (typeof renderVisualTimeline === 'function') renderVisualTimeline();
      resizeStudioCanvas();
      scheduleAutoSave();
      const sign = delta > 0 ? `+${delta}s` : `${delta}s`;
      showToast(fromPlayhead ? `Shifted ${shiftedCount} cue(s) from playhead by ${sign}` : `Shifted all cues by ${sign}`);
    }

    document.querySelectorAll('.btn-shift-step').forEach(btn => {
      btn.addEventListener('click', () => {
        const delta = parseFloat(btn.getAttribute('data-shift'));
        if (!isNaN(delta)) {
          shiftAllCues(delta);
        }
      });
    });

    const btnApplyCustomShift = document.getElementById('btnApplyCustomShift');
    const customShiftMsInput = document.getElementById('customShiftMsInput');
    if (btnApplyCustomShift && customShiftMsInput) {
      btnApplyCustomShift.addEventListener('click', () => {
        const ms = parseFloat(customShiftMsInput.value);
        if (!isNaN(ms) && ms !== 0) {
          shiftAllCues(ms / 1000);
        }
      });
    }

    // ----------------------------------------------------------------
    // Subtitle File Import: #btnUploadSrt + #btnUploadSrtStudio
    // ----------------------------------------------------------------
    let srtFileInput = document.getElementById('srtFileInput');
    if (!srtFileInput) {
      srtFileInput = document.createElement('input');
      srtFileInput.type = 'file';
      srtFileInput.id = 'srtFileInput';
      srtFileInput.accept = '.srt,.vtt,.ass,.ssa,.txt';
      srtFileInput.style.display = 'none';
      document.body.appendChild(srtFileInput);
    }
    const btnUploadSrt = document.getElementById('btnUploadSrt');
    const btnUploadSrtStudio = document.getElementById('btnUploadSrtStudio');

    if (srtFileInput) {
      srtFileInput.addEventListener('change', async e => {
        if (e.target.files && e.target.files[0]) {
          await importSubtitleFile(e.target.files[0]);
          e.target.value = '';
        }
      });
    }

    if (btnUploadSrt && srtFileInput) {
      btnUploadSrt.addEventListener('click', e => {
        e.stopPropagation();
        srtFileInput.click();
      });
    }

    if (btnUploadSrtStudio && srtFileInput) {
      btnUploadSrtStudio.addEventListener('click', e => {
        e.stopPropagation();
        srtFileInput.click();
      });
    }

    // Route subtitle file drag-and-drop on the main dropzone
    const mainDropzone = document.getElementById('autoCaptionsDropzone');
    if (mainDropzone && srtFileInput) {
      mainDropzone.addEventListener('drop', async e => {
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (!file) return;
        const ext = file.name.toLowerCase().split('.').pop();
        if (['srt', 'vtt', 'ass', 'ssa', 'txt'].includes(ext)) {
          e.stopImmediatePropagation();
          await importSubtitleFile(file);
        }
        // Otherwise, the existing drop handler already called loadVideoFile()
      }, true); // capture phase so this fires before the video drop handler
    }

    // Language Dropdown
    const langBtn = document.getElementById('langBtn');
    const langMenu = document.getElementById('langMenu');
    if (langBtn && langMenu) {
      langBtn.addEventListener('click', e => {
        e.stopPropagation();
        const isOpen = langMenu.classList.contains('show');
        langMenu.classList.toggle('show', !isOpen);
        langBtn.setAttribute('aria-expanded', !isOpen);
      });

      document.addEventListener('click', () => {
        langMenu.classList.remove('show');
        langBtn.setAttribute('aria-expanded', 'false');
      });

      langMenu.querySelectorAll('.lang-option').forEach(opt => {
        opt.addEventListener('click', () => {
          const lang = opt.getAttribute('data-lang');
          document.documentElement.setAttribute('lang', lang);
          document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
          try { localStorage.setItem('vantorkit_lang', lang); } catch (e) { }
          updateAllTranslations();
        });
      });
    }

    // Language change observer
    const observer = new MutationObserver(() => updateAllTranslations());
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });

    // Clean up Object URL on page unload
    window.addEventListener('beforeunload', () => {
      if (state.videoUrl) {
        try { URL.revokeObjectURL(state.videoUrl); } catch (e) { }
      }
    });

    // Initialize Pro NLE Studio Controllers (Tabs, Resizer, Theater, Fullscreen, Timeline, Drag, Grading, Logo, Auto-Save)
    initProNleControllers();

    // Keep timeline width & waveform synced on window resize
    window.addEventListener('resize', () => {
      renderVisualTimeline();
    });

    // Initial check
    checkModelCache();
    updateAllTranslations();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDOM);
  } else {
    initDOM();
  }
})();

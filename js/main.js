// ===== GSAP PLUGIN REGISTRATION =====
if (typeof gsap !== 'undefined' && typeof ScrollToPlugin !== 'undefined') {
    gsap.registerPlugin(ScrollToPlugin);
}

// ===== GLOBAL DATA STATE =====
let appData = null;

async function loadDynamicData() {
    try {
        const [dataRes, govRes, nomesRes] = await Promise.all([
            fetch('data/data.json'),
            fetch('data/gov.json'),
            fetch('data/nomes.json')
        ]);

        if (!dataRes.ok || !govRes.ok || !nomesRes.ok) throw new Error('Network response was not ok');

        const dataJson = await dataRes.json();
        const govJson = await govRes.json();
        const nomesJson = await nomesRes.json();

        // Use nomes.json for detailed ancient data, gov.json for modern data
        appData = {
            nomes: nomesJson.nomes || [],
            governorates: govJson.governorates || []
        };

        // Save to localStorage as a fallback cache
        try { localStorage.setItem('map_data_cache', JSON.stringify(appData)); } catch (e) { }
        console.log('Dynamic Map Data Loaded Successfully (Combined Source — nomes.json + gov.json)');
    } catch (error) {
        console.error('Failed to load dynamic data from network:', error);
        // Fallback to cache if available
        try {
            const cached = localStorage.getItem('map_data_cache');
            if (cached) {
                appData = JSON.parse(cached);
                console.log('Loaded Map Data from local cache');
                return;
            }
        } catch (e) { }

        // Show user-friendly error UI
        const errorBanner = document.createElement('div');
        errorBanner.style.cssText = 'position:fixed;top:20px;left:50%;transform:translateX(-50%);background:var(--c-error, #ff4c4c);color:#fff;padding:15px 25px;border-radius:8px;z-index:9999;box-shadow:0 4px 15px rgba(0,0,0,0.2);font-family:var(--font-prim);text-align:center;direction:rtl;';
        errorBanner.innerHTML = `<strong>خطأ في الاتصال</strong><br>تعذر استرداد بيانات الخريطة. يرجى التحقق من اتصالك بالإنترنت.`;
        document.body.appendChild(errorBanner);
        setTimeout(() => { if (errorBanner) errorBanner.remove(); }, 6000);
    }
}
loadDynamicData();

// ===== MULTI-LANGUAGE SYSTEM =====
let currentLang = 'ar';
const translations = {
    ar: {
        dir: 'rtl',
        nav_map: 'الخريطة',
        nav_transformation: 'التحول',
        nav_legacy: 'الإرث',
        nav_eras: 'الحقب',
        nav_linguistic: 'رحلة اللغة',
        nav_monuments: 'سجل التغييرات',
        nav_translator: 'محرك الترجمة',
        era_ancient: 'القديمة',
        era_modern: 'الحديثة',
        search_placeholder: 'بحث...',
        units_label: 'الوحدات:',
        active_site_label: 'الموقع النشط:',
        protocol_label: 'البروتوكول:',
        ancient_protocol: 'القديم',
        modern_protocol: 'الحديث',
        hero_summary: 'التطور التاريخي للتقسيم الإداري المصري',
        hero_title_html: 'من <em>الأقاليم</em> إلى المحافظات',
        hero_title_text: 'من الأقاليم إلى المحافظات',
        hero_intro: 'من الأقاليم في مصر القديمة، التي كان يحكمها حكام محليون، إلى المحافظات في مصر الحديثة تحت الإدارة المركزية، يظل التنظيم الإقليمي أساس استقرار الدولة',
        hero_btn_map: 'استكشف الخريطة',
        hero_btn_trans: 'تعرف على التحول',
        hero_secure: 'مؤمن',
        hero_center: 'أطلس مصر',
        logo_text: 'أطلس مصر',
        footer_connect: 'تواصل مع المطور',
        footer_sources: 'المصادر',
        footer_privacy: 'الخصوصية',
        footer_copy: '© ٢٠٢٦ أطلس مصر الرقمي — تطوير أدهم الديب',
        layer_panel_title: 'تخصيص الخريطة',
        layer_era_title: 'الحقبة الإدارية',
        layer_ancient: 'مصر القديمة (٤٢ إقليماً)',
        layer_modern: 'مصر الحديثة (٢٧ محافظة)',
        layer_data_title: 'بيانات إضافية',
        layer_sites: 'المواقع الأثرية الرئيسية',
        layer_routes: 'طرق التجارة القديمة',
        layer_labels: 'إظهار المسميات',
        layer_theme_title: 'نمط الخريطة',
        layer_theme_parchment: 'تاريخي',
        layer_theme_satellite: 'قمر صناعي',
        layer_theme_minimal: 'بسيط',
        layer_opacity_title: 'شفافية الحدود',
        welcome_title: 'مرحباً بك في أطلس مصر التاريخي',
        welcome_desc: 'اكتشف كيف تطورت المحافظات والأقاليم المصرية عبر العصور في رحلة تفاعلية فريدة.',
        welcome_badge: 'بروتوكول جالا v2.5',
        protocol_label: 'دليل النظام',
        btn_start: 'ابدأ الرحلة',
        detail_overview: 'نظرة عامة',
        detail_capital: 'العاصمة',
        detail_population: 'السياق السكاني',
        detail_status: 'المكانة الإدارية',
        detail_ruler: 'الحاكم/الراعي',
        detail_period: 'الحقبة',
        detail_monuments: 'المواقع الأثرية',
        detail_history_title: 'السجل التاريخي',
        detail_timeline_title: 'أحداث بارزة',
        panel_capital: 'العاصمة/المركز',
        panel_significance: 'الدلالة السياقية',
        panel_sites: 'أهم المعالم والمواقع',
        panel_record: 'السجل التاريخي',
        panel_events: 'أحداث بارزة',
        panel_artifacts: 'نطاق الآثار',
        panel_classification: 'تصنيف المنطقة',
        panel_symbol: 'الاسم/الرمز الفرعوني',
        panel_economy: 'القاعدة الاقتصادية',
        panel_deity: 'المعبود المرتبط',
        panel_nile: 'الارتباط بالنيل',
        panel_education: 'المراجع التعليمية',
        panel_famous_figures: 'الشخصيات الشهيرة',
        panel_alt_names: 'الأسماء البديلة',
        panel_related: 'الأقاليم/الأسماء المرتبطة',
        comparison_title: 'محلل التباين الاستراتيجي',
        vs: 'ضد',
        winner_label: 'الأوسع نفوذاً',
        analysis_verdict: 'التحليل النهائي',
        close: 'إغلاق',
        credits: 'تطوير أدهم الديب',
        legacy_title: 'إرثٌ يعيد تعريف الحاضر',
        stat_years: 'عام من الثبات الإداري',
        stat_regions: 'إقليماً فرعونياً تاريخياً',
        pillars_title: 'أعمدة الأقاليم التاريخية',
        geo_nile: '🏞 وادي النيل',
        geo_delta: '🌾 الدلتا',
        geo_desert: '🏜 صحراوية',
        geo_coastal: '🌊 ساحلية',
        geo_heritage: '⭐ تراث غني',
        tooltip_zoom_in: 'تكبير العرض',
        tooltip_zoom_out: 'تصغير العرض',
        tooltip_layers: 'إعدادات الطبقات',
        tooltip_compare: 'بِدء المقارنة',
        tooltip_help: 'طلب المساعدة',
        journey_eyebrow: 'التحولات الجيوإدارية',
        journey_title: 'سجل النُّظُم الحاكمة للأرض',
        journey_desc: 'ثلاثة آلاف عام من العبقرية الإدارية، جسدت انتقال مصر من التكوين العضوي للوادي إلى نموذج الجمهورية الرقمية الحديثة التي تعانق صحراءها.',
        ancient_bg_text: '٣٠٠٠<br>ق.م',
        ancient_tag: 'العصر الفرعوني',
        ancient_years: '٣٠٠٠ ق.م — ٣٠ ق.م',
        ancient_title: 'نظام الأقاليم',
        ancient_subtitle: 'التقسيم العضوي للنيل',
        ancient_desc: 'كان الإقليم يمثل اللبنة الأساسية للحياة والتنظيم. نشأت الأقاليم كممالك زراعية صغيرة، ثم توحدت تحت لواء الفرعون والديوان الملكي. تميزت باللامركزية الجغرافية مع مركزية سياسية مطلقة، حيث تولت الأقاليم صيانة سدود الفيضان وجباية الغلال.',
        ancient_stat_1_val: '٤٢', ancient_stat_1_lbl: 'إقليماً مستقلاً',
        ancient_stat_2_val: 'منف', ancient_stat_2_lbl: 'أول عاصمة',
        ancient_stat_3_val: 'ماعت', ancient_stat_3_lbl: 'قانون النظام',

        modern_bg_text: '٢٠٢٦<br>م',
        modern_tag: 'الجمهورية الجديدة',
        modern_years: '١٩٥٢ م — ٢٠٢٦ م',
        modern_title: 'الحوكمة الرقمية',
        modern_subtitle: 'تخطيط المستقبل',
        modern_desc: 'خروج جذري من وادي النيل الضيق نحو التخطيط القومي الشامل. اعتمدت الدولة حدوداً إدارية جديدة ترتكز على المدن الذكية من الجيل الرابع، وتوسعات الطرق القومية، وقواعد بيانات ضخمة تضمن حوكمة دقيقة ومستدامة للتنمية.',
        modern_stat_1_val: '٢٧', modern_stat_1_lbl: 'محافظة بمقاييس حديثة',
        modern_stat_2_val: 'الإدارية', modern_stat_2_lbl: 'العاصمة الذكية',
        modern_stat_2_val: 'الإدارية', modern_stat_2_lbl: 'العاصمة الذكية',
        modern_stat_3_val: 'الرقمية', modern_stat_3_lbl: 'آلية صنع القرار',
        compass_n: 'ش', compass_e: 'ق', compass_s: 'ج', compass_w: 'غ',
        footer_nav_title: 'الملاحة المركزية',
        footer_link_1: '١. الخريطة التفاعلية',
        footer_link_2: '٢. نماذج التحول',
        footer_link_3: '٣. الأثر المصري',
        footer_link_4: '٤. أعمدة الأقاليم',
        footer_timeline_title: 'الجدول الزمني',
        footer_era_1: 'ق.م مصر القديمة',
        footer_era_2: 'م العصر الوسيط',
        footer_era_3: '٢٠٢٦ العصر الحديث',
        footer_doc_title: 'التوثيق الرقمي',
        footer_doc_1: '◎ منهجية البحث',
        footer_doc_2: '◎ دليل الرموز الهيروغليفية',
        footer_doc_3: '◎ سجل التغييرات',
        footer_refs_title: 'المصادر المعتمدة',
        ref_1_auth: 'جمال حمدان',
        ref_1_work: 'شخصية مصر — دراسة في عبقرية المكان',
        ref_2_auth: 'سليم حسن',
        ref_2_work: 'موسوعة مصر القديمة (المجلد الأول)',
        footer_vision_title: 'الرؤية التاريخية',
        footer_vision_proclamation: 'مصر ليست مجرد جغرافيا، بل هي التاريخ متجسداً في ملامح الأرض وعبقرية النيل؛ رحلة أبدية من الحجر إلى الروح',
        footer_vision_seal: 'سجل الخلود',
        footer_clock_label: 'الوقت الحالي',
        footer_research_label: 'التوثيق التاريخي',
        footer_research_name: 'أقاليم مصر القديمة',
        footer_dev_tag: 'المطور الرئيسي',
        footer_dev_name: 'أدهم الديب',
        footer_dev_desc: 'مصمم تجربة مستخدم ومهندس حلول تقنية متخصص في رقمنة التراث.',
        footer_dev_btn: 'زيارة الملف الشخصي',
        legacy_bg: 'الإرث الإداري',
        legacy_bg_1: 'عبقرية المكان',
        legacy_bg_2: 'أصول الحكم',
        legacy_eyebrow: 'الأثر المستدام',
        legacy_text: 'لم يكن التقسيم الإداري المصري مجرد خطوط على خريطة، بل كان تنظيماً حيوياً يربط بين قدسية النيل واحتياجات الإنسان. كل إقليم كان يمثل وحدة اقتصادية واجتماعية متكاملة تساهم في بناء أقدم دولة في التاريخ.',
        blueprint_label: 'نظام سبات (S\'put)',
        blueprint_title: 'منظومة السيادة والري',
        blueprint_desc: 'أول تنظيم إداري في التاريخ يربط توزيع الموارد بفيضان النيل، مما أسس لاستقرار الدولة المصرية لآلاف السنين.',
        pillars_bg: 'أعمدة الحضارة',
        pillars_bg_1: 'سجل السيادة',
        pillars_bg_2: 'أقاليم النيل',
        pillars_eyebrow: 'سجل السيادة',
        pillar_1_tag: 'الإقليم الرابع', pillar_1_name: 'طيبة', pillar_1_desc: 'عاصمة الإمبراطورية ومركز الحكم الديني الأكثر قدسية في التاريخ المصري القديم.', pillar_1_era: 'الدولة الحديثة', pillar_1_loc: 'الأقصر',
        pillar_2_tag: 'الإقليم الأول', pillar_2_name: 'منف', pillar_2_desc: 'أول عاصمة لمصر الموحدة، ميزان الأرضين ورمز الوحدة والسيادة المركزية.', pillar_2_era: 'الدولة القديمة', pillar_2_loc: 'الجيزة',
        pillar_3_tag: 'الإقليم الثاني', pillar_3_name: 'إدفو', pillar_3_desc: 'معقل عبادة الصقر حورس، وحارس البوابة الجنوبية للدولة المصرية التاريخية.', pillar_3_era: 'عبر العصور', pillar_3_loc: 'أسوان',
        pillar_4_tag: 'الإقليم الخامس', pillar_4_name: 'صا الحجر', pillar_4_desc: 'مركز الحكمة والدبلوماسية في قلب الدلتا، ومقر الأسرة السادسة والعشرين.', pillar_4_era: 'العصر المتأخر', pillar_4_loc: 'الغربية',
        pillar_5_tag: 'الإقليم الحادي عشر', pillar_5_name: 'تل المقدام', pillar_5_desc: 'مدينة الأسود ومركز القوة العسكرية في شرق الدلتا عبر التاريخ العسكري.', pillar_5_era: 'العصر الانتقالي', pillar_5_loc: 'الدقهلية',
        pillar_6_tag: 'الإقليم الثامن', pillar_6_name: 'أبيدوس', pillar_6_desc: 'المدينة المقدسة ومركز عبادة أوزير، ومكان ارتباط الأرض بالعالم الآخر.', pillar_6_era: 'ما قبل الأسرات', pillar_6_loc: 'سوهاج',
        feature_1_title: 'ابحث:', feature_1_desc: 'استخدم شريط البحث للعثور على أي مدينة أو محافظة.',
        feature_2_title: 'تنقل عبر الزمن:', feature_2_desc: 'استخدم ازرار الحقب أو شريط الزمن لتغيير العصر.',
        feature_3_title: 'استكشف:', feature_3_desc: 'انقر على أي منطقة على الخريطة لعرض تفاصيلها التاريخية.',
        feature_4_title: 'قارن:', feature_4_desc: 'فعل "وضع المقارنة" لاختيار منطقتين ومقارنتهم.',
        here_bubble: 'استكشف هنا!',
        bot_help: 'تحتاج مساعدة؟',
        highlight_ancient: 'العاصمة القديمة',
        highlight_modern: 'عاصمة المحافظة',
        density_ancient: 'كثافة متوسطة (إقليم مركزي)',
        area_unit: 'كم²',
        coord_n: 'ش',
        coord_e: 'ق',
        bubble_capital: 'عاصمة:',
        bubble_symbol: 'رمز:',
        detail_impact: 'التأثير التراثي',
        empty_title: 'بيانات هذه المنطقة قيد الإعداد',
        empty_sub: 'سيتم إضافة المعلومات قريباً',
        search_ancient: 'ابحث عن إقليم فرعوني...',
        search_modern: 'ابحث عن محافظة مصرية...',
        locale: 'ar-EG',
        footer_version: ' — نظام خرائط مصر v2.0',
        comp_on: 'وضع المقارنة',
        comp_off: 'إلغاء الوضع',
        layer_sites_on: 'تم تفعيل طبقة المواقع الأثرية.',
        layer_sites_off: 'تم إخفاء المواقع الأثرية.',
        layer_routes_on: 'تم تفعيل ممرات التجارة البرية.',
        layer_routes_off: 'تم إخفاء ممرات التجارة.',
        comp_select: 'اختر منطقتين للمقارنة',
        comp_active: 'وضع المقارنة نَشِط',
        comp_pick_first: 'برجاء اختيار المنطقة الأولى للمقارنة',
        comp_pick_first_hud: 'اختر المنطقة الأولى...',
        comp_nome: 'إقليم',
        comp_gov: 'محافظة',
        comp_area_label: 'المساحة الجغرافية المُوثقة',
        comp_heritage_label: 'كثافة المواقع التاريخية',
        comp_site_unit: 'موقع',
        comp_archive_a: 'السجل الأرشيفي: المنطقة أ',
        comp_archive_b: 'السجل الأرشيفي: المنطقة ب',
        comp_verdict_larger: 'تفوقاً مساحياً',
        comp_verdict_heritage: 'بثراء أثري ملحوظ',
        comp_verdict_base: 'بناءً على التحليل، تظهر <strong> {0} </strong> {1}، بينما تتميز <strong>{2}</strong> {3}.',
        comp_end_session: 'إنهاء جلسة التحليل والعودة',
        comp_pick_first_sub: 'برجاء اختيار المنطقة الأولى للمقارنة',
        comp_pick_second: 'اختر المنطقة الثانية',
        comp_pick_second_sub: 'اختر المنطقة الثانية للمقارنة من الخريطة',
        comp_selected: 'تم اختيار: ',
        comp_success: 'تمت المقارنة بنجاح ✓',
        empty_title_default: 'اختر منطقة لاستكشاف تاريخها',
        empty_sub_default: 'انقر على أي محافظة في الخريطة',
        bce: 'ق.م',
        ce: 'م',
        ruler_ancient: 'حاكم إقليمي',
        ruler_modern: 'محافظ',
        status_ancient: 'إقليم محوري',
        status_modern: 'مركز إداري',
        era_ancient_badge: 'مصر القديمة',
        era_modern_badge: 'العصر الحديث',
        type_ancient: 'إقليم',
        type_modern: 'محافظة',
        site_title: 'من الأقاليم إلى المحافظات — التطور الإداري لمصر',
        lang_name: 'AR',
        quote_eyebrow: 'في سجلات التاريخ',
        quote_main: 'العصر الفرعوني، قسّم الفراعنة مصر إلى 42 إقليماً (نُوم)، لكل إقليم حاكمه الخاص، وعاصمته المحلية ومعبوده الفريد، مما مكّن الدولة من إدارة أراضيها الشاسعة بكفاءة مذهلة',
        quote_citation: 'سردية عبقرية المكان',
        trans_sec_eyebrow: 'التطور الزماني',
        trans_sec_title: 'تحول محافظات مصر',
        trans_bridge_intro: 'عقد مقارنة بين التقسيم الإداري لـ <span class="em-text">مصر الفرعونية</span> والوضع الحالي يتطلب العودة إلى نظام "المقاطعات" الذي استقر في العصر الفرعوني على <span class="em-text">٤٢ إقليماً</span>، ومقارنته بـ <span class="em-text">٢٧ محافظة</span> حالية.',
        trans_ancient_label: 'النظام العتيق',
        trans_ancient_unit: 'إقليماً (S\'put)',
        trans_modern_label: 'النظام المعاصر',
        trans_modern_unit: 'محافظة سيادية',
        trans_models_title: 'نماذج التحول الجغرافي',
        ledger_upper_title: 'الوجه القبلي (الصعيد)',
        ledger_lower_title: 'الوجه البحري (الدلتا)',
        l_upper_n1_old: 'تا-سيتي', l_upper_n1_new: 'أسوان',
        l_upper_n2_old: 'واست', l_upper_n2_new: 'الأقصر',
        l_upper_n3_old: 'ثني', l_upper_n3_new: 'سوهاج',
        l_upper_n4_old: 'أتف-خينت', l_upper_n4_new: 'أسيوط',
        l_lower_n1_old: 'إنب-حج', l_lower_n1_new: 'الجيزة',
        l_lower_n2_old: 'نيت-ريس', l_lower_n2_new: 'الغربية',
        l_lower_n3_old: 'وع-إم-حبو', l_lower_n3_new: 'الدقهلية',
        l_lower_n4_old: 'إم-خينت', l_lower_n4_new: 'الشرقية',
        intel_meta_label_1: 'الدقة الزمنية للبحث',
        intel_meta_val_1: '٥٠٠٠ عام',
        intel_meta_label_2: 'النمط الإداري المتبع',
        intel_meta_val_2: 'مركزية مرنة',
        intel_b1_title: 'العمق الجيوسياسي',
        intel_b1_desc: 'إعادة تعريف "الأقواس" الدفاعية القديمة لتصبح محافظات حدودية سيادية بطاقة تنموية شاملة ومستدامة.',
        intel_b1_tag1: 'تأمين الممرات', intel_b1_tag2: 'التوسع المعماري',
        intel_b2_title: 'المركزية الحضرية',
        intel_b2_desc: 'تطور "منف" و"طيبة" التاريخية إلى القاهرة الكبرى كمركز ثقل إداري يربط القارات الثلاث كحلقة وصل عالمية.',
        intel_b2_tag1: 'العاصمة الإدارية', intel_b2_tag2: 'الربط الرقمي',
        intel_b3_title: 'الهيكلة الوظيفية',
        intel_b3_desc: 'الانتقال من نظام الأقاليم المعتمد على الري إلى محافظات خدمية متكاملة لضمان جودة الحياة المحلية الشاملة.',
        intel_b3_tag1: 'اللامركزية الإدارية', intel_b3_tag2: 'نظم التنمية',
        codex_tag_main: 'المجمّع اللغوي',
        codex_tag_side: 'الببليوغرافيا',
        codex_title_main: 'أطلس الاشتقاق الصوتي',
        codex_title_side: 'المصادر الأكاديمية',
        etym_lang_ancient: 'القديم', etym_lang_modern: 'الحديث',
        etym_n1_old: "S'awt", etym_n1_new: 'أسيوط',
        etym_n2_old: 'Swenet', etym_n2_new: 'أسوان',
        etym_n3_old: 'Pa-Ym', etym_n3_new: 'الفيوم',
        source_1_title: 'موسوعة د. سليم حسن',
        source_1_desc: 'التنظيم الإداري في الدولة القديمة والوسطى',
        source_2_title: 'سجلات معبد إدفو',
        source_2_desc: 'القائمة الرسمية للأقاليم الـ ٤٢ المسجلة',
        t_num_1: '٠١',
        t_num_2: '٠٢',
        t_num_3: '٠٣',
        comp_main_title: 'المواجهة الجغرافية والتاريخية',
        hiero_eyebrow: '𓊹 دار المخطوطات التفاعلية',
        hiero_title: 'محرك الهيروغليفية',
        hiero_subtitle: 'شاهد الكيمياء الفورية للغة: حول أفكارك إلى النص المقدس للوجود المصري القديم.',
        hiero_input_label: 'وحدة الإدخال',
        hiero_output_label: 'البصيرة الهيروغليفية',
        hiero_placeholder: '𓂀 ستظهر ترجمتك هنا...',
        hiero_ref_btn: '𓏛 استكشاف جدول الأبجدية الشامل',
        hiero_breakdown: 'التحليل الهيكلي للرموز',
        hiero_input_ph_en: 'اكتب بالإنجليزية... مثل: Egypt is beautiful',
        hiero_input_ph_hiero: 'الصق الهيروغليفية هنا...',
        hiero_lang_en: 'الإنجليزية',
        hiero_lang_ar: 'العربية',
        hiero_lang_de: 'الألمانية',
        hiero_lang_auto: 'تلقائي',
        hiero_lang_hiero: 'الهيروغليفية',
        copy: 'نسخ',
        // NEW SECTION KEYS (ID 17 & 18)
        house_eyebrow: 'عمارة الوجود',
        house_title: 'تشريح البيت المصري القديم',
        house_desc: 'استكشف الهندسة العضوية للمسكن في الأقاليم المصرية، حيث تلاحم الطين مع الشمس لخلق فضاءات للحياة والخلود.',
        part_roof: 'السطح (للنوم)',
        part_hall: 'القاعة المركزية',
        part_grain: 'صوامع الغلال',
        part_court: 'الفناء المفتوح',
        house_intro_title: 'المسكن الطيني',
        house_intro_desc: 'كان البيت المصري القديم انعكاساً للبيئة الجغرافية لكل إقليم. استخدام مواد من الأرض (الطمي والقش) جعل البيوت "تتنفس" وتتأقلم مع حرارة الوادي.',
        evo_eyebrow: 'رحلة عبر الزمن',
        evo_title: 'تطور مفهوم "السكن" المعاصر',
        evo_ancient_title: 'العصر العتيق: البيت العضوي',
        evo_ancient_desc: 'ارتباط كلي بالأرض. بيوت متلاصقة في قرى الأقاليم، شوارع ضيقة للظل، ومواد بناء لا تترك أثراً كربونياً.',
        evo_medieval_title: 'العصر الوسيط: المشربية والخصوصية',
        evo_medieval_desc: 'البيت يصبح عالماً داخلياً. استبدال الأسقف المفتوحة بالملقُف (Windcatcher) والمشربيات الخشبية لضبط المناخ والخصوصية الحضرية.',
        evo_modern_title: 'العصر الرقمي: المسكن الذكي',
        evo_modern_desc: 'تحول البيت من مجرد مأوى إلى عقدة في شبكة عالمية. مدن الجيل الرابع، عزل حراري متطور، واتصال دائم يتجاوز حدود الجغرافيا التقليدية.',
        zoom_scroll: 'مرر للأسفل لاختراق الزمن',
        part_roof_title: 'السطح المستوي',
        part_roof_desc: 'في أقاليم الصعيد الحارة، كان السطح هو المكان المفضل للنوم والعمل في المساء، حيث النسيم العليل بعيداً عن حرارة الغرف الداخلية.',
        part_hall_title: 'القاعة الكبرى',
        part_hall_desc: 'مركز التجمع العائلي، تتميز بسقف مرتفع مدعوم بأعمدة خشبية وفتحات علوية صغيرة (Clerestory) للإضاءة والتهوية الطبيعية.',
        part_grain_title: 'الصوامع المخروطية',
        part_grain_desc: 'الأمن الغذائي يبدأ من البيت. صوامع دائرية لتخزين القمح والشعير، تعكس الثراء الزراعي للإقليم الذي ينتمي إليه البيت.',
        // SEASONAL RHYTHMS (ID 19)
        seasons_eyebrow: 'دورة النيل',
        seasons_title: 'إيقاع البيت مع المواسم',
        seasons_desc: 'لم يكن البيت مجرد بناء ثابت، بل كائناً يتغير جلده مع فيضان النيل وجفافه. استكشف تحولات المسكن عبر فصول السنة الثلاثة.',
        akhet_name: 'آخت (الفيضان)',
        akhet_dates: 'يوليو — أكتوبر',
        akhet_status: 'البيت يصبح جزيرة آمنة وسط المياه. الأسرة تنتقل للسطح، والمنزل يتحول لمخزن محصن للقمح والبذور بانتظار انحسار الفيضان.',
        peret_name: 'برت (النمو)',
        peret_dates: 'نوفمبر — فبراير',
        peret_status: 'الحياة تدب في الحقول. ينفتح البيت على الخارج، وتلعب الأفنية دوراً حيوياً في معالجة المحاصيل وتهيئة البيئة المعيشية المثالية.',
        shemu_name: 'شمو (الحصاد)',
        shemu_dates: 'مارس — يونيو',
        shemu_status: 'تحت شمس الصيف الحارة، يعمل البيت كمبرد طبيعي. استخدام الطين السميك والملقُف يساعد في الحفاظ على برودة المخزون وراحة السكان.',
        season_status_title: 'حال البيت',
        akhet_tag: 'آمن',
        peret_tag: 'مثمر',
        shemu_tag: 'حصاد',
        transitional_bg_text: '٦٤١<br>م',
        transitional_tag: 'العصر الإسلامي',
        transitional_years: '٦٤١ م — ١٨٠٥ م',
        transitional_title: 'نظام الولايات',
        transitional_subtitle: 'المركزية الروحية',
        transitional_desc: 'شهدت هذه الفترة تحولاً نحو القاهرة كقلب للعالم الإسلامي. تقسيم البلاد إلى ولايات وأعمال تحت حكم الولاة، مع الحفاظ على القرى كوحدات إنتاجية أساسية، وبروز العمارة الإسلامية كمحدد للهوية المكانية.',
        transitional_stat_1_val: 'القاهرة', transitional_stat_1_lbl: 'عاصمة الخلافة',
        transitional_stat_2_val: 'الولايات', transitional_stat_2_lbl: 'وحدات إدارية',
        transitional_stat_3_val: 'الوقف', transitional_stat_3_lbl: 'نظام التكافل',
        lang_evo_title: 'تطور اللغة في مصر',
        lang_evo_desc: 'تمتلك مصر أحد أطول التواريخ اللغوية المتصلة في العالم، حيث تطورت عبر أكثر من 4000 عام من الرموز الهيروغليفية إلى اللهجة المصرية المعاصرة.',
        evo_subtitle_intro: 'اللغة لم تمت — بل تحولت',
        stage_ancient_tag: 'المصرية القديمة',
        stage_ancient_years: '3000 ق.م — 400 م',
        stage_ancient_title: 'من الرمز إلى الفلسفة',
        stage_ancient_desc: 'بدأت كرسوم رمزية (هيروغليفية) تعبر عن الأشياء، ثم تطورت إلى نظم كتابة أسرع مثل الهيراطيقية والديموطيقية للإدارة والحياة اليومية.',
        stage_coptic_tag: 'اللغة القبطية',
        stage_coptic_years: 'القرن 2 — 14 م',
        stage_coptic_title: 'المرحلة الصوتية النهائية',
        stage_coptic_desc: 'المرحلة الأخيرة من المصرية القديمة، حيث استخدمت الأبجدية اليونانية مع 7 حروف ديموطيقية، مما سمح بتوثيق أصوات اللغة بوضوح لأول مرة.',
        stage_arabic_tag: 'ظهور العربية',
        stage_arabic_years: 'بـعد 640 م',
        stage_arabic_title: 'نقطة التحول الكبرى',
        stage_arabic_desc: 'مع الفتح العربي، دخلت اللغة العربية كمنافس للقبطية. بقيت العربية لغة الحكم، والقبطية لغة الشعب لقرون حتى اندمجتا في اللهجة المصرية.',
        stage_modern_tag: 'المصرية الحديثة',
        stage_modern_years: 'اليوم',
        stage_modern_title: 'عبقرية الهجين اللغوي',
        stage_modern_desc: 'اللهجة المصرية ليست مجرد "عربية"، بل هي مزيج فريد يحتفظ ببنية القبطية، ومفردات تركية وفرنسية، مع تطورات رقمية معاصرة.',
        morph_title: 'كيمياء الكلمات',
        morph_desc: 'شاهد كيف تحولت الكلمات المصرية عبر الزمن وحافظت على جوهرها.',
        morph_item_1_old: 'Pi-Ohm', morph_item_1_new: 'الفيوم',
        morph_item_2_old: 'Swenet', morph_item_2_new: 'أسوان',
        script_hiero_name: 'الهيروغليفية', script_hiero_usage: 'النصوص الدينية والملكية',
        script_hieratic_name: 'الهيراطيقية', script_hieratic_usage: 'نصوص الإدارة والكهنة',
        script_demotic_name: 'الديموطيقية', script_demotic_usage: 'الحياة اليومية والمعاملات',
        script_coptic_name: 'الأبجدية القبطية', script_coptic_usage: 'التحول الصوتي المتكامل',
        script_arabic_name: 'الأبجدية العربية', script_arabic_usage: 'الحقبة الهجينة الذهبية',
        evo_1_tagline: 'الصوت المقدس', evo_1_title: 'الهيروغليفية — البداية المقدسة', evo_1_desc: 'لغة المعابد والنصوص الملكية الفاخرة', evo_1_nature: 'كتابة مقدسة ورسميّة على المعابد والجدران', evo_1_chars: 'رموز تصويرية وحقبة غنية بالمفردات الدينية', evo_1_fact: 'الرموز قد تعبر عن صوت محدد أو فكرة كاملة في آن واحد.',
        evo_2_tagline: 'سرعة التدوين', evo_2_title: 'الهيراطيقية — خط الإدارة', evo_2_desc: 'الخطوة الأولى نحو التبسيط العملي', evo_2_nature: 'تبسيط للهيروغليفية لاستخدامه في البرديات', evo_2_chars: 'خطوط متصلة وسلسة تسمح بالكتابة السريعة', evo_2_fact: 'سُميت بالخط الكهنوتي لأن الكهنة كانوا أكثر من استخدمها.',
        evo_3_tagline: 'صوت الشعب', evo_3_title: 'الديموطيقية — لغة الحياة', evo_3_desc: 'الخط الشعبي الذي وثق معاملات المصريين', evo_3_nature: 'لغة المعاملات اليومية والعقود القانونية', evo_3_chars: 'شديدة التبسيط، وصعبة التمييز عن أصلها التصويري', evo_3_fact: 'حجر رشيد كُتب باليونانية والهيروغليفية والديموطيقية.',
        evo_4_tagline: 'الروح الصوتية', evo_4_title: 'القبطية — المرحلة الختامية', evo_4_desc: 'حفظت ألحان اللغة المصرية في حروف أبجدية', evo_4_nature: 'لغة الأدب المسيحي والعلوم الفلسفية', evo_4_chars: 'أبجدية يونانية مع ٧ حروف من الديموطيقية', evo_4_fact: 'ساعدت القبطية شامبليون في فك رموز الهيروغليفية.',
        evo_5_tagline: 'الهوية المستمرة', evo_5_title: 'العربية — لغة العصر الحديث', evo_5_desc: 'الاندماج الذهبي بين الهوية والانتشار', evo_5_nature: 'لغة الحياة الرسمية والعامة في مصر المعاصرة', evo_5_chars: 'لهجة مصرية تحتفظ بقواعد وبنية مصرية قديمة', evo_5_fact: 'اللهجة المصرية هي الأكثر فهماً وانتشاراً في العالم العربي.',
        label_nature: 'الطبيعة', label_chars: 'الخصائص', label_vocab: 'المفردات البارزة', label_fact: 'حقيقة ممتعة',
        archive_status: 'سجل اللغات النشط',
        evo_1_v1_h: '𓄤', evo_1_v1_t: 'nfr — جميل/طيب',
        evo_1_v2_h: '𓇳', evo_1_v2_t: 'Ra — الشمس/رع',
        evo_2_v1_h: '𓏝', evo_2_v1_t: 'Sš — يكتب/كاتب',
        evo_2_v2_h: '𓉐𓉻', evo_2_v2_t: 'Pr-Aa — البيت الكبير (فرعون)',
        evo_3_v1_h: '𓏶', evo_3_v1_t: 'Wn — كائن/موجود',
        evo_3_v2_h: '𓈖', evo_3_v2_t: 'In — لـ/بواسطة',
        evo_4_v1_h: 'ⲛⲟⲩϥⲉ', evo_4_v1_t: 'Noufe — حسن/جميل',
        evo_4_v2_h: 'ⲣⲏ', evo_4_v2_t: 'Re — الشمس/النهار',
        evo_5_v1_h: 'أسوان', evo_5_v1_t: 'Swenet ⟵ Ⲥⲟⲩⲁⲛ ⟵ أسوان',
        evo_5_v2_h: 'الفيوم', evo_5_v2_t: 'Pa-Ym ⟵ Ⲫⲓⲟⲙ ⟵ الفيوم',
        etym_h_meaning: 'المعنى', etym_h_colloquial: 'الكلمة بالعامية', etym_h_origin: 'الأصل المصري', etym_h_notes: 'ملاحظات',
        r1_c1: 'خارج', r1_c2: 'بَرّه', r1_c3: 'پَر (Pr)', r1_c4: 'تُستخدم بنفس المعنى تقريباً',
        r2_c1: 'طعام', r2_c2: 'ممّ', r2_c3: 'مِـم (M-m)', r2_c4: 'غالبًا تستخدم مع الأطفال',
        r3_c1: 'مبتهج / فرحان', r3_c2: 'مِزقطط', r3_c3: 'زقطط', r3_c4: 'ما زالت متداولة للتعبير عن الفرحة الشديدة',
        r4_c1: 'تباهى / تفاخر', r4_c2: 'فشخرة', r4_c3: 'فشخرة', r4_c4: 'كلمة دارجة للتعبير عن المبالغة في التباهي',
        r5_c1: 'كسول', r5_c2: 'إتوكس', r5_c3: 'تي-أوكوس (Ti-okos)', r5_c4: 'دعاء شعبي يعني "ادفن نفسك" خجلاً',
        r6_c1: 'قرط', r6_c2: 'حلق', r6_c3: 'حلقة (Halka)', r6_c4: 'يُقصد بها الزينة التي توضع في الأذن',
        r7_c1: 'ضجيج صاخب', r7_c2: 'زيط', r7_c3: 'زيت / صيت', r7_c4: 'تُقال "زيطة" بمعنى فوضى وكثرة كلام',
        r8_c1: 'قليل', r8_c2: 'شوية', r8_c3: 'شوا (Shwa)', r8_c4: 'من أكثر الكلمات شيوعاً للتعبير عن القلة',
        r9_c1: 'موجة', r9_c2: 'موجة', r9_c3: 'مو-جا (Mo-Ga)', r9_c4: 'مرتبطة بحركة مسار مياه النيل',
        r10_c1: 'يمشي', r10_c2: 'تاتا', r10_c3: 'تي-تي (Ti-ti)', r10_c4: 'تُقال للأطفال لتحفيزهم على المشي',
        r11_c1: 'يشرب', r11_c2: 'إمبو', r11_c3: 'إب-مو (Eb-mu)', r11_c4: 'تُختصر قديماً من "شرب الماء"',
        r12_c1: 'انتهى / خلص', r12_c2: 'بح', r12_c3: 'پح (Peh)', r12_c4: 'تُستخدم للتعبير عن نفاذ الشيء تماماً',
        r13_c1: 'ألم / جرح', r13_c2: 'واوا', r13_c3: 'وا-وا (Wa-wa)', r13_c4: 'تُقال للأطفال للتعبير عن الشعور بالألم',
        r14_c1: 'عجوز', r14_c2: 'مكحكح', r14_c3: 'كح-كح (Kah-Kah)', r14_c4: 'تصف الكبير في السن أو المتهالك',
        r15_c1: 'يضرب بقوة', r15_c2: 'بطح', r15_c3: 'باتخ (Patekh)', r15_c4: 'تُعبر عن الضرب المفضي إلى جرح',
        r16_c1: 'جزار / لحام', r16_c2: 'حاتاتي', r16_c3: 'حات-حري', r16_c4: 'كلمة من مقطعين ارتبطت بقطع اللحم',
        r17_c1: 'فول مطبوخ', r17_c2: 'بصارة', r17_c3: 'بيصورو', r17_c4: 'طبق مصري أصيل يعود للمطبخ الفرعوني',
        r18_c1: 'خبز', r18_c2: 'بتاو', r18_c3: 'باتي (Ba-ti)', r18_c4: 'نوع شهير من خبز صعيد مصر',
    },
    en: {
        dir: 'ltr',
        nav_map: 'Map',
        nav_transformation: 'Shift',
        nav_legacy: 'Legacy',
        nav_eras: 'Epochs',
        nav_linguistic: 'Language Journey',
        nav_monuments: 'Timeline',
        nav_translator: 'Translator',
        era_ancient: 'Ancient',
        era_modern: 'Modern',
        search_placeholder: 'Search...',
        units_label: 'Units:',
        active_site_label: 'Active Site:',
        protocol_label: 'Protocol:',
        ancient_protocol: 'Ancient',
        modern_protocol: 'Modern',
        hero_summary: 'Historical Evolution of Egypt\'s Administrative Division',
        hero_title_html: 'From <em>Nomes</em> to Governorates',
        hero_title_text: 'From Nomes to Governorates',
        hero_intro: 'A premium interactive journey through 5000 years of Egyptian history. From the 42 Pharaonic Nomes to the 27 modern Governorates, explore how administrative geography changed through the ages.',
        hero_btn_map: 'Explore Map',
        hero_btn_trans: 'Learn the Evolution',
        hero_secure: 'Secure',
        hero_center: 'Egypt Atlas',
        logo_text: 'Egypt Atlas',
        footer_connect: 'Connect with Developer',
        footer_sources: 'Sources',
        footer_privacy: 'Privacy',
        footer_copy: '© 2026 Egypt Digital Atlas — Developed by Adham Eldeeb',
        layer_panel_title: 'Customize Map',
        layer_era_title: 'Administrative Era',
        layer_ancient: 'Ancient Egypt (42 Nomes)',
        layer_modern: 'Modern Egypt (27 Govs)',
        layer_data_title: 'Additional Data',
        layer_sites: 'Key Heritage Sites',
        layer_routes: 'Ancient Trade Routes',
        layer_labels: 'Show Labels',
        layer_theme_title: 'Map Theme',
        layer_theme_parchment: 'Historical',
        layer_theme_satellite: 'Satellite',
        layer_theme_minimal: 'Minimal',
        layer_opacity_title: 'Boundary Opacity',
        welcome_title: 'Welcome to the Egypt Historical Atlas',
        welcome_desc: 'Discover how Egyptian governorates and regions evolved through the ages in a unique interactive journey.',
        welcome_badge: 'GALA Protocol v2.5',
        protocol_label: 'System Guide',
        btn_start: 'Start Journey',
        detail_overview: 'Overview',
        detail_capital: 'Capital',
        detail_population: 'Demographics',
        detail_status: 'Admin Status',
        detail_ruler: 'Ruler/Patron',
        detail_period: 'Period',
        detail_monuments: 'Heritage Sites',
        detail_history_title: 'Historical Record',
        detail_timeline_title: 'Key Events',
        panel_capital: 'Capital/Center',
        panel_significance: 'Contextual Significance',
        panel_sites: 'Key Heritage Sites',
        panel_record: 'Historical Record',
        panel_events: 'Key Events',
        panel_artifacts: 'Artifact Range',
        panel_classification: 'Region Classification',
        panel_symbol: 'Name/Pharaonic symbol',
        panel_economy: 'Economic Base',
        panel_deity: 'Associated Deity',
        panel_nile: 'Nile Relation',
        panel_education: 'Educational References',
        panel_famous_figures: 'Famous Figures',
        panel_alt_names: 'Alternate Names',
        panel_related: 'Linked Regions/Names',
        comparison_title: 'Strategic Contrast Analyzer',
        vs: 'VS',
        winner_label: 'Most Influential',
        analysis_verdict: 'Final Analysis',
        close: 'Close',
        comp_pick_first_sub: 'Please select the first region',
        comp_pick_second: 'Select second region',
        comp_pick_second_sub: 'Select the second region on the map',
        comp_selected: 'Selected: ',
        comp_success: 'Comparison Successful ✓',
        credits: 'Developed by Adham Eldeeb',
        legacy_title: 'Legacy Redefining the Present',
        stat_years: 'Years of Admin Stability',
        stat_regions: 'Historical Pharaonic Nomes',
        pillars_title: 'Columns of Historical Regions',
        geo_nile: '🏞 Nile Valley',
        geo_delta: '🌾 Delta',
        geo_desert: '🏜 Desert',
        geo_coastal: '🌊 Coastal',
        geo_heritage: '⭐ Rich Heritage',
        tooltip_zoom_in: 'Zoom In',
        tooltip_zoom_out: 'Zoom Out',
        tooltip_layers: 'Layer Settings',
        tooltip_compare: 'Start Comparison',
        tooltip_help: 'Need Help?',
        bubble_capital: 'Capital:',
        bubble_symbol: 'Symbol:',
        bubble_ruler: 'Ruler:',
        journey_eyebrow: 'Geo-Administrative Transformations',
        journey_title: 'Record of Land Governance Systems',
        journey_desc: 'Three thousand years of administrative genius, embodying Egypt\'s transition from the organic formation of the Valley to the modern digital republic model embracing its deserts.',
        ancient_bg_text: '3000<br>BC',
        ancient_tag: 'Pharaonic Era',
        ancient_years: '3000 BC — 30 BC',
        ancient_title: 'The Nome System',
        ancient_subtitle: 'Organic Division of the Nile',
        ancient_desc: 'The Nome was the basic building block of life and organization. Nomes originated as small agricultural kingdoms, then unified under the Pharaoh. Characterized by geographic decentralization with absolute political centrality.',
        ancient_stat_1_val: '42', ancient_stat_1_lbl: 'Independent Nomes',
        ancient_stat_2_val: 'Memphis', ancient_stat_2_lbl: 'First Capital',
        ancient_stat_3_val: 'Maat', ancient_stat_3_lbl: 'Law of Order',

        modern_bg_text: '2026<br>AD',
        modern_tag: 'New Republic',
        modern_years: '1952 AD — 2026 AD',
        modern_title: 'Digital Governance',
        modern_subtitle: 'Planning the Future',
        modern_desc: 'A radical departure from the narrow Nile Valley towards comprehensive national planning. The state adopted new administrative boundaries based on smart cities and big data.',
        modern_stat_1_val: '27', modern_stat_1_lbl: 'Modern Governorates',
        modern_stat_2_val: 'Administrative', modern_stat_2_lbl: 'Smart Capital',
        modern_stat_2_val: 'Administrative', modern_stat_2_lbl: 'Smart Capital',
        modern_stat_3_val: 'Digital', modern_stat_3_lbl: 'Decision Hub',
        compass_n: 'N', compass_e: 'E', compass_s: 'S', compass_w: 'W',
        footer_nav_title: 'Central Navigation',
        footer_link_1: '1. Interactive Map',
        footer_link_2: '2. Transformation Models',
        footer_link_3: '3. Egyptian Legacy',
        footer_link_4: '4. Nome Pillars',
        footer_timeline_title: 'Timeline',
        footer_era_1: 'BC Ancient Egypt',
        footer_era_2: 'AD Middle Era',
        footer_era_3: '2026 Modern Era',
        footer_doc_title: 'Digital Documentation',
        footer_doc_1: '◎ Research Methodology',
        footer_doc_2: '◎ Hieroglyphic Symbol Guide',
        footer_doc_3: '◎ Changelog',
        footer_refs_title: 'Certified Sources',
        ref_1_auth: 'Gamal Hamdan',
        ref_1_work: 'Character of Egypt — A Study in the Genius of Place',
        ref_2_auth: 'Selim Hassan',
        ref_2_work: 'Encyclopedia of Ancient Egypt (Vol. 1)',
        footer_vision_title: 'Historical Vision',
        footer_vision_proclamation: 'Egypt is not merely geography; it is history embodied in the features of the land and the genius of the Nile—an eternal journey from stone to soul.',
        footer_vision_seal: 'Eternal Registry',
        footer_clock_label: 'Current Time',
        footer_research_label: 'Historical Documentation',
        footer_research_name: 'Ancient Egypt Nomes',
        footer_dev_tag: 'Lead Developer',
        footer_dev_name: 'Adham Eldeeb',
        footer_dev_desc: 'UX Designer & Technical solutions engineer specializing in heritage digitization.',
        footer_dev_btn: 'Visit Profile',
        legacy_bg: 'Admin Legacy',
        legacy_bg_1: 'Genius of Place',
        legacy_bg_2: 'Roots of Rule',
        legacy_eyebrow: 'Sustainable Impact',
        legacy_text: 'Small agricultural kingdoms evolved into a unified state under the Pharaoh. The administrative division was a vital organization linking the sanctity of the Nile with human needs.',
        blueprint_label: 'S\'put System',
        blueprint_title: 'Sovereignty & Irrigation',
        blueprint_desc: 'The first administrative system in history linking resource distribution to the Nile flood, establishing state stability for millennia.',
        pillars_bg: 'Columns of Civilization',
        pillars_bg_1: 'Sovereign Record',
        pillars_bg_2: 'Nile Nomes',
        pillars_eyebrow: 'Record of Sovereignty',
        pillar_1_tag: 'Nome 4', pillar_1_name: 'Thebes', pillar_1_desc: 'Capital of the Empire and the most sacred religious center in ancient Egyptian history.', pillar_1_era: 'New Kingdom', pillar_1_loc: 'Luxor',
        pillar_2_tag: 'Nome 1', pillar_2_name: 'Memphis', pillar_2_desc: 'First capital of unified Egypt, balance of the two lands and symbol of central sovereignty.', pillar_2_era: 'Old Kingdom', pillar_2_loc: 'Giza',
        pillar_3_tag: 'Nome 2', pillar_3_name: 'Edfu', pillar_3_desc: 'Stronghold of Horus worship, and guardian of the historic southern gateway of Egypt.', pillar_3_era: 'Through Ages', pillar_3_loc: 'Aswan',
        pillar_4_tag: 'Nome 5', pillar_4_name: 'Sais', pillar_4_desc: 'Center of wisdom and diplomacy in the heart of the Delta, seat of the 26th Dynasty.', pillar_4_era: 'Late Period', pillar_4_loc: 'Gharbia',
        pillar_5_tag: 'Nome 11', pillar_5_name: 'Tell-Muqdam', pillar_5_desc: 'The city of lions and military power center in Eastern Delta throughout history.', pillar_5_era: 'Inter. Period', pillar_5_loc: 'Dakahlia',
        pillar_6_tag: 'Nome 8', pillar_6_name: 'Abydos', pillar_6_desc: 'The holy city and center of Osiris worship, connecting earth with the afterlife.', pillar_6_era: 'Pre-Dynastic', pillar_6_loc: 'Sohag',
        feature_1_title: 'Search:', feature_1_desc: 'Use the search bar to find any city or governorate.',
        feature_2_title: 'Travel Through Time:', feature_2_desc: 'Use era buttons or timeline slider to change age.',
        feature_3_title: 'Explore:', feature_3_desc: 'Click any region on the map to view historical details.',
        feature_4_title: 'Compare:', feature_4_desc: 'Activate "Comparison Mode" to compare two regions side-by-side.',
        here_bubble: '!Explore Here',
        bot_help: 'Need Help?',
        highlight_ancient: 'Ancient Capital',
        highlight_modern: 'Gov Capital',
        density_ancient: 'Medium (Core Nome)',
        area_unit: 'km²',
        coord_n: 'N',
        detail_impact: 'Heritage Impact',
        empty_title: 'Region data is being prepared',
        empty_sub: 'Information will be added shortly',
        search_ancient: 'Search for a Nome...',
        search_modern: 'Search for a Governorate...',
        locale: 'en-US',
        footer_version: ' — Egypt Map System v2.0',
        comp_on: 'Comparison Mode',
        comp_off: 'Exit Mode',
        layer_sites_on: 'Heritage sites layer enabled.',
        layer_sites_off: 'Heritage sites layer hidden.',
        layer_routes_on: 'Trade routes layer enabled.',
        layer_routes_off: 'Trade routes layer hidden.',
        comp_select: 'Select Two Regions to Compare',
        comp_active: 'Comparison Mode Active',
        comp_pick_first: 'Please select first region on map',
        comp_pick_first_hud: 'Select First Region...',
        comp_nome: 'Nome',
        comp_gov: 'Governorate',
        comp_area_label: 'Documented Geographic Area',
        comp_heritage_label: 'Heritage Site Density',
        comp_site_unit: 'sites',
        comp_archive_a: 'Archive: Region A',
        comp_archive_b: 'Archive: Region B',
        comp_verdict_larger: 'geographic superiority',
        comp_verdict_heritage: 'significant archaeological richness',
        comp_verdict_base: 'Analysis shows <strong>{0}</strong> has {1}, whereas <strong>{2}</strong> features {3}.',
        comp_end_session: 'End Session & Return',
        empty_title_default: 'Select a region to explore its history',
        empty_sub_default: 'Click on any governorate on the map',
        bce: 'BCE',
        ce: 'AD',
        ruler_ancient: 'Nomarch',
        ruler_modern: 'Governor',
        status_ancient: 'Core Nome',
        status_modern: 'Admin Center',
        era_ancient_badge: 'Ancient Egypt',
        era_modern_badge: 'Modern Era',
        type_ancient: 'Nome',
        type_modern: 'Governorate',
        site_title: 'From Nomes to Governorates — Egypt\'s Evolution',
        lang_name: 'EN',
        quote_eyebrow: 'IN THEIR OWN WORDS',
        quote_main: 'For three thousand years, they <em>carved eternity</em> into stone. Built temples that reached the <em>stars</em>. Gave the world its first <span>writing, medicine, and wonder</span>.',
        quote_citation: 'THE BOOK OF THE DEAD, ~1550 BCE',
        trans_sec_eyebrow: 'Temporal Evolution',
        trans_sec_title: 'Transformation of Egypt\'s Governorates',
        trans_bridge_intro: 'Comparing the administrative division of <span class="em-text">Pharaonic Egypt</span> to its current state requires revisiting the "Nome" system that settled on <span class="em-text">42 Nomes</span> and comparing it to <span class="em-text">27 modern Governorates</span>.',
        trans_ancient_label: 'The Ancient System',
        trans_ancient_unit: 'Nomes (S\'put)',
        trans_modern_label: 'The Modern System',
        trans_modern_unit: 'Sovereign Governorates',
        trans_models_title: 'Geographic Transformation Models',
        ledger_upper_title: 'Upper Egypt (Said)',
        ledger_lower_title: 'Lower Egypt (Delta)',
        l_upper_n1_old: 'Ta-Seti', l_upper_n1_new: 'Aswan',
        l_upper_n2_old: 'Waset', l_upper_n2_new: 'Luxor',
        l_upper_n3_old: 'Thinis', l_upper_n3_new: 'Sohag',
        l_upper_n4_old: 'Atef-Khent', l_upper_n4_new: 'Asyut',
        l_lower_n1_old: 'Ineb-Hedj', l_lower_n1_new: 'Giza',
        l_lower_n2_old: 'Neit-Res', l_lower_n2_new: 'Gharbia',
        l_lower_n3_old: 'Wa-em-Habu', l_lower_n3_new: 'Dakahlia',
        l_lower_n4_old: 'Im-Khent', l_lower_n4_new: 'Sharqia',
        intel_meta_label_1: 'Research Time Precision',
        intel_meta_val_1: '5000 Years',
        intel_meta_label_2: 'Admin Pattern',
        intel_meta_val_2: 'Flexible Centralization',
        intel_b1_title: 'Geopolitical Depth',
        intel_b1_desc: 'Redefining ancient defensive "Arcs" into sovereign border governorates with comprehensive power.',
        intel_b1_tag1: 'Securing Corridors', intel_b1_tag2: 'Urban Expansion',
        intel_b2_title: 'Urban Centrality',
        intel_b2_desc: 'The evolution of historic "Memphis" and "Thebes" into Greater Cairo as a global hub.',
        intel_b2_tag1: 'New Capital', intel_b2_tag2: 'Digital Link',
        intel_b3_title: 'Functional Structure',
        intel_b3_desc: 'Transitioning from irrigation-based Nomes to integrated service governorates.',
        intel_b3_tag1: 'Decentralization', intel_b3_tag2: 'Growth Systems',
        codex_tag_main: 'Linguistic Complex',
        codex_tag_side: 'Bibliography',
        codex_title_main: 'Phonetic Etymology Atlas',
        codex_title_side: 'Academic Sources',
        etym_lang_ancient: 'Ancient', etym_lang_modern: 'Modern',
        etym_n1_old: "S'awt", etym_n1_new: 'Asyut',
        etym_n2_old: 'Swenet', etym_n2_new: 'Aswan',
        etym_n3_old: 'Pa-Ym', etym_n3_new: 'Fayyum',
        source_1_title: 'Dr. Selim Hassan Encyclopedia',
        source_1_desc: 'Administrative Organization History',
        source_2_title: 'Edfu Temple Records',
        source_2_desc: 'Official list of the 42 Nomes',
        t_num_1: '01',
        t_num_2: '02',
        t_num_3: '03',
        comp_main_title: 'Geo-Historical Comparison',
        hiero_eyebrow: '𓊹 Interactive Scriptorium',
        hiero_title: 'Hieroglyph Engine',
        hiero_subtitle: 'Witness the instant alchemy of language: Transform your thoughts into the sacred script of existence.',
        hiero_input_label: 'Input Terminal',
        hiero_output_label: 'Hieroglyphic Insight',
        hiero_placeholder: '𓂀 Your translation will emerge here...',
        hiero_ref_btn: '𓏛 Explore the Universal Alphabet Chart',
        hiero_breakdown: 'Analytical Character Breakdown',
        hiero_input_ph_en: 'Type English text... e.g. Egypt is beautiful',
        hiero_input_ph_hiero: 'Paste hieroglyphs here...',
        hiero_lang_en: 'English',
        hiero_lang_ar: 'Arabic',
        hiero_lang_de: 'German',
        hiero_lang_auto: 'Auto',
        hiero_lang_hiero: 'Hieroglyphs',
        copy: 'Copy',
        // NEW SECTION KEYS (ID 17 & 18)
        house_eyebrow: 'Architecture of Existence',
        house_title: 'Anatomy of the Ancient Egyptian House',
        house_desc: 'Explore the organic engineering of living in the Nomes, where mud and sun combined to create spaces for life and eternity.',
        part_roof: 'Roof (Sleeping)',
        part_hall: 'Central Hall',
        part_grain: 'Granaries',
        part_court: 'Open Court',
        house_intro_title: 'The Mud-Brick Dwelling',
        house_intro_desc: 'The ancient Egyptian home was a reflection of each region\'s environment. Using earth materials allowed houses to "breathe" and adapt to the valley\'s heat.',
        evo_eyebrow: 'Journey Through Time',
        evo_title: 'Evolution of the Contemporary "Home"',
        evo_ancient_title: 'Ancient Era: The Organic House',
        evo_ancient_desc: 'Complete connection to the earth. Dense village clusters, narrow shaded streets, and materials with zero carbon footprint.',
        evo_medieval_title: 'Middle Era: Mashrabiya & Privacy',
        evo_medieval_desc: 'The home becomes an internal world. Open roofs replaced by Windcatchers (Malqaf) and wooden latticework for climate control.',
        evo_modern_title: 'Digital Era: The Smart Dwelling',
        evo_modern_desc: 'Transformation from mere shelter to a node in a global network. 4G cities, advanced insulation, and constant connectivity.',
        zoom_scroll: 'Scroll down to break through time',
        part_roof_title: 'The Flat Roof',
        part_roof_desc: 'In the hot southern Nomes, the roof was the preferred place for sleeping and evening work, catching the cool breeze away from the inner rooms.',
        part_hall_title: 'The Grand Hall',
        part_hall_desc: 'The family gathering center, featuring a high ceiling supported by wooden columns and clerestory windows for light and natural ventilation.',
        part_grain_title: 'Conical Granaries',
        part_grain_desc: 'Food security begins at home. Circular silos for storing wheat and barley, reflecting the agricultural wealth of the region.',
        // SEASONAL RHYTHMS (ID 19)
        seasons_eyebrow: 'The Nile Cycle',
        seasons_title: 'Home Rhythm with Seasons',
        seasons_desc: 'The house was not just a static building, but a creature that changed its skin with the flood and drought of the Nile. Explore home transformations through the three seasons.',
        akhet_name: 'Akhet (Inundation)',
        akhet_dates: 'July — October',
        akhet_status: 'The house becomes a safe island amidst the waters. The family moves to the roof, and the house turns into a fortified storehouse for wheat and seeds awaiting the receding flood.',
        peret_name: 'Peret (Growth)',
        peret_dates: 'November — February',
        peret_status: 'Life springs into the fields. The house opens up to the outside, and courtyards play a vital role in processing crops and creating the ideal living environment.',
        shemu_name: 'Shemu (Harvest)',
        shemu_dates: 'March — June',
        shemu_status: 'Under the hot summer sun, the house acts as a natural cooler. Thick mud-bricks and windcatchers help keep the supplies cool and the residents comfortable.',
        season_status_title: 'House Status',
        akhet_tag: 'Safe',
        peret_tag: 'Fruitful',
        shemu_tag: 'Harvest',
        transitional_bg_text: '641<br>AD',
        transitional_tag: 'Islamic Era',
        transitional_years: '641 AD — 1805 AD',
        transitional_title: 'The Wilayat System',
        transitional_subtitle: 'Spiritual Centrality',
        transitional_desc: 'This period saw a shift towards Cairo as the heart of the Islamic world. The country was divided into provinces (Wilayat) under Governors, maintaining villages as core production units, while Islamic architecture redefined spatial identity.',
        transitional_stat_1_val: 'Cairo', transitional_stat_1_lbl: 'Caliphate Capital',
        transitional_stat_2_val: 'Provinces', transitional_stat_2_lbl: 'Administrative Units',
        transitional_stat_3_val: 'Waqf', transitional_stat_3_lbl: 'Social Solidarity',
        lang_evo_title: 'Language Evolution in Egypt',
        lang_evo_desc: 'Egypt has one of the longest continuous linguistic histories in the world, evolving over 4,000 years from sacred glyphs to a vibrant modern dialect.',
        evo_subtitle_intro: 'The language didn’t die — it changed form',
        stage_ancient_tag: 'Ancient Egyptian',
        stage_ancient_years: '3000 BCE — 400 CE',
        stage_ancient_title: 'From Symbol to Philosophy',
        stage_ancient_desc: 'Started as symbolic drawings (Hieroglyphs) expressing objects, then evolved into faster writing systems like Hieratic and Demotic for administration.',
        stage_coptic_tag: 'Coptic Language',
        stage_coptic_years: '2nd — 14th Century',
        stage_coptic_title: 'The Final Phonetic Stage',
        stage_coptic_desc: 'The last stage of Ancient Egyptian, utilizing the Greek alphabet plus 7 Demotic letters, documenting the language\'s vowels for the first time.',
        stage_arabic_tag: 'Arabic Entry',
        stage_arabic_years: 'After 640 CE',
        stage_arabic_title: 'The Great Turning Point',
        stage_arabic_desc: 'With the Arab conquest, Arabic entered as a competitor to Coptic. Arabic remained the language of state while Coptic was the people\'s tongue for centuries.',
        stage_modern_tag: 'Modern Egyptian',
        stage_modern_years: 'Today',
        stage_modern_title: 'The Hybrid Genius',
        stage_modern_desc: 'The Egyptian dialect is not just "Arabic"; it is a unique mix preserving Coptic structure, with Turkish and French vocabulary.',
        morph_title: 'Word Alchemy',
        morph_desc: 'Witness how Egyptian words transformed through time while keeping their essence.',
        morph_item_1_old: 'Pi-Ohm', morph_item_1_new: 'Fayyum',
        morph_item_2_old: 'Swenet', morph_item_2_new: 'Aswan',
        script_hiero_name: 'Hieroglyphs', script_hiero_usage: 'Monuments & Religion',
        script_hieratic_name: 'Hieratic', script_hieratic_usage: 'Administration & Records',
        script_demotic_name: 'Demotic', script_demotic_usage: 'Daily Communication',
        script_coptic_name: 'Coptic', script_coptic_usage: 'Phonetic Transition',
        script_arabic_name: 'Arabic', script_arabic_usage: 'Golden Hybrid Era',
        evo_1_tagline: 'Sacred Voice', evo_1_title: 'Hieroglyphs — The Sacred Start', evo_1_desc: 'Language of temples and royal inscriptions', evo_1_nature: 'Sacred and official script on monuments', evo_1_chars: 'Pictorial symbols and rich religious vocabulary', evo_1_fact: 'Symbols can represent a specific sound or an entire idea.',
        evo_2_tagline: 'Record Speed', evo_2_title: 'Hieratic — Administrative Script', evo_2_desc: 'The first step towards practical simplification', evo_2_nature: 'Simplified hieroglyphs for papyrus use', evo_2_chars: 'Cursive lines allowing for rapid writing', evo_2_fact: 'Called "Priestly script" as priests were its primary users.',
        evo_3_tagline: "People's Voice", evo_3_title: 'Demotic — Language of Life', evo_3_desc: 'The popular script that documented daily deals', evo_3_nature: 'Language of daily transactions and legal contracts', evo_3_chars: 'Highly simplified, distinct from pictorial origins', evo_3_fact: 'The Rosetta Stone was written in Greek, Hieroglyphs, and Demotic.',
        evo_4_tagline: 'Phonetic Soul', evo_4_title: 'Coptic — The Final Stage', evo_4_desc: 'Preserved the melodies of Egyptian in an alphabet', evo_4_nature: 'Language of Christian literature and philosophy', evo_4_chars: 'Greek alphabet with 7 letters from Demotic', evo_4_fact: 'Coptic helped Champollion decipher hieroglyphs.',
        evo_5_tagline: 'Continuous Identity', evo_5_title: 'Arabic — Modern Language', evo_5_desc: 'The golden fusion of identity and reach', evo_5_nature: 'Official and public language of modern Egypt', evo_5_chars: 'Egyptian dialect retains ancient grammatical structures', evo_5_fact: 'Egyptian Arabic is the most widely understood Arab dialect.',
        label_nature: 'Nature', label_chars: 'Characteristics', label_vocab: 'Key Vocabulary', label_fact: 'Fun Fact',
        archive_status: 'Active linguistic registry',
        evo_1_v1_h: '𓄤', evo_1_v1_t: 'nfr — Beautiful/Good',
        evo_1_v2_h: '𓇳', evo_1_v2_t: 'Ra — Sun/God Ra',
        evo_2_v1_h: '𓏝', evo_2_v1_t: 'Sš — To write/Scribe',
        evo_2_v2_h: '𓉐𓉻', evo_2_v2_t: 'Pr-Aa — Great House (Pharaoh)',
        evo_3_v1_h: '𓏶', evo_3_v1_t: 'Wn — To be/Existing',
        evo_3_v2_h: '𓈖', evo_3_v2_t: 'In — To/By',
        evo_4_v1_h: 'ⲛⲟⲩϥⲉ', evo_4_v1_t: 'Noufe — Good/Fine',
        evo_4_v2_h: 'ⲣⲏ', evo_4_v2_t: 'Re — Sun/Daylight',
        evo_5_v1_h: 'Aswan', evo_5_v1_t: 'Swenet ⟵ Ⲥⲟⲩⲁⲛ ⟵ Aswan',
        evo_5_v2_h: 'Fayyum', evo_5_v2_t: 'Pa-Ym ⟵ Ⲫⲓⲟⲙ ⟵ Fayyum',
        etym_h_meaning: 'Meaning', etym_h_colloquial: 'Egyptian Dialect', etym_h_origin: 'Ancient Egyptian', etym_h_notes: 'Notes',
        r1_c1: 'Outside', r1_c2: 'Barrah', r1_c3: 'Pr', r1_c4: 'Used almost exactly the same today',
        r2_c1: 'Food', r2_c2: 'Mumm', r2_c3: 'M-m', r2_c4: 'Exclusively used with toddlers when feeding',
        r3_c1: 'Cheerful', r3_c2: 'Mezaqtat', r3_c3: 'Zaqtat', r3_c4: 'Retains its exact meaning of energetic joy',
        r4_c1: 'Boasting', r4_c2: 'Fashkhara', r4_c3: 'Fashkhara', r4_c4: 'Common slang for excessive showing off',
        r5_c1: 'Lazy / Useless', r5_c2: 'Itwikkes', r5_c3: 'Ti-Okos', r5_c4: 'A folk curse roughly translating to "bury yourself"',
        r6_c1: 'Earring', r6_c2: 'Halaq', r6_c3: 'Halka', r6_c4: 'Direct translation for ear jewelry',
        r7_c1: 'Loud noise', r7_c2: 'Zeet', r7_c3: 'Zyt', r7_c4: 'Used to describe a loud, chaotic gathering',
        r8_c1: 'A little', r8_c2: 'Shwaya', r8_c3: 'Shwa', r8_c4: 'Extensively used to mean "a bit" or "slowly"',
        r9_c1: 'Water wave', r9_c2: 'Moga', r9_c3: 'Mo-Ga', r9_c4: 'Derived from Nile water current descriptions',
        r10_c1: 'To walk', r10_c2: 'Tata', r10_c3: 'Ti-ti', r10_c4: 'Used to encourage babies taking their first steps',
        r11_c1: 'To drink', r11_c2: 'Embo', r11_c3: 'Eb-mu', r11_c4: 'Contraction of "drinking water"',
        r12_c1: 'Finished', r12_c2: 'Bah', r12_c3: 'Peh', r12_c4: 'Signifies something is completely depleted',
        r13_c1: 'Pain / Wound', r13_c2: 'Wawa', r13_c3: 'Wa-wa', r13_c4: 'Baby talk for expressing injury or pain',
        r14_c1: 'Old / Frail', r14_c2: 'Mkahkh', r14_c3: 'Kah-Kah', r14_c4: 'Describes a frail elderly person',
        r15_c1: 'To strike', r15_c2: 'Batakh', r15_c3: 'Patekh', r15_c4: 'Means to hit causing a head wound',
        r16_c1: 'Butcher', r16_c2: 'Hataty', r16_c3: 'Hat-hari', r16_c4: 'Title historically associated with meat cutters',
        r17_c1: 'Cooked Beans', r17_c2: 'Besawer', r17_c3: 'Bisourou', r17_c4: 'A traditional Egyptian dish dating back to Pharaonic times',
        r18_c1: 'Bread', r18_c2: 'Betaw', r18_c3: 'Bati', r18_c4: 'Famous sun-baked bread from Upper Egypt',
    },
    de: {
        dir: 'ltr',
        nav_map: 'Karte',
        nav_transformation: 'Wandel',
        nav_legacy: 'Erbe',
        nav_eras: 'Epochen',
        nav_monuments: 'Zeitleiste',
        nav_translator: 'Übersetzer',
        era_ancient: 'Antike',
        era_modern: 'Moderne',
        search_placeholder: 'Suche...',
        units_label: 'Einheiten:',
        active_site_label: 'Aktiver Standort:',
        protocol_label: 'Protokoll:',
        ancient_protocol: 'Alt',
        modern_protocol: 'Neu',
        hero_summary: 'Historische Entwicklung der ägyptischen Verwaltungsgliederung',
        hero_title_html: 'Vom <em>Gau</em> zum Gouvernement',
        hero_title_text: 'Vom Gau zum Gouvernement',
        hero_intro: 'Eine erstklassige interaktive Reise durch 5000 Jahre ägyptischer Geschichte. Sehen Sie, wie sich die administrative Geographie über die Jahrhunderte verändert hat.',
        hero_btn_map: 'Karte erkunden',
        hero_btn_trans: 'Evolution lernen',
        hero_secure: 'Sicher',
        hero_center: 'Ägypten Atlas',
        logo_text: 'Ägypten Atlas',
        footer_connect: 'Entwickler kontaktieren',
        footer_sources: 'Quellen',
        footer_privacy: 'Datenschutz',
        footer_copy: '© 2026 Ägypten Digital Atlas — Entwickelt von Adham Eldeeb',
        layer_panel_title: 'Karte anpassen',
        layer_era_title: 'Administrative Ära',
        layer_ancient: 'Altes Ägypten (42 Gaue)',
        layer_modern: 'Modernes Ägypten (27 Gouv.)',
        layer_data_title: 'Zusätzliche Daten',
        layer_sites: 'Wichtige Erbestätten',
        layer_routes: 'Antike Handelswege',
        layer_labels: 'Labels anzeigen',
        layer_theme_title: 'Kartenthema',
        layer_theme_parchment: 'Historisch',
        layer_theme_satellite: 'Satellit',
        layer_theme_minimal: 'Minimal',
        layer_opacity_title: 'Grenz-Deckkraft',
        welcome_title: 'Willkommen zum Ägyptischen Historischen Atlas',
        welcome_desc: 'Entdecken Sie, wie sich die ägyptischen Gouvernements und Regionen im Laufe der Jahrhunderte entwickelt haben.',
        welcome_badge: 'GALA Protokoll v2.5',
        protocol_label: 'Systemhandbuch',
        btn_start: 'Reise beginnen',
        detail_overview: 'Übersicht',
        detail_capital: 'Hauptstadt',
        detail_population: 'Demografie',
        detail_status: 'Verwaltungsstatus',
        detail_ruler: 'Herrscher/Patron',
        detail_period: 'Zeitraum',
        detail_monuments: 'Kulturerbe',
        detail_history_title: 'Historischer Bericht',
        detail_timeline_title: 'Wichtige Ereignisse',
        panel_capital: 'Hauptstadt/Zentrum',
        panel_significance: 'Bedeutung',
        panel_sites: 'Wichtige Stätten',
        panel_record: 'Historische Aufzeichnung',
        panel_events: 'Wichtige Ereignisse',
        panel_artifacts: 'Artefakt-Bereich',
        panel_classification: 'Regionen-Klassifizierung',
        panel_symbol: 'Pharaonischer Name',
        panel_economy: 'Wirtschaftliche Basis',
        panel_deity: 'Zugehörige Gottheit',
        panel_nile: 'Nil-Beziehung',
        panel_education: 'Bildungsreferenzen',
        panel_famous_figures: 'Berühmte Persönlichkeiten',
        panel_alt_names: 'Alternative Namen',
        panel_related: 'Verknüpfte Regionen/Namen',
        comparison_title: 'Strategischer Kontrastanalysator',
        vs: 'VS',
        winner_label: 'Einflussreichste',
        analysis_verdict: 'Abschließende Analyse',
        close: 'Schließen',
        credits: 'Entwickelt von Adham Eldeeb',
        legacy_title: 'Erbe definiert die Gegenwart neu',
        stat_years: 'Jahre admin. Stabilität',
        stat_regions: 'Historische Gaus Ägyptens',
        pillars_title: 'Säulen historischer Regionen',
        geo_nile: '🏞 Nil-Tal',
        geo_delta: '🌾 Delta',
        geo_desert: '🏜 Wüste',
        geo_coastal: '🌊 Küste',
        geo_heritage: '⭐ Reiches Erbe',
        tooltip_zoom_in: 'Heranzoomen',
        tooltip_zoom_out: 'Herauszoomen',
        tooltip_layers: 'Ebenen-Einstellungen',
        tooltip_compare: 'Vergleich starten',
        tooltip_help: 'Hilfe anfordern',
        journey_eyebrow: 'Geoadministrative Transformationen',
        journey_title: 'Schnittstelle der Landsysteme',
        journey_desc: 'Drei Jahrtausende administrativer Genialität, die den Übergang Ägyptens von der organischen Formation des Tals zur modernen digitalen Republik verkörpern.',
        ancient_bg_text: '3000<br>v. Chr.',
        ancient_tag: 'Pharaonische Ära',
        ancient_years: '3000 v. Chr. — 30 v. Chr.',
        ancient_title: 'Das Gau-System',
        ancient_subtitle: 'Organische Teilung des Nils',
        ancient_desc: 'Der Gau war der Grundbaustein für Leben und Organisation. Gaue entstanden als kleine landwirtschaftliche Königreiche und wurden dann unter dem Pharao vereinigt.',
        ancient_stat_1_val: '42', ancient_stat_1_lbl: 'Unabhängige Gaue',
        ancient_stat_2_val: 'Memphis', ancient_stat_2_lbl: 'Erste Hauptstadt',
        ancient_stat_3_val: 'Maat', ancient_stat_3_lbl: 'Gesetz der Ordnung',

        modern_bg_text: '2026<br>n. Chr.',
        modern_tag: 'Neue Republik',
        modern_years: '1952 n. Chr. — 2026 n. Chr.',
        modern_title: 'Digitale Governance',
        modern_subtitle: 'Zukunft planen',
        modern_desc: 'Ein radikaler Aufbruch aus dem engen Niltal hin zu einer umfassenden nationalen Planung. Der Staat verabschiedete neue administrative Grenzen basierend auf Smart Cities.',
        modern_stat_1_val: '27', modern_stat_1_lbl: 'Moderne Gouvernements',
        modern_stat_2_val: 'Admin', modern_stat_2_lbl: 'Smart-Hauptstadt',
        modern_stat_3_val: 'Digital', modern_stat_3_lbl: 'Entscheidungszentrum',
        compass_n: 'N', compass_e: 'O', compass_s: 'S', compass_w: 'W',
        footer_nav_title: 'Zentrale Navigation',
        footer_link_1: '1. Interaktive Karte',
        footer_link_2: '2. Transformationsmodelle',
        footer_link_3: '3. Ägyptisches Erbe',
        footer_link_4: '4. Gau-Säulen',
        footer_timeline_title: 'Zeitplan',
        footer_era_1: 'v. Chr. Altes Ägypten',
        footer_era_2: 'n.Chr. Mittelalter',
        footer_era_3: '2026 Moderne Ära',
        footer_doc_title: 'Digitale Dokumentation',
        footer_doc_1: '◎ Forschungsmethodik',
        footer_doc_2: '◎ Hieroglyphen-Handbuch',
        footer_doc_3: '◎ Änderungsprotokoll',
        footer_refs_title: 'Zertifizierte Quellen',
        ref_1_auth: 'Gamal Hamdan',
        ref_1_work: 'Charakter Ägyptens — Studie zum Genie des Ortes',
        ref_2_auth: 'Selim Hassan',
        ref_2_work: 'Enzyklopädie des alten Ägyptens (Band 1)',
        footer_vision_title: 'Historische Vision',
        footer_vision_proclamation: 'Ägypten ist nicht bloß Geographie; es ist verkörperte Geschichte in den Zügen des Landes und dem Genie des Nils – eine ewige Reise vom Stein zur Seele.',
        footer_vision_seal: 'Ewiges Register',
        footer_clock_label: 'Aktuelle Zeit',
        footer_research_label: 'Historische Dokumentation',
        footer_research_name: 'Gaue des Alten Ägyptens',
        footer_dev_tag: 'Hauptentwickler',
        footer_dev_name: 'Adham Eldeeb',
        footer_dev_desc: 'UX-Designer & Ingenieur für technische Lösungen, spezialisiert auf die Digitalisierung des Kulturerbes.',
        footer_dev_btn: 'Profil besuchen',
        legacy_bg: 'Admin-Erbe',
        legacy_bg_1: 'Genie des Ortes',
        legacy_bg_2: 'Wurzeln der Herrschaft',
        legacy_eyebrow: 'Nachhaltige Wirkung',
        legacy_text: 'Das ägyptische Verwaltungssystem war nicht nur Linien auf einer Karte, sondern eine vitale Organisation, die die Heiligkeit des Nils mit menschlichen Bedürfnissen verband.',
        blueprint_label: 'S\'put-System',
        blueprint_title: 'Souveränität & Bewässerung',
        blueprint_desc: 'Das erste Verwaltungssystem der Geschichte, das die Ressourcenverteilung mit der Nilflut verband und so die Stabilität des Staates über Jahrtausende etablierte.',
        pillars_bg: 'Säulen der Zivilisation',
        pillars_bg_1: 'Souveränes Register',
        pillars_bg_2: 'Nil-Gaue',
        pillars_eyebrow: 'Register der Souveränität',
        pillar_1_tag: 'Gau 4', pillar_1_name: 'Theben', pillar_1_desc: 'Hauptstadt des Reiches und das heiligste religiöse Zentrum in der altägyptischen Geschichte.', pillar_1_era: 'Neues Reich', pillar_1_loc: 'Luxor',
        pillar_2_tag: 'Gau 1', pillar_2_name: 'Memphis', pillar_2_desc: 'Erste Hauptstadt des vereinigten Ägyptens, Symbol für Einheit und zentrale Souveränität.', pillar_2_era: 'Altes Reich', pillar_2_loc: 'Gizeh',
        pillar_3_tag: 'Gau 2', pillar_3_name: 'Edfu', pillar_3_desc: 'Hochburg der Horus-Verehrung und Wächter des historischen südlichen Tores Ägyptens.', pillar_3_era: 'Über die Äras', pillar_3_loc: 'Assuan',
        pillar_4_tag: 'Gau 5', pillar_4_name: 'Sais', pillar_4_desc: 'Zentrum für Weisheit und Diplomatie im Herzen des Deltas, Sitz der 26. Dynastie.', pillar_4_era: 'Spätzeit', pillar_4_loc: 'Gharbia',
        pillar_5_tag: 'Gau 11', pillar_5_name: 'Tell-Muqdam', pillar_5_desc: 'Die Stadt des Löwen und militärisches Kraftzentrum im östlichen Delta.', pillar_5_era: 'Zwischenzeit', pillar_5_loc: 'Dakahlia',
        pillar_6_tag: 'Gau 8', pillar_6_name: 'Abydos', pillar_6_desc: 'Die heilige Stadt und Zentrum der Osiris-Verehrung, Verbindung zwischen Erde und Jenseits.', pillar_6_era: 'Frühdynastisch', pillar_6_loc: 'Sohag',
        feature_1_title: 'Suchen:', feature_1_desc: 'Verwenden Sie die Suchleiste, um eine Stadt oder ein Gouvernement zu finden.',
        feature_2_title: 'Zeitreise:', feature_2_desc: 'Verwenden Sie die Ära-Schaltflächen oder den Schieberegler.',
        feature_3_title: 'Erkunden:', feature_3_desc: 'Klicken Sie auf eine Region, um historische Details anzuzeigen.',
        feature_4_title: 'Vergleichen:', feature_4_desc: 'Aktivieren Sie den "Vergleichsmodus", um zwei Regionen nebeneinander zu vergleichen.',
        here_bubble: '!Hier erkunden',
        bot_help: 'Hilfe?',
        highlight_ancient: 'Alte Hauptstadt',
        highlight_modern: 'Gouvernementshauptstadt',
        density_ancient: 'Mittel (Kern-Gau)',
        area_unit: 'km²',
        coord_n: 'N',
        coord_e: 'O',
        bubble_capital: 'Hauptstadt:',
        bubble_symbol: 'Symbol:',
        bubble_ruler: 'Herrscher:',
        empty_title: 'Regionsdaten werden vorbereitet',
        empty_sub: 'Informationen werden in Kürze hinzugefügt',
        search_ancient: 'Suche nach einem Gau...',
        search_modern: 'Suche nach einem Gouvernement...',
        locale: 'de-DE',
        footer_version: ' — Ägypten Kartensystem v2.0',
        comp_on: 'Vergleichsmodus',
        comp_off: 'Modus verlassen',
        layer_sites_on: 'Kulturerbestätten aktiviert.',
        layer_sites_off: 'Kulturerbestätten ausgeblendet.',
        layer_routes_on: 'Handelsrouten aktiviert.',
        layer_routes_off: 'Handelsrouten ausgeblendet.',
        comp_select: 'Zwei Regionen zum Vergleich wählen',
        comp_active: 'Vergleichsmodus Aktiv',
        comp_pick_first: 'Bitte erste Region auf Karte wählen',
        comp_pick_first_hud: 'Erste Region wählen...',
        comp_nome: 'Gau',
        comp_gov: 'Gouvernement',
        comp_area_label: 'Dokumentierte Fläche',
        comp_heritage_label: 'Dichte der Kulturerbestätten',
        comp_site_unit: 'Stätten',
        comp_archive_a: 'Archiv: Region A',
        comp_archive_b: 'Archiv: Region B',
        comp_verdict_larger: 'geografische Überlegenheit',
        comp_verdict_heritage: 'bedeutenden archäologischen Reichtum',
        comp_verdict_base: 'Die Analyse zeigt, dass <strong>{0}</strong> eine {1} aufweist, während <strong>{2}</strong> durch einen {3} besticht.',
        comp_end_session: 'Sitzung beenden',
        comp_pick_first_sub: 'Bitte wählen Sie die erste Region',
        comp_pick_second: 'Wählen Sie die zweite Region',
        comp_pick_second_sub: 'Wählen Sie die zweite Region auf der Karte',
        comp_selected: 'Gewählt: ',
        comp_success: 'Vergleich erfolgreich ✓',
        empty_title_default: 'Wählen Sie eine Region zur Erkundung',
        empty_sub_default: 'Klicken Sie auf ein Gouvernement',
        wiki_prefix: 'https://de.wikipedia.org/wiki/',
        ruler_ancient: 'Nomarch',
        ruler_modern: 'Gouverneur',
        status_ancient: 'Kern-Gau',
        status_modern: 'Verwaltungszentrum',
        era_ancient_badge: 'Altes Ägypten',
        era_modern_badge: 'Moderne',
        type_ancient: 'Gau',
        type_modern: 'Gouvernement',
        site_title: 'Von Gauen zu Gouvernements — Ägyptens Evolution',
        lang_name: 'DE',
        quote_eyebrow: 'IN IHREN EIGENEN WORTEN',
        quote_main: 'Dreitausend Jahre lang <em>meißelten sie die Ewigkeit</em> in Stein. Bauten Tempel, die die <em>Sterne</em> erreichten. Gaben der Welt die erste <span>Schrift, Medizin und Wunder</span>.',
        quote_citation: 'DAS ÄGYPTISCHE TOTENBUCH, ~1550 v. Chr.',
        trans_sec_eyebrow: 'Zeitliche Entwicklung',
        trans_sec_title: 'Wandel der ägyptischen Gouvernements',
        trans_bridge_intro: 'Ein Vergleich der Verwaltungsgliederung des <span class="em-text">pharaonischen Ägyptens</span> mit dem heutigen Stand erfordert die Rückkehr zum „Gau"-System mit <span class="em-text">42 Gauen</span> und den Vergleich mit <span class="em-text">27 modernen Gouvernements</span>.',
        trans_ancient_label: 'Das antike System',
        trans_ancient_unit: 'Gaue (S\'put)',
        trans_modern_label: 'Das moderne System',
        trans_modern_unit: 'Souveräne Gouvernements',
        trans_models_title: 'Geografische Transformationsmodelle',
        ledger_upper_title: 'Oberägypten (Said)',
        ledger_lower_title: 'Unterägypten (Delta)',
        l_upper_n1_old: 'Ta-Seti', l_upper_n1_new: 'Assuan',
        l_upper_n2_old: 'Waset', l_upper_n2_new: 'Luxor',
        l_upper_n3_old: 'Thinis', l_upper_n3_new: 'Sohag',
        l_upper_n4_old: 'Atef-Chent', l_upper_n4_new: 'Asyut',
        l_lower_n1_old: 'Ineb-Hedj', l_lower_n1_new: 'Gizeh',
        l_lower_n2_old: 'Neit-Res', l_lower_n2_new: 'Gharbia',
        l_lower_n3_old: 'Wa-em-Habu', l_lower_n3_new: 'Dakahlia',
        l_lower_n4_old: 'Im-Chent', l_lower_n4_new: 'Sharqia',
        intel_meta_label_1: 'Zeitliche Forschungspräzision',
        intel_meta_val_1: '5000 Jahre',
        intel_meta_label_2: 'Verwaltungsmuster',
        intel_meta_val_2: 'Flexible Zentralisierung',
        intel_b1_title: 'Geopolitische Tiefe',
        intel_b1_desc: 'Neudefinition antiker "Bögen" in souveräne Grenz-Gouvernements.',
        intel_b1_tag1: 'Korridorsicherung', intel_b1_tag2: 'Architektur-Expansion',
        intel_b2_title: 'Urbane Zentralität',
        intel_b2_desc: 'Die Entwicklung von "Memphis" und "Theben" zum Großraum Kairo.',
        intel_b2_tag1: 'Verwaltungshauptstadt', intel_b2_tag2: 'Digitale Vernetzung',
        intel_b3_title: 'Funktionale Strukturierung',
        intel_b3_desc: 'Übergang vom bewässerungsbasierten Gau-System zu integrierten Gouvernements.',
        intel_b3_tag1: 'Dezentralisierung', intel_b3_tag2: 'Entwicklungssysteme',
        codex_tag_main: 'Sprachkomplex',
        codex_tag_side: 'Bibliografie',
        codex_title_main: 'Phonetischer Etymologie-Atlas',
        codex_title_side: 'Akademische Quellen',
        etym_lang_ancient: 'Antik', etym_lang_modern: 'Modern',
        etym_n1_old: "S'awt", etym_n1_new: 'Assiut',
        etym_n2_old: 'Swenet', etym_n2_new: 'Assuan',
        etym_n3_old: 'Pa-Ym', etym_n3_new: 'Fayyum',
        source_1_title: 'Dr. Selim Hassan Enzyklopädie',
        source_1_desc: 'Verwaltungsorganisations-Historie',
        bce: 'v. Chr.',
        ce: 'n. Chr.',
        t_num_1: '01',
        t_num_2: '02',
        t_num_3: '03',
        empty_title_default: 'Wählen Sie eine Region zur Erkundung',
        empty_sub_default: 'Klicken Sie auf ein Gouvernement auf der Karte',
        comp_main_title: 'Geo-Historischer Vergleich',
        hiero_eyebrow: '𓊹 Interaktives Skriptorium',
        hiero_title: 'Hieroglyphen-Engine',
        hiero_subtitle: 'Erleben Sie die sofortige Alchemie der Sprache: Verwandeln Sie Ihre Gedanken in die heilige Schrift des Daseins.',
        hiero_input_label: 'Eingabeterminal',
        hiero_output_label: 'Hieroglyphische Einsicht',
        hiero_placeholder: '𓂀 Ihre Übersetzung wird hier erscheinen...',
        hiero_ref_btn: '𓏛 Entdecken Sie die universelle Alphabet-Tabelle',
        hiero_breakdown: 'Strukturelle Symbolanalyse',
        hiero_input_ph_en: 'Englischen Text eingeben... z.B. Egypt is beautiful',
        hiero_input_ph_hiero: 'Hieroglyphen hier einfügen...',
        hiero_lang_en: 'Englisch',
        hiero_lang_ar: 'Arabisch',
        hiero_lang_de: 'Deutsch',
        hiero_lang_auto: 'Auto',
        hiero_lang_hiero: 'Hieroglyphen',
        copy: 'Kopieren',
        // NEW SECTION KEYS (ID 17 & 18)
        house_eyebrow: 'Architektur der Existenz',
        house_title: 'Anatomie des altägyptischen Hauses',
        house_desc: 'Erkunden Sie die organische Technik des Wohnens in den Gauen, wo Schlamm und Sonne Räume für das Leben und die Ewigkeit schufen.',
        part_roof: 'Dach (Schlafen)',
        part_hall: 'Zentralhalle',
        part_grain: 'Kornspeicher',
        part_court: 'Offener Hof',
        house_intro_title: 'Das Lehmziegelhaus',
        house_intro_desc: 'Das altägyptische Haus war ein Spiegelbild der Umgebung der jeweiligen Region. Materialien aus der Erde ließen die Häuser „atmen".',
        evo_eyebrow: 'Reise durch die Zeit',
        evo_title: 'Evolution des zeitgenössischen „Hauses"',
        evo_ancient_title: 'Antike: Das organische Haus',
        evo_ancient_desc: 'Vollständige Verbindung zur Erde. Dichte Dorfcluster, enge schattige Gassen und Materialien ohne CO2-Fußabdruck.',
        evo_medieval_title: 'Mittelalter: Mashrabiya & Privatsphäre',
        evo_medieval_desc: 'Das Haus wird zu einer inneren Welt. Offene Dächer wurden durch Windfänger (Malqaf) und Holzgitter zur Klimakontrolle ersetzt.',
        evo_modern_title: 'Digitales Zeitalter: Das Smart Home',
        evo_modern_desc: 'Transformation vom bloßen Unterschlupf zu einem Knotenpunkt in einem globalen Netzwerk. Smart Cities und konstante Konnektivität.',
        zoom_scroll: 'Scrollen Sie nach unten, um die Zeit zu durchbrechen',
        part_roof_title: 'Das Flachdach',
        part_roof_desc: 'In den heißen südlichen Gauen war das Dach der bevorzugte Ort zum Schlafen und für die Abendarbeit, um die kühle Brise fernab der Innenräume einzufangen.',
        part_hall_title: 'Die Große Halle',
        part_hall_desc: 'Das Zentrum der Familie, mit einer hohen Decke, die von Holzsäulen getragen wird, und Obergadenfenstern für Licht und Belüftung.',
        part_grain_title: 'Konische Kornspeicher',
        part_grain_desc: 'Ernährungssicherheit beginnt zu Hause. Rundsilos zur Lagerung von Weizen und Gerste, die den landwirtschaftlichen Reichtum widerspiegeln.',
        // SEASONAL RHYTHMS (ID 19)
        seasons_eyebrow: 'Der Nil-Zyklus',
        seasons_title: 'Hausrhythmus mit den Jahreszeiten',
        seasons_desc: 'Das Haus war nicht nur ein statisches Gebäude, sondern ein Lebewesen, das mit der Flut und Dürre des Nils seine Haut veränderte. Entdecken Sie die Transformationen über drei Jahreszeiten.',
        akhet_name: 'Achet (Überschwemmung)',
        akhet_dates: 'Juli — Oktober',
        akhet_status: 'Das Haus wird zu einer sicheren Insel inmitten der Wasser. Die Familie zieht auf das Dach, und das Haus verwandelt sich in ein befestigtes Lagerhaus für Weizen.',
        peret_name: 'Peret (Wachstum)',
        peret_dates: 'November — Februar',
        peret_status: 'Das Leben erwacht in den Feldern. Das Haus öffnet sich nach außen, und die Höfe spielen eine entscheidende Rolle bei der Verarbeitung der Ernte.',
        shemu_name: 'Schemu (Ernte)',
        shemu_dates: 'März — Juni',
        shemu_status: 'Unter der heißen Sommersonne fungiert das Haus als natürlicher Kühler. Dicke Lehmziegel und Windfänger halten die Vorräte kühl und die Bewohner komfortabel.',
        season_status_title: 'Zustand des Hauses',
        akhet_tag: 'Sicher',
        peret_tag: 'Fruchtbar',
        shemu_tag: 'Ernte',
        transitional_bg_text: '641<br>n.Chr.',
        transitional_tag: 'Islamische Ära',
        transitional_years: '641 n.Chr. — 1805 n.Chr.',
        transitional_title: 'Das Wilayat-System',
        transitional_subtitle: 'Spirituelle Zentralität',
        transitional_desc: 'In dieser Zeit entwickelte sich Kairo zum Herzen der islamischen Welt. Das Land wurde unter Gouverneuren in Provinzen (Wilayat) unterteilt, während Dörfer als Kernproduktionseinheiten erhalten blieben und islamische Architektur die räumliche Identität neu definierte.',
        transitional_stat_1_val: 'Kairo', transitional_stat_1_lbl: 'Hauptstadt des Kalifats',
        transitional_stat_2_val: 'Provinzen', transitional_stat_2_lbl: 'Verwaltungseinheiten',
        transitional_stat_3_val: 'Waqf', transitional_stat_3_lbl: 'Soziale Solidarität',
    }
};

window.cycleLanguage = function () {
    const langs = Object.keys(translations);
    let idx = langs.indexOf(currentLang);
    let nextIdx = (idx + 1) % langs.length;
    setLanguage(langs[nextIdx]);
};

window.setLanguage = function (lang) {
    currentLang = lang;
    const t = translations[lang];

    // Update HTML attributes
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;

    // Update Language Toggle
    const langLabel = document.getElementById('current-lang-label');
    if (langLabel) langLabel.innerText = t.lang_name;

    // Redundant legacy buttons (safety)
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('onclick')?.includes(`'${lang}'`));
    });

    // Translate Static UI
    document.title = t.site_title;

    // Nav Links
    document.querySelectorAll('.t-nav-map').forEach(el => el.innerText = t.nav_map);
    document.querySelectorAll('.t-nav-transformation').forEach(el => el.innerText = t.nav_transformation);
    document.querySelectorAll('.t-nav-legacy').forEach(el => el.innerText = t.nav_legacy);
    document.querySelectorAll('.t-nav-eras').forEach(el => el.innerText = t.nav_eras);
    document.querySelectorAll('.t-nav-linguistic').forEach(el => el.innerText = t.nav_linguistic);
    document.querySelectorAll('.t-nav-monuments').forEach(el => el.innerText = t.nav_monuments);
    document.querySelectorAll('.t-nav-translator').forEach(el => el.innerText = t.nav_translator);

    // Eras Switcher
    document.querySelectorAll('.era-btn[data-pos="0"]').forEach(el => el.innerText = t.era_ancient);
    document.querySelectorAll('.era-btn[data-pos="1"]').forEach(el => el.innerText = t.era_modern);

    // Sidebar Era Steps
    document.querySelectorAll('.era-step[data-era="ancient"] span').forEach(el => el.innerText = t.era_ancient);
    document.querySelectorAll('.era-step[data-era="modern"] span').forEach(el => el.innerText = t.era_modern);

    // Search Placeholder
    const searchInput = document.getElementById('hud-search-input');
    if (searchInput) searchInput.placeholder = t.search_placeholder;

    // Bottom HUD Labels
    const hudLabels = document.querySelectorAll('.hud-data-strip .d-label');
    if (hudLabels.length >= 3) {
        hudLabels[0].innerText = t.units_label;
        hudLabels[1].innerText = t.active_site_label;
        hudLabels[2].innerText = t.protocol_label;
    }

    // Protocol Value
    const modeLabel = document.getElementById('hud-mode-label');
    if (modeLabel) {
        const modeKeys = ['ancient_protocol', 'modern_protocol'];
        modeLabel.innerText = t[modeKeys[window.currentMode || 0]];
    }

    // Hero Elements
    document.querySelectorAll('.t-hero-summary').forEach(el => el.innerText = t.hero_summary);
    document.querySelectorAll('.t-hero-intro').forEach(el => el.innerText = t.hero_intro);
    document.querySelectorAll('.t-hero-btn-map').forEach(el => el.innerText = t.hero_btn_map);
    document.querySelectorAll('.t-hero-btn-trans').forEach(el => el.innerText = t.hero_btn_trans);
    const mainTitle = document.getElementById('main-title');
    if (mainTitle) {
        mainTitle.innerHTML = t.hero_title_html;
        mainTitle.setAttribute('data-text', t.hero_title_text);
    }

    // Logo & Footer
    document.querySelectorAll('.t-logo-text a').forEach(el => el.innerText = t.logo_text);
    document.querySelectorAll('.t-hero-secure').forEach(el => el.innerText = t.hero_secure);
    document.querySelectorAll('.t-hero-center').forEach(el => el.innerText = t.hero_center);
    document.querySelectorAll('.t-footer-connect').forEach(el => el.innerText = t.footer_connect);
    document.querySelectorAll('.t-footer-sources').forEach(el => el.innerText = t.footer_sources);
    document.querySelectorAll('.t-footer-privacy').forEach(el => el.innerText = t.footer_privacy);
    document.querySelectorAll('.t-footer-copy').forEach(el => el.innerText = t.footer_copy);
    document.querySelectorAll('.t-footer-nav-title').forEach(el => el.innerText = t.footer_nav_title);
    document.querySelectorAll('.t-footer-link-1').forEach(el => el.innerText = t.footer_link_1);
    document.querySelectorAll('.t-footer-link-2').forEach(el => el.innerText = t.footer_link_2);
    document.querySelectorAll('.t-footer-link-3').forEach(el => el.innerText = t.footer_link_3);
    document.querySelectorAll('.t-footer-link-4').forEach(el => el.innerText = t.footer_link_4);
    document.querySelectorAll('.t-footer-vision-title').forEach(el => el.innerText = t.footer_vision_title);
    document.querySelectorAll('.t-footer-vision-proclamation').forEach(el => el.innerText = t.footer_vision_proclamation);
    document.querySelectorAll('.t-footer-vision-seal').forEach(el => el.innerText = t.footer_vision_seal);
    document.querySelectorAll('.t-footer-clock-label').forEach(el => el.innerText = t.footer_clock_label);
    document.querySelectorAll('.t-footer-research-label').forEach(el => el.innerText = t.footer_research_label);
    document.querySelectorAll('.t-footer-research-name').forEach(el => el.innerText = t.footer_research_name);
    document.querySelectorAll('.t-footer-dev-tag').forEach(el => el.innerText = t.footer_dev_tag);
    document.querySelectorAll('.t-footer-dev-name').forEach(el => el.innerText = t.footer_dev_name);
    document.querySelectorAll('.t-footer-dev-desc').forEach(el => el.innerText = t.footer_dev_desc);
    document.querySelectorAll('.t-footer-dev-btn').forEach(el => el.innerText = t.footer_dev_btn);

    // Quote Block Updates
    document.querySelectorAll('.t-quote-eyebrow').forEach(el => el.innerHTML = t.quote_eyebrow);
    document.querySelectorAll('.t-quote-main').forEach(el => el.innerHTML = t.quote_main);
    document.querySelectorAll('.t-quote-citation').forEach(el => el.innerHTML = t.quote_citation);

    // Layer Panel
    document.querySelectorAll('.t-layer-panel-title').forEach(el => el.innerText = t.layer_panel_title);
    document.querySelectorAll('.t-layer-era-title').forEach(el => el.innerText = t.layer_era_title);
    document.querySelectorAll('.t-layer-ancient').forEach(el => el.innerText = t.layer_ancient);
    document.querySelectorAll('.t-layer-transitional').forEach(el => el.innerText = t.layer_transitional);
    document.querySelectorAll('.t-layer-modern').forEach(el => el.innerText = t.layer_modern);
    document.querySelectorAll('.t-layer-data-title').forEach(el => el.innerText = t.layer_data_title);
    document.querySelectorAll('.t-layer-sites').forEach(el => el.innerText = t.layer_sites);
    document.querySelectorAll('.t-layer-routes').forEach(el => el.innerText = t.layer_routes);
    document.querySelectorAll('.t-layer-labels').forEach(el => el.innerText = t.layer_labels);
    document.querySelectorAll('.t-layer-theme-title').forEach(el => el.innerText = t.layer_theme_title);
    document.querySelectorAll('.t-layer-theme-parchment').forEach(el => el.innerText = t.layer_theme_parchment);
    document.querySelectorAll('.t-layer-theme-satellite').forEach(el => el.innerText = t.layer_theme_satellite);
    document.querySelectorAll('.t-layer-theme-minimal').forEach(el => el.innerText = t.layer_theme_minimal);
    document.querySelectorAll('.t-layer-opacity-title').forEach(el => el.innerText = t.layer_opacity_title);

    // Transformation Section
    document.querySelectorAll('.t-trans-sec-eyebrow').forEach(el => el.innerText = t.trans_sec_eyebrow);
    document.querySelectorAll('.t-trans-sec-title').forEach(el => el.innerText = t.trans_sec_title);
    document.querySelectorAll('.t-trans-bridge-intro').forEach(el => el.innerHTML = t.trans_bridge_intro);
    document.querySelectorAll('.t-trans-ancient-label').forEach(el => el.innerText = t.trans_ancient_label);
    document.querySelectorAll('.t-trans-ancient-unit').forEach(el => el.innerText = t.trans_ancient_unit);
    document.querySelectorAll('.t-trans-modern-label').forEach(el => el.innerText = t.trans_modern_label);
    document.querySelectorAll('.t-trans-modern-unit').forEach(el => el.innerText = t.trans_modern_unit);
    document.querySelectorAll('.t-trans-models-title').forEach(el => el.innerText = t.trans_models_title);
    document.querySelectorAll('.t-comp-on').forEach(el => el.innerText = t.comp_on);

    // Detailed t_num translation
    for (let i = 1; i <= 3; i++) {
        const el = document.getElementById(`t_num_${i}`);
        if (el) el.innerText = t[`t_num_${i}`];
    }

    // Regional Ledgers
    document.querySelectorAll('.t-ledger-upper-title').forEach(el => el.innerText = t.ledger_upper_title);
    document.querySelectorAll('.t-ledger-lower-title').forEach(el => el.innerText = t.ledger_lower_title);
    document.querySelectorAll('.t-l-upper-n1-old').forEach(el => el.innerText = t.l_upper_n1_old);
    document.querySelectorAll('.t-l-upper-n1-new').forEach(el => el.innerText = t.l_upper_n1_new);
    document.querySelectorAll('.t-l-upper-n2-old').forEach(el => el.innerText = t.l_upper_n2_old);
    document.querySelectorAll('.t-l-upper-n2-new').forEach(el => el.innerText = t.l_upper_n2_new);
    document.querySelectorAll('.t-l-upper-n3-old').forEach(el => el.innerText = t.l_upper_n3_old);
    document.querySelectorAll('.t-l-upper-n3-new').forEach(el => el.innerText = t.l_upper_n3_new);
    document.querySelectorAll('.t-l-upper-n4-old').forEach(el => el.innerText = t.l_upper_n4_old);
    document.querySelectorAll('.t-l-upper-n4-new').forEach(el => el.innerText = t.l_upper_n4_new);
    document.querySelectorAll('.t-l-lower-n1-old').forEach(el => el.innerText = t.l_lower_n1_old);
    document.querySelectorAll('.t-l-lower-n1-new').forEach(el => el.innerText = t.l_lower_n1_new);
    document.querySelectorAll('.t-l-lower-n2-old').forEach(el => el.innerText = t.l_lower_n2_old);
    document.querySelectorAll('.t-l-lower-n2-new').forEach(el => el.innerText = t.l_lower_n2_new);
    document.querySelectorAll('.t-l-lower-n3-old').forEach(el => el.innerText = t.l_lower_n3_old);
    document.querySelectorAll('.t-l-lower-n3-new').forEach(el => el.innerText = t.l_lower_n3_new);
    document.querySelectorAll('.t-l-lower-n4-old').forEach(el => el.innerText = t.l_lower_n4_old);
    document.querySelectorAll('.t-l-lower-n4-new').forEach(el => el.innerText = t.l_lower_n4_new);

    // Intel Tableau
    document.querySelectorAll('.t-intel-meta-label-1').forEach(el => el.innerText = t.intel_meta_label_1);
    document.querySelectorAll('.t-intel-meta-val-1').forEach(el => el.innerText = t.intel_meta_val_1);
    document.querySelectorAll('.t-intel-meta-label-2').forEach(el => el.innerText = t.intel_meta_label_2);
    document.querySelectorAll('.t-intel-meta-val-2').forEach(el => el.innerText = t.intel_meta_val_2);
    document.querySelectorAll('.t-intel-b1-title').forEach(el => el.innerText = t.intel_b1_title);
    document.querySelectorAll('.t-intel-b1-desc').forEach(el => el.innerText = t.intel_b1_desc);
    document.querySelectorAll('.t-intel-b1-tag1').forEach(el => el.innerText = t.intel_b1_tag1);
    document.querySelectorAll('.t-intel-b1-tag2').forEach(el => el.innerText = t.intel_b1_tag2);
    document.querySelectorAll('.t-intel-b2-title').forEach(el => el.innerText = t.intel_b2_title);
    document.querySelectorAll('.t-intel-b2-desc').forEach(el => el.innerText = t.intel_b2_desc);
    document.querySelectorAll('.t-intel-b2-tag1').forEach(el => el.innerText = t.intel_b2_tag1);
    document.querySelectorAll('.t-intel-b2-tag2').forEach(el => el.innerText = t.intel_b2_tag2);
    document.querySelectorAll('.t-intel-b3-title').forEach(el => el.innerText = t.intel_b3_title);
    document.querySelectorAll('.t-intel-b3-desc').forEach(el => el.innerText = t.intel_b3_desc);
    document.querySelectorAll('.t-intel-b3-tag1').forEach(el => el.innerText = t.intel_b3_tag1);
    document.querySelectorAll('.t-intel-b3-tag2').forEach(el => el.innerText = t.intel_b3_tag2);

    // Research Codex
    document.querySelectorAll('.t-codex-tag-main').forEach(el => el.innerText = t.codex_tag_main);
    document.querySelectorAll('.t-codex-tag-side').forEach(el => el.innerText = t.codex_tag_side);
    document.querySelectorAll('.t-codex-title-main').forEach(el => el.innerText = t.codex_title_main);
    document.querySelectorAll('.t-codex-title-side').forEach(el => el.innerText = t.codex_title_side);
    document.querySelectorAll('.t-etym-lang-ancient').forEach(el => el.innerText = t.etym_lang_ancient);
    document.querySelectorAll('.t-etym-lang-modern').forEach(el => el.innerText = t.etym_lang_modern);
    document.querySelectorAll('.t-etym-n1-old').forEach(el => el.innerText = t.etym_n1_old);
    document.querySelectorAll('.t-etym-n1-new').forEach(el => el.innerText = t.etym_n1_new);
    document.querySelectorAll('.t-etym-n2-old').forEach(el => el.innerText = t.etym_n2_old);
    document.querySelectorAll('.t-etym-n2-new').forEach(el => el.innerText = t.etym_n2_new);
    document.querySelectorAll('.t-etym-n3-old').forEach(el => el.innerText = t.etym_n3_old);
    document.querySelectorAll('.t-etym-n3-new').forEach(el => el.innerText = t.etym_n3_new);
    document.querySelectorAll('.t-source-1-title').forEach(el => el.innerText = t.source_1_title);
    document.querySelectorAll('.t-source-1-desc').forEach(el => el.innerText = t.source_1_desc);
    document.querySelectorAll('.t-source-2-title').forEach(el => el.innerText = t.source_2_title);
    document.querySelectorAll('.t-source-2-desc').forEach(el => el.innerText = t.source_2_desc);

    // Era Journey Section
    document.querySelectorAll('.t-journey-eyebrow').forEach(el => el.innerText = t.journey_eyebrow);
    document.querySelectorAll('.t-journey-title').forEach(el => el.innerText = t.journey_title);
    document.querySelectorAll('.t-journey-desc').forEach(el => el.innerText = t.journey_desc);

    // Era Background Text
    document.querySelectorAll('.t-ancient-bg-text').forEach(el => el.innerHTML = t.ancient_bg_text);
    document.querySelectorAll('.t-transitional-bg-text').forEach(el => el.innerHTML = t.transitional_bg_text);
    document.querySelectorAll('.t-modern-bg-text').forEach(el => el.innerHTML = t.modern_bg_text);

    // Ancient Era Monument
    document.querySelectorAll('.t-ancient-tag').forEach(el => el.innerText = t.ancient_tag);
    document.querySelectorAll('.t-ancient-years').forEach(el => el.innerText = t.ancient_years);
    document.querySelectorAll('.t-ancient-title').forEach(el => {
        const subtitle = el.querySelector('.t-ancient-subtitle');
        const subtitleText = subtitle ? subtitle.outerHTML : '';
        el.innerHTML = t.ancient_title + ' ' + subtitleText;
    });
    document.querySelectorAll('.t-ancient-subtitle').forEach(el => el.innerText = t.ancient_subtitle);
    document.querySelectorAll('.t-ancient-desc').forEach(el => el.innerText = t.ancient_desc);
    document.querySelectorAll('.t-ancient-stat-1-val').forEach(el => el.innerText = t.ancient_stat_1_val);
    document.querySelectorAll('.t-ancient-stat-1-lbl').forEach(el => el.innerText = t.ancient_stat_1_lbl);
    document.querySelectorAll('.t-ancient-stat-2-val').forEach(el => el.innerText = t.ancient_stat_2_val);
    document.querySelectorAll('.t-ancient-stat-2-lbl').forEach(el => el.innerText = t.ancient_stat_2_lbl);
    document.querySelectorAll('.t-ancient-stat-3-val').forEach(el => el.innerText = t.ancient_stat_3_val);
    document.querySelectorAll('.t-ancient-stat-3-lbl').forEach(el => el.innerText = t.ancient_stat_3_lbl);

    // Transitional Era Monument
    document.querySelectorAll('.t-transitional-tag').forEach(el => el.innerText = t.transitional_tag);
    document.querySelectorAll('.t-transitional-years').forEach(el => el.innerText = t.transitional_years);
    document.querySelectorAll('.t-transitional-title').forEach(el => {
        const subtitle = el.querySelector('.t-transitional-subtitle');
        const subtitleText = subtitle ? subtitle.outerHTML : '';
        el.innerHTML = t.transitional_title + ' ' + subtitleText;
    });
    document.querySelectorAll('.t-transitional-subtitle').forEach(el => el.innerText = t.transitional_subtitle);
    document.querySelectorAll('.t-transitional-desc').forEach(el => el.innerText = t.transitional_desc);
    document.querySelectorAll('.t-transitional-stat-1-val').forEach(el => el.innerText = t.transitional_stat_1_val);
    document.querySelectorAll('.t-transitional-stat-1-lbl').forEach(el => el.innerText = t.transitional_stat_1_lbl);
    document.querySelectorAll('.t-transitional-stat-2-val').forEach(el => el.innerText = t.transitional_stat_2_val);
    document.querySelectorAll('.t-transitional-stat-2-lbl').forEach(el => el.innerText = t.transitional_stat_2_lbl);
    document.querySelectorAll('.t-transitional-stat-3-val').forEach(el => el.innerText = t.transitional_stat_3_val);
    document.querySelectorAll('.t-transitional-stat-3-lbl').forEach(el => el.innerText = t.transitional_stat_3_lbl);

    // Language Evolution Section
    document.querySelectorAll('.t-lang-evo-title').forEach(el => el.innerText = t.lang_evo_title);
    document.querySelectorAll('.t-lang-evo-desc').forEach(el => el.innerText = t.lang_evo_desc);
    document.querySelectorAll('.t-evo-subtitle-intro').forEach(el => el.innerText = t.evo_subtitle_intro);

    document.querySelectorAll('.t-stage-ancient-tag').forEach(el => el.innerText = t.stage_ancient_tag);
    document.querySelectorAll('.t-stage-ancient-years').forEach(el => el.innerText = t.stage_ancient_years);
    document.querySelectorAll('.t-stage-ancient-title').forEach(el => el.innerText = t.stage_ancient_title);
    document.querySelectorAll('.t-stage-ancient-desc').forEach(el => el.innerText = t.stage_ancient_desc);

    document.querySelectorAll('.t-stage-coptic-tag').forEach(el => el.innerText = t.stage_coptic_tag);
    document.querySelectorAll('.t-stage-coptic-years').forEach(el => el.innerText = t.stage_coptic_years);
    document.querySelectorAll('.t-stage-coptic-title').forEach(el => el.innerText = t.stage_coptic_title);
    document.querySelectorAll('.t-stage-coptic-desc').forEach(el => el.innerText = t.stage_coptic_desc);

    document.querySelectorAll('.t-stage-arabic-tag').forEach(el => el.innerText = t.stage_arabic_tag);
    document.querySelectorAll('.t-stage-arabic-years').forEach(el => el.innerText = t.stage_arabic_years);
    document.querySelectorAll('.t-stage-arabic-title').forEach(el => el.innerText = t.stage_arabic_title);
    document.querySelectorAll('.t-stage-arabic-desc').forEach(el => el.innerText = t.stage_arabic_desc);

    document.querySelectorAll('.t-stage-modern-tag').forEach(el => el.innerText = t.stage_modern_tag);
    document.querySelectorAll('.t-stage-modern-years').forEach(el => el.innerText = t.stage_modern_years);
    document.querySelectorAll('.t-stage-modern-title').forEach(el => el.innerText = t.stage_modern_title);
    document.querySelectorAll('.t-stage-modern-desc').forEach(el => el.innerText = t.stage_modern_desc);

    document.querySelectorAll('.t-morph-title').forEach(el => el.innerText = t.morph_title);
    document.querySelectorAll('.t-morph-desc').forEach(el => el.innerText = t.morph_desc);

    document.querySelectorAll('.t-morph-item-1-old').forEach(el => el.innerText = t.morph_item_1_old);
    document.querySelectorAll('.t-morph-item-1-new').forEach(el => el.innerText = t.morph_item_1_new);
    document.querySelectorAll('.t-morph-item-2-old').forEach(el => el.innerText = t.morph_item_2_old);
    document.querySelectorAll('.t-morph-item-2-new').forEach(el => el.innerText = t.morph_item_2_new);

    document.querySelectorAll('.t-script-hiero-name').forEach(el => el.innerText = t.script_hiero_name);
    document.querySelectorAll('.t-script-hiero-usage').forEach(el => el.innerText = t.script_hiero_usage);
    document.querySelectorAll('.t-script-hieratic-name').forEach(el => el.innerText = t.script_hieratic_name);
    document.querySelectorAll('.t-script-hieratic-usage').forEach(el => el.innerText = t.script_hieratic_usage);
    document.querySelectorAll('.t-script-demotic-name').forEach(el => el.innerText = t.script_demotic_name);
    document.querySelectorAll('.t-script-demotic-usage').forEach(el => el.innerText = t.script_demotic_usage);
    document.querySelectorAll('.t-script-coptic-name').forEach(el => el.innerText = t.script_coptic_name);
    document.querySelectorAll('.t-script-coptic-usage').forEach(el => el.innerText = t.script_coptic_usage);
    document.querySelectorAll('.t-script-arabic-name').forEach(el => el.innerText = t.script_arabic_name);
    document.querySelectorAll('.t-script-arabic-usage').forEach(el => el.innerText = t.script_arabic_usage);

    // Linguistic Journey Section (Detailed Blocks)
    document.querySelectorAll('.t-label-nature').forEach(el => el.innerText = t.label_nature);
    document.querySelectorAll('.t-label-chars').forEach(el => el.innerText = t.label_chars);
    document.querySelectorAll('.t-label-vocab').forEach(el => el.innerText = t.label_vocab);
    document.querySelectorAll('.t-label-fact').forEach(el => el.innerText = t.label_fact);

    for (let i = 1; i <= 5; i++) {
        document.querySelectorAll(`.t-evo-${i}-tagline`).forEach(el => el.innerText = t[`evo_${i}_tagline`]);
        document.querySelectorAll(`.t-evo-${i}-title`).forEach(el => el.innerText = t[`evo_${i}_title`]);
        document.querySelectorAll(`.t-evo-${i}-desc`).forEach(el => el.innerText = t[`evo_${i}_desc`]);
        document.querySelectorAll(`.t-evo-${i}-nature`).forEach(el => el.innerText = t[`evo_${i}_nature`]);
        document.querySelectorAll(`.t-evo-${i}-chars`).forEach(el => el.innerText = t[`evo_${i}_chars`]);
        document.querySelectorAll(`.t-evo-${i}-fact`).forEach(el => el.innerText = t[`evo_${i}_fact`]);
        document.querySelectorAll(`.t-evo-${i}-v1-h`).forEach(el => el.innerText = t[`evo_${i}_v1_h`]);
        document.querySelectorAll(`.t-evo-${i}-v1-t`).forEach(el => el.innerText = t[`evo_${i}_v1_t`]);
        document.querySelectorAll(`.t-evo-${i}-v2-h`).forEach(el => el.innerText = t[`evo_${i}_v2_h`]);
        document.querySelectorAll(`.t-evo-${i}-v2-t`).forEach(el => el.innerText = t[`evo_${i}_v2_t`]);
    }

    // Etymology Table
    document.querySelectorAll('.t-etym-h-meaning').forEach(el => el.innerText = t.etym_h_meaning);
    document.querySelectorAll('.t-etym-h-colloquial').forEach(el => el.innerText = t.etym_h_colloquial);
    document.querySelectorAll('.t-etym-h-origin').forEach(el => el.innerText = t.etym_h_origin);
    document.querySelectorAll('.t-etym-h-notes').forEach(el => el.innerText = t.etym_h_notes);

    for (let r = 1; r <= 18; r++) {
        for (let c = 1; c <= 4; c++) {
            document.querySelectorAll(`.t-r${r}-c${c}`).forEach(el => el.innerText = t[`r${r}_c${c}`] || '');
        }
    }

    // Modern Era Monument
    document.querySelectorAll('.t-modern-tag').forEach(el => el.innerText = t.modern_tag);
    document.querySelectorAll('.t-modern-years').forEach(el => el.innerText = t.modern_years);
    document.querySelectorAll('.t-modern-title').forEach(el => {
        const subtitle = el.querySelector('.t-modern-subtitle');
        const subtitleText = subtitle ? subtitle.outerHTML : '';
        el.innerHTML = t.modern_title + ' ' + subtitleText;
    });
    document.querySelectorAll('.t-modern-subtitle').forEach(el => el.innerText = t.modern_subtitle);
    document.querySelectorAll('.t-modern-desc').forEach(el => el.innerText = t.modern_desc);
    document.querySelectorAll('.t-modern-stat-1-val').forEach(el => el.innerText = t.modern_stat_1_val);
    document.querySelectorAll('.t-modern-stat-1-lbl').forEach(el => el.innerText = t.modern_stat_1_lbl);
    document.querySelectorAll('.t-modern-stat-2-val').forEach(el => el.innerText = t.modern_stat_2_val);
    document.querySelectorAll('.t-modern-stat-2-lbl').forEach(el => el.innerText = t.modern_stat_2_lbl);
    document.querySelectorAll('.t-modern-stat-3-val').forEach(el => el.innerText = t.modern_stat_3_val);
    document.querySelectorAll('.t-modern-stat-3-lbl').forEach(el => el.innerText = t.modern_stat_3_lbl);

    // Compass
    document.querySelectorAll('.t-compass-n').forEach(el => el.innerText = t.compass_n);
    document.querySelectorAll('.t-compass-e').forEach(el => el.innerText = t.compass_e);
    document.querySelectorAll('.t-compass-s').forEach(el => el.innerText = t.compass_s);
    document.querySelectorAll('.t-compass-w').forEach(el => el.innerText = t.compass_w);

    // Footer Grid
    document.querySelectorAll('.t-footer-nav-title').forEach(el => el.innerText = t.footer_nav_title);
    document.querySelectorAll('.t-footer-link-1').forEach(el => el.innerText = t.footer_link_1);
    document.querySelectorAll('.t-footer-link-2').forEach(el => el.innerText = t.footer_link_2);
    document.querySelectorAll('.t-footer-link-3').forEach(el => el.innerText = t.footer_link_3);
    document.querySelectorAll('.t-footer-link-4').forEach(el => el.innerText = t.footer_link_4);

    document.querySelectorAll('.t-footer-timeline-title').forEach(el => el.innerText = t.footer_timeline_title);
    document.querySelectorAll('.t-footer-era-1').forEach(el => {
        const tag = el.querySelector('.era-tag');
        const tagText = tag ? tag.innerText : '';
        el.innerText = t.footer_era_1;
        if (tag) {
            const era1Parts = t.footer_era_1.split(' ');
            tag.innerText = era1Parts[0];
            el.innerHTML = tag.outerHTML + ' ' + era1Parts.slice(1).join(' ');
        }
    });
    document.querySelectorAll('.t-footer-era-2').forEach(el => {
        const tag = el.querySelector('.era-tag');
        if (tag) {
            const era2Parts = t.footer_era_2.split(' ');
            tag.innerText = era2Parts[0];
            el.innerHTML = tag.outerHTML + ' ' + era2Parts.slice(1).join(' ');
        }
    });
    document.querySelectorAll('.t-footer-era-3').forEach(el => {
        const tag = el.querySelector('.era-tag');
        if (tag) {
            const era3Parts = t.footer_era_3.split(' ');
            tag.innerText = era3Parts[0];
            el.innerHTML = tag.outerHTML + ' ' + era3Parts.slice(1).join(' ');
        }
    });

    document.querySelectorAll('.t-footer-doc-title').forEach(el => el.innerText = t.footer_doc_title);
    document.querySelectorAll('.t-footer-doc-1').forEach(el => el.innerText = t.footer_doc_1);
    document.querySelectorAll('.t-footer-doc-2').forEach(el => el.innerText = t.footer_doc_2);
    document.querySelectorAll('.t-footer-doc-3').forEach(el => el.innerText = t.footer_doc_3);

    document.querySelectorAll('.t-footer-refs-title').forEach(el => el.innerText = t.footer_refs_title);
    document.querySelectorAll('.t-ref-1-auth').forEach(el => el.innerText = t.ref_1_auth);
    document.querySelectorAll('.t-ref-1-work').forEach(el => el.innerText = t.ref_1_work);
    document.querySelectorAll('.t-ref-2-auth').forEach(el => el.innerText = t.ref_2_auth);
    document.querySelectorAll('.t-ref-2-work').forEach(el => el.innerText = t.ref_2_work);

    // Legacy Impact
    document.querySelectorAll('.t-legacy-bg').forEach(el => el.innerText = t.legacy_bg);
    document.querySelectorAll('.t-legacy-bg-1').forEach(el => el.innerText = t.legacy_bg_1);
    document.querySelectorAll('.t-legacy-bg-2').forEach(el => el.innerText = t.legacy_bg_2);
    document.querySelectorAll('.t-legacy-eyebrow').forEach(el => el.innerText = t.legacy_eyebrow);
    document.querySelectorAll('.t-legacy-text').forEach(el => el.innerText = t.legacy_text);
    document.querySelectorAll('.t-blueprint-label').forEach(el => el.innerText = t.blueprint_label);
    document.querySelectorAll('.t-blueprint-title').forEach(el => el.innerText = t.blueprint_title);
    document.querySelectorAll('.t-blueprint-desc').forEach(el => el.innerText = t.blueprint_desc);

    // Pillars Gallery
    document.querySelectorAll('.t-pillars-bg').forEach(el => el.innerText = t.pillars_bg);
    document.querySelectorAll('.t-pillars-bg-1').forEach(el => el.innerText = t.pillars_bg_1);
    document.querySelectorAll('.t-pillars-bg-2').forEach(el => el.innerText = t.pillars_bg_2);
    document.querySelectorAll('.t-pillars-eyebrow').forEach(el => el.innerText = t.pillars_eyebrow);
    document.querySelectorAll('.t-pillar-1-tag').forEach(el => el.innerText = t.pillar_1_tag);
    document.querySelectorAll('.t-pillar-1-name').forEach(el => el.innerText = t.pillar_1_name);
    document.querySelectorAll('.t-pillar-1-desc').forEach(el => el.innerText = t.pillar_1_desc);
    document.querySelectorAll('.t-pillar-1-era').forEach(el => el.innerText = t.pillar_1_era);
    document.querySelectorAll('.t-pillar-1-loc').forEach(el => el.innerText = t.pillar_1_loc);
    document.querySelectorAll('.t-pillar-2-tag').forEach(el => el.innerText = t.pillar_2_tag);
    document.querySelectorAll('.t-pillar-2-name').forEach(el => el.innerText = t.pillar_2_name);
    document.querySelectorAll('.t-pillar-2-desc').forEach(el => el.innerText = t.pillar_2_desc);
    document.querySelectorAll('.t-pillar-2-era').forEach(el => el.innerText = t.pillar_2_era);
    document.querySelectorAll('.t-pillar-2-loc').forEach(el => el.innerText = t.pillar_2_loc);
    document.querySelectorAll('.t-pillar-3-tag').forEach(el => el.innerText = t.pillar_3_tag);
    document.querySelectorAll('.t-pillar-3-name').forEach(el => el.innerText = t.pillar_3_name);
    document.querySelectorAll('.t-pillar-3-desc').forEach(el => el.innerText = t.pillar_3_desc);
    document.querySelectorAll('.t-pillar-3-era').forEach(el => el.innerText = t.pillar_3_era);
    document.querySelectorAll('.t-pillar-3-loc').forEach(el => el.innerText = t.pillar_3_loc);
    document.querySelectorAll('.t-pillar-4-tag').forEach(el => el.innerText = t.pillar_4_tag);
    document.querySelectorAll('.t-pillar-4-name').forEach(el => el.innerText = t.pillar_4_name);
    document.querySelectorAll('.t-pillar-4-desc').forEach(el => el.innerText = t.pillar_4_desc);
    document.querySelectorAll('.t-pillar-4-era').forEach(el => el.innerText = t.pillar_4_era);
    document.querySelectorAll('.t-pillar-4-loc').forEach(el => el.innerText = t.pillar_4_loc);
    document.querySelectorAll('.t-pillar-5-tag').forEach(el => el.innerText = t.pillar_5_tag);
    document.querySelectorAll('.t-pillar-5-name').forEach(el => el.innerText = t.pillar_5_name);
    document.querySelectorAll('.t-pillar-5-desc').forEach(el => el.innerText = t.pillar_5_desc);
    document.querySelectorAll('.t-pillar-5-era').forEach(el => el.innerText = t.pillar_5_era);
    document.querySelectorAll('.t-pillar-5-loc').forEach(el => el.innerText = t.pillar_5_loc);
    document.querySelectorAll('.t-pillar-6-tag').forEach(el => el.innerText = t.pillar_6_tag);
    document.querySelectorAll('.t-pillar-6-name').forEach(el => el.innerText = t.pillar_6_name);
    document.querySelectorAll('.t-pillar-6-desc').forEach(el => el.innerText = t.pillar_6_desc);
    document.querySelectorAll('.t-pillar-6-era').forEach(el => el.innerText = t.pillar_6_era);
    document.querySelectorAll('.t-pillar-6-loc').forEach(el => el.innerText = t.pillar_6_loc);

    // Welcome Screen Features
    document.querySelectorAll('.t-feature-1-title').forEach(el => el.innerText = t.feature_1_title);
    document.querySelectorAll('.t-feature-1-desc').forEach(el => el.innerText = t.feature_1_desc);
    document.querySelectorAll('.t-feature-2-title').forEach(el => el.innerText = t.feature_2_title);
    document.querySelectorAll('.t-feature-2-desc').forEach(el => el.innerText = t.feature_2_desc);
    document.querySelectorAll('.t-feature-3-title').forEach(el => el.innerText = t.feature_3_title);
    document.querySelectorAll('.t-feature-3-desc').forEach(el => el.innerText = t.feature_3_desc);
    document.querySelectorAll('.t-feature-4-title').forEach(el => el.innerText = t.feature_4_title);
    document.querySelectorAll('.t-feature-4-desc').forEach(el => el.innerText = t.feature_4_desc);
    document.querySelectorAll('.t-here-bubble').forEach(el => el.innerText = t.here_bubble);
    document.querySelectorAll('.t-bot-help').forEach(el => el.innerText = t.bot_help);
    const botEl = document.getElementById('gala-bot');
    if (botEl) botEl.title = t.bot_help;

    // Welcome Screen & General UI
    document.querySelectorAll('.t-welcome-title').forEach(el => el.innerText = t.welcome_title);
    document.querySelectorAll('.t-welcome-desc').forEach(el => el.innerText = t.welcome_desc);
    document.querySelectorAll('.t-welcome-badge').forEach(el => el.innerText = t.welcome_badge);
    document.querySelectorAll('.t-protocol-label').forEach(el => el.innerText = t.protocol_label);
    document.querySelectorAll('.t-btn-start').forEach(el => el.innerText = t.btn_start);

    // Section Titles
    document.querySelectorAll('.t-legacy-title').forEach(el => el.innerText = t.legacy_title);
    document.querySelectorAll('.t-pillars-title').forEach(el => el.innerText = t.pillars_title);
    document.querySelectorAll('.t-stat-years').forEach(el => el.innerText = t.stat_years);
    document.querySelectorAll('.t-stat-regions').forEach(el => el.innerText = t.stat_regions);

    // Assistant Bot
    const botBubble = document.querySelector('.t-bot-help');
    if (botBubble) botBubble.innerText = lang === 'ar' ? 'تحتاج مساعدة؟' : (lang === 'en' ? 'Need help?' : 'Hilfe benötigt?');
    const botTrigger = document.getElementById('gala-bot');
    if (botTrigger) botTrigger.title = lang === 'ar' ? 'تحتاج مساعدة؟' : (lang === 'en' ? 'Need help?' : 'Hilfe benötigt?');

    // HUD Tooltips
    const tooltipMap = {
        'btn-zoom-in': t.tooltip_zoom_in,
        'btn-zoom-out': t.tooltip_zoom_out,
        'btn-layer-toggle': t.tooltip_layers,
        'btn-comparison': t.tooltip_compare,
        'help-trigger': t.tooltip_help
    };
    Object.keys(tooltipMap).forEach(key => {
        const el = document.getElementById(key) || document.querySelector(`.${key}`);
        if (el) {
            el.title = tooltipMap[key];
            if (el.hasAttribute('data-label')) el.setAttribute('data-label', tooltipMap[key]);
        }
    });

    // Fix arrow direction in welcome button
    const welcomeArrow = document.querySelector('.btn-arrow');
    if (welcomeArrow) welcomeArrow.innerText = lang === 'ar' ? '←' : '→';

    // Refresh detail panel if open
    if (window.selectedRegionId) {
        window.showRegionDetails(window.selectedRegionId);
    } else if (!comparisonMode) {
        // Update placeholder text in current language
        const emptyTitle = panelPlaceholder?.querySelector('.empty-title');
        const emptySub = panelPlaceholder?.querySelector('.empty-sub');
        if (emptyTitle) emptyTitle.textContent = t.empty_title_default;
        if (emptySub) emptySub.textContent = t.empty_sub_default;
    }

    // Hieroglyph Translator Section
    document.querySelectorAll('.t-hiero-title').forEach(el => el.innerText = t.hiero_title);
    document.querySelectorAll('.t-hiero-subtitle').forEach(el => el.innerText = t.hiero_subtitle);
    document.querySelectorAll('.hiero-eyebrow').forEach(el => el.innerText = t.hiero_eyebrow);

    const hInputLabel = document.getElementById('hiero-input-label');
    const hOutputLabel = document.getElementById('hiero-output-label');
    const hInput = document.getElementById('hiero-input');
    const hOutput = document.getElementById('hiero-output');
    const hRefBtn = document.querySelector('.hiero-ref-toggle span');
    const hBreakdownLabel = document.querySelector('.hiero-breakdown-header span:last-child');
    const hPlaceholder = document.querySelector('.hiero-placeholder');

    const hDir = window.hieroDirection || 'en-to-hiero';
    const fromLabel = document.getElementById('hiero-from-label');
    const toLabel = document.getElementById('hiero-to-label');

    if (hInputLabel) hInputLabel.innerText = hDir === 'en-to-hiero' ? t.hiero_input_label : t.hiero_output_label;
    if (hOutputLabel) hOutputLabel.innerText = hDir === 'en-to-hiero' ? t.hiero_output_label : t.hiero_input_label;
    if (hInput) hInput.placeholder = hDir === 'en-to-hiero' ? t.hiero_input_ph_en : t.hiero_input_ph_hiero;

    if (fromLabel) {
        fromLabel.innerHTML = `<span class="lang-dot"></span> ${hDir === 'en-to-hiero' ? t.hiero_lang_en : '𓊹𓌃 ' + t.hiero_lang_hiero}`;
    }
    if (toLabel) {
        toLabel.innerHTML = `<span class="lang-dot"></span> ${hDir === 'en-to-hiero' ? '𓊹𓌃 ' + t.hiero_lang_hiero : t.hiero_lang_en}`;
    }

    if (hRefBtn) hRefBtn.innerText = t.hiero_ref_btn;
    if (hBreakdownLabel) hBreakdownLabel.innerText = t.hiero_breakdown;
    if (hPlaceholder) hPlaceholder.innerText = t.hiero_placeholder;

    // Sync Enhanced Selector V2 with current page language
    if (window.hieroEngine) {
        document.querySelectorAll('.hiero-lang-selector-v2').forEach(group => {
            const items = group.querySelectorAll('.hiero-selector-item');
            items.forEach(item => {
                const isActive = item.dataset.value === lang;
                item.classList.toggle('active', isActive);
                if (isActive && typeof window.updateHieroGlow === 'function') {
                    window.updateHieroGlow(item);
                }
            });
        });

        window.hieroEngine.options.baseLanguage = lang;
        window.hieroEngine.options.behaviorMode = 'normalize';
    }

    document.querySelectorAll('.t-copy-text').forEach(el => el.innerText = t.copy);

    // Generic loop for all elements with data-t (Modern approach)
    document.querySelectorAll('[data-t]').forEach(el => {
        const key = el.getAttribute('data-t');
        if (t[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = t[key];
            } else {
                el.innerText = t[key];
            }
        }
    });

    // Reset floating mouse label specifically to pick up new translations seamlessly
    if (typeof resetBubble === 'function' && typeof comparisonMode !== 'undefined' && !comparisonMode) {
        resetBubble();
    }
};

// Modified Region Data structure for translation support (partial demonstration)
const regionsData = {
    luxor: {
        ar: {
            ancient: { name: "واست (طيبة)", capital: "طيبة", detail: "عاصمة مصر العليا ومقر عبادة آمون. موطن معابد الكرنك والأقصر ووادي الملوك.", period: "مصر القديمة", label: "واست", symbol: "𓌕 (صولجان واست)", ruler: "رمسيس الثاني / آمون" },
            modern: { name: "محافظة الأقصر", capital: "الأقصر", detail: "أُنشئت كمحافظة مستقلة عام ٢٠٠٩. مركز سياحي عالمي يضم ثلث آثار العالم بتعداد ١.٣ مليون نسمة.", period: "مصر الحديثة", stats: "السكان: ~١.٣ مليون", label: "الأقصر" }
        },
        en: {
            ancient: { name: "Waset (Thebes)", capital: "Thebes", detail: "Capital of Upper Egypt and seat of Amun worship. Home to Karnak, Luxor temples, and Valley of the Kings.", period: "Ancient Egypt" },
            modern: { name: "Luxor Governorate", capital: "Luxor", detail: "Established as an independent governorate in 2009. World-class tourism center with iconic monuments and 1.3M population.", period: "Modern Egypt" }
        },
        de: {
            ancient: { name: "Waset (Theben)", capital: "Theben", detail: "Hauptstadt von Oberägypten und Sitz des Amun-Kultes. Heimat von Karnak, Luxor und dem Tal der Könige.", period: "Altes Ägypten" },
            modern: { name: "Gouvernement Luxor", capital: "Luxor", detail: "2009 als eigenständiges Gouvernement gegründet. Weltweites Tourismuszentrum mit 1,3 Mio. Einwohnern.", period: "Modernes Ägypten" }
        }
    },
    aswan: {
        ar: {
            ancient: { name: "تا-سيتي", capital: "سوينيت (أسوان)", detail: "أول أقاليم مصر العليا. بوابة مصر الجنوبية ومركز تجارة الجرانيت والعاج مع النوبة.", period: "مصر القديمة", label: "تا-سيتي", symbol: "𓃰 (الفيل النوبي)", ruler: "خنوم / منتوهوتب" },
            modern: { name: "محافظة أسوان", capital: "أسوان", detail: "موطن السد العالي الذي يتحكم في فيضان النيل. تضم معبد فيلة ومناظر طبيعية خلابة.", period: "مصر الحديثة", stats: "السكان: ~١.٦ مليون", label: "أسوان" }
        },
        en: {
            ancient: { name: "Ta-Seti", capital: "Swenett (Aswan)", detail: "The first Nome of Upper Egypt. Gateway to the south and center for granite and ivory trade.", period: "Ancient Egypt" },
            modern: { name: "Aswan Governorate", capital: "Aswan", detail: "Home to the High Dam controlling the Nile flood. Features Philae temple and stunning landscapes.", period: "Modern Egypt" }
        },
        de: {
            ancient: { name: "Ta-Seti", capital: "Swenett (Assuan)", detail: "Der erste Gau von Oberägypten. Tor zum Süden und Zentrum des Granit- und Elfenbeinhandels.", period: "Altes Ägypten" },
            modern: { name: "Gouvernement Assuan", capital: "Assuan", detail: "Heimat des Hochdamms, der die Nilflut kontrolliert. Beherbergt den Philae-Tempel.", period: "Modernes Ägypten" }
        }
    },
    cairo: {
        ar: {
            ancient: { name: "إنب-حدج (منف)", capital: "منف", detail: "مقر أول عاصمة موحدة لمصر. مركز عبادة بتاح وحرف صناعة الحجر.", period: "مصر القديمة", label: "منف" },
            modern: { name: "محافظة القاهرة", capital: "القاهرة", detail: "عاصمة جمهورية مصر العربية وأكبر مدينة في أفريقيا والشرق الأوسط. مركز سياسي وثقافي واقتصادي.", period: "مصر الحديثة", stats: "السكان: ~١٠.١ مليون", label: "القاهرة" }
        },
        en: {
            ancient: { name: "Ineb-Hedj (Memphis)", capital: "Memphis", detail: "Seat of the first unified capital of Egypt. Center for Ptah worship and stone craftsmanship.", period: "Ancient Egypt" },
            modern: { name: "Cairo Governorate", capital: "Cairo", detail: "Capital of Egypt and largest city in Africa and Middle East. Political and economic hub.", period: "Modern Egypt" }
        },
        de: {
            ancient: { name: "Ineb-Hedj (Memphis)", capital: "Memphis", detail: "Sitz der ersten vereinigten Hauptstadt Ägyptens. Zentrum der Ptah-Verehrung.", period: "Altes Ägypten" },
            modern: { name: "Gouvernement Kairo", capital: "Kairo", detail: "Hauptstadt Ägyptens und größte Stadt in Afrika. Politisches und wirtschaftliches Zentrum.", period: "Modernes Ägypten" }
        }
    },
    alexandria: {
        ar: {
            ancient: { name: "راقودة", capital: "الإسكندرية", detail: "أسسها الإسكندر الأكبر عام ٣٣١ ق.م. موطن المنارة والمكتبة القديمة، عاصمة مصر البطلمية.", period: "العصر البطلمي/الروماني", label: "راقودة" },
            modern: { name: "محافظة الإسكندرية", capital: "الإسكندرية", detail: "ثاني أكبر مدن مصر والميناء الرئيسي على المتوسط. مركز صناعي وثقافي وسياحي.", period: "مصر الحديثة", stats: "السكان: ~٥.٤ مليون", label: "الإسكندرية" }
        },
        en: {
            ancient: { name: "Rakote", capital: "Alexandria", detail: "Founded by Alexander the Great in 331 BC. Home to the Lighthouse and Ancient Library.", period: "Ptolemaic/Roman" },
            modern: { name: "Alexandria Governorate", capital: "Alexandria", detail: "Egypt's second city and main port on the Mediterranean. Industrial and cultural hub.", period: "Modern Egypt", stats: "Pop: ~5.4M" }
        },
        de: {
            ancient: { name: "Rakotis", capital: "Alexandria", detail: "Gegründet von Alexander dem Großen 331 v. Chr. Heimat des Leuchtturms.", period: "Ptolemäisch/Römisch" },
            modern: { name: "Gouvernement Alexandria", capital: "Alexandria", detail: "Zweitgrößte Stadt Ägyptens und Hauptpunkt am Mittelmeer.", period: "Modernes Ägypten", stats: "Bev: ~5.4 Mio" }
        }
    },
    giza: {
        ar: {
            ancient: { name: "خنتي-إابت", capital: "إنب-حدج", detail: "موطن أهرامات الجيزة وأبو الهول. مقبرة ملكية لفراعنة الأسرة الرابعة.", period: "مصر القديمة", label: "خنتي-إابت" },
            modern: { name: "محافظة الجيزة", capital: "الجيزة", detail: "ثالث أكبر محافظات مصر سكانياً. تضم الأهرامات والمتحف المصري الكبير.", period: "مصر الحديثة", stats: "السكان: ~٩.٣ مليون", label: "الجيزة" }
        },
        en: {
            ancient: { name: "Khenty-Iabet", capital: "Ineb-Hedj", detail: "Home to the Giza Pyramids and Great Sphinx. Royal necropolis for the 4th Dynasty.", period: "Ancient Egypt" },
            modern: { name: "Giza Governorate", capital: "Giza", detail: "Egypt's third largest governorate. Home to the Pyramids and Grand Egyptian Museum.", period: "Modern Egypt", stats: "Pop: ~9.3M" }
        },
        de: {
            ancient: { name: "Chenti-Iabet", capital: "Ineb-Hedj", detail: "Heimat der Pyramiden von Gizeh und der Großen Sphinx.", period: "Altes Ägypten" },
            modern: { name: "Gouvernement Gizeh", capital: "Gizeh", detail: "Drittgrößtes Gouvernement. Heimat der Pyramiden.", period: "Modernes Ägypten", stats: "Bev: ~9.3 Mio" }
        }
    },
    ismailia: {
        ancient: { name: "أرض جشن", capital: "بر-عتوم", detail: "منطقة عبور تاريخية بين مصر وسيناء. ورد ذكرها في النصوص المصرية القديمة.", period: "مصر القديمة", label: "جشن" },
        modern: { name: "محافظة الإسماعيلية", capital: "الإسماعيلية", detail: "مقر هيئة قناة السويس. مدينة حدائق خضراء تُلقب بعروس القنال.", period: "مصر الحديثة", stats: "السكان: ~١.٤ مليون", label: "الإسماعيلية" }
    },
    asyut: {
        ancient: { name: "ساوتي", capital: "ساوتي (أسيوط)", detail: "مركز عبادة الإله ويب-واوت. لعبت دوراً حاسماً في حروب التوحيد.", period: "مصر القديمة", label: "ساوتي" },
        modern: { name: "محافظة أسيوط", capital: "أسيوط", detail: "أكبر محافظات الصعيد. تضم جامعة أسيوط وسد أسيوط على النيل.", period: "مصر الحديثة", stats: "السكان: ~٤.٧ مليون", label: "أسيوط" }
    },
    qena: {
        ancient: { name: "تا-نترت", capital: "إيونت (دندرة)", detail: "موطن معبد حتحور في دندرة. مركز ديني هام لعبادة الإلهة حتحور.", period: "مصر القديمة", label: "تا-نترت" },
        modern: { name: "محافظة قنا", capital: "قنا", detail: "تضم معبد دندرة ومدينة قوص التاريخية. مركز لصناعة السكر والألومنيوم.", period: "مصر الحديثة", stats: "السكان: ~٣.٣ مليون", label: "قنا" }
    },
    fayyum: {
        ancient: { name: "شدت (الفيوم)", capital: "شدت", detail: "واحة خصبة حول بحيرة قارون. عرفت بمشروعات الري في عهد أمنمحات الثالث.", period: "مصر القديمة", label: "شدت" },
        modern: { name: "محافظة الفيوم", capital: "الفيوم", detail: "واحدة من أقدم المدن في العالم. تضم محمية وادي الريان وبحيرة قارون.", period: "مصر الحديثة", stats: "السكان: ~٣.٩ مليون", label: "الفيوم" }
    },
    sharqia: {
        ancient: { name: "إقليم الشرق", capital: "بوباسطيس", detail: "موطن عبادة الإلهة باستت. تضم مدينة بوباسطيس (تل بسطة) والعديد من المواقع الأثرية.", period: "مصر القديمة", label: "إقليم الشرق" },
        modern: { name: "محافظة الشرقية", capital: "الزقازيق", detail: "من أكبر المحافظات الزراعية. تضم آثار تل بسطة ومنطقة صان الحجر.", period: "مصر الحديثة", stats: "السكان: ~٧.٤ مليون", label: "الشرقية" }
    },
    beheira: {
        ancient: { name: "إقليم الغرب", capital: "دمنهور", detail: "أراضٍ زراعية خصبة في غرب الدلتا. ارتبطت بعبادة الإله حورس.", period: "مصر القديمة", label: "إقليم الغرب" },
        modern: { name: "محافظة البحيرة", capital: "دمنهور", detail: "من أكبر المحافظات الزراعية. تشتهر بالقطن والقمح والحمضيات وأديرة وادي النطرون.", period: "مصر الحديثة", stats: "السكان: ~٦.٥ مليون", label: "البحيرة" }
    },
    "north-sinai": {
        ancient: { name: "طريق حورس", capital: "ثارو", detail: "الطريق العسكري القديم بين مصر وسيناء. خط الدفاع الأول عن مصر الفرعونية.", period: "مصر القديمة", label: "طريق حورس" },
        modern: { name: "محافظة شمال سيناء", capital: "العريش", detail: "محافظة حدودية استراتيجية. تضم ممر متلا وبقايا الخط العسكري القديم.", period: "مصر الحديثة", stats: "السكان: ~٠.٥ مليون", label: "شمال سيناء" }
    },
    "red-sea": {
        ancient: { name: "الساحل الشرقي", capital: "ميناء القصير", detail: "ساحل استُخدم للتجارة مع بلاد بونت. تضم محاجر الجرانيت والأحجار الكريمة.", period: "مصر القديمة", label: "الساحل الشرقي" },
        modern: { name: "محافظة البحر الأحمر", capital: "الغردقة", detail: "وجهة سياحية عالمية للغوص والشواطئ. تمتد على ١٠٨٠ كم من الساحل.", period: "مصر الحديثة", stats: "السكان: ~٠.٤ مليون", label: "البحر الأحمر" }
    },
    benisuef: {
        ancient: { name: "حنت-نسوت", capital: "حنت-نسوت", detail: "إقليم على الضفة الغربية للنيل. عُرف بزراعة الكتان وصناعة البردي.", period: "مصر القديمة", label: "حنت-نسوت" },
        modern: { name: "محافظة بني سويف", capital: "بني سويف", detail: "بوابة الصعيد. تضم جامعة بني سويف ومناطق صناعية حديثة.", period: "مصر الحديثة", stats: "السكان: ~٣.٤ مليون", label: "بني سويف" }
    },
    qalyubia: {
        ancient: { name: "قمبيت", capital: "أثريبيس", detail: "إقليم في قمة الدلتا. مركز عبادة الإله حورس خنتي-خيتي.", period: "مصر القديمة", label: "قمبيت" },
        modern: { name: "محافظة القليوبية", capital: "بنها", detail: "تضم مدينة شبرا الخيمة الصناعية والقناطر الخيرية على النيل.", period: "مصر الحديثة", stats: "السكان: ~٥.٩ مليون", label: "القليوبية" }
    },
    menofia: {
        ancient: { name: "نررت-بحدت", capital: "سمنود", detail: "إقليم زراعي خصب في وسط الدلتا. مركز ديني مرتبط بالإلهة إيزيس.", period: "مصر القديمة", label: "نررت-بحدت" },
        modern: { name: "محافظة المنوفية", capital: "شبين الكوم", detail: "محافظة زراعية كثيفة السكان. تشتهر بزراعة القطن والأرز.", period: "مصر الحديثة", stats: "السكان: ~٤.٣ مليون", label: "المنوفية" }
    },
    gharbiah: {
        ancient: { name: "ثا-نتر", capital: "بحبيط الحجارة", detail: "مركز عبادة الإلهة نيت في سايس. عاصمة مصر في الأسرة السادسة والعشرين.", period: "مصر القديمة", label: "ثا-نتر" },
        modern: { name: "محافظة الغربية", capital: "طنطا", detail: "تضم جامعة طنطا ومولد السيد البدوي الشهير. مركز تجاري وصناعي.", period: "مصر الحديثة", stats: "السكان: ~٥.٢ مليون", label: "الغربية" }
    },
    minya: {
        ancient: { name: "مناة خوفو", capital: "مناة خوفو", detail: "إقليم على النيل في مصر الوسطى. يضم مقابر بني حسن ذات الرسومات الفريدة.", period: "مصر القديمة", label: "مناة خوفو" },
        modern: { name: "محافظة المنيا", capital: "المنيا", detail: "تضم منطقة تل العمارنة الأثرية ومقابر بني حسن. مركز زراعي وصناعي.", period: "مصر الحديثة", stats: "السكان: ~٦ مليون", label: "المنيا" }
    },
    sohag: {
        ancient: { name: "تا-ور", capital: "ثني (أبيدوس)", detail: "مركز عبادة أوزوريس في أبيدوس. موطن أقدم الملوك المصريين.", period: "مصر القديمة", label: "تا-ور" },
        modern: { name: "محافظة سوهاج", capital: "سوهاج", detail: "تضم معبد أبيدوس الشهير ومناطق أثرية هامة. مركز زراعي في الصعيد.", period: "مصر الحديثة", stats: "السكان: ~٥.٤ مليون", label: "سوهاج" }
    },
    "kafr-el-sheikh": {
        ancient: { name: "بوتو", capital: "بوتو (تل الفراعين)", detail: "عاصمة مصر السفلى قبل التوحيد. مقر التاج الأحمر ومركز عبادة الإلهة واجيت.", period: "مصر القديمة", label: "بوتو" },
        modern: { name: "محافظة كفر الشيخ", capital: "كفر الشيخ", detail: "تضم بحيرة البرلس ومصايد أسماك هامة. منطقة زراعية غنية بالأرز.", period: "مصر الحديثة", stats: "السكان: ~٣.٥ مليون", label: "كفر الشيخ" }
    },
    dakahlia: {
        ancient: { name: "إقليم الدلتا", capital: "تمنيس", detail: "أرض خصبة في قلب دلتا النيل. مركز زراعة البردي وصناعة الورق.", period: "مصر القديمة", label: "الدلتا" },
        modern: { name: "محافظة الدقهلية", capital: "المنصورة", detail: "تضم جامعة المنصورة الشهيرة ومركز الكلى الدولي. محافظة زراعية وصناعية.", period: "مصر الحديثة", stats: "السكان: ~٦.٩ مليون", label: "الدقهلية" }
    },
    "port-said": {
        ancient: { name: "ساحل الدلتا", capital: "بيلوزيوم", detail: "موقع مدينة بيلوزيوم القديمة. نقطة دفاعية على الحدود الشرقية لمصر.", period: "مصر القديمة", label: "بيلوزيوم" },
        modern: { name: "محافظة بور سعيد", capital: "بور سعيد", detail: "مدينة باسلة على مدخل قناة السويس. منطقة حرة تجارية ورمز للمقاومة المصرية.", period: "مصر الحديثة", stats: "السكان: ~٠.٨ مليون", label: "بور سعيد" }
    },
    suez: {
        ancient: { name: "كليسما", capital: "كليسما", detail: "موقع ميناء قديم على البحر الأحمر. نقطة انطلاق للتجارة البحرية.", period: "مصر القديمة", label: "كليسما" },
        modern: { name: "محافظة السويس", capital: "السويس", detail: "تقع على المدخل الجنوبي لقناة السويس. مركز صناعي وبترولي هام.", period: "مصر الحديثة", stats: "السكان: ~٠.٧ مليون", label: "السويس" }
    },
    damietta: {
        ancient: { name: "تامايات", capital: "تامايات", detail: "ميناء على الفرع الشرقي للنيل. مركز تجاري مصري قديم.", period: "مصر القديمة", label: "تامايات" },
        modern: { name: "محافظة دمياط", capital: "دمياط", detail: "عاصمة صناعة الأثاث في مصر. تضم ميناء دمياط الجديد ورأس البر.", period: "مصر الحديثة", stats: "السكان: ~١.٥ مليون", label: "دمياط" }
    }
};

// State
let currentMode = 'ancient';
let selectedRegionId = null;
let originalPanelHTML = null; // Store for restoration after comparison

// DOM
// DOM references (will be re-verified in init)
let body = document.getElementById('body');
let slider = document.getElementById('hero-era-slider');
let modeSummary = document.getElementById('mode-summary');
let eraBtns = document.querySelectorAll('.era-btn');
let panelPlaceholder = document.getElementById('panel-placeholder');
let panelContent = document.getElementById('panel-content');
let regionPaths = document.querySelectorAll('.region');
let tooltip = document.getElementById('tooltip');
let heroBubble = document.querySelector('.here-bubble');
let hudBreadcrumbs = document.getElementById('hud-breadcrumbs');
let hudRegionCounter = document.getElementById('hud-region-count');

// Bubble State
const defaultBg = 'var(--c-purple)';
const defaultColor = '#fff';

function setBubble(text, bg, color) {
    if (!heroBubble) return;
    heroBubble.innerHTML = text;
    heroBubble.style.background = bg || defaultBg;
    heroBubble.style.color = color || (document.documentElement.classList.contains('light-mode') && !bg ? '#000' : (color || defaultColor));
}

function resetBubble() {
    const defaultText = translations[currentLang]?.here_bubble || 'Explore Here!';
    setBubble(defaultText, defaultBg, defaultColor);
}

let hasInitialized = false;

function init() {
    if (hasInitialized) return;
    hasInitialized = true;
    // Re-verify key elements as DOM might have shifted
    body = document.getElementById('body');
    panelContent = document.getElementById('panel-content');
    panelPlaceholder = document.getElementById('panel-placeholder');
    regionPaths = document.querySelectorAll('.region');

    if (!originalPanelHTML && panelContent) {
        originalPanelHTML = panelContent.innerHTML;
    }

    const savedMode = localStorage.getItem('mapStateMode') !== null ? parseInt(localStorage.getItem('mapStateMode')) : 0;
    if (typeof window.updateMode === 'function') {
        window.updateMode(savedMode);
    } else {
        updateMode(savedMode); // Fallback
    }
    setupEventListeners();
    setupHUDSearch();
    updateTabletTime();
    window.setLanguage(currentLang);
    setupAgentBridge(); // Integrated Agent Bridge
    setInterval(updateTabletTime, 30000);

    const preloader = document.getElementById('preloader');
    const welcomeScreen = document.getElementById('welcome-screen');

    // 1. Check if welcome seen (V2 key)
    if (localStorage.getItem('galaWelcomeSeen') === 'true') {
        if (welcomeScreen) welcomeScreen.classList.add('hidden');

        // 2. Already seen: brief entry loader for transition feel
        if (preloader) {
            preloader.classList.add('active');
            setTimeout(() => {
                preloader.classList.add('fade-out');
            }, 5000);
        }
    } else {
        // Welcome New Explorer
        if (welcomeScreen) {
            welcomeScreen.classList.remove('hidden');
            // GSAP Entrance
            if (typeof gsap !== 'undefined') {
                gsap.from('.welcome-main-title', { opacity: 0, y: 30, duration: 1.2, ease: 'power4.out', delay: 0.5 });
                gsap.from('.welcome-badge', { opacity: 0, x: -20, duration: 1, ease: 'power3.out', delay: 0.3 });
                gsap.from('.welcome-panel-right', { opacity: 0, x: 50, duration: 1.5, ease: 'power4.out', delay: 0.8 });
                gsap.from('.feature-card', { opacity: 0, y: 20, duration: 0.8, stagger: 0.15, ease: 'power2.out', delay: 1.2 });
            }
        }
        if (preloader) preloader.classList.remove('active');
    }
}

window.startLegacyJourney = function () {
    const preloader = document.getElementById('preloader');
    const welcomeScreen = document.getElementById('welcome-screen');
    const galaBot = document.getElementById('gala-bot');

    // 1. Hide welcome with animation
    if (welcomeScreen) {
        if (typeof gsap !== 'undefined') {
            gsap.to('.welcome-content-split', {
                opacity: 0,
                y: -50,
                duration: 0.8,
                ease: 'power4.in',
                onComplete: () => {
                    welcomeScreen.classList.add('hidden');
                    proceedToLoader();
                }
            });
        } else {
            welcomeScreen.classList.add('hidden');
            proceedToLoader();
        }
    }

    function proceedToLoader() {
        if (galaBot) galaBot.classList.add('hidden');

        // Save state (V2)
        localStorage.setItem('galaWelcomeSeen', 'true');

        // 2. Trigger the "Hyperspeed" Loader
        if (preloader) {
            preloader.classList.add('active');
            document.body.style.overflow = 'hidden';

            setTimeout(() => {
                preloader.classList.add('fade-out');
                document.body.style.overflow = '';
            }, 5000);
        }
    }
};

window.startJourney = window.startLegacyJourney; // Fallback for any old refs

// ===== MODES (ARABIC) =====
const modesTrans = {
    ar: [
        {
            id: 'ancient',
            title: 'من <em>الأقاليم</em> إلى المحافظات',
            summary: "نظام الأقاليم التاريخي (٤٢ إقليماً) — جوهر التنظيم الإداري لمصر الفرعونية بكل ما تحمله من موروث ديني وجغرافي.",
            intro: "لأكثر من ثلاثة آلاف عام، قُسمت مصر إلى ٤٢ إقليماً (سبات)، يحكم كل منها حاكم إقليمي. استمرت حدودها من الأسرة الأولى حتى سقوط روما.",
            bgClass: 'mode-ancient',
            regionCount: '٤٢',
            yearRange: '٥٠٠٠ ق.م — ٣٠ ق.م'
        },
        {
            id: 'modern',
            title: 'المحافظات الـ <em>٢٧</em>',
            summary: "المنظومة الإدارية الحديثة (٢٧ محافظة) — الهيكل الجغرافي المعاصر للجمهورية الذي يجمع بين أصالة التاريخ ومتطلبات التمدن الرقمي.",
            intro: "تعكس المحافظات الـ ٢٧ اليوم الجغرافيا الفرعونية وواقع القرن الحادي والعشرين. بعضها كالأقصر يردد صدى أسلافه القدماء، وبعضها كبورسعيد من نتاج العصر الحديث.",
            bgClass: 'mode-modern',
            regionCount: '٢٧',
            yearRange: '١٩٥٣ م — الآن'
        }
    ],
    en: [
        {
            id: 'ancient',
            title: 'From <em>Nomes</em> to Governorates',
            summary: "Historical Nome System (42 Nomes) — The essence of Pharaonic administrative organization, carrying the full weight of its religious and geographical legacy.",
            intro: "For over 3000 years, Egypt was divided into 42 Nomes (Sepat), each ruled by a Nomarch. Their boundaries lasted from the 1st Dynasty until the fall of Rome.",
            bgClass: 'mode-ancient',
            regionCount: '42',
            yearRange: '5000 BC — 30 BC'
        },
        {
            id: 'modern',
            title: 'The <em>27</em> Governorates',
            summary: "Modern Administrative Framework (27 Governorates) — The contemporary geographic structure of the Republic, bridging historical authenticity with the requirements of digital urbanization.",
            intro: "Today's 27 Governorates reflect both Pharaonic geography and 21st-century realities. Some echo their ancient ancestors, others were born of modern needs.",
            bgClass: 'mode-modern',
            regionCount: '27',
            yearRange: '1953 AD — Present'
        }
    ],
    de: [
        {
            id: 'ancient',
            title: 'Vom <em>Gau</em> zum Gouvernement',
            summary: "Historisches Gausystem (42 Gaue) — Die Essenz der pharaonischen Verwaltungsorganisation, die das gesamte Gewicht ihres religiösen und geografischen Erbes in sich trägt.",
            intro: "Über 3000 Jahre lang war Ägypten in 42 Gaue (Sepat) unterteilt, die jeweils von einem Nomarchen regiert wurden. Ihre Grenzen hielten von der 1. Dynastie bis zum Fall Roms.",
            bgClass: 'mode-ancient',
            regionCount: '42',
            yearRange: '5000 v. Chr. — 30 v. Chr.'
        },
        {
            id: 'modern',
            title: 'Die <em>27</em> Gouvernements',
            summary: "Moderner administrativer Rahmen (27 Gouvernements) — Die zeitgenössische geografische Struktur der Republik, die historische Authentizität mit den Anforderungen der digitalen Urbanisierung verbindet.",
            intro: "Die heutigen 27 Gouvernements spiegeln sowohl die pharaonische Geographie als auch die Realitäten des 21. Jahrhunderts wider.",
            bgClass: 'mode-modern',
            regionCount: '27',
            yearRange: '1953 n. Chr. — Heute'
        }
    ]
};

let currentEraIndex = 0;

window.updateMode = function (index) {
    currentEraIndex = index;
    const mode = modesTrans[currentLang][index] || modesTrans['ar'][index];
    currentMode = mode.id;

    const t = translations[currentLang];

    if (body) body.className = mode.bgClass;

    const titleEl = document.getElementById('main-title');
    if (titleEl) titleEl.innerHTML = mode.title;

    if (modeSummary) modeSummary.textContent = mode.summary;

    const introEl = document.getElementById('intro-text');
    if (introEl) introEl.textContent = mode.intro;

    // 1. Sync Layer Panel Radios
    const eraRadios = document.querySelectorAll('input[name="era-layer"]');
    if (eraRadios.length > 0 && eraRadios[index]) {
        eraRadios[index].checked = true;
    }

    // 2. Sync Era Slider & Ticks (Inside Panel)
    const panelSlider = document.getElementById('panel-era-slider');
    if (panelSlider) {
        panelSlider.value = index;
        const pTicks = document.querySelectorAll('.panel-slider-labels .p-tick');
        pTicks.forEach((t, i) => t.classList.toggle('active', i === index));
    }


    // 3. Update HUD Data
    if (hudRegionCounter) {
        hudRegionCounter.textContent = mode.regionCount;
    }
    const hudModeLabel = document.getElementById('hud-mode-label');
    if (hudModeLabel) {
        const modeKeys = ['ancient_protocol', 'modern_protocol'];
        hudModeLabel.textContent = t[modeKeys[index]];
    }

    // 4. Update Layer Description in Panel
    const layerDesc = document.getElementById('layer-desc');
    if (layerDesc) {
        layerDesc.textContent = `${currentLang === 'ar' ? 'يتم عرض' : 'Displaying'}: ${mode.summary}`;
    }

    // 5. Cinematic transition effect to map
    const map = document.getElementById('egypt-map');
    if (map && typeof gsap !== 'undefined') {
        gsap.to(map, {
            opacity: 0.5, scale: 0.98, duration: 0.3, ease: 'power2.in', onComplete: () => {
                gsap.to(map, {
                    opacity: 1, scale: 1,
                    duration: 0.6, ease: 'back.out(1.2)'
                });
            }
        });
    }

    const allEraButtons = document.querySelectorAll('.era-btn');
    allEraButtons.forEach((btn, i) => btn.classList.toggle('active', i == index));

    if (comparisonMode && comparisonRegions.length > 0) {
        refreshComparisonClasses();
        if (comparisonRegions.length === 2) showComparisonResults();
    } else if (selectedRegionId) {
        showRegionDetails(selectedRegionId);
    } else {
        resetHUDHighlight();
    }

    updateHUDSearchPlaceholder();
    if (selectedRegionId || (comparisonMode && comparisonRegions.length > 0)) morphSymbols(currentMode);
}

function resetHUDHighlight() {
    const highlightBar = document.getElementById('hud-highlight-bar');
    if (highlightBar) {
        const label = highlightBar.querySelector('.highlight-label');
        const val = highlightBar.querySelector('.highlight-val');
        if (label) label.textContent = 'النظام نشط';
        if (val) val.textContent = '—';
    }
    const hudActiveName = document.getElementById('hud-active-name');
    if (hudActiveName) hudActiveName.textContent = '—';
}

const eraIcons = {
    ancient: {
        capital: `<path d="M3 21h18M3 7v1h18V7M5 8v10M9 8v10M15 8v10M19 8v10M2 4h20M2 1h20"/>`, // Temple
        population: `<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`, // Users
        area: `<path d="M12 2v20M2 12h20M12 2l4 4M12 2l-4 4M12 22l4-4M12 22l-4-4"/>`, // Compass
        heritage: `<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>` // Artifact
    },

    modern: {
        capital: `<path d="M3 21h18M9 21V9l3-4 3 4v12M9 13h6M9 17h6"/>`, // Building
        population: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
        area: `<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>`, // Screen/Map
        heritage: `<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>` // Star
    }
};

function morphSymbols(mode) {
    const icon1 = document.querySelector('#fact-icon-1 svg');
    const icon2 = document.querySelector('#fact-icon-2 svg');

    if (icon1 && eraIcons[mode]) {
        gsap.to(icon1, {
            opacity: 0, scale: 0.5, duration: 0.2, onComplete: () => {
                icon1.innerHTML = eraIcons[mode].capital;
                gsap.to(icon1, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.7)" });
            }
        });
    }
    if (icon2 && eraIcons[mode]) {
        gsap.to(icon2, {
            opacity: 0, scale: 0.5, duration: 0.2, delay: 0.1, onComplete: () => {
                icon2.innerHTML = eraIcons[mode].population;
                gsap.to(icon2, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.7)" });
            }
        });
    }
}

function setupHUDSearch() {
    const input = document.getElementById('hud-search-input');
    const results = document.getElementById('search-results');

    if (!input || !results) return;

    input.addEventListener('input', (e) => {
        const query = e.target.value.trim().toLowerCase();
        if (query.length < 1) {
            results.classList.add('hidden');
            results.innerHTML = '';
            return;
        }

        if (!appData) return;

        const matches = [];

        // 1. Search Nomes (Ancient) — enhanced with Greek names, deities, modern locations
        appData.nomes.forEach(nome => {
            const trans = nome.translations;
            const matchInAnyLang = Object.values(trans).some(t => {
                const nameStr = (t.egyptianName || '').toLowerCase();
                const commonStr = (t.commonName || '').toLowerCase();
                const capStr = (t.ancientCapital || '').toLowerCase();
                const greekStr = (t.greekName || '').toLowerCase();
                const deityStr = (t.associatedDeity || '').toLowerCase();
                const modernStr = (t.modernLocation || '').toLowerCase();
                const altNames = (t.alternateNames || []).join(' ').toLowerCase();
                return nameStr.includes(query) || commonStr.includes(query) || capStr.includes(query)
                    || greekStr.includes(query) || deityStr.includes(query) || modernStr.includes(query)
                    || altNames.includes(query);
            });

            if (matchInAnyLang) {
                const t = trans[currentLang] || trans.en;
                const enT = trans.en || {};
                const displayName = t.egyptianName || enT.egyptianName || (t.alternateNames ? t.alternateNames[0] : '') || 'Unknown Nome';
                const subParts = [];
                if (t.commonName || enT.commonName) subParts.push(t.commonName || enT.commonName);
                if (t.greekName || enT.greekName) subParts.push(t.greekName || enT.greekName);
                if (t.associatedDeity || enT.associatedDeity) subParts.push(`𓊹 ${t.associatedDeity || enT.associatedDeity}`);
                matches.push({
                    id: nome.id,
                    type: 'ancient',
                    name: displayName,
                    sub: subParts.join(' · '),
                    icon: '𓉐'
                });
            }
        });

        // 2. Search Governorates (Modern)
        appData.governorates.forEach(gov => {
            const trans = gov.translations;
            const matchInAnyLang = Object.values(trans).some(t => {
                const nameStr = (t.name || '').toLowerCase();
                const capStr = (t.capital || '').toLowerCase();
                return nameStr.includes(query) || capStr.includes(query);
            });

            if (matchInAnyLang) {
                const t = trans[currentLang] || trans.en;
                matches.push({
                    id: gov.id,
                    type: 'modern',
                    name: t.name || 'Unknown Governorate',
                    sub: t.capital || '',
                    icon: '📍'
                });
            }
        });

        // Sort: Exact matches first
        matches.sort((a, b) => {
            const aName = a.name.toLowerCase();
            const bName = b.name.toLowerCase();
            if (aName === query && bName !== query) return -1;
            if (bName === query && aName !== query) return 1;
            if (aName.startsWith(query) && !bName.startsWith(query)) return -1;
            if (bName.startsWith(query) && !aName.startsWith(query)) return 1;
            return 0;
        });

        const uniqueMatches = matches.slice(0, 6);

        if (uniqueMatches.length > 0) {
            const tMap = translations[currentLang] || translations.ar;
            results.innerHTML = uniqueMatches.map(m => `
                <div class="search-result-item" data-id="${m.id}" data-era="${m.type}">
                    <span class="res-icon">${m.icon}</span>
                    <div class="res-info">
                        <span class="res-name">${m.name}</span>
                        <span class="res-era">${m.sub}${m.sub ? ' • ' : ''}${m.type === 'ancient' ? tMap.era_ancient : tMap.era_modern}</span>
                    </div>
                </div>
            `).join('');
            results.classList.remove('hidden');

            results.querySelectorAll('.search-result-item').forEach(item => {
                item.addEventListener('click', () => {
                    const id = item.dataset.id;
                    const era = item.dataset.era;
                    const eraIdx = era === 'ancient' ? 0 : 1;

                    // Update global state to ensure highlighting persists
                    if (typeof selectedRegionId !== 'undefined') {
                        selectedRegionId = id;
                    }

                    if (window.currentMode !== era) {
                        updateMode(eraIdx);
                    }

                    if (typeof showRegionDetails === 'function') {
                        // 1. Force tablet-ready state for panel visibility
                        document.body.classList.add('tablet-ready');

                        // 2. Animate tablet to its final 'ready' transform (sync with onScroll logic)
                        const tablet = document.querySelector('#hero-tablet .tablet-container');
                        if (tablet && typeof gsap !== 'undefined') {
                            gsap.to(tablet, {
                                rotateX: 0,
                                translateY: 70, // targetLift at scrollProgress = 1
                                translateX: 0,
                                scale: 1.15 * 0.95,
                                duration: 0.8,
                                ease: "power2.out",
                                overwrite: 'auto'
                            });
                        }

                        // 3. Show the actual data
                        showRegionDetails(id);
                    }

                    input.value = '';
                    results.classList.add('hidden');
                });
            });
        } else {
            results.classList.add('hidden');
        }
    });

    // Close results on click outside and ESC
    document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !results.contains(e.target)) {
            results.classList.add('hidden');
        }
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            results.classList.add('hidden');
            input.blur();
        }
    });
}

function updateHUDSearchPlaceholder() {
    const input = document.getElementById('hud-search-input');
    if (!input) return;
    const t = translations[currentLang];
    const placeholders = {
        ancient: t.search_ancient,
        modern: t.search_modern
    };
    input.placeholder = placeholders[currentMode] || t.search_placeholder;
}

/**
 * Core function to find data for a region based on its SVG ID and current mode.
 * Checks appData (from data.json) first, then falls back to regionsData.
 */
function findRegionData(id, mode) {
    const mapIdToGovId = {
        'cairo': 'gov_01', 'giza': 'gov_02', 'alexandria': 'gov_03', 'dakahlia': 'gov_04',
        'red-sea': 'gov_05', 'beheira': 'gov_06', 'fayyum': 'gov_07', 'gharbiah': 'gov_08',
        'ismailia': 'gov_09', 'menofia': 'gov_10', 'minya': 'gov_11', 'qalyubia': 'gov_12',
        'new-valley': 'gov_13', 'suez': 'gov_14', 'aswan': 'gov_15', 'asyut': 'gov_16',
        'benisuef': 'gov_17', 'port-said': 'gov_18', 'damietta': 'gov_19', 'sharqia': 'gov_20',
        'south-sinai': 'gov_21', 'kafr-el-sheikh': 'gov_22', 'matrouh': 'gov_23', 'luxor': 'gov_24',
        'qena': 'gov_25', 'north-sinai': 'gov_26', 'sohag': 'gov_27'
    };

    if (appData) {
        // Handle database IDs directly
        if (id.startsWith('gov_')) {
            const gov = appData.governorates.find(g => g.id === id);
            if (gov) return extractGovInfo(gov);
        }
        if (id.startsWith('nome_')) {
            const nome = appData.nomes.find(n => n.id === id);
            if (nome) return extractNomeInfo(nome);
        }

        const normalizedId = id.toLowerCase().replace(/-/g, ' ');
        const govId = mapIdToGovId[id.toLowerCase()];

        if (mode === 'modern') {
            const gov = appData.governorates.find(g => g.id === govId);
            if (gov) return extractGovInfo(gov);
        } else if (mode === 'ancient') {
            const gov = appData.governorates.find(g => g.id === govId);
            const enGovName = gov ? gov.translations.en.name.toLowerCase() : '';

            let nome = appData.nomes.find(n => {
                const enTrans = n.translations.en;
                if (!enTrans) return false;
                const modernLoc = enTrans.modernLocation ? enTrans.modernLocation.toLowerCase() : '';
                const commonName = enTrans.commonName ? enTrans.commonName.toLowerCase() : '';

                return modernLoc.includes(normalizedId) ||
                    commonName === normalizedId ||
                    (enGovName && modernLoc.includes(enGovName));
            });

            // Comprehensive mapping: SVG map IDs → nomes.json IDs
            if (!nome) {
                const mapIdToNomeId = {
                    // Memphis / Cairo / Giza area
                    'cairo': 'nome_02', 'giza': 'nome_01', 'helwan': 'nome_01',
                    // Lower Egypt Delta Nomes
                    'qalyubia': 'nome_10',      // Athribis
                    'beheira': 'nome_07',        // Metelis / Hermopolis Parva
                    'gharbiah': 'nome_05',       // Sais
                    'menofia': 'nome_04',        // Prosopis
                    'kafr-el-sheikh': 'nome_06', // Xois
                    'dakahlia': 'nome_16',       // Mendes
                    'damietta': 'nome_17',       // Diospolis Inferior
                    'sharqia': 'nome_18',        // Bubastis / Eastern Harpoon
                    'port-said': 'nome_14',      // Sile / Sethroe
                    'alexandria': 'nome_03',     // Apis
                    'ismailia': 'nome_08',       // Heroopolis
                    'suez': 'nome_08',           // Eastern border
                    // Upper Egypt Nomes
                    'aswan': 'nome_21',          // Ta-Seti
                    'luxor': 'nome_24',          // Waset (Thebes)
                    'qena': 'nome_26',           // Dendera
                    'sohag': 'nome_28',          // Abydos
                    'asyut': 'nome_33',          // Lycopolis
                    'minya': 'nome_35',          // Hermopolis Magna
                    'benisuef': 'nome_40',       // Heracleopolis
                    'fayyum': 'nome_41',         // Crocodilopolis
                    // Frontiers / Large Territories
                    'new-valley': 'nome_33',     // Lycopolis (covers oases)
                    'matrouh': 'nome_03',        // Apis (Western frontier)
                    'red-sea': 'nome_31',        // Panopolis / Coptos routes
                    'north-sinai': 'nome_14',    // Sile (Gateway)
                    'south-sinai': 'nome_14'     // Eastern Frontier
                };

                const nomeId = mapIdToNomeId[id];
                if (nomeId) {
                    nome = appData.nomes.find(n => n.id === nomeId);
                }
            }

            if (nome) return extractNomeInfo(nome);
        }
    }

    function extractGovInfo(gov) {
        const t = gov.translations[currentLang] || gov.translations['en'];
        return {
            id: gov.id,
            name: t.name,
            capital: t.capital,
            detail: t.shortHistory,
            period: t.period,
            status_label: t.capitalStatus,
            stats: t.importance,
            events: t.majorEvents,
            sites: t.keySites,
            artifacts: t.artifactRange,
            deity: t.associatedDeity,
            nile: t.nileRelation,
            economy: t.economicBase,
            education: t.educationalReferences,
            symbol: t.symbol,
            famous: t.famousFigures ? t.famousFigures.join(', ') : '',
            altNames: t.alternateNames ? t.alternateNames.join(', ') : '',
            related: t.linkedRegionsOrNames ? t.linkedRegionsOrNames.join(', ') : ''
        };
    }

    function extractNomeInfo(nome) {
        const t = nome.translations[currentLang] || nome.translations['en'];
        const enT = nome.translations['en'] || {};
        // Handle incomplete nome entries (some only have extended fields)
        const eName = t.egyptianName || enT.egyptianName || '';
        const cName = t.commonName || enT.commonName || (t.alternateNames ? t.alternateNames[0] : '') || '';
        const displayName = eName && cName ? `${eName} (${cName})` : (eName || cName || `Nome ${nome.number || ''}`);
        return {
            id: nome.id,
            name: displayName,
            capital: t.ancientCapital || enT.ancientCapital || '',
            detail: t.shortHistory || enT.shortHistory || '',
            period: t.associatedRulerPeriod || enT.associatedRulerPeriod || '',
            status_label: t.capitalStatus || enT.capitalStatus || '',
            stats: t.importance || t.translation || enT.importance || enT.translation || '',
            events: t.majorEvents || enT.majorEvents || '',
            sites: t.keySites || enT.keySites || '',
            symbol: t.symbol || t.egyptianName || enT.symbol || enT.egyptianName || '',
            artifacts: t.artifactRange || enT.artifactRange || '',
            deity: t.associatedDeity || enT.associatedDeity || '',
            nile: t.nileRelation || enT.nileRelation || '',
            economy: t.economicBase || enT.economicBase || '',
            education: t.educationalReferences || enT.educationalReferences || '',
            famous: (t.famousFigures || enT.famousFigures || []).join(', '),
            altNames: (t.alternateNames || enT.alternateNames || []).join(', '),
            related: '',
            regionType: t.regionClassification || t.regionType || enT.regionClassification || enT.regionType || '',
            greekName: t.greekName || enT.greekName || '',
            modernLocation: t.modernLocation || enT.modernLocation || '',
            notes: t.notes || enT.notes || '',
            nomeType: nome.nomeType,
            nomeNumber: nome.number,
            translation: t.translation || enT.translation || '',
            mainCity: t.mainCity || enT.mainCity || '',
            keyNotes: t.keyNotes || enT.keyNotes || ''
        };
    }

    const data = regionsData[id];
    if (data) {
        if (data[currentLang] && data[currentLang][mode]) return data[currentLang][mode];
        if (data[mode]) return data[mode];
    }
    return null;
}

/**
 * Maps a database ID (nome_XX or gov_XX) to its primary SVG map path ID.
 */
function getMapIdFromDataId(dbId) {
    if (!dbId) return null;
    if (!dbId.startsWith('gov_') && !dbId.startsWith('nome_')) return dbId;

    const govIdToMapId = {
        'gov_01': 'cairo', 'gov_02': 'giza', 'gov_03': 'alexandria', 'gov_04': 'dakahlia',
        'gov_05': 'red-sea', 'gov_06': 'beheira', 'gov_07': 'fayyum', 'gov_08': 'gharbiah',
        'gov_09': 'ismailia', 'gov_10': 'menofia', 'gov_11': 'minya', 'gov_12': 'qalyubia',
        'gov_13': 'new-valley', 'gov_14': 'suez', 'gov_15': 'aswan', 'gov_16': 'asyut',
        'gov_17': 'benisuef', 'gov_18': 'port-said', 'gov_19': 'damietta', 'gov_20': 'sharqia',
        'gov_21': 'south-sinai', 'gov_22': 'kafr-el-sheikh', 'gov_23': 'matrouh', 'gov_24': 'luxor',
        'gov_25': 'qena', 'gov_26': 'north-sinai', 'gov_27': 'sohag'
    };
    if (govIdToMapId[dbId]) return govIdToMapId[dbId];

    const nomeIdToMapId = {
        'nome_01': 'cairo', 'nome_03': 'alexandria', 'nome_04': 'menofia',
        'nome_05': 'gharbiah', 'nome_06': 'kafr-el-sheikh', 'nome_07': 'beheira',
        'nome_08': 'sharqia', 'nome_10': 'qalyubia', 'nome_14': 'port-said',
        'nome_16': 'dakahlia', 'nome_17': 'damietta',
        'nome_21': 'aswan', 'nome_24': 'luxor', 'nome_26': 'qena',
        'nome_28': 'sohag', 'nome_33': 'asyut', 'nome_35': 'minya',
        'nome_40': 'benisuef', 'nome_41': 'fayyum'
    };
    if (nomeIdToMapId[dbId]) return nomeIdToMapId[dbId];

    return dbId;
}

window.showRegionDetails = function (id) {
    console.log("Parsing data-stream for region:", id);
    if (comparisonMode) {
        handleComparisonSelection(id);
        return;
    }

    const t = translations[currentLang];
    const modeData = findRegionData(id, currentMode);
    const panelBody = document.querySelector('.panel-body');
    if (panelBody) panelBody.scrollTop = 0;

    if (!modeData) {
        panelContent?.classList.add('hidden');
        panelPlaceholder?.classList.remove('hidden');
        const emptyTitle = panelPlaceholder?.querySelector('.empty-title');
        const emptySub = panelPlaceholder?.querySelector('.empty-sub');
        if (emptyTitle) emptyTitle.textContent = t.empty_title || t.empty_title_default;
        if (emptySub) emptySub.textContent = t.empty_sub || t.empty_sub_default;
        return;
    }

    panelPlaceholder?.classList.add('hidden');
    panelContent?.classList.remove('hidden');

    // 1. Dynamic Label Translation
    const labelMapping = {
        'label-capital': t.panel_capital,
        'label-stats': t.panel_significance,
        'label-sites': t.panel_sites,
        'label-record': t.panel_record,
        'label-events': t.panel_events,
        'label-artifacts': t.panel_artifacts,
        'label-status': t.panel_classification,
        'label-status-alt': t.panel_classification,
        'label-symbol': t.panel_symbol,
        'label-symbol-alt': t.panel_symbol,
        'label-economy': t.panel_economy,
        'label-deity': t.panel_deity,
        'label-nile': t.panel_nile,
        'label-education': t.panel_education,
        'label-famous': t.panel_famous_figures,
        'label-alt-names': t.panel_alt_names,
        'label-related': t.panel_related
    };

    Object.keys(labelMapping).forEach(key => {
        const el = document.getElementById(key);
        if (el) el.textContent = labelMapping[key];
    });

    // 2. Header and Basic Info
    const cleanName = modeData.name.replace(/\(.*\)/, '').trim();
    const regionNameEl = document.getElementById('region-name');
    if (regionNameEl) regionNameEl.textContent = cleanName;

    const hudActiveName = document.getElementById('hud-active-name');
    if (hudActiveName) hudActiveName.textContent = cleanName;

    const regionPeriodEl = document.getElementById('region-period');
    if (regionPeriodEl) {
        if (currentMode === 'ancient' && modeData.greekName) {
            // Show Greek name and period for ancient nomes
            regionPeriodEl.innerHTML = `<span style="color: rgb(var(--era-glow)); font-weight: 700;">${modeData.greekName}</span> · ${modeData.period || ''}`;
        } else {
            regionPeriodEl.textContent = modeData.period || '';
        }
    }

    // 3. Nome Specifics (Symbol + Number Badge)
    const symbolBox = document.getElementById('region-symbol-box');
    const nomeSymbol = document.getElementById('region-nome-symbol');
    const symbolNode = document.getElementById('node-nome-details');
    const symbolVal = document.getElementById('region-symbol-val');

    if ((currentMode === 'ancient' || currentMode === 'modern') && modeData.symbol) {
        const dispSymbol = modeData.symbol.includes('(') ? modeData.symbol.split('(')[0].trim() : modeData.symbol;
        if (nomeSymbol) nomeSymbol.textContent = dispSymbol;
        if (symbolVal) symbolVal.textContent = dispSymbol;
        symbolBox?.classList.remove('hidden');
        if (symbolNode) symbolNode.style.display = 'flex';
    } else {
        symbolBox?.classList.add('hidden');
        if (symbolNode) symbolNode.style.display = 'none';
    }

    // 4. Tab Values
    const capEl = document.getElementById('region-capital'); if (capEl) capEl.textContent = modeData.capital || '—';
    const statsEl = document.getElementById('region-stats'); if (statsEl) statsEl.textContent = modeData.stats || '—';
    const sitesEl = document.getElementById('region-sites'); if (sitesEl) sitesEl.textContent = modeData.sites || '—';
    const detailEl = document.getElementById('region-detail'); if (detailEl) detailEl.textContent = modeData.detail || '—';
    const eventsEl = document.getElementById('timeline-events'); if (eventsEl) eventsEl.textContent = modeData.events || '—';
    const artifactsEl = document.getElementById('region-artifacts'); if (artifactsEl) artifactsEl.textContent = modeData.artifacts || '—';
    const statusValEl = document.getElementById('region-status'); if (statusValEl) statusValEl.textContent = modeData.status_label || '—';
    const statusAltValEl = document.getElementById('region-status-alt'); if (statusAltValEl) statusAltValEl.textContent = modeData.status_label || '—';

    // New Fields
    const deityEl = document.getElementById('region-deity'); if (deityEl) deityEl.textContent = modeData.deity || '—';
    const nileEl = document.getElementById('region-nile'); if (nileEl) nileEl.textContent = modeData.nile || '—';
    const economyEl = document.getElementById('region-economy'); if (economyEl) economyEl.textContent = modeData.economy || '—';
    const educationEl = document.getElementById('region-education'); if (educationEl) educationEl.textContent = modeData.education || '—';
    const symbolAltEl = document.getElementById('region-symbol-alt'); if (symbolAltEl) symbolAltEl.textContent = modeData.symbol || '—';
    const famousEl = document.getElementById('region-famous'); if (famousEl) famousEl.textContent = modeData.famous || '—';
    const altNamesEl = document.getElementById('region-alt-names'); if (altNamesEl) altNamesEl.textContent = modeData.altNames || '—';
    const relatedEl = document.getElementById('region-related'); if (relatedEl) relatedEl.textContent = modeData.related || '—';

    // Ancient-mode: Show modern location in the capital field as context
    if (currentMode === 'ancient' && modeData.modernLocation && capEl) {
        capEl.innerHTML = `${modeData.capital || '—'} <span style="font-size: 0.72rem; opacity: 0.5; font-weight: 500;">← ${modeData.modernLocation}</span>`;
    }

    // Hide empty nodes dynamically
    const relatedNode = document.getElementById('region-related')?.closest('.data-node');
    if (relatedNode) relatedNode.style.display = modeData.related ? 'flex' : 'none';

    // 5. Badge/Tag Logic — enriched for ancient mode
    const eraBadge = document.getElementById('era-badge');
    const regionType = document.getElementById('region-type');
    if (eraBadge && regionType) {
        if (currentMode === 'ancient') { eraBadge.textContent = t.era_ancient_badge; regionType.textContent = t.type_ancient; }
        else { eraBadge.textContent = t.era_modern_badge; regionType.textContent = t.type_modern; }
    }

    const areaBadges = document.getElementById('area-badges');
    if (areaBadges) {
        let badgesHTML = '';
        if (currentMode === 'ancient') {
            // Nome-specific rich badges
            if (modeData.nomeType) {
                const typeLabel = modeData.nomeType === 'upper'
                    ? (currentLang === 'ar' ? 'مصر العليا' : currentLang === 'de' ? 'Oberägypten' : 'Upper Egypt')
                    : (currentLang === 'ar' ? 'مصر السفلى' : currentLang === 'de' ? 'Unterägypten' : 'Lower Egypt');
                badgesHTML += `<div class="area-chip geo">${typeLabel}</div>`;
            }
            if (modeData.nomeNumber) {
                const numLabel = currentLang === 'ar' ? `الإقليم ${modeData.nomeNumber}` : `Nome #${modeData.nomeNumber}`;
                badgesHTML += `<div class="area-chip">${numLabel}</div>`;
            }
            if (modeData.deity) {
                badgesHTML += `<div class="area-chip">𓊹 ${modeData.deity}</div>`;
            }
            if (modeData.translation) {
                badgesHTML += `<div class="area-chip" style="opacity:0.7;">«${modeData.translation}»</div>`;
            }
            if (modeData.keyNotes) {
                badgesHTML += `<div class="area-chip">${modeData.keyNotes}</div>`;
            }
        } else {
            if (modeData.capitalStatus) badgesHTML += `<div class="area-chip geo">${modeData.capitalStatus}</div>`;
        }
        areaBadges.innerHTML = badgesHTML;
    }

    // 6. UI Synchronization & Animations
    morphSymbols(currentMode);
    updateHUDSearchPlaceholder();

    document.querySelectorAll('.tab-btn').forEach((b, i) => b.classList.toggle('active', i === 0));
    document.querySelectorAll('.tab-pane').forEach((p) => p.classList.toggle('active', p.id === 'pane-overview'));

    if (typeof gsap !== 'undefined') {
        const nodes = document.querySelectorAll('.data-node');
        const containers = ['.gov-header', '.gov-tabs', '.gov-record', '.gov-timeline', '.gov-tags'];
        gsap.fromTo([nodes, ...containers],
            { opacity: 0, y: 10, filter: 'blur(4px)' },
            { opacity: 1, y: 0, filter: 'blur(0)', duration: 0.4, stagger: 0.03, ease: "power2.out", clearProps: "all", overwrite: true }
        );
    }

    // Wiki Link Update
    const wikiLink = document.getElementById('wiki-link');
    if (wikiLink) {
        const prefix = t.wiki_prefix || (currentLang === 'ar' ? 'https://ar.wikipedia.org/wiki/' : 'https://en.wikipedia.org/wiki/');
        const searchTerm = cleanName.replace(/إقليم|محافظة|ثغر|Governorate|Nome|Provinz/, '').trim();
        wikiLink.href = `${prefix}${encodeURIComponent(searchTerm)}`;
    }

    // Toggle selected class on map paths
    const mapHighlightId = getMapIdFromDataId(id);
    regionPaths.forEach(path => path.classList.toggle('selected', path.id === mapHighlightId));

    // Optional: Visual pulse effect for search results
    const activePath = document.getElementById(mapHighlightId);
    if (activePath && typeof gsap !== 'undefined') {
        gsap.fromTo(activePath,
            { filter: 'brightness(1.5) drop-shadow(0 0 10px rgba(255,215,0,0.8))' },
            { filter: 'brightness(1) drop-shadow(0 0 0px transparent)', duration: 1.5, ease: "power2.out" }
        );
    }
}

function setupEventListeners() {
    // Zoom and Layer Controls
    let currentZoom = 1.13;
    const mapEl = document.getElementById('egypt-map');

    document.getElementById('btn-zoom-in')?.addEventListener('click', () => {
        if (currentZoom < 4) currentZoom += 0.3;
        if (mapEl) mapEl.style.transform = `scale(${currentZoom})`;
    });

    document.getElementById('btn-zoom-out')?.addEventListener('click', () => {
        if (currentZoom > 0.7) currentZoom -= 0.3;
        if (mapEl) mapEl.style.transform = `scale(${currentZoom})`;
    });

    document.getElementById('btn-layer-toggle')?.addEventListener('click', () => {
        toggleLayerPanel();
    });

    // Detail Panel Actions (Delegation)
    document.getElementById('detail-panel')?.addEventListener('click', (e) => {
        const target = e.target;

        // 1. Close Button
        const closeBtn = target.closest('.panel-close-btn');
        if (closeBtn) {
            if (selectedRegionId) {
                unselectRegion(selectedRegionId);
            } else if (typeof toggleComparisonMode === 'function') {
                toggleComparisonMode();
            }
            return;
        }

        // 2. Tab Navigation
        const tabBtn = target.closest('.tab-btn');
        if (tabBtn) {
            const tab = tabBtn.dataset.tab;
            if (!tab) return;

            const targetPane = document.getElementById(`pane-${tab}`);
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b === tabBtn));
            document.querySelectorAll('.tab-pane').forEach(p => p.classList.toggle('active', p === targetPane));

            if (targetPane && typeof gsap !== 'undefined') {
                gsap.fromTo(targetPane, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
            }
        }
    });

    if (slider) {
        const ticks = document.querySelectorAll('.hero-timeline-container .tick');
        slider.addEventListener('input', () => {
            const val = parseInt(slider.value);
            updateMode(val);
            if (ticks.length > 0) {
                ticks.forEach((t, i) => t.classList.toggle('active', i === val));
            }
        });
    }
    eraBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const pos = parseInt(btn.dataset.pos);
            if (slider) {
                slider.value = pos;
                const ticks = document.querySelectorAll('.hero-timeline-container .tick');
                if (ticks.length > 0) {
                    ticks.forEach((t, i) => t.classList.toggle('active', i === pos));
                }
            }
            updateMode(pos);
        });
    });

    const bcItems = document.querySelectorAll('.bc-item');
    bcItems.forEach(item => {
        item.addEventListener('click', () => {
            if (item.dataset.pos !== undefined) {
                const pos = parseInt(item.dataset.pos);
                if (slider) {
                    slider.value = pos;
                    const ticks = document.querySelectorAll('.hero-timeline-container .tick');
                    if (ticks.length > 0) {
                        ticks.forEach((t, i) => t.classList.toggle('active', i === pos));
                    }
                }
                updateMode(pos);
            }
        });
        item.style.cursor = 'pointer';
    });
    // ===== ENHANCED MAP INTERACTION LOGIC =====
    // Single click opens region details directly. Re-clicking deselects.
    regionPaths.forEach(path => {
        path.setAttribute('tabindex', '0');
        path.setAttribute('role', 'button');
        path.setAttribute('aria-label', regionsData[path.id]?.[currentMode]?.name || path.id);

        path.addEventListener('click', (e) => {
            e.stopPropagation();

            if (comparisonMode) {
                handleComparisonSelection(path.id);
                return;
            }

            // Toggle: re-clicking same region deselects
            if (selectedRegionId === path.id) {
                unselectRegion(path.id);
                return;
            }

            // Select new region and open details
            selectedRegionId = path.id;

            // Ensure tablet-ready so detail panel is visible
            if (!document.body.classList.contains('tablet-ready')) {
                document.body.classList.add('tablet-ready');
            }

            // Pulse highlight effect on the selected path
            if (typeof gsap !== 'undefined') {
                gsap.fromTo(path,
                    { filter: 'brightness(1.8) drop-shadow(0 0 25px rgba(var(--era-glow), 0.9))' },
                    { filter: '', duration: 1.2, ease: "power2.out" }
                );
            }

            // Update bubble with region name
            const t = translations[currentLang];
            const data = regionsData[path.id];
            if (data) {
                const name = data[currentMode]?.name || path.id;
                setBubble(name, 'var(--c-accent)', '#000');
            }

            // Open the detail panel
            window.showRegionDetails(path.id);

            // On small screens, scroll the detail panel into view
            if (window.innerWidth <= 1200) {

                if (panel) {
                    setTimeout(() => {
                        if (window.lenis) {
                            window.lenis.scrollTo(panel, { offset: -20, duration: 0.8 });
                        } else {
                            panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                    }, 150);
                }
            }
        });

        // Keyboard: Enter/Space opens details
        path.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectedRegionId = path.id;
                if (!document.body.classList.contains('tablet-ready')) {
                    document.body.classList.add('tablet-ready');
                }
                window.showRegionDetails(path.id);
            }
            // Arrow key navigation between adjacent regions
            if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                e.preventDefault();
                const paths = Array.from(regionPaths);
                const idx = paths.indexOf(path);
                const next = paths[(idx + 1) % paths.length];
                if (next) next.focus();
            }
            if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                e.preventDefault();
                const paths = Array.from(regionPaths);
                const idx = paths.indexOf(path);
                const prev = paths[(idx - 1 + paths.length) % paths.length];
                if (prev) prev.focus();
            }
            if (e.key === 'Escape') {
                if (selectedRegionId) unselectRegion(selectedRegionId);
                path.blur();
            }
        });

        // Double-click kept as accelerator (same behavior, prevents text selection)
        path.addEventListener('dblclick', (e) => {
            e.preventDefault();
            e.stopPropagation();
        });

        // Hover tooltip — era-aware, localized hints
        path.addEventListener('mouseenter', () => {
            if (tooltip) {
                const hintText = currentLang === 'ar' ? 'انقر للاستكشاف'
                    : currentLang === 'de' ? 'Klicken zum Erkunden'
                        : 'Click to explore';
                const eraIcon = currentMode === 'ancient' ? '𓉐' : '📍';

                // Try to get rich data for the tooltip
                let tooltipName = path.id;
                let tooltipSub = '';
                let tooltipExtra = '';

                if (currentMode === 'ancient' && appData && appData.nomes.length > 0) {
                    const nomeData = findRegionData(path.id, 'ancient');
                    if (nomeData) {
                        tooltipName = nomeData.name || path.id;
                        const parts = [];
                        if (nomeData.greekName) parts.push(nomeData.greekName);
                        if (nomeData.nomeNumber) parts.push(`#${nomeData.nomeNumber}`);
                        tooltipSub = parts.join(' · ');
                        if (nomeData.deity) tooltipExtra = `𓊹 ${nomeData.deity}`;
                    }
                } else {
                    const data = regionsData[path.id];
                    tooltipName = data?.[currentLang]?.[currentMode]?.name || data?.[currentMode]?.name || path.id;
                }

                tooltip.innerHTML = `
                    <div style="font-weight: 800; font-size: 1rem; display: flex; align-items: center; gap: 6px;">
                        <span style="font-size: 1.1rem;">${eraIcon}</span> ${tooltipName}
                    </div>
                    ${tooltipSub ? `<div style="font-size: 0.62rem; opacity: 0.7; margin-top: 2px; letter-spacing: 0.3px; color: rgb(var(--era-glow));">${tooltipSub}</div>` : ''}
                    ${tooltipExtra ? `<div style="font-size: 0.6rem; opacity: 0.55; margin-top: 2px;">${tooltipExtra}</div>` : ''}
                    <div style="font-size: 0.55rem; opacity: 0.45; margin-top: 4px; letter-spacing: 0.5px; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 4px;">${hintText}</div>
                `;
                tooltip.classList.add('visible');
            }

            // Subtle neighbor dimming for focus
            if (!selectedRegionId) {
                regionPaths.forEach(rp => {
                    if (rp !== path) rp.style.opacity = '0.4';
                });
            }
        });

        path.addEventListener('mousemove', (e) => {
            // Position handled by global ticker in index.html for performance
        });

        path.addEventListener('mouseleave', () => {
            if (tooltip) tooltip.classList.remove('visible');
            // Restore neighbor opacity
            regionPaths.forEach(rp => {
                rp.style.opacity = '';
            });
        });
    });

    // Clicking empty map area deselects the current region
    const mapSvg = document.getElementById('egypt-map');
    if (mapSvg) {
        mapSvg.addEventListener('click', (e) => {
            // Only fire if the click target is NOT a region path
            if (!e.target.classList.contains('region') && selectedRegionId) {
                unselectRegion(selectedRegionId);
            }
        });
    }

    // Move universal listeners OUTSIDE the region loop
    const panelBody = document.querySelector('.panel-body');
    const scrollProgress = document.querySelector('.panel-scroll-progress');
    const scrollHint = document.querySelector('.scroll-hint');

    if (panelBody) {
        panelBody.addEventListener('scroll', () => {
            if (scrollProgress) {
                const totalHeight = panelBody.scrollHeight - panelBody.clientHeight;
                if (totalHeight <= 0) {
                    scrollProgress.style.width = '0%';
                } else {
                    const progress = (panelBody.scrollTop / totalHeight) * 100;
                    scrollProgress.style.width = progress + '%';
                }
            }

            if (scrollHint) {
                if (panelBody.scrollTop > 20) {
                    scrollHint.classList.add('hidden');
                } else if (panelBody.scrollHeight > panelBody.clientHeight) {
                    scrollHint.classList.remove('hidden');
                }
            }

            const header = document.querySelector('.gov-header');
            if (header) {
                if (panelBody.scrollTop > 40) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            }
        });

        panelBody.addEventListener('mouseenter', () => {
            if (window.lenis && panelBody.scrollHeight > panelBody.clientHeight) {
                window.lenis.stop();
            }
        });

        panelBody.addEventListener('mouseleave', () => {
            if (window.lenis) {
                window.lenis.start();
            }
        });
    }

    // Tab switching listener removed here as it is now handled by delegation in setupEventListeners

    // Footer Era Links - set up once
    document.querySelectorAll('.footer-era-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pos = parseInt(link.dataset.pos);
            if (typeof window.updateMode === 'function') {
                window.updateMode(pos);
            }
            if (window.slider) window.slider.value = pos;

            const hero = document.getElementById('hero');
            if (hero) {
                if (window.lenis) window.lenis.scrollTo(hero, { duration: 1.2 });
                else hero.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Footer Back to Top - set up once
    const btt = document.getElementById('footer-back-to-top');
    if (btt) {
        btt.addEventListener('click', (e) => {
            e.preventDefault();
            if (window.lenis) {
                window.lenis.scrollTo(0, { duration: 1.5 });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }
}

// Initialize
function initialize() {
    // Core map functionality MUST run first
    try {
        init();
    } catch (e) {
        console.error('Map init failed:', e);
    }

    // Smooth scroll (Lenis) and Global GSAP config
    try {
        if (typeof gsap !== 'undefined') {
            gsap.config({ force3D: true, autoSleep: 60 });
            if (typeof ScrollTrigger !== 'undefined') {
                ScrollTrigger.config({
                    limitCallbacks: true,
                    ignoreMobileResize: true,
                    syncInterval: 100,
                    autoTunnel: true,
                    fastScrollEnd: true
                });
            }
        }
        if (typeof Lenis !== 'undefined') {
            window.lenis = new Lenis({
                lerp: 0.05,            // Synchronized with index.html (slower/smoother)
                duration: 1.5,
                touchMultiplier: 1.2,
                wheelMultiplier: 0.8,
                syncTouch: true,
                smoothTouch: true,      // Enabled for better mobile experience
                smoothWheel: true,
                autoRaf: true
            });

            const progressBar = document.querySelector('.scroll-progress-bar');
            let scrollTimeout;

            // Optimized scroll listener
            window.lenis.on('scroll', ({ velocity, progress }) => {
                if (progressBar) {
                    progressBar.style.width = `${progress * 100}%`;
                }

                // Debounced class toggle to prevent excessive reflows
                if (Math.abs(velocity) > 8) {
                    if (!document.body.classList.contains('is-scrolling')) {
                        document.body.classList.add('is-scrolling');
                    }
                    clearTimeout(scrollTimeout);
                    scrollTimeout = setTimeout(() => {
                        document.body.classList.remove('is-scrolling');
                    }, 150);
                }
            });

            // No manual RAF needed if autoRaf is true, but keep it for ScrollTrigger if needed
            function raf(time) {
                if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.update();
                requestAnimationFrame(raf);
            }
            requestAnimationFrame(raf);
        }
    } catch (e) {
        console.warn('Smooth scroll initialization failed:', e);
    }

    // Optimized Tablet tilt using GSAP (better sync with ticker)
    try {
        const tablet = document.querySelector('#hero-tablet .tablet-container');
        if (tablet && typeof gsap !== 'undefined') {
            let scrollProgress = 0;
            const onScroll = () => {
                const top = window.pageYOffset || document.documentElement.scrollTop;
                const hero = document.querySelector('.hero');
                const scrollThreshold = hero ? hero.offsetHeight * 0.3 : 300;
                scrollProgress = Math.min(top / scrollThreshold, 1);

                if (scrollProgress >= 1) document.body.classList.add('tablet-ready');
                else document.body.classList.remove('tablet-ready');

                const targetRot = 35 * (1 - scrollProgress);
                const targetLift = -60 + (scrollProgress * 130);
                const targetShiftX = -210 * (1 - scrollProgress);
                const finalScale = scrollProgress >= 1 ? (1.15 * 0.95) : 1.15;

                gsap.to(tablet, {
                    rotateX: targetRot,
                    translateY: targetLift,
                    translateX: targetShiftX,
                    scale: finalScale,
                    rotateY: 0, // Ensure rotateY is reset from any previous mouse movement
                    duration: 0.8,
                    ease: "power2.out",
                    overwrite: 'auto'
                });
            };

            window.addEventListener('scroll', onScroll, { passive: true });
            onScroll();
        }
    } catch (e) {
        console.warn('Tablet tilt effect failed:', e);
    }

    // Nav scroll and Preloader removal
    try {
        const nav = document.querySelector('.site-nav');
        if (nav) {
            let isScrolled = false;
            const scrollSource = window.lenis || window;
            const handleScroll = () => {
                const scrollY = window.lenis?.scroll || window.scrollY;
                const hero = document.querySelector('.hero');
                const heroHeight = hero ? hero.offsetHeight : 800;

                // Toggle past-hero class when we scroll past the threshold
                // We use heroHeight - 80 to transition slightly before the very end
                nav.classList.toggle('past-hero', scrollY > (heroHeight - 80));

                const hasScrolled = scrollY > 50;
                if (hasScrolled !== isScrolled) {
                    isScrolled = hasScrolled;
                    nav.classList.toggle('scrolled', isScrolled);
                }
            };
            if (window.lenis) window.lenis.on('scroll', handleScroll);
            else window.addEventListener('scroll', handleScroll, { passive: true });
            handleScroll(); // Initial check
        }

        const preloader = document.getElementById('preloader');
        // Preloader now strictly handled by startJourney() 
        // No automatic removal here anymore as per request

        // 🟢 Here-bubble follows cursor over hero & interacts with elements
        const heroSection = document.querySelector('.hero');
        if (heroBubble && heroSection) {
            document.addEventListener('mousemove', (e) => {
                heroBubble.style.left = e.clientX + 'px';
                heroBubble.style.top = e.clientY + 'px';
            });

            heroSection.addEventListener('mouseenter', () => {
                const t = translations[currentLang];
                heroBubble.style.opacity = '1';
                const xOffset = t.dir === 'rtl' ? '12px' : '-12px';
                const xTrans = t.dir === 'rtl' ? '0%' : '-100%';
                heroBubble.style.transform = `translate(${xTrans}, -50%) translate(${xOffset}, 0) scale(1)`;
            });
            heroSection.addEventListener('mouseleave', () => {
                const t = translations[currentLang];
                heroBubble.style.opacity = '0';
                const xOffset = t.dir === 'rtl' ? '12px' : '-12px';
                const xTrans = t.dir === 'rtl' ? '0%' : '-100%';
                heroBubble.style.transform = `translate(${xTrans}, -50%) translate(${xOffset}, 0) scale(0.8)`;
                resetBubble();
            });

            // Click bubble to scroll to map
            heroBubble.addEventListener('click', () => {
                const mapEl = document.getElementById('hero-map');
                if (mapEl) window.lenis ? window.lenis.scrollTo(mapEl, { offset: -80 }) : mapEl.scrollIntoView({ behavior: 'smooth' });
            });

            // Regions interaction inside bubble logic
            document.querySelectorAll('.region').forEach(path => {
                path.addEventListener('mouseenter', () => {
                    const d = regionsData[path.id];
                    if (d) {
                        const t = translations[currentLang];
                        const data = d[currentLang]?.[currentMode] || d[currentMode];
                        if (data) {
                            setBubble(`
                                <div style="font-size:1.1rem; font-weight:800; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:4px; margin-bottom:4px;">
                                    ${data.name}
                                </div>
                                <div style="font-size:0.75rem; opacity:0.8; display:grid; grid-template-columns:auto 1fr; gap:8px; line-height:1.4;">
                                    <span>${t.bubble_capital}</span> <strong>${data.capital}</strong>
                                    <span>${t.bubble_symbol}</span> <strong>${data.symbol || '🏛'}</strong>
                                    <span>${t.bubble_ruler}</span> <strong>${data.ruler || (currentMode === 'ancient' ? t.ruler_ancient : t.ruler_modern)}</strong>
                                </div>
                            `, 'var(--c-surface)', 'var(--c-text)');
                            heroBubble.style.padding = '15px 25px';
                            heroBubble.style.borderRadius = '20px';
                            heroBubble.style.borderColor = 'var(--c-accent)';

                            const xOffset = t.dir === 'rtl' ? '12px' : '-12px';
                            const xTrans = t.dir === 'rtl' ? '0%' : '-100%';
                            heroBubble.style.transform = `translate(${xTrans}, -50%) translate(${xOffset}, 0) scale(1)`;

                            path.style.filter = 'drop-shadow(0 0 12px var(--c-accent))';
                        }
                    }
                });
                path.addEventListener('mouseleave', () => {
                    resetBubble();
                    const t = translations[currentLang];
                    heroBubble.style.padding = '10px 24px';
                    heroBubble.style.borderRadius = '100px';
                    heroBubble.style.borderColor = 'var(--c-purple)';

                    const xOffset = t.dir === 'rtl' ? '12px' : '-12px';
                    const xTrans = t.dir === 'rtl' ? '0%' : '-100%';
                    heroBubble.style.transform = `translate(${xTrans}, -50%) translate(${xOffset}, 0) scale(1)`;

                    path.style.filter = '';
                });
            });

            // Hide bubble on buttons
            heroSection.querySelectorAll('button, .btn-primary, .btn-secondary').forEach(btn => {
                btn.addEventListener('mouseenter', () => { heroBubble.style.opacity = '0'; });
                btn.addEventListener('mouseleave', () => { heroBubble.style.opacity = '1'; resetBubble(); });
            });
        }
    } catch (e) {
        console.warn('UI initialization failed:', e);
    }

    // GSAP Scroll Reveals
    try {
        initGSAPAnimations();
    } catch (e) {
        console.warn('GSAP animations failed:', e);
    }
}

function initGSAPAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // reveal fade/bottom/right/left/scale
    document.querySelectorAll('[data-reveal]').forEach(el => {
        const type = el.dataset.reveal;
        const config = {
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none none"
            }
        };

        const delay = parseFloat(el.dataset.delay) || 0;
        if (delay) config.delay = delay;

        if (type === 'fade' || type === 'bottom') config.y = 0;
        if (type === 'right' || type === 'left') config.x = 0;
        if (type === 'scale') config.scale = 1;

        gsap.to(el, config);
    });

    // NEW: 3D Tilt for interactive cards on hover
    document.querySelectorAll('.intel-node, .codex-main, .codex-sidebar, .ledger-card, .hub-side, .journey-stage').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -5; // Max 5deg tilt
            const rotateY = ((x - centerX) / centerX) * 5;

            gsap.to(card, {
                rotateX: rotateX,
                rotateY: rotateY,
                duration: 0.5,
                ease: "power2.out"
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotateX: 0,
                rotateY: 0,
                duration: 0.8,
                ease: "elastic.out(1, 0.5)"
            });
        });
    });


    // NEW: Legacy background text parallax
    gsap.to('.legacy-bg-text', {
        x: -100,
        scrollTrigger: {
            trigger: '.legacy-impact-section',
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5
        }
    });

    // NEW: Era Journey Parallax for background numbers
    document.querySelectorAll('.stage-bg-num').forEach(num => {
        gsap.to(num, {
            y: -150,
            scrollTrigger: {
                trigger: num.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.5
            }
        });
    });

    // NEW: Thematic Narrative Cinematic Parallax Zoom + 3D Fold Effect
    if (document.querySelector('.thematic-narrative')) {
        gsap.set('.thematic-narrative', { transformPerspective: 1200 });
        gsap.fromTo('.thematic-narrative',
            {
                scale: 0.45,
                opacity: 0,
                y: 200,
                rotateX: -55,
                transformOrigin: "top center",
                filter: "blur(15px)"
            },
            {
                scale: 1,
                opacity: 1,
                y: 0,
                rotateX: 0,
                filter: "blur(0px)",
                ease: "expo.out",
                scrollTrigger: {
                    trigger: '.comparison-metronome',
                    start: "center bottom",
                    end: "bottom center",
                    scrub: 1.5
                }
            }
        );
    }

    // Complex Orbital persistent floating animation
    document.querySelectorAll('.complex-orbital').forEach(orb => {
        gsap.to(orb, {
            y: -20,
            duration: 3 + Math.random() * 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    });

    // NEW: Stat counter animation
    document.querySelectorAll('.stat-num').forEach(num => {
        const target = parseInt(num.dataset.count);
        gsap.to(num, {
            innerText: target,
            duration: 2.5,
            ease: "power2.out",
            snap: { innerText: 1 },
            scrollTrigger: {
                trigger: num,
                start: "top 90%"
            },
            onUpdate: function () {
                const val = Math.floor(this.targets()[0].innerText);
                const loc = translations[currentLang]?.locale || 'en-US';
                num.innerText = val.toLocaleString(loc);
            }
        });
    });

    // Synthesis Bridge: Count-up for 42 and 27
    document.querySelectorAll('.quant-val').forEach(el => {
        const rawText = el.innerText.trim();
        // Prioritize data-count, otherwise parse Arabic text
        let finalVal = parseInt(el.dataset.count);

        if (isNaN(finalVal)) {
            const western = rawText.replace(/[٠١٢٣٤٥٦٧٨٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
            finalVal = parseInt(western);
        }

        // Final fallback
        if (isNaN(finalVal)) {
            if (rawText.includes('٤٢')) finalVal = 42;
            else if (rawText.includes('٢٧')) finalVal = 27;
            else finalVal = 0;
        }

        const obj = { n: 0 };
        el.innerText = '٠';

        gsap.to(obj, {
            n: finalVal,
            duration: 2.5,
            ease: "power2.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%"
            },
            onUpdate: function () {
                const val = Math.floor(obj.n);
                if (!isNaN(val)) {
                    const loc = translations[currentLang]?.locale || 'en-US';
                    el.innerText = val.toLocaleString(loc);
                }
            }
        });
    });


    // Nexus particle floating
    gsap.to('.nexus-particle', {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // NEW: Pillar Gallery Scroll Animation (Horizontal expansion on scroll)
    const pillarsSection = document.querySelector('.pillar-gallery-section');
    const pillars = gsap.utils.toArray('.pillar-item');
    if (pillarsSection && pillars.length > 0) {
        const totalPillars = pillars.length;

        // Only run horizontal expansion on desktop
        const mm = gsap.matchMedia();
        mm.add("(min-width: 1201px)", () => {
            // Create a dedicated timeline for the pillar expansion
            const pillarTl = gsap.timeline({
                scrollTrigger: {
                    trigger: ".pillar-gallery-section",
                    start: "top top+=60px",
                    end: `+=${totalPillars * 100}%`, // Standard scroll distance
                    pin: true,
                    scrub: 0.4, // Lower for more immediate feedback
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    fastScrollEnd: true,

                }
            });

            // Set initial state for card 0
            pillarTl.set(pillars[0], { flexGrow: 4 }, 0);
            pillars[0].classList.add('active');

            // Build the timeline transitions
            pillars.forEach((pillar, i) => {
                if (i < totalPillars - 1) {
                    const nextPillar = pillars[i + 1];

                    // Transition step i
                    pillarTl.to(pillar, {
                        flexGrow: 1,
                        duration: 1,
                        ease: "power2.inOut",
                        onStart: () => {
                            // When scrolling forward, cards gain/lose active state
                            pillar.classList.remove('active');
                            nextPillar.classList.add('active');
                        },
                        onReverseComplete: () => {
                            // When scrolling back
                            nextPillar.classList.remove('active');
                            pillar.classList.add('active');
                        }
                    }, i);

                    pillarTl.to(nextPillar, {
                        flexGrow: 4,
                        duration: 1,
                        ease: "power2.inOut"
                    }, i);
                }
            });

            // Buffer at the end
            pillarTl.to({}, { duration: 0.5 });

            return () => {
                pillarsSection.classList.remove('is-active');
                pillars.forEach(p => {
                    p.style.flexGrow = '';
                    p.classList.remove('active');
                });
                // Restore initial first active if needed
                pillars[0].classList.add('active');
            };
        });
    }


}

// Comparison Mode Logic
let comparisonMode = false;
let comparisonRegions = [];

function toggleComparisonMode() {
    const wasInComparison = comparisonMode;
    const firstRegionBeforeReset = comparisonRegions[0];

    comparisonMode = !comparisonMode;
    comparisonRegions = [];

    // Toggle body class for dimming effect
    document.body.classList.toggle('comparison-active', comparisonMode);
    refreshComparisonClasses();

    // Clear selection state on map
    if (regionPaths) {
        regionPaths.forEach(p => p.classList.remove('selected', 'comparing'));
    }

    const t = translations[currentLang];
    const btn = document.getElementById('btn-comparison');
    if (btn) {
        btn.classList.toggle('active', comparisonMode);
        const btnSpan = btn.querySelector('span');
        if (btnSpan) {
            btnSpan.textContent = comparisonMode ? t.comp_off : t.comp_on;
        } else {
            btn.title = comparisonMode ? t.comp_off : t.comp_on;
        }
    }

    const hudActiveName = document.getElementById('hud-active-name');

    if (comparisonMode) {
        setBubble(t.comp_select, 'var(--c-gold)', '#000');
        if (panelPlaceholder) panelPlaceholder?.classList.remove('hidden');
        if (panelContent) panelContent?.classList.add('hidden');

        const emptyTitle = document.querySelector('.empty-title');
        const emptySub = document.querySelector('.empty-sub');
        if (emptyTitle) emptyTitle.textContent = t.comp_active;
        if (emptySub) emptySub.textContent = t.comp_pick_first;
        if (hudActiveName) hudActiveName.textContent = t.comp_pick_first_hud;
    } else {
        resetBubble();
        resetHUDHighlight();
        selectedRegionId = null;
        document.body.classList.remove('comparison-active');

        if (panelContent && originalPanelHTML) {
            panelContent.innerHTML = originalPanelHTML;
        }

        if (panelPlaceholder) panelPlaceholder?.classList.remove('hidden');
        if (panelContent) panelContent?.classList.add('hidden');

        const emptyTitle = document.querySelector('.empty-title');
        const emptySub = document.querySelector('.empty-sub');
        if (emptyTitle) emptyTitle.textContent = t.empty_title_default;
        if (emptySub) emptySub.textContent = t.empty_sub_default;
    }
}
window.toggleComparisonMode = toggleComparisonMode;

function unselectRegion(id) {
    if (comparisonMode) {
        if (comparisonRegions.includes(id)) {
            comparisonRegions = comparisonRegions.filter(rid => rid !== id);
            const path = document.getElementById(id);
            if (comparisonRegions.length === 0) {
                setBubble(t.comp_select, 'var(--c-gold)', '#000');
                const emptyTitle = panelPlaceholder?.querySelector('.empty-title');
                const emptySub = panelPlaceholder?.querySelector('.empty-sub');
                if (emptyTitle) emptyTitle.textContent = t.comp_active;
                if (emptySub) emptySub.textContent = t.comp_pick_first_sub;
            } else {
                setBubble(t.comp_pick_second, 'var(--c-accent)', '#fff');
                const emptySub = panelPlaceholder?.querySelector('.empty-sub');
                if (emptySub) emptySub.textContent = t.comp_pick_second_sub;
                if (panelContent) panelContent?.classList.add('hidden');
                if (panelPlaceholder) panelPlaceholder?.classList.remove('hidden');
            }
            refreshComparisonClasses();
        }
    } else {
        if (selectedRegionId === id) {
            selectedRegionId = null;
            const path = document.getElementById(id);
            if (path) path.classList.remove('selected');
            if (panelPlaceholder) panelPlaceholder?.classList.remove('hidden');
            if (panelContent) panelContent?.classList.add('hidden');
            resetBubble();
            resetHUDHighlight();
        }
    }
}

function handleComparisonSelection(id) {
    const t = translations[currentLang];
    // Normalize ID to the map path ID for consistent state management
    const mapId = getMapIdFromDataId(id);
    const path = document.getElementById(mapId);
    const hudActiveName = document.getElementById('hud-active-name');

    const index = comparisonRegions.indexOf(mapId);

    // 1. TOGGLE OFF (If already selected)
    if (index !== -1) {
        comparisonRegions.splice(index, 1);

        if (comparisonRegions.length === 0) {
            // Back to initial state
            setBubble(t.comp_select, 'var(--c-gold)', '#000');
            if (panelPlaceholder) panelPlaceholder.classList.remove('hidden');
            if (panelContent) {
                panelContent.classList.add('hidden');
                if (originalPanelHTML) panelContent.innerHTML = originalPanelHTML;
            }
            const emptyTitle = panelPlaceholder?.querySelector('.empty-title');
            const emptySub = panelPlaceholder?.querySelector('.empty-sub');
            if (emptyTitle) emptyTitle.textContent = t.comp_active;
            if (emptySub) emptySub.textContent = t.comp_pick_first;
            if (hudActiveName) hudActiveName.textContent = t.comp_pick_first_hud;
        } else {
            // One region remains selected
            const remainingId = comparisonRegions[0];
            const data = findRegionData(remainingId, currentMode);
            let name = remainingId;
            if (data) name = data.name;

            setBubble(t.comp_pick_second, 'var(--c-accent)', '#fff');
            if (panelPlaceholder) panelPlaceholder.classList.remove('hidden');
            if (panelContent) panelContent.classList.add('hidden');

            const emptyTitle = panelPlaceholder?.querySelector('.empty-title');
            const emptySub = panelPlaceholder?.querySelector('.empty-sub');
            if (emptyTitle) emptyTitle.textContent = t.comp_selected + name;
            if (emptySub) emptySub.textContent = t.comp_pick_second_sub;
            if (hudActiveName) hudActiveName.textContent = name;
        }
        refreshComparisonClasses();
        return;
    }

    // 2. TOGGLE ON (If not selected)
    if (comparisonRegions.length >= 2) return; // Prevent selecting more than 2

    comparisonRegions.push(mapId);

    if (comparisonRegions.length === 1) {
        setBubble(t.comp_pick_second, 'var(--c-accent)', '#fff');
        const emptyTitle = panelPlaceholder?.querySelector('.empty-title');
        const emptySub = panelPlaceholder?.querySelector('.empty-sub');
        // Get name using original ID if it's more specific (e.g. database ID),
        // fallback to mapId
        const data = findRegionData(id, currentMode);
        let name = data ? data.name : mapId;

        if (emptyTitle) emptyTitle.textContent = t.comp_selected + name;
        if (emptySub) emptySub.textContent = t.comp_pick_second_sub;
        if (hudActiveName) hudActiveName.textContent = name;
    } else if (comparisonRegions.length === 2) {
        showComparisonResults();
        setBubble(t.comp_success, 'var(--c-teal)', '#fff');
        setTimeout(resetBubble, 3000);
    }
    refreshComparisonClasses();
}

function refreshComparisonClasses() {
    if (!regionPaths) return;
    regionPaths.forEach(p => {
        p.classList.remove('comparing', 'comparing-1', 'comparing-2');
    });
    comparisonRegions.forEach((rid, idx) => {
        const path = document.getElementById(rid);
        if (path) {
            path.classList.add('comparing');
            path.classList.add(`comparing-${idx + 1}`);
        }
    });
}

function showComparisonResults() {
    const t = translations[currentLang];
    const id1 = comparisonRegions[0];
    const id2 = comparisonRegions[1];

    const data1 = findRegionData(id1, currentMode);
    const data2 = findRegionData(id2, currentMode);

    if (!data1 || !data2) {
        console.error("Comparison data missing for:", id1, id2);
        return;
    }

    const areaMap = {
        luxor: 2960, aswan: 679, cairo: 3085, alexandria: 2679, giza: 85153,
        ismailia: 5067, asyut: 1553, qena: 1851, fayyum: 6068, sharqia: 4911,
        beheira: 10130, 'north-sinai': 27574, 'red-sea': 203685, matrouh: 166563,
        'new-valley': 440098, benisuef: 1322, qalyubia: 1001, menofia: 2543,
        gharbiah: 1942, minya: 2262, sohag: 1547, 'kafr-el-sheikh': 3437,
        dakahlia: 3471, 'port-said': 1351, suez: 17840, damietta: 589,
        'south-sinai': 33140, disputed: 2060, halaib: 20580
    };
    const monumentMap = {
        luxor: 14, aswan: 8, cairo: 23, alexandria: 9, giza: 11,
        ismailia: 3, asyut: 6, qena: 7, fayyum: 5, sharqia: 6,
        beheira: 4, 'north-sinai': 5, 'red-sea': 4, matrouh: 3,
        'new-valley': 4, benisuef: 3, qalyubia: 4, menofia: 2,
        gharbiah: 5, minya: 7, sohag: 8
    };

    const symbols = {
        ancient: '𓂀',
        modern: '🏛️'
    };

    const formatNum = (n) => {
        if (currentLang === 'ar') {
            const ar = '٠١٢٣٤٥٦٧٨٩';
            return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '٬').replace(/\d/g, d => ar[d]);
        }
        return n.toLocaleString(currentLang === 'de' ? 'de-DE' : 'en-US');
    };

    const area1 = areaMap[getMapIdFromDataId(id1)] || 0;
    const area2 = areaMap[getMapIdFromDataId(id2)] || 0;
    const mon1 = monumentMap[getMapIdFromDataId(id1)] || 2;
    const mon2 = monumentMap[getMapIdFromDataId(id2)] || 2;

    const maxArea = Math.max(area1, area2, 1);
    const maxMon = Math.max(mon1, mon2, 1);

    const isLarger1 = area1 > area2;

    panelPlaceholder?.classList.add('hidden');
    panelContent?.classList.remove('hidden');

    panelContent.innerHTML = `
        <div class="comparison-container premium-dashboard">
            <div class="comp-header">
                <div class="comp-title-group">
                    <span class="comp-badge active-blink">${symbols[currentMode]} ${t.comparison_title}</span>
                    <h3>${t.comp_main_title}</h3>
                </div>
                <button class="panel-close-btn" onclick="window.toggleComparisonMode()">✕</button>
            </div>
            
            <div class="comp-hero-grid">
                <div class="comp-region-card r1 ${isLarger1 ? 'winner-glow' : ''}">
                    ${isLarger1 ? `<div class="winner-label">${t.winner_label}</div>` : ''}
                    <div class="region-meta">${symbols[currentMode]} ${currentMode === 'ancient' ? t.comp_nome : t.comp_gov}</div>
                    <div class="region-name">${data1.name}</div>
                    <div class="region-cap">${data1.capital}</div>
                </div>
                <div class="comp-vs-divider">
                    <div class="vs-line"></div>
                    <div class="vs-hex">${t.vs}</div>
                    <div class="vs-line"></div>
                </div>
                <div class="comp-region-card r2 ${!isLarger1 && area1 !== area2 ? 'winner-glow' : ''}">
                    ${!isLarger1 && area1 !== area2 ? `<div class="winner-label">${t.winner_label}</div>` : ''}
                    <div class="region-meta">${symbols[currentMode]} ${currentMode === 'ancient' ? t.comp_nome : t.comp_gov}</div>
                    <div class="region-name">${data2.name}</div>
                    <div class="region-cap">${data2.capital}</div>
                </div>
            </div>

            <div class="comp-stats-section">
                <!-- Area Row -->
                <div class="comp-stat-row">
                    <div class="stat-header">
                        <span class="stat-label">${t.comp_area_label}</span>
                        <span class="stat-unit">${t.area_unit}</span>
                    </div>
                    <div class="dual-bars">
                        <div class="progress-container">
                            <div class="progress-bar b1" style="width: 0%" data-target="${Math.round((area1 / maxArea) * 100)}%">
                                <span class="val">${formatNum(area1)}</span>
                            </div>
                        </div>
                        <div class="progress-container">
                            <div class="progress-bar b2" style="width: 0%" data-target="${Math.round((area2 / maxArea) * 100)}%">
                                <span class="val">${formatNum(area2)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Monuments Row -->
                <div class="comp-stat-row">
                    <div class="stat-header">
                        <span class="stat-label">${t.comp_heritage_label}</span>
                        <span class="stat-unit">${t.detail_impact}</span>
                    </div>
                    <div class="dual-bars">
                        <div class="progress-container mini">
                            <div class="progress-bar b-alt-1" style="width: 0%" data-target="${Math.round((mon1 / maxMon) * 100)}%">
                                <span class="val">${formatNum(mon1)} ${t.comp_site_unit}</span>
                            </div>
                        </div>
                        <div class="progress-container mini">
                            <div class="progress-bar b-alt-2" style="width: 0%" data-target="${Math.round((mon2 / maxMon) * 100)}%">
                                <span class="val">${formatNum(mon2)} ${t.comp_site_unit}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="comp-records-grid">
                <div class="record-box">
                    <div class="record-tag">${t.comp_archive_a}</div>
                    <p>${(data1.detail || '').substring(0, 140)}...</p>
                </div>
                <div class="record-box">
                    <div class="record-tag">${t.comp_archive_b}</div>
                    <p>${(data2.detail || '').substring(0, 140)}...</p>
                </div>
            </div>

            <footer class="comp-footer">
                <div class="analysis-verdict">
                    <span class="v-icon">📜</span>
                    <p>
                        ${t.comp_verdict_base
            .replace('{0}', area1 > area2 ? data1.name : data2.name)
            .replace('{1}', t.comp_verdict_larger)
            .replace('{2}', mon1 > mon2 ? data1.name : data2.name)
            .replace('{3}', t.comp_verdict_heritage)}
                    </p>
                </div>
                <button class="wiki-btn gold-btn" style="width: 100%; margin-top: 15px;" onclick="window.toggleComparisonMode()">
                    <span>${t.comp_end_session}</span>
                </button>
            </footer>
        </div>
    `;

    // Sync bar animations
    setTimeout(() => {
        panelContent.querySelectorAll('.progress-bar').forEach(bar => {
            bar.style.width = bar.dataset.target;
        });
    }, 150);

    if (typeof gsap !== 'undefined') {
        gsap.from('.comparison-container > *', {
            opacity: 0,
            y: 30,
            stagger: 0.1,
            duration: 0.8,
            ease: "power4.out"
        });

        // Micro-anim for winner labels
        gsap.from('.winner-label', {
            scale: 0,
            opacity: 0,
            delay: 0.8,
            duration: 0.6,
            ease: "back.out(1.7)"
        });
    }
}

if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', initialize);
else initialize();

// ===== LAYER PANEL CONTROLS =====

window.toggleLayerPanel = function () {
    const panel = document.getElementById("layer-panel");
    if (panel) panel.classList.toggle("hidden");
};

window.toggleThematicLayer = function (layerId) {
    const map = document.getElementById("egypt-map");
    if (!map) return;

    // Toggle a class on the map/body to trigger visual changes via CSS
    const layerClass = "layer-" + layerId + "-active";
    document.body.classList.toggle(layerClass);

    // Update description for first-time activation
    const desc = document.getElementById("layer-desc");
    const isActive = document.body.classList.contains(layerClass);
    const t = translations[currentLang];
    if (desc) {
        if (layerId === 'sites') desc.textContent = isActive ? t.layer_sites_on : t.layer_sites_off;
        if (layerId === 'routes') desc.textContent = isActive ? t.layer_routes_on : t.layer_routes_off;
    }
};

window.toggleLabels = function () {
    const map = document.getElementById("egypt-map");
    if (map) map.classList.toggle("hide-labels");
};

window.setBaseTheme = function (themeId) {
    // Remove old theme classes
    document.body.classList.remove("theme-parchment", "theme-satellite", "theme-minimal");
    document.body.classList.add("theme-" + themeId);

    // Update UI selection highlights
    const opts = document.querySelectorAll(".theme-opt");
    opts.forEach(opt => opt.classList.toggle("active", opt.dataset.theme === themeId));
};

window.updateOpacity = function (val) {
    const map = document.getElementById("egypt-map");
    if (map) {
        map.style.opacity = val / 100;
        document.documentElement.style.setProperty("--map-opacity", val / 100);
    }
};



// Stop clicks on the layer panel from reaching the map
const lPanel = document.getElementById("layer-panel");
if (lPanel) {
    lPanel.addEventListener("click", (e) => e.stopPropagation());
    lPanel.addEventListener("mousedown", (e) => e.stopPropagation());
    lPanel.addEventListener("dblclick", (e) => e.stopPropagation());
}

// ===== ERA JOURNEY SCROLL LOGIC & GENERIC REVEALS =====
document.addEventListener("DOMContentLoaded", () => {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {

        // 1. Generic Reveals (direction-aware)
        const isLTR = document.documentElement.dir === 'ltr';
        const revealElements = gsap.utils.toArray('[data-reveal]');
        // Add will-change to elements being animated on scroll
        gsap.set(revealElements, { willChange: "transform, opacity" });

        revealElements.forEach(elem => {
            let y = 0, x = 0, scale = 1;
            const type = elem.getAttribute('data-reveal');

            if (type === 'fade') y = 20;
            else if (type === 'bottom') y = 50;
            else if (type === 'right') x = isLTR ? -40 : 40;
            else if (type === 'left') x = isLTR ? 40 : -40;
            else if (type === 'scale') scale = 0.9;

            gsap.fromTo(elem,
                { autoAlpha: 0, x: x, y: y, scale: scale },
                {
                    scrollTrigger: {
                        trigger: elem,
                        start: "top 90%", // Trigger slightly later for performance
                        toggleActions: "play none none reverse",
                        fastScrollEnd: true // Performance boost
                    },
                    autoAlpha: 1,
                    x: 0,
                    y: 0,
                    scale: 1,
                    duration: 1, // Slightly faster
                    ease: "power2.out",
                    onComplete: () => {
                        // Clean up will-change after animation
                        gsap.set(elem, { clearProps: "willChange" });
                    }
                }
            );
        });
    }
});

/* ===== INTERACTIVE HUD GUIDE ===== */
let currentGuideStep = 0;
const guideStepsTrans = {
    ar: [
        { id: 'search', title: 'قاعدة البيانات المركزية', text: 'محرك بحث متطور يتيح لك الوصول الفوري لأي بقعة جغرافية في التاريخ المصري بلمح البصر.' },
        { id: 'zoom', title: 'التحكم الهيكلي', text: 'أدوات ضبط المقياس؛ تتيح لك الانتقال من الرؤية الشمولية للأقاليم إلى التفاصيل الدقيقة لكل محافظة.' },
        { id: 'story', title: 'القصة التفاعلية', text: 'استمتع برحلة سينمائية تسرد تاريخ أقاليم مصر بصوت درامي مؤثر.' },
        { id: 'compare', title: 'محلل التباين', text: 'فعل هذا الوضع لاختيار منطقتين وإجراء مقارنة إحصائية وجغرافية فورية بين تطورهما الإداري.' },
        { id: 'counter', title: 'فهرس الوحدات الحية', text: 'عداد ذكي يعكس إجمالي الوحدات الإدارية المسجلة حالياً في الأرشيف طبقاً لبروتوكول الحقبة المفعلة.' },
        { id: 'status', title: 'مسجل الإحداثيات', text: 'مُسجل تفاعلي يحدد الموقع النشط حالياً مع نبضات "أورب" بصرية تتبع عملية المسح التاريخي.' },
        { id: 'protocol', title: 'البروتوكول الملكي', text: 'تبديل سريع بين العصور المختلفة (فرعوني، إسلامي، حديث) مع تغيير شامل في نظام التصنيف والبصيرة.' }
    ],
    en: [
        { id: 'search', title: 'Central Database', text: 'Advanced search engine allowing instant access to any geographical spot in Egyptian history.' },
        { id: 'zoom', title: 'Structural Control', text: 'Scaling tools; transition from a holistic view of regions to granular provincial details.' },
        { id: 'story', title: 'Interactive Story', text: 'Enjoy a cinematic journey narrating the history of Egyptian Nomes with dramatic voiceover.' },
        { id: 'compare', title: 'Contrast Analyzer', text: 'Activate this mode to pick two regions and perform instant statistical comparisons.' },
        { id: 'counter', title: 'Live Unit Index', text: 'Smart counter reflecting total administrative units registered in the current Archive protocol.' },
        { id: 'status', title: 'Coordinate Logger', text: 'Interactive logger tracking the active location with visual "Orb" pulses.' },
        { id: 'protocol', title: 'Royal Protocol', text: 'Rapid switching between eras (Pharaonic, Islamic, Modern) with complete reclassification.' }
    ],
    de: [
        { id: 'search', title: 'Zentrale Datenbank', text: 'Fortschrittliche Suchmaschine für den sofortigen Zugriff auf jeden geografischen Punkt.' },
        { id: 'zoom', title: 'Strukturkontrolle', text: 'Werkzeuge zur Skalierung; Wechsel von der ganzheitlichen Regionssicht zu Details.' },
        { id: 'story', title: 'Interaktive Geschichte', text: 'Genießen Sie eine filmische Reise, die die Geschichte der ägyptischen Gaue mit dramatischer Stimme erzählt.' },
        { id: 'compare', title: 'Kontrastanalysator', text: 'Aktivieren Sie diesen Modus, um zwei Regionen statistisch zu vergleichen.' },
        { id: 'counter', title: 'Live-Einheitenindex', text: 'Intelligenter Zähler, der die im aktuellen Protokoll registrierten Einheiten anzeigt.' },
        { id: 'status', title: 'Koordinaten-Logger', text: 'Interaktiver Logger, der den aktiven Standort verfolgt.' },
        { id: 'protocol', title: 'Königliches Protokoll', text: 'Schneller Wechsel zwischen Epochen mit vollständiger Neuklassifizierung.' }
    ]
};

window.startHUDGuide = function () {
    const overlay = document.getElementById('hud-guide-overlay');
    const galaBot = document.getElementById('gala-bot');
    if (!overlay) return;

    // Create dots once
    const dotsContainer = document.getElementById('guide-dots');
    const steps = guideStepsTrans[currentLang];
    if (dotsContainer) {
        dotsContainer.innerHTML = steps.map((_, i) => `<div class="guide-dot ${i === 0 ? 'active' : ''}"></div>`).join('');
    }

    if (galaBot) galaBot.classList.add('hidden');
    currentGuideStep = 0;
    overlay.classList.remove('hidden');
    updateGuideStep();
};

window.closeHUDGuide = function () {
    const overlay = document.getElementById('hud-guide-overlay');
    const galaBot = document.getElementById('gala-bot');
    const highlight = document.querySelector('.guide-highlight');

    if (overlay) overlay.classList.add('hidden');
    if (galaBot) galaBot.classList.remove('hidden');

    if (highlight) highlight.style.opacity = '0';
    document.querySelectorAll('.guide-target-active').forEach(el => el.classList.remove('guide-target-active'));
    currentGuideStep = 0;
};

window.nextGuideStep = function () {
    currentGuideStep++;
    const steps = guideStepsTrans[currentLang];
    if (currentGuideStep >= steps.length) {
        closeHUDGuide();
    } else {
        updateGuideStep();
    }
};

function updateGuideStep() {
    const steps = guideStepsTrans[currentLang];
    const step = steps[currentGuideStep];
    const titleEl = document.getElementById('guide-title');
    const textEl = document.getElementById('guide-text');
    const stepEl = document.getElementById('guide-current-step');
    const highlight = document.querySelector('.guide-highlight');
    const nextBtn = document.querySelector('.guide-btn.next');
    const dots = document.querySelectorAll('.guide-dot');

    // Update dots
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentGuideStep));

    // Reset previous actives
    document.querySelectorAll('.guide-target-active').forEach(el => el.classList.remove('guide-target-active'));

    if (titleEl) {
        titleEl.innerText = step.title;
        gsap.fromTo(titleEl, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.5 });
    }
    if (textEl) {
        textEl.innerText = step.text;
        gsap.fromTo(textEl, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.1 });
    }
    if (stepEl) stepEl.innerText = (currentGuideStep + 1);
    if (nextBtn) {
        const isLast = currentGuideStep === steps.length - 1;
        if (currentLang === 'ar') {
            nextBtn.innerText = isLast ? 'موافق، فهمت' : 'الخطوة التالية ➔';
        } else if (currentLang === 'en') {
            nextBtn.innerText = isLast ? 'OK, I Got It' : 'Next Step ➔';
        } else {
            nextBtn.innerText = isLast ? 'OK, Verstanden' : 'Nächster Schritt ➔';
        }
    }

    const targets = document.querySelectorAll(`[data-guide="${step.id}"]`);
    if (targets.length > 0 && highlight) {
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

        targets.forEach(target => {
            target.classList.add('guide-target-active');
            const rect = target.getBoundingClientRect();
            minX = Math.min(minX, rect.left);
            minY = Math.min(minY, rect.top);
            maxX = Math.max(maxX, rect.right);
            maxY = Math.max(maxY, rect.bottom);
        });

        const parentOverlay = document.getElementById('hud-guide-overlay');
        const parentRect = parentOverlay.getBoundingClientRect();
        const guideBox = document.querySelector('.guide-box');

        // 🧠 INTELLECTUAL NORMALIZATION: Account for CSS transforms/scaling of the tablet container
        // getBoundingClientRect returns VIEWPORT pixels, but .style.top uses LOCAL pixels.
        // We divide by the current scale factor to map them back correctly.
        const scaleX = parentRect.width / parentOverlay.offsetWidth || 1;
        const scaleY = parentRect.height / parentOverlay.offsetHeight || 1;

        const padding = 35; // Airy, imperial frame

        const localWidth = (maxX - minX) / scaleX;
        const localHeight = (maxY - minY) / scaleY;
        const localTop = (minY - parentRect.top) / scaleY;
        const localLeft = (minX - parentRect.left) / scaleX;

        highlight.style.width = (localWidth + (padding * 2)) + 'px';
        highlight.style.height = (localHeight + (padding * 2)) + 'px';
        highlight.style.top = (localTop - padding) + 'px';
        highlight.style.left = (localLeft - padding) + 'px';
        highlight.style.opacity = '1';

        // 🧠 INTELLECTUAL POSITIONING: Move guide box if it blocks the highlight
        if (guideBox) {
            const highlightCenterY = minY + (maxY - minY) / 2;
            const viewportHeight = window.innerHeight;

            if (highlightCenterY > viewportHeight / 2) {
                // Highlight is in bottom area (like steps 5, 6, 7)
                parentOverlay.style.alignItems = 'flex-start';
                guideBox.style.marginTop = '120px';
                guideBox.style.marginBottom = '0';
            } else {
                // Highlight is in top area
                parentOverlay.style.alignItems = 'flex-end';
                guideBox.style.marginBottom = '160px'; // Higher buffer to clear the strip
                guideBox.style.marginTop = '0';
            }
        }
    } else if (highlight) {
        highlight.style.opacity = '0';
    }
}

// Ensure guide stays aligned on resize
window.addEventListener('resize', () => {
    const overlay = document.getElementById('hud-guide-overlay');
    if (overlay && !overlay.classList.contains('hidden')) {
        updateGuideStep();
    }
});

/* ===== MOUSE LABELS / TOOLTIPS ===== */
document.addEventListener('DOMContentLoaded', () => {
    const tooltip = document.getElementById('hud-tooltip');
    if (!tooltip) return;

    const hudElements = document.querySelectorAll('.hud-dock-btn, .search-box, .hud-search-wrapper, .data-group');

    hudElements.forEach(el => {
        el.addEventListener('mouseenter', (e) => {
            const label = el.getAttribute('title') || el.dataset.label;
            if (!label) return;

            tooltip.innerText = label;
            tooltip.classList.remove('hidden');

            // Optionally disable default title to avoid double tooltips
            if (el.hasAttribute('title')) {
                el.dataset.oldTitle = el.getAttribute('title');
                el.removeAttribute('title');
            }
        });

        el.addEventListener('mousemove', (e) => {
            const parentRect = document.querySelector('.map-hud-overlay').getBoundingClientRect();
            const x = e.clientX - parentRect.left;
            const y = e.clientY - parentRect.top;

            tooltip.style.left = x + 'px';
            tooltip.style.top = y + 'px';
        });

        el.addEventListener('mouseleave', () => {
            tooltip.classList.add('hidden');
            if (el.dataset.oldTitle) {
                el.setAttribute('title', el.dataset.oldTitle);
            }
        });
    });
});


function updateTabletTime() {
    const timeEl = document.getElementById('tablet-live-time');
    const footerTimeEl = document.getElementById('footer-live-time');
    const t = translations[currentLang];
    const now = new Date();
    const timeString = now.toLocaleTimeString(t.locale, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });

    if (timeEl) timeEl.innerText = timeString;
    if (footerTimeEl) footerTimeEl.innerText = `${timeString}${t.footer_version}`;
}

// ===== AGENT SYSTEM BRIDGE =====
function setupAgentBridge() {
    // 3D View Toggle
    const btn3d = document.getElementById('toggle-3d');
    if (btn3d) {
        btn3d.addEventListener('click', async () => {
            const is3d = document.body.classList.toggle('mode-3d');
            if (is3d && window.explorerAgent) {
                const container = document.getElementById('map-3d-canvas');
                await window.explorerAgent.skills.map.initMap(container);
            }
        });
    }

    // Quiz Toggle
    const btnQuiz = document.getElementById('toggle-quiz');
    const quizModal = document.getElementById('quiz-modal');
    if (btnQuiz && quizModal) {
        btnQuiz.addEventListener('click', async () => {
            quizModal.classList.add('active');
            if (window.explorerAgent) {
                const quizRoot = document.getElementById('quiz-ui-root');
                await window.explorerAgent.skills.assessment.startQuiz(quizRoot);
            }
        });
    }

    if (quizModal) {
        quizModal.addEventListener('click', (e) => {
            if (e.target === quizModal) quizModal.classList.remove('active');
        });
    }
}

// ===== PERFORMANCE: SMOOTH INTERACTION =====
let lastMouseUpdate = 0;
document.addEventListener('mousemove', (e) => {
    const now = performance.now();
    if (now - lastMouseUpdate < 16) return;
    lastMouseUpdate = now;

    const hudGroup = document.querySelector('.hud-top-bar');
    if (hudGroup && typeof gsap !== 'undefined') {
        const xPercent = (e.clientX / window.innerWidth - 0.5) * 5;
        const yPercent = (e.clientY / window.innerHeight - 0.5) * 10;
        gsap.to(hudGroup, {
            rotationY: xPercent,
            rotationX: -yPercent,
            duration: 0.5,
            ease: "power2.out"
        });
    }
})

    // ===== HIEROGLYPH TRANSLATOR ENGINE =====
    ; (function () {
        // Initialize Advanced Hieroglyph Engine
        const engine = window.hieroEngine = typeof window.HieroglyphEngine !== 'undefined'
            ? new window.HieroglyphEngine({
                mappingMode: 'mixed',
                useDeterminatives: true,
                translationMode: 'hybrid',
                baseLanguage: currentLang,
                behaviorMode: 'normalize'
            }) : null;

        // Extract raw dictionary for legacy reverse translation & ref chart building
        const HIERO_MAP = engine ? engine.dictionary.uniliterals : {};
        const REVERSE_MAP = {};
        Object.entries(HIERO_MAP).forEach(([letter, glyph]) => {
            if (!REVERSE_MAP[glyph] && glyph) {
                REVERSE_MAP[glyph] = { letter: letter, name: letter.toUpperCase() };
            }
        });

        window.hieroDirection = 'en-to-hiero';

        function hieroToEnglish(text) {
            let result = '';
            const cleaned = text.replace(/\s*𓊖\s*/g, ' ');
            for (const char of cleaned) {
                if (char === ' ') result += ' ';
                else if (REVERSE_MAP[char]) result += REVERSE_MAP[char].letter;
                else result += char;
            }
            return result;
        }

        function buildRefChart(container) {
            container.innerHTML = '';
            Object.entries(HIERO_MAP).forEach(([letter, glyph]) => {
                if (letter === 'v' || letter === 'w' || letter === 'c' || letter === 'x' || !glyph) return;
                const cell = document.createElement('div');
                cell.className = 'ref-cell';
                cell.innerHTML = `
                <span class="ref-hiero">${glyph}</span>
                <span class="ref-letter">${letter.toUpperCase()}</span>
                <span class="ref-name">${letter.toUpperCase()}</span>
            `;
                container.appendChild(cell);
            });
        }

        function buildBreakdownCards(text, container, engineRes) {
            const fragment = document.createDocumentFragment();
            let delay = 0;

            if (window.hieroDirection === 'en-to-hiero' && engineRes) {
                engineRes.words.forEach((wordGroup, wIdx) => {
                    if (wIdx > 0) {
                        const space = document.createElement('div');
                        space.className = 'glyph-space';
                        space.textContent = '⸱';
                        fragment.appendChild(space);
                    }
                    wordGroup.forEach(g => {
                        if (!g.glyph) return;
                        const card = document.createElement('div');
                        card.className = 'glyph-card';
                        card.style.animationDelay = `${delay * 0.03}s`;
                        card.innerHTML = `
                            <span class="glyph-hiero">${g.glyph}</span>
                            <span class="glyph-letter">${g.char.toUpperCase()}</span>
                        `;
                        card.title = g.type;
                        fragment.appendChild(card);
                        delay++;
                    });
                });
            } else if (engineRes && engineRes.tokens) {
                // Reverse breakdown using tokens
                engineRes.tokens.forEach(t => {
                    if (t.type === 'space') {
                        const space = document.createElement('div');
                        space.className = 'glyph-space';
                        space.textContent = '⸱';
                        fragment.appendChild(space);
                    } else {
                        const card = document.createElement('div');
                        card.className = 'glyph-card';
                        card.style.animationDelay = `${delay * 0.03}s`;
                        card.innerHTML = `
                            <span class="glyph-hiero">${t.glyph}</span>
                            <span class="glyph-letter">${t.char.toUpperCase()}</span>
                        `;
                        card.title = t.type;
                        fragment.appendChild(card);
                        delay++;
                    }
                });
            }
            container.innerHTML = '';
            container.appendChild(fragment);
        }

        function translate() {
            const input = document.getElementById('hiero-input');
            const output = document.getElementById('hiero-output');
            const charNum = document.getElementById('hiero-char-num');
            const breakdown = document.getElementById('hiero-breakdown');
            const cardsContainer = document.getElementById('hiero-glyph-cards');
            if (!input || !output || !engine) return;

            const text = input.value;
            charNum.textContent = text.length;

            if (!text.trim()) {
                output.innerHTML = `<span class="hiero-placeholder">${translations[currentLang].hiero_placeholder}</span>`;
                breakdown.classList.remove('active');
                return;
            }

            let result, engineRes;
            let targetLang = currentLang;

            if (window.hieroDirection === 'en-to-hiero') {
                engine.options.inputLanguage = currentLang;
                engineRes = engine.translate(text);
                result = engineRes.finalString;
            } else {
                const outputSel = document.getElementById('hiero-selector-group-output');
                targetLang = outputSel?.querySelector('.active')?.dataset.value || currentLang;
                engineRes = engine.reverseTranslate(text, targetLang);
                result = engineRes.finalString;
            }

            output.textContent = result;
            output.style.fontSize = window.hieroDirection === 'en-to-hiero' ? '1.8rem' : '1.3rem';
            output.style.letterSpacing = window.hieroDirection === 'en-to-hiero' ? '0.15em' : '0.02em';
            output.style.color = window.hieroDirection === 'en-to-hiero' ? 'var(--c-gold)' : 'var(--c-text)';
            output.style.fontFamily = (window.hieroDirection === 'en-to-hiero' || targetLang !== 'ar') ? 'inherit' : 'var(--font-prim)';

            breakdown.classList.add('active');
            buildBreakdownCards(text, cardsContainer, engineRes);
        }

        function swapDirection() {
            const fromLabel = document.getElementById('hiero-from-label');
            const toLabel = document.getElementById('hiero-to-label');
            const inputLabel = document.getElementById('hiero-input-label');
            const outputLabel = document.getElementById('hiero-output-label');
            const input = document.getElementById('hiero-input');
            const output = document.getElementById('hiero-output');
            const t = translations[currentLang];

            const inputSel = document.getElementById('hiero-selector-group');
            const outputSel = document.getElementById('hiero-selector-group-output');

            if (window.hieroDirection === 'en-to-hiero') {
                window.hieroDirection = 'hiero-to-en';
                fromLabel.innerHTML = `<span class="lang-dot"></span> 𓊹𓌃 ${t.hiero_lang_hiero}`;

                // Get active output lang from selector
                const activeOut = outputSel?.querySelector('.active')?.dataset.value || currentLang;
                toLabel.innerHTML = `<span class="lang-dot"></span> ${t['hiero_lang_' + activeOut] || activeOut}`;

                inputLabel.textContent = t.hiero_output_label;
                outputLabel.textContent = t.hiero_input_label;
                input.placeholder = t.hiero_input_ph_hiero;

                if (inputSel) inputSel.style.display = 'none';
                if (outputSel) outputSel.style.display = 'flex';
            } else {
                window.hieroDirection = 'en-to-hiero';

                // Get active input lang from selector
                const activeIn = inputSel?.querySelector('.active')?.dataset.value || currentLang;
                fromLabel.innerHTML = `<span class="lang-dot"></span> ${t['hiero_lang_' + activeIn] || activeIn}`;

                toLabel.innerHTML = `<span class="lang-dot"></span> 𓊹𓌃 ${t.hiero_lang_hiero}`;
                inputLabel.textContent = t.hiero_input_label;
                outputLabel.textContent = t.hiero_output_label;
                input.placeholder = t.hiero_input_ph_en;

                if (inputSel) inputSel.style.display = 'flex';
                if (outputSel) outputSel.style.display = 'none';
            }

            fromLabel.classList.toggle('hiero-lang-active');
            toLabel.classList.toggle('hiero-lang-active');

            const currentOutput = output.textContent;
            if (currentOutput && !output.querySelector('.hiero-placeholder')) {
                input.value = currentOutput;
            } else {
                input.value = '';
            }
            translate();
        }

        // Init
        document.addEventListener('DOMContentLoaded', function () {
            const input = document.getElementById('hiero-input');
            const swapBtn = document.getElementById('hiero-swap-btn');
            const copyBtn = document.getElementById('hiero-copy-btn');
            const refToggle = document.getElementById('hiero-ref-toggle');
            const refChart = document.getElementById('hiero-ref-chart');
            const refGrid = document.getElementById('hiero-ref-grid');

            if (!input) return; // Section not present

            // Live translation on input with performance debouncing
            let inputTimer;
            input.addEventListener('input', () => {
                clearTimeout(inputTimer);
                inputTimer = setTimeout(translate, 30); // 30ms immediate-enough debounce
            });

            // Swap button
            if (swapBtn) swapBtn.addEventListener('click', swapDirection);

            // Copy button
            if (copyBtn) {
                copyBtn.addEventListener('click', function () {
                    const output = document.getElementById('hiero-output');
                    const text = output.textContent;
                    if (!text || output.querySelector('.hiero-placeholder')) return;

                    navigator.clipboard.writeText(text).then(() => {
                        copyBtn.classList.add('copied');
                        copyBtn.querySelector('.copy-text').textContent = 'Copied!';
                        setTimeout(() => {
                            copyBtn.classList.remove('copied');
                            copyBtn.querySelector('.copy-text').textContent = 'Copy';
                        }, 2000);
                    });
                });
            }

            // Reference chart toggle
            if (refToggle && refChart && refGrid) {
                buildRefChart(refGrid);
                refToggle.addEventListener('click', function () {
                    refToggle.classList.toggle('open');
                    refChart.classList.toggle('open');
                });
            }

            // Enhanced Selector V2 Logic
            window.updateHieroGlow = function (item) {
                const group = item.closest('.hiero-lang-selector-v2');
                const glow = group?.querySelector('.hiero-selector-glow');
                if (!glow || !item) return;

                const rect = item.getBoundingClientRect();
                const parentRect = group.getBoundingClientRect();

                glow.style.width = `${rect.width}px`;
                if (document.documentElement.dir === 'rtl') {
                    glow.style.right = `${parentRect.right - rect.right}px`;
                    glow.style.left = 'auto';
                } else {
                    glow.style.left = `${rect.left - parentRect.left}px`;
                    glow.style.right = 'auto';
                }
            };

            function initSelectorGroup(groupId) {
                const group = document.getElementById(groupId);
                const items = group?.querySelectorAll('.hiero-selector-item');
                if (!items) return;

                items.forEach(item => {
                    item.addEventListener('click', () => {
                        items.forEach(i => i.classList.remove('active'));
                        item.classList.add('active');
                        window.updateHieroGlow(item);

                        if (window.hieroEngine) {
                            const val = item.dataset.value;
                            const t = translations[currentLang];
                            window.hieroEngine.options.baseLanguage = val;
                            window.hieroEngine.options.behaviorMode = 'normalize';

                            const fromLabel = document.getElementById('hiero-from-label');
                            const toLabel = document.getElementById('hiero-to-label');
                            const langName = t['hiero_lang_' + val] || val;

                            if (window.hieroDirection === 'en-to-hiero' && fromLabel) {
                                fromLabel.innerHTML = `<span class="lang-dot"></span> ${langName}`;
                            } else if (window.hieroDirection === 'hiero-to-en' && toLabel) {
                                toLabel.innerHTML = `<span class="lang-dot"></span> ${langName}`;
                            }

                            translate();
                        }
                    });
                });

                // Initial glow setup
                setTimeout(() => {
                    const active = group.querySelector('.hiero-selector-item.active') || items[0];
                    if (active) window.updateHieroGlow(active);
                }, 500);
            }

            initSelectorGroup('hiero-selector-group');
            initSelectorGroup('hiero-selector-group-output');
        });
    })();
// ===== NEWSLETTER INTERACTIVITY & ANIMATIONS =====
window.handleNewsletter = function (event) {
    event.preventDefault();
    const form = event.target;
    const btn = document.getElementById("nl-submit-btn");
    const content = document.getElementById("newsletter-content-view");
    const success = document.getElementById("newsletter-success-view");

    if (!btn || !content || !success) return;

    btn.classList.add("subscribing");
    btn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        btn.classList.remove("subscribing");

        if (typeof gsap !== 'undefined') {
            const tl = gsap.timeline();

            // Final Airplane Flight away
            tl.to(".nl-airplane", {
                x: 100,
                y: -100,
                scale: 1.5,
                opacity: 0,
                duration: 0.6,
                ease: "power2.in"
            });

            tl.to(content, {
                opacity: 0,
                y: -30,
                scale: 0.95,
                filter: "blur(10px)",
                duration: 0.5,
                ease: "power3.in",
                onComplete: () => {
                    content.style.display = "none";
                    success.style.display = "block";
                }
            }, "-=0.3");

            tl.fromTo(success,
                { opacity: 0, y: 30, scale: 0.9, filter: "blur(10px)" },
                { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 0.8, ease: "back.out(1.7)" }
            );

            // Animate success icon glitch
            tl.from(".success-icon", {
                scale: 0,
                rotation: -45,
                duration: 0.6,
                ease: "back.out(2)"
            }, "-=0.4");
        } else {
            content.style.display = "none";
            success.style.display = "block";
        }

        form.reset();
    }, 2000);
};

window.resetNewsletterUI = function () {
    const btn = document.getElementById("nl-submit-btn");
    const content = document.getElementById("newsletter-content-view");
    const success = document.getElementById("newsletter-success-view");

    if (!btn || !content || !success) return;

    if (typeof gsap !== 'undefined') {
        gsap.to(success, {
            opacity: 0,
            y: 20,
            duration: 0.4,
            onComplete: () => {
                success.style.display = "none";
                content.style.display = "block";
                btn.disabled = false;
                gsap.fromTo(content,
                    { opacity: 0, y: -20 },
                    { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
                );
                // Reset airplane
                gsap.set(".nl-airplane", { x: 0, y: 0, scale: 1, opacity: 1 });
            }
        });
    } else {
        success.style.display = "none";
        content.style.display = "block";
        btn.disabled = false;
    }
};

// Initialize interactive effects
document.addEventListener("DOMContentLoaded", () => {
    const nlBox = document.querySelector(".footer-newsletter");
    const nlForm = document.getElementById("newsletter-form");
    const nlBtn = document.getElementById("nl-submit-btn");

    if (nlForm) {
        nlForm.addEventListener("submit", window.handleNewsletter);
    }

    if (nlBox && typeof gsap !== 'undefined') {
        // 1. Mouse Tilt Effect
        nlBox.addEventListener("mousemove", (e) => {
            const rect = nlBox.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = -(x - centerX) / 40;

            gsap.to(nlBox, {
                rotationX: rotateX,
                rotationY: rotateY,
                duration: 0.5,
                ease: "power2.out",
                perspective: 1000
            });
        });

        nlBox.addEventListener("mouseleave", () => {
            gsap.to(nlBox, {
                rotationX: 0,
                rotationY: 0,
                duration: 0.8,
                ease: "elastic.out(1, 0.5)"
            });
        });

        // 2. Magnetic Button Effect
        if (nlBtn) {
            nlBtn.addEventListener("mousemove", (e) => {
                const rect = nlBtn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                gsap.to(nlBtn, {
                    x: x * 0.3,
                    y: y * 0.3,
                    duration: 0.3,
                    ease: "power2.out"
                });

                gsap.to(nlBtn.querySelector(".btn-text"), {
                    x: x * 0.1,
                    y: y * 0.1,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });

            nlBtn.addEventListener("mouseleave", () => {
                gsap.to([nlBtn, nlBtn.querySelector(".btn-text")], {
                    x: 0,
                    y: 0,
                    duration: 0.5,
                    ease: "elastic.out(1, 0.3)"
                });
            });
            // 3. Typing Pulse Effect
            const nlInput = nlForm ? nlForm.querySelector("input") : null;
            if (nlInput) {
                nlInput.addEventListener("input", () => {
                    gsap.to(nlBox, {
                        scale: 1.01,
                        duration: 0.1,
                        yoyo: true,
                        repeat: 1,
                        ease: "power1.inOut"
                    });
                });

                // Prep for takeoff
                nlInput.addEventListener("focus", () => {
                    gsap.to(".nl-airplane", {
                        rotation: -15,
                        scale: 1.1,
                        duration: 0.4,
                        ease: "power2.out"
                    });
                });

                nlInput.addEventListener("blur", () => {
                    gsap.to(".nl-airplane", {
                        rotation: 0,
                        scale: 1,
                        duration: 0.4,
                        ease: "power2.in"
                    });
                });
            }
        }
    }
});

// ===== FOOTER ANALOG CLOCK ENGINE =====
function initFooterAnalogClock() {
    const updateClock = () => {
        const now = new Date();
        const seconds = now.getSeconds();
        const minutes = now.getMinutes();
        const hours = now.getHours();

        const sHand = document.getElementById('clock-s');
        const mHand = document.getElementById('clock-m');
        const hHand = document.getElementById('clock-h');

        if (sHand) sHand.style.transform = `translateX(-50%) rotate(${seconds * 6}deg)`;
        if (mHand) mHand.style.transform = `translateX(-50%) rotate(${(minutes * 6) + (seconds / 10)}deg)`;
        if (hHand) hHand.style.transform = `translateX(-50%) rotate(${(hours * 30) + (minutes / 2)}deg)`;
    };

    setInterval(updateClock, 1000);
    updateClock();
}
document.addEventListener('DOMContentLoaded', initFooterAnalogClock);

// ===== NEW SECTION INITIALIZERS (ID 17 & 18) =====

function initHouseAnatomy() {
    gsap.utils.toArray('.bp-node').forEach(node => {
        node.addEventListener('mouseenter', () => {
            const part = node.getAttribute('data-part');
            document.querySelectorAll('.house-part-card').forEach(c => {
                c.style.display = 'none';
                c.classList.remove('active');
            });
            const targetCard = document.getElementById(`card-${part}`);
            if (targetCard) {
                targetCard.style.display = 'block';
                // Trigger a reflow
                void targetCard.offsetWidth;
                targetCard.classList.add('active');
            }
        });
    });

    // 3D House Mouse Parallax Effect
    const visualSide = document.querySelector('.house-visual-side');
    const house3D = document.querySelector('.house-base-visual');
    if (visualSide && house3D) {
        visualSide.addEventListener('mousemove', (e) => {
            const rect = visualSide.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(house3D, {
                rotateY: 55 + (y * 0.05),
                rotateX: 55 - (y * 0.05),
                rotateZ: -30 + (x * 0.05),
                duration: 0.8,
                ease: "power2.out"
            });
        });

        visualSide.addEventListener('mouseleave', () => {
            gsap.to(house3D, {
                rotateX: 55,
                rotateY: 0,
                rotateZ: -30,
                duration: 1.2,
                ease: "power3.out"
            });
        });
    }
}

function initHouseEvolution() {
    const evoSection = document.querySelector(".house-evolution-section");
    if (!evoSection) return;

    const parallaxBg = document.querySelector(".evo-parallax-bg");
    if (parallaxBg) {
        gsap.to(parallaxBg, {
            yPercent: 30,
            ease: "none",
            scrollTrigger: {
                trigger: evoSection,
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            }
        });
    }

    // Evolution Timeline
    const steps = gsap.utils.toArray(".evo-step");
    if (!steps.length) return;

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        steps.forEach(step => step.classList.add("will-animate"));

        steps.forEach((step, i) => {
            gsap.fromTo(step,
                { opacity: 0, y: 50, scale: 0.95 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    ease: "back.out(1.2)",
                    scrollTrigger: {
                        trigger: step,
                        start: "top 80%",
                        toggleActions: "play none none reverse"
                    }
                }
            );

            const visual = step.querySelector('.evo-visual');
            if (visual) {
                gsap.fromTo(visual,
                    { y: 30 },
                    {
                        y: -30,
                        ease: "none",
                        scrollTrigger: {
                            trigger: step,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1
                        }
                    }
                );
            }
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    initHouseAnatomy();
    initHouseEvolution();
    initSeasonalRhythms();
});

function initSeasonalRhythms() {
    const section = document.getElementById("seasonal-rhythms");
    const btns = document.querySelectorAll(".season-btn");
    const descText = document.getElementById("season-desc");
    const statusTag = document.getElementById("sh-status-tag");

    if (!section || !btns.length) return;

    btns.forEach(btn => {
        btn.addEventListener("click", () => {
            const season = btn.getAttribute("data-season");

            // Update UI
            btns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            // Update data attribute on section for CSS logic
            section.setAttribute("data-season", season);

            // Update description & tag with translation
            if (translations[currentLang]) {
                const t = translations[currentLang];
                if (descText) descText.innerText = t[season + "_status"];
                if (statusTag) statusTag.innerText = t[season + "_tag"];

                // GSAP effect
                if (typeof gsap !== 'undefined') {
                    const targets = [];
                    if (descText) targets.push(descText);
                    if (statusTag) targets.push(statusTag);

                    if (targets.length > 0) {
                        gsap.fromTo(targets,
                            { opacity: 0, y: 10 },
                            { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "back.out(1.7)" }
                        );
                    }
                }
            }
        });
    });
}

// ===== UNIVERSAL CHAT BOT LOGIC =====
// Inject translations for the chatbot
const chatSuggestionsPool = {
    ar: [
        'ما هو إقليم طيبة؟', 'تاريخ نهر النيل', 'كيف تطورت المحافظات؟', 'أهم معالم الجيزة',
        'من هو إله النيل؟', 'إنجازات رمسيس الثاني', 'نظام الحكم في مصر القديمة', 'عجائب الفسطاط',
        'طريق الكباش بالأقصر', 'أسرار بناء الأهرامات'
    ],
    en: [
        'What is the Nome of Thebes?', 'History of the Nile', 'How did governorates evolve?', 'Top landmarks in Giza',
        'Who is the Nile God?', 'Achievements of Ramses II', 'Ancient Egyptian Government', 'Wonders of Fustat',
        'The Avenue of Sphinxes', 'Secrets of Pyramid Building'
    ],
    de: [
        'Was ist der Gau von Theben?', 'Geschichte des Nils', 'Wie haben sich Provinzen entwickelt?', 'Sehenswürdigkeiten in Gizeh',
        'Wer ist der Nilgott?', 'Erfolge von Ramses II', 'Altagyptische Regierung', 'Wunder von Fustat',
        'Die Sphinx-Allee', 'Geheimnisse des Pyramidenbaus'
    ]
};

if (translations['ar']) {
    translations['ar'].chat_title = 'مساعد جالا الذكي';
    translations['ar'].chat_welcome = 'أهلاً بك! أنا مساعد جالا. اسألني عن التاريخ الفرعوني، أقاليم مصر، نهر النيل، وأي شيء يخص أطلس مصر الرقمي!';
    translations['ar'].chat_input_ph = 'تحدث إلى الذكاء الاصطناعي...';
}
if (translations['en']) {
    translations['en'].chat_title = 'Gala AI Assistant';
    translations['en'].chat_welcome = 'Welcome! I am your AI Assistant. Ask me about Pharaonic history, Nomes, the Nile, and anything about the Digital Atlas!';
    translations['en'].chat_input_ph = 'Talk to the AI...';
}
if (translations['de']) {
    translations['de'].chat_title = 'Gala KI-Assistent';
    translations['de'].chat_welcome = 'Willkommen! Ich bin Ihr KI-Assistent. Fragen Sie mich nach der Pharaonengeschichte, Gauen oder dem Nil!';
    translations['de'].chat_input_ph = 'Sprechen Sie mit der KI...';
}
// Idle Bot Movement
function initBotIdleAnimation() {
    const bot = document.getElementById('gala-bot');
    if (!bot || typeof gsap === 'undefined') return;

    const tl = gsap.timeline({ repeat: -1, repeatDelay: 3 });
    tl.to(bot, { duration: 0.2, ease: "power1.inOut" })
        .to(bot, { duration: 0.4, ease: "power1.inOut" })
        .to(bot, { duration: 0.2, ease: "power1.inOut" });

    const botRings = bot.querySelector('.bot-rings'); // Corrected from .bot-ring
    if (botRings) {
        tl.to(botRings, { scale: 1.2, opacity: 0.5, duration: 0.8, ease: "power2.out" })
            .to(botRings, { scale: 1, opacity: 0.3, duration: 0.8, ease: "power2.in" });
    }
}
document.addEventListener('DOMContentLoaded', initBotIdleAnimation);
window.toggleBotChat = function () {
    const container = document.getElementById('bot-chat-container');
    const trigger = document.getElementById('gala-bot');
    const suggestions = document.getElementById('bot-suggestions');
    const messagesContainer = document.getElementById('bot-chat-messages');

    if (!window.chatHistoryLoaded) {
        const hist = localStorage.getItem('botChatHistoryHtml');
        if (hist) {
            messagesContainer.innerHTML = hist;
            // Scroll to bottom
            setTimeout(() => messagesContainer.scrollTop = messagesContainer.scrollHeight, 100);
        }
        window.chatHistoryLoaded = true;
    }

    if (container.classList.contains('bot-chat-hidden')) {
        container.classList.remove('bot-chat-hidden');
        if (trigger) {
            gsap.to(trigger, { scale: 0, opacity: 0, duration: 0.4, ease: "back.in(1.7)" });
        }

        // Setup proper translations on open
        const t = translations[currentLang];
        document.querySelector('.t-chat-title').innerText = t.chat_title || 'Assistant';
        document.querySelector('.t-chat-welcome').innerText = t.chat_welcome || 'Welcome!';
        document.getElementById('bot-chat-input').placeholder = t.chat_input_ph || 'Type...';

        // Update suggestions from pool
        const pool = chatSuggestionsPool[currentLang] || chatSuggestionsPool['ar'];
        const suggestBtns = suggestions.querySelectorAll('.suggest-btn');
        suggestBtns.forEach((btn, i) => {
            btn.innerText = pool[i % pool.length];
        });

        // Minimal Window Opening
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(container,
                { scale: 0.95, opacity: 0, y: 20 },
                { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
            );

            // Subtle stagger for items
            gsap.from([".bot-chat-header", ".bot-chat-messages", "#bot-suggestions", ".bot-chat-input-area"], {
                opacity: 0,
                y: 10,
                duration: 0.4,
                stagger: 0.05,
                ease: "power2.out"
            });
        }

        setTimeout(() => document.getElementById('bot-chat-input').focus(), 300);
    } else {
        if (typeof gsap !== 'undefined') {
            gsap.to(container, {
                scale: 0.95,
                opacity: 0,
                y: 20,
                duration: 0.4,
                ease: "power2.in",
                onComplete: () => {
                    container.classList.add('bot-chat-hidden');
                    if (trigger) gsap.to(trigger, { scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" });
                }
            });
        } else {
            container.classList.add('bot-chat-hidden');
            if (trigger) trigger.style.display = 'flex';
        }
    }
};

window.clearBotChat = function () {
    const messagesContainer = document.getElementById('bot-chat-messages');
    const welcomeMsg = messagesContainer.querySelector('.bot-msg');

    // GSAP sweep animation for items
    const items = Array.from(messagesContainer.querySelectorAll('.chat-msg')).filter(el => el !== welcomeMsg);

    if (items.length > 0 && typeof gsap !== 'undefined') {
        gsap.to(items, {
            x: 50,
            opacity: 0,
            stagger: 0.05,
            duration: 0.3,
            onComplete: () => {
                items.forEach(item => item.remove());
                localStorage.removeItem('botChatHistoryHtml');
            }
        });
    } else {
        items.forEach(item => item.remove());
        localStorage.removeItem('botChatHistoryHtml');
    }
};

window.useChatSuggestion = function (btn) {
    const input = document.getElementById('bot-chat-input');
    const text = btn.innerText;
    input.value = text;
    sendChatMessage();

    // Rotate this specific suggestion
    const pool = chatSuggestionsPool[currentLang] || chatSuggestionsPool['ar'];
    const currentTexts = Array.from(document.querySelectorAll('.suggest-btn')).map(b => b.innerText);

    // Find a new suggestion that isn't currently displayed
    const available = pool.filter(q => !currentTexts.includes(q));
    if (available.length > 0) {
        const nextQ = available[Math.floor(Math.random() * available.length)];

        // GSAP Refresh Animation for the button
        if (typeof gsap !== 'undefined') {
            gsap.to(btn, {
                scale: 0.8, opacity: 0, duration: 0.2,
                onComplete: () => {
                    btn.innerText = nextQ;
                    gsap.to(btn, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(2)" });
                }
            });
        } else {
            btn.innerText = nextQ;
        }
    }
};

window.handleChatKeyPress = function (event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
};

window.sendChatMessage = async function () {
    const input = document.getElementById('bot-chat-input');
    const msg = input.value.trim();
    if (!msg) return;

    await appendChatMessage(msg, 'user-msg');
    input.value = '';

    // Show "thinking" animation
    const typingIndicatorId = 'typing-' + Date.now();
    const typingHTML = `<div id="${typingIndicatorId}" class="chat-msg bot-msg"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
    document.getElementById('bot-chat-messages').insertAdjacentHTML('beforeend', typingHTML);

    try {
        // Core Gemini AI integration
        if (window.explorerAgent && typeof window.explorerAgent.chat === 'function') {
            const aiResponse = await window.explorerAgent.chat(msg, currentLang);
            document.getElementById(typingIndicatorId).remove();
            await appendChatMessage(aiResponse, 'bot-msg');
        } else {
            document.getElementById(typingIndicatorId).remove();
            const errorMsg = currentLang === 'ar' ? "مساعد الذكاء الاصطناعي غير متصل حالياً." : (currentLang === 'de' ? "Der KI-Assistent ist momentan offline." : "AI Assistant is currently offline.");
            await appendChatMessage(errorMsg, 'bot-msg');
        }
    } catch (e) {
        if (document.getElementById(typingIndicatorId)) document.getElementById(typingIndicatorId).remove();
        await appendChatMessage("System Error: Unable to process request.", 'bot-msg');
    }
};

/**
 * Formats AI response text into readable HTML (Enhanced Markdown-lite)
 */
function formatBotMessage(text) {
    if (!text) return "";

    // 1. Pre-process text to handle common historical markers
    let processed = text;

    // Highlight years/dates (e.g. 1350 BC, 2026 م)
    processed = processed.replace(/(\d{3,4}\s?(?:ق\.م|م|BC|AD|BCE|CE))/g, '<span class="msg-date">$1</span>');

    // Highlight specific key terms
    const keyTerms = ['نظام سبات', 'منف', 'طيبة', 'إدفو', 'طريق الكباش', 'التحول الجيوإداري', 'Nomes', 'Thebes', 'Memphis'];
    keyTerms.forEach(term => {
        const regex = new RegExp(`(${term})`, 'gi');
        processed = processed.replace(regex, '<span class="hist-term">$1</span>');
    });

    const lines = processed.split('\n');
    let html = '';
    let inList = false;

    lines.forEach(line => {
        let trimmed = line.trim();

        // Handle Horizontal Rules
        if (trimmed === '---' || trimmed === '***' || trimmed === '___') {
            if (inList) { html += '</ul>'; inList = false; }
            html += '<hr class="msg-hr">';
            return;
        }

        if (!trimmed) {
            if (inList) { html += '</ul>'; inList = false; }
            return;
        }

        // Check for Headers (Numbered or Emoji starting)
        const isHeader = /^[0-9]+\.\s+/.test(trimmed) || /^[\u{1F300}-\u{1F9FF}]/u.test(trimmed);

        // Handle Blockquotes
        const isQuote = trimmed.startsWith('>');

        // Handle bold/italic/code/links on the line
        let formattedLine = trimmed
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code class="chat-code">$1</code>')
            .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" class="chat-link">$1</a>');

        if (isQuote) {
            if (inList) { html += '</ul>'; inList = false; }
            html += `<div class="msg-quote">${formattedLine.substring(1).trim()}</div>`;
        } else if (isHeader) {
            if (inList) { html += '</ul>'; inList = false; }
            html += `<div class="msg-header">${formattedLine}</div>`;
        } else if (trimmed.startsWith('-') || trimmed.startsWith('•') || trimmed.startsWith('*')) {
            // Remove the markers from the display
            const cleanLi = formattedLine.replace(/^[\-•\*]\s?/, '');
            if (!inList) { html += '<ul class="msg-list">'; inList = true; }
            html += `<li>${cleanLi}</li>`;
        } else {
            if (inList) { html += '</ul>'; inList = false; }
            html += `<div class="msg-para">${formattedLine}</div>`;
        }
    });

    if (inList) html += '</ul>';
    return html;
}

async function appendChatMessage(text, className) {
    const messagesContainer = document.getElementById('bot-chat-messages');
    const div = document.createElement('div');
    div.className = 'chat-msg ' + className;

    const isBot = className.includes('bot-msg');

    if (isBot) {
        // Advanced Typing/Streaming Effect for Bot
        messagesContainer.appendChild(div);
        const htmlContent = formatBotMessage(text);

        // Temporarily hide for setup
        div.style.opacity = '0';
        div.innerHTML = htmlContent;

        // Identify all top-level children to reveal them one by one
        const elements = Array.from(div.children);
        elements.forEach(el => el.style.opacity = '0');
        div.style.opacity = '1';

        for (let i = 0; i < elements.length; i++) {
            const el = elements[i];

            // Professional clean reveal
            if (typeof gsap !== 'undefined') {
                gsap.fromTo(el,
                    { opacity: 0, y: 10 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.5,
                        ease: "power2.out",
                        onStart: () => {
                            messagesContainer.scrollTop = messagesContainer.scrollHeight;
                        }
                    }
                );
            } else {
                el.style.opacity = '1';
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }

            await new Promise(r => setTimeout(r, 60));
        }

    } else {
        // Instant for user
        div.innerHTML = `<span class="msg-text">${text}</span>`;
        messagesContainer.appendChild(div);

        // Premium Emergence Animation
        if (typeof gsap !== 'undefined') {
            gsap.from(div, {
                y: 30,
                opacity: 0,
                scale: 0.9,
                duration: 0.5,
                ease: "power3.out",
                clearProps: "all"
            });
        }
    }

    // Final scroll sync
    messagesContainer.scrollTo({
        top: messagesContainer.scrollHeight,
        behavior: 'smooth'
    });

    // Save history after rendering (ignoring typing indicator)
    setTimeout(() => {
        const cleanHtml = messagesContainer.innerHTML.replace(/<div id="typing-[^>]*>.*?<\/div>/g, '');
        localStorage.setItem('botChatHistoryHtml', cleanHtml);
    }, 200);
}

/* ===== STORY/JOURNEY MODE ===== */
let storyTimeline = null;
let isStoryMode = false;

// Helper: highlight multiple SVG region IDs
function storyHighlight(ids) {
    if (!ids || ids.length === 0) return;
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.style.transition = 'fill 0.6s ease, filter 0.6s ease';
            el.style.fill = '#dcb464';
            el.style.filter = 'drop-shadow(0 0 12px rgba(220,180,100,0.9))';
        }
    });
}

// Helper: clear highlight from multiple SVG region IDs
function storyClearHighlight(ids) {
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.style.fill = '';
            el.style.filter = '';
        }
    });
}

window.startStoryMode = function () {
    if (isStoryMode) return;
    isStoryMode = true;

    const mapEl = document.getElementById('egypt-map');
    const audio = document.getElementById('story-audio');
    const bgMusic = document.getElementById('story-bg-music');
    const subtitleUI = document.getElementById('story-subtitles');
    const subtitleText = document.getElementById('story-subtitle-text');

    if (!mapEl || !subtitleUI || !subtitleText) { isStoryMode = false; return; }

    if (window.closeAllPanels) window.closeAllPanels();
    subtitleUI.classList.remove('hidden');

    // Start background music with volume boost using Web Audio API
    if (bgMusic) {
        if (!window.audioCtx) {
            window.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            window.bgMusicSource = window.audioCtx.createMediaElementSource(bgMusic);
            window.bgMusicGain = window.audioCtx.createGain();
            window.bgMusicSource.connect(window.bgMusicGain);
            window.bgMusicGain.connect(window.audioCtx.destination);
        }

        if (window.audioCtx.state === 'suspended') {
            window.audioCtx.resume();
        }

        // Set gain to 2.5x (Higher than standard 1.0)
        window.bgMusicGain.gain.value = 2.5;

        bgMusic.currentTime = 0;
        const bgPlay = bgMusic.play();
        if (bgPlay) bgPlay.catch(e => console.log('Background music blocked by browser policy.', e));
    }

    if (audio) {
        audio.currentTime = 0;
        const pp = audio.play();
        if (pp) pp.catch(e => console.log('Story audio blocked by browser policy.', e));
    }

    const pauseIcon = document.getElementById('story-pause-icon');
    if (pauseIcon) pauseIcon.textContent = '⏸';

    const isTablet = window.innerWidth <= 1200;


    if (typeof gsap === 'undefined') {
        subtitleText.textContent = 'GSAP required for Story Mode.';
        return;
    }

    // ─── SCENE DEFINITIONS ─────────────────────────────────────────────────────
    // Each scene: { regions[], text, scale, x, y, dur, audio }
    const scenes = [
        // 0 — INTRO: Full map, overview
        {
            regions: [],
            text: 'قبل الفراعنة، قبل التوحيد، قبل أن تُنحت أولى الهيروغليفية في الحجر — كانت وادي النيل مقسّمةً إلى أراضٍ منفصلة. لكلٍّ منها إلهها. ولكلٍّ منها رمزها. ولكلٍّ منها روحها.',
            scale: 1.1, x: 0, y: 0, dur: 19, audio: 'assets/audio/0.ogg'
        },
        // 1 — INTRO continued
        {
            regions: [],
            text: 'سمّاها المصريون القدماء "سپات" — والإغريق من بعدهم سمّوها "نوم". وكانت اثنتين وأربعين مقاطعة، كأضلاع في جسد مصر الحي.\n\nطالما جرى النيل، ستظل الحدود القديمة تنبض تحت كل خريطة جديدة.',
            scale: 1.0, x: 0, y: 0, dur: 20, audio: 'assets/audio/1.mp4'
        },
        // 2 — SOHAG / ABYDOS
        {
            regions: ['sohag'],
            text: 'بدأت الحكاية من الجنوب، من إقليم ثني (أبيدوس)، حيث نهض الملك "مينا" حاملاً حلمًا عظيمًا، فوحد القطرين وكتب أول سطر في تاريخ الدولة المصرية.',
            scale: 3.2, x: -20, y: -320, dur: 16, audio: 'assets/audio/2.mp4'
        },
        // 3 — LUXOR / WASIT
        {
            regions: ['luxor'],
            text: 'ومع تعاقب الزمن، وعندما كادت مصر أن تسقط تحت وطأة الغزاة، نهضت واسيت (الأقصر) كقلبٍ نابض بالمقاومة، فخرج منها أبطال طردوا الهكسوس وأسسوا أعظم إمبراطورية عرفها المصريون.',
            scale: 3.5, x: -100, y: -720, dur: 19, audio: 'assets/audio/3.mp4'
        },
        // 4 — ASSIUT / ATEF-KHENT
        {
            regions: ['asyut'],
            text: 'وفي قلب البلاد، وقف أتف-خنت (أسيوط) كميزان القوة، من يسيطر عليه يمتلك مفتاح الحكم، فكان الحارس الصامت لمصير مصر.',
            scale: 2.7, x: -10, y: -200, dur: 14, audio: 'assets/audio/4.ogg'
        },
        // 5 — MEMPHIS / CAIRO / GIZA
        {
            regions: ['cairo', 'giza'],
            text: 'أما إنب-حج (منف)، فكانت العقل المدبر؛ عاصمة لا تنام، أدارت شؤون الدولة لقرون طويلة، وحافظت على استقرارها وهيبتها.',
            scale: 3.8, x: -30, y: 620, dur: 13, audio: 'assets/audio/5.ogg'
        },
        // 6 — SINAI / SEB-PACHDET
        {
            regions: ['north-sinai', 'south-sinai'],
            text: 'وعلى الحدود، كانت سب-بحدت (القنطرة/سيناء) بوابة مصر الشرقية، منها عبرت الجيوش، ومنها بدأت رحلات المجد نحو آسيا.',
            scale: 2.5, x: -350, y: 450, dur: 12, audio: 'assets/audio/6.ogg'
        },
        // 7 — FAYYUM / NA'R-PEHU
        {
            regions: ['fayyum'],
            text: 'وفي نعر-بيحت (الفيوم)، كتب المصري القديم قصة انتصار من نوع آخر؛ انتصار على الطبيعة، حين حوّل الأرض القاحلة إلى جنة خضراء بنظام ريّ يُعد من أعظم إنجازات العالم القديم.',
            scale: 3.8, x: 120, y: 300, dur: 16, audio: 'assets/audio/7.ogg'
        },
        // 8 — OUTRO
        {
            regions: [],
            text: 'مصر ليست مجرد أرض تُسكن؛ وأخيرًا، حين خفت بريق قوتها، أشرقت سابو-رسي (صا الحجر) من جديد، لتقود نهضة أخيرة، تطرد الآشوريين، وتعلن للعالم أن روح مصر خالدة لا تموت. 𓋹',
            scale: 1.0, x: 0, y: 0, dur: 13, audio: 'assets/audio/8.ogg'
        }
    ];

    // ─── BUILD GSAP TIMELINE ───────────────────────────────────────────────────
    storyTimeline = gsap.timeline({ onComplete: window.stopStoryMode, defaults: { ease: 'sine.inOut' } });
    gsap.set(mapEl, { scale: 1, x: 0, y: 0, transformOrigin: '50% 50%' });

    let cursor = 0; // running GSAP position tracker

    scenes.forEach((scene, i) => {
        const prevRegions = i > 0 ? scenes[i - 1].regions : [];
        const startPos = i === 0 ? 0 : cursor;

        // 1. Fade out subtitle & clear previous highlights & Play Scene Audio
        storyTimeline.call(() => {
            if (!isStoryMode) return;
            storyClearHighlight(prevRegions);

            // Handle Audio Change
            if (audio && scene.audio) {
                audio.pause();
                audio.src = scene.audio;
                audio.oncanplay = () => {
                    if (isStoryMode) audio.play().catch(e => console.log('Scene audio blocked.', e));
                    audio.oncanplay = null;
                };
                audio.load();
            }

            gsap.to(subtitleText, {
                opacity: 0, duration: 0.35,
                onComplete: () => {
                    if (!isStoryMode) return;
                    subtitleText.textContent = scene.text;
                    gsap.to(subtitleText, { opacity: 1, duration: 0.5 });
                    storyHighlight(scene.regions);
                }
            });
        }, null, startPos);

        // 2. Cinematic map move
        const tabletScaleFactor = isTablet ? 0.85 : 1;
        const tabletMoveFactor = isTablet ? 0.6 : 1;

        storyTimeline.to(mapEl, {
            scale: scene.scale * tabletScaleFactor,
            x: scene.x * tabletMoveFactor,
            y: scene.y * tabletMoveFactor,
            duration: 4, // Fast, cinematic transition instead of full scene duration
            ease: i === 0 ? 'power2.out' : (i === scenes.length - 1 ? 'power3.inOut' : 'sine.inOut')
        }, startPos + 0.2);

        cursor = startPos + scene.dur + 0.8;
    });
}

window.stopStoryMode = function () {
    isStoryMode = false;
    const audio = document.getElementById('story-audio');
    const bgMusic = document.getElementById('story-bg-music');
    const subtitleUI = document.getElementById('story-subtitles');
    const mapEl = document.getElementById('egypt-map');
    const pauseIcon = document.getElementById('story-pause-icon');

    if (storyTimeline) { storyTimeline.kill(); storyTimeline = null; }

    if (audio) { audio.pause(); audio.currentTime = 0; }
    if (bgMusic) { bgMusic.pause(); bgMusic.currentTime = 0; }
    if (subtitleUI) subtitleUI.classList.add('hidden');
    if (pauseIcon) pauseIcon.textContent = '⏸';

    if (mapEl && typeof gsap !== 'undefined') {
        gsap.to(mapEl, { scale: 1, x: 0, y: 0, duration: 1.8, ease: 'power3.out' });
    }

    document.querySelectorAll('.region').forEach(p => { p.style.fill = ''; p.style.filter = ''; });
}

window.toggleStoryPause = function () {
    if (!storyTimeline) return;
    const icon = document.getElementById('story-pause-icon');
    const audio = document.getElementById('story-audio');
    const bgMusic = document.getElementById('story-bg-music');

    if (storyTimeline.paused()) {
        storyTimeline.resume();
        if (audio && isStoryMode) audio.play().catch(e => { });
        if (bgMusic && isStoryMode) bgMusic.play().catch(e => { });
        if (icon) icon.textContent = '⏸';
    } else {
        storyTimeline.pause();
        if (audio) audio.pause();
        if (bgMusic) bgMusic.pause();
        if (icon) icon.textContent = '▶';
    }
}



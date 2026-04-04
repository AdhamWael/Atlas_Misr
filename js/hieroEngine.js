/**
 * HieroglyphEngine
 * Advanced configurable translation system for Egyptian Hieroglyphs.
 * Supports Multi-language input (AR, EN, DE), phonetic evaluation, consonant extraction,
 * auto-determinatives, RTL/LTR mapping, and Semantic/Phonetic modes.
 */
class HieroglyphEngine {
    constructor(options = {}) {
        // --- 1 to 10: CORE REQUIREMENTS OPTIONS ---
        this.options = {
            inputLanguage: 'auto', // 'ar', 'en', 'de', 'auto'
            transliterationMode: 'simple', // 'simple', 'phonetic'
            preserveDoubleConsonants: true,
            standardizeVelars: false, // k/g/q -> k
            removeVowels: false, // true, false
            keepLongVowels: true, // true, false
            collapseRepeated: false,
            mappingMode: 'mixed', // 'uniliteral', 'mixed'
            mappingPriority: 'accuracy', // 'accuracy' (longer match), 'simplicity'
            useDeterminatives: true,
            determinativeCategory: 'auto', // 'person', 'place', 'deity', 'abstract', 'auto'
            outputVariants: 'single', // 'single', 'multiple'
            direction: 'ltr', // 'ltr', 'rtl', 'auto'
            translationMode: 'hybrid', // 'phonetic', 'semantic', 'hybrid'

            // --- NEW: Base Language Selection Module ---
            baseLanguage: 'auto', // 'ar', 'en', 'de', 'auto'
            behaviorMode: 'preserve', // 'preserve', 'normalize'

            debug: false,
            ...options
        };

        this.dictionary = this.initDictionary();
        this.determinatives = this.initDeterminatives();
        this.semanticMap = this.initSemanticMap();
        this.buildReverseMaps();
    }

    buildReverseMaps() {
        this.reversePhonetic = {};
        for (let [letter, glyph] of Object.entries(this.dictionary.uniliterals)) {
            if (glyph) this.reversePhonetic[glyph] = letter;
        }

        // Also map numbers
        for (let [val, glyph] of Object.entries(this.dictionary.numbers)) {
            this.reversePhonetic[glyph] = val;
        }

        // Semantic reverse map
        this.reverseSemantic = {};
        for (let [key, entry] of Object.entries(this.semanticMap)) {
            if (entry.hiero) {
                // entries can have multiple glyphs, we'll map the full string
                this.reverseSemantic[entry.hiero] = entry;
            }
        }
    }

    reverseTranslate(hieroText, targetLang = 'en') {
        let resultString = '';
        let tokens = [];
        let i = 0;
        const text = hieroText.trim();

        const semanticStrings = Object.keys(this.reverseSemantic).sort((a, b) => b.length - a.length);

        while (i < text.length) {
            let found = false;

            for (const s of semanticStrings) {
                if (text.substring(i).startsWith(s)) {
                    const entry = this.reverseSemantic[s];
                    const translated = (entry[targetLang] || entry['en'] || s);
                    resultString += translated + ' ';
                    tokens.push({ char: translated, glyph: s, type: 'semantic' });
                    i += s.length;
                    found = true;
                    break;
                }
            }
            if (found) continue;

            const char = text[i];
            const nextChar = text[i + 1];
            const longChar = (char >= '\uD800' && char <= '\uDBFF') ? char + nextChar : char;

            if (this.reversePhonetic[longChar]) {
                const charVal = this.reversePhonetic[longChar];
                resultString += charVal;
                tokens.push({ char: charVal, glyph: longChar, type: 'phonetic' });
                i += longChar.length;
                found = true;
            } else if (char === ' ' || char === '𓊖') {
                resultString += ' ';
                tokens.push({ char: ' ', glyph: char, type: 'space' });
                i++;
                found = true;
            } else {
                if (longChar.length > 1) i += 2; else i++;
            }
        }

        return {
            finalString: resultString.trim().replace(/\s+/g, ' '),
            tokens: tokens
        };
    }

    initDictionary() {
        return {
            uniliterals: {
                'a': '𓄿', 'b': '𓃀', 'c': '𓍿', 'd': '𓂧', 'e': '𓇋', 'f': '𓆑',
                'g': '𓎼', 'h': '𓉔', 'i': '𓇋', 'j': '𓆓', 'k': '𓎡', 'l': '𓃭',
                'm': '𓅓', 'n': '𓈖', 'o': '𓂝', 'p': '𓊪', 'q': '𓈎', 'r': '𓂋',
                's': '𓋴', 't': '𓏏', 'u': '𓅱', 'v': '𓆑', 'w': '𓅱', 'x': '𓐍',
                'y': '𓇋', 'z': '𓊃',
                // Retain digraphs in case mapping priority matches them
                'sh': '𓈙', 'kh': '𓐍', 'tj': '𓍿', 'dj': '𓆓'
            },
            biliterals: {
                'sa': '𓅭', 'mr': '𓌸', 'pr': '𓉐', 'ab': '𓍋', 'ba': '𓅢', 'pa': '𓊪𓄿', 'ma': '𓌳', 'ta': '𓇿',
                'xa': '𓍯', 'wa': '𓍯', 'ra': '𓂝', 'ka': '𓎡𓄿', 'ms': '𓄟'
            },
            triliterals: {
                'ankh': '𓋹', 'nfr': '𓄤', 'htp': '𓊵', 'ntr': '𓊹', 'sw': '𓇓'
            },
            numbers: {
                '1': '𓏺', '2': '𓏻', '3': '𓏼', '4': '𓏽', '5': '𓏾', '6': '𓏿', '7': '𓐀', '8': '𓐁', '9': '𓐂',
                '10': '𓎆', '100': '𓍢', '1000': '𓆼', '10000': '𓂭', '100000': '𓆐', '1000000': '𓁨'
            }
        };
    }

    initDeterminatives() {
        return {
            person: '𓀀',
            woman: '𓁐',
            deity: '𓊹',
            place: '𓊖',
            abstract: '𓏛',
            water: '𓈗',
            wood: '𓆱',
            stone: '𓊌'
        };
    }

    initSemanticMap() {
        // Shared Concept DB mapping meanings across languages to unified hieroglyph logic
        return {
            'sun': { en: 'sun', ar: 'شمس', de: 'sonne', hiero: '𓇳', det: '𓇳', type: 'object' },
            'life': { en: 'life', ar: 'حياة', de: 'leben', hiero: '𓋹', det: '𓋹', type: 'abstract' },
            'good': { en: 'good', ar: 'جيد', de: 'gut', hiero: '𓄤', det: '𓏛', type: 'abstract' },
            'god': { en: 'god', ar: 'إله', de: 'gott', hiero: '𓊹', det: '𓀭', type: 'deity' },
            'house': { en: 'house', ar: 'بيت', de: 'haus', hiero: '𓉐', det: '𓉐', type: 'place' },
            'water': { en: 'water', ar: 'ماء', de: 'wasser', hiero: '𓈗', det: '𓈗', type: 'object' },
            'king': { en: 'king', ar: 'ملك', de: 'könig', hiero: '𓀰', det: '𓀰', type: 'person' },
            'beautiful': { en: 'beautiful', ar: 'جميل', de: 'schön', hiero: '𓄤', det: '𓏛', type: 'abstract' },
            'peace': { en: 'peace', ar: 'سلام', de: 'frieden', hiero: '𓊵', det: '𓏛', type: 'abstract' },
            // Non-literal/Special Words
            'pharaoh': { en: 'pharaoh', ar: 'فرعون', de: 'pharao', hiero: '𓉐𓉻', det: '𓀰', type: 'person' },
            'egypt': { en: 'egypt', ar: 'مصر', de: 'aegypten', hiero: '𓆎\u{133D1}\u{133CF}\u{13296}', det: '𓊖', type: 'place' },
            'love': { en: 'love', ar: 'حب', de: 'liebe', hiero: '𓌸𓂋𓇋', det: '𓏛', type: 'abstract' },
            'gold': { en: 'gold', ar: 'ذهب', de: 'gold', hiero: '𓋞', det: '𓊌', type: 'object' },
            'silver': { en: 'silver', ar: 'فضة', de: 'silber', hiero: '𓋟', det: '𓊌', type: 'object' },
            'great': { en: 'great', ar: 'عظيم', de: 'gross', hiero: '𓉻', det: '𓏛', type: 'abstract' },
            'mighty': { en: 'mighty', ar: 'قوي', de: 'maechtig', hiero: '𓄊', det: '𓏛', type: 'abstract' },
            'star': { en: 'star', ar: 'نجمة', de: 'stern', hiero: '𓇽', det: '𓇽', type: 'object' },
            'moon': { en: 'moon', ar: 'قمر', de: 'mond', hiero: '𓇹', det: '𓇹', type: 'object' },
            'eternity': { en: 'eternity', ar: 'أبدية', de: 'ewigkeit', hiero: '𓎛\u{13192}\u{131EE}', det: '𓏛', type: 'abstract' },
            'truth': { en: 'truth', ar: 'حقيقة', de: 'wahrheit', hiero: '𓌷\u{13000}\u{133CF}', det: '𓁧', type: 'abstract' },
            'sky': { en: 'sky', ar: 'سماء', de: 'himmel', hiero: '𓇯', det: '𓇯', type: 'place' },
            'power': { en: 'power', ar: 'قوة', de: 'macht', hiero: '𓏃', det: '𓏛', type: 'abstract' },
            'soul': { en: 'soul', ar: 'روح', de: 'seele', hiero: '𓂓', det: '𓀭', type: 'deity' },
            'offering': { en: 'offering', ar: 'قربان', de: 'opfer', hiero: '𓊵𓏏𓊪', det: '𓏛', type: 'abstract' },
            'son': { en: 'son', ar: 'ابن', de: 'sohn', hiero: '𓅭', det: '𓀀', type: 'person' },
            'daughter': { en: 'daughter', ar: 'ابنة', de: 'tochter', hiero: '𓅭𓏏', det: '𓁐', type: 'person' },
            'beloved': { en: 'beloved', ar: 'محبوب', de: 'geliebter', hiero: '𓌸𓇋𓇋', det: '𓀀', type: 'person' },
            'forever': { en: 'forever', ar: 'للأبد', de: 'fuer immer', hiero: '𓆖', det: '𓏛', type: 'abstract' },
            'happy': { en: 'happy', ar: 'سعيد', de: 'gluecklich', hiero: '𓄤', det: '𓏛', type: 'abstract' },
            'ramses': { en: 'ramses', ar: 'رمسيس', de: 'ramses', hiero: '𓇳𓄟𓈖𓋴', det: '𓀰', type: 'person' },
            'tutankhamun': { en: 'tutankhamun', ar: 'توت عنخ آمون', de: 'tutanchamun', hiero: '𓇗𓏏𓋹\u{13216}\u{131EE}\u{13000}\u{13229}\u{131FB}𓇓', det: '𓀰', type: 'person' },
            'underworld': { en: 'underworld', ar: 'عالم سفلي', de: 'unterwelt', hiero: '𓇽', det: '𓊖', type: 'place' },
            'moon-god': { en: 'moon-god', ar: 'إله القمر', de: 'mondgott', hiero: '𓇹', det: '𓀭', type: 'deity' },
            'scribe': { en: 'scribe', ar: 'كاتب', de: 'schreiber', hiero: '𓏟', det: '𓀀', type: 'person' },
            'protection': { en: 'protection', ar: 'حماية', de: 'schutz', hiero: '𓊃\u{1339B}', det: '𓏛', type: 'abstract' },
            'life': { en: 'life', ar: 'حياة', de: 'leben', hiero: '𓋹', det: '𓋹', type: 'abstract' },
            'stability': { en: 'stability', ar: 'استقرار', de: 'stabilitaet', hiero: '𓊽', det: '𓏛', type: 'abstract' },
            'bread': { en: 'bread', ar: 'خبز', de: 'brot', hiero: '𓏏', det: '𓏐', type: 'object' },
            'beer': { en: 'beer', ar: 'بيرة', de: 'bier', hiero: '𓎛\u{1319D}', det: '𓏲', type: 'object' },
            'land': { en: 'land', ar: 'أرض', de: 'land', hiero: '𓇾', det: '𓇾', type: 'place' },
            'temple': { en: 'temple', ar: 'معبد', de: 'tempel', hiero: '𓉗𓏏𓊹', det: '𓉐', type: 'place' },
            'tomb': { en: 'tomb', ar: 'مقبرة', de: 'grab', hiero: '𓇋𓐛\u{131EE}', det: '𓉐', type: 'place' },
            'priest': { en: 'priest', ar: 'كاهن', de: 'priester', hiero: '𓊹𓅓𓂋', det: '𓀀', type: 'person' },
            'river': { en: 'river', ar: 'نهر', de: 'fluss', hiero: '𓈗', det: '𓈗', type: 'place' },
            'servant': { en: 'servant', ar: 'خادم', de: 'diener', hiero: '𓄢', det: '𓀀', type: 'person' },
            'city': { en: 'city', ar: 'مدينة', de: 'stadt', hiero: '𓊖', det: '𓊖', type: 'place' },
            'kemet': { en: 'kemet', ar: 'كمت', de: 'kemet', hiero: '𓆎\u{133D1}\u{133CF}\u{13296}', det: '𓊖', type: 'place' },
            'ra': { en: 'ra', ar: 'رع', de: 're', hiero: '𓇳', det: '𓀭', type: 'deity' },
            'set': { en: 'set', ar: 'ست', de: 'seth', hiero: '𓃩', det: '𓀭', type: 'deity' },
            'osiris': { en: 'osiris', ar: 'أوزوريس', de: 'osiris', hiero: '𓊨𓇋𓁹', det: '𓀭', type: 'deity' },
            'isis': { en: 'isis', ar: 'إيزيس', de: 'isis', hiero: '𓊨𓏏', det: '𓁐', type: 'deity' },
            'horus': { en: 'horus', ar: 'حورس', de: 'horus', hiero: '𓅃', det: '𓀭', type: 'deity' },
            'anubis': { en: 'anubis', ar: 'أنوبيس', de: 'anubis', hiero: '𓇋𓈖𓊪𓃣', det: '𓀭', type: 'deity' },
            'thoth': { en: 'thoth', ar: 'تحوت', de: 'thot', hiero: '𓂓𓏏𓇋', det: '𓀭', type: 'deity' },
            'bastet': { en: 'bastet', ar: 'باستيت', de: 'bastet', hiero: '𓇹𓏏', det: '𓁐', type: 'deity' },
            'justice': { en: 'justice', ar: 'عدالة', de: 'gerechtigkeit', hiero: '𓁧', det: '𓏛', type: 'abstract' },
            'maat': { en: 'maat', ar: 'ماعت', de: 'maat', hiero: '𓌷\u{13000}𓏏𓁧', det: '𓀭', type: 'deity' },
            'horizon': { en: 'horizon', ar: 'أفق', de: 'horizont', hiero: '𓈀', det: '𓇶', type: 'place' },
            'akhet': { en: 'akhet', ar: 'آخت', de: 'achet', hiero: '𓈀𓏏', det: '𓇶', type: 'place' },
            'spirit': { en: 'spirit', ar: 'روح', de: 'geist', hiero: '𓂓', det: '𓀭', type: 'deity' },
            'ka': { en: 'ka', ar: 'كا', de: 'ka', hiero: '𓂓', det: '𓀭', type: 'deity' },
            'ba': { en: 'ba', ar: 'با', de: 'ba', hiero: '𓅯', det: '𓀭', type: 'deity' },
            'festival': { en: 'festival', ar: 'عيد', de: 'fest', hiero: '𓎛𓄿𓃀', det: '𓏛', type: 'abstract' },
            'heart': { en: 'heart', ar: 'قلب', de: 'herz', hiero: '𓄣', det: '𓄣', type: 'object' },
            'ib': { en: 'ib', ar: 'إيب', de: 'ib', hiero: '𓄣', det: '𓄣', type: 'object' },
            'protection': { en: 'protection', ar: 'حماية', de: 'schutz', hiero: '𓊃\u{1339B}', det: '𓏛', type: 'abstract' },
            'ankh': { en: 'ankh', ar: 'عنخ', de: 'anch', hiero: '𓋹', det: '𓋹', type: 'abstract' },
            'was': { en: 'was', ar: 'واس', de: 'was', hiero: '𓌀', det: '𓌀', type: 'object' },
            'djed': { en: 'djed', ar: 'جد', de: 'djed', hiero: '𓊽', det: '𓊽', type: 'object' },
            'mirror': { en: 'mirror', ar: 'مرآة', de: 'spiegel', hiero: '𓋹', det: '𓋹', type: 'object' },
            'shadow': { en: 'shadow', ar: 'ظل', de: 'schatten', hiero: '𓇳𓏏', det: '𓇳', type: 'abstract' },
            'sheut': { en: 'sheut', ar: 'شوت', de: 'scheut', hiero: '𓇳𓏏', det: '𓇳', type: 'abstract' },
            'the': { en: 'the', ar: 'ال', de: 'der', hiero: '𓅮', det: '', type: 'abstract' },
            'of': { en: 'of', ar: 'من', de: 'von', hiero: '𓈖', det: '', type: 'abstract' },
            'and': { en: 'and', ar: 'و', de: 'und', hiero: '𓎛\u{13192}\u{13000}', det: '', type: 'abstract' },
            'to': { en: 'to', ar: 'إلى', de: 'zu', hiero: '𓂋', det: '', type: 'abstract' },
            'in': { en: 'in', ar: 'في', de: 'in', hiero: '𓅓', det: '', type: 'abstract' },
            'with': { en: 'with', ar: 'مع', de: 'mit', hiero: '𓎛\u{13192}\u{13000}', det: '', type: 'abstract' },
        };
    }

    detectLanguage(text) {
        if (this.options.inputLanguage !== 'auto') return this.options.inputLanguage;
        // Check for common stop words or characters
        if (/[\u0600-\u06FF]/.test(text)) return 'ar';
        if (/[äöüß]|(?:das|der|die|ein|eine|ist|und|nicht)\b/i.test(text)) return 'de';
        return 'en';
    }

    normalizeInput(text, lang) {
        // Basic normalization
        let normalized = text.toLowerCase().trim();

        // Remove Arabic diacritics
        if (lang === 'ar') {
            normalized = normalized.replace(/[\u064B-\u065F]/g, "")
                .replace(/[أإآ]/g, "ا")
                .replace(/ة/g, "ه")
                .replace(/ى/g, "ي");
        }

        normalized = normalized.replace(/[^\w\s\u0600-\u06FFäöüß]/gi, '');

        if (lang === 'de') {
            normalized = normalized.replace(/ä/g, 'ae').replace(/ö/g, 'oe')
                .replace(/ü/g, 'ue').replace(/ß/g, 'ss');
        } else if (lang === 'ar') {
            const arMap = {
                'ا': 'a', 'ب': 'b', 'ت': 't', 'ث': 't', 'ج': 'g',
                'ح': 'h', 'خ': 'kh', 'د': 'd', 'ذ': 'd', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh',
                'ص': 's', 'ض': 'd', 'ط': 't', 'ظ': 'z', 'ع': 'a', 'غ': 'g', 'ف': 'f', 'ق': 'k',
                'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y', 'ئ': 'e', 'ؤ': 'o'
            };

            // Smart Arabic Transliteration for Proper Names & Common Words
            // Prevents consonant-only collapse so Arabic & English input yield exactly the same hieroglyphs
            const smartMap = {
                'ادهم': 'adham',
                'احمد': 'ahmed',
                'محمد': 'mohamed',
                'محمود': 'mahmoud',
                'مصطفي': 'mostafa',
                'ابراهيم': 'ibrahim',
                'اسماعيل': 'ismail',
                'اسحاق': 'ishak',
                'يوسف': 'youssef',
                'علي': 'ali',
                'عمر': 'omar',
                'عمرو': 'amr',
                'حسين': 'hussein',
                'حسن': 'hassan',
                'خالد': 'khaled',
                'طارق': 'tarek',
                'يحيي': 'yahia',
                'كريم': 'karim',
                'زياد': 'ziad',
                'عادل': 'adel',
                'هشام': 'hesham',
                'وائل': 'wael',
                'سمير': 'samir',
                'ياسين': 'yassin',
                'مروان': 'marwan',
                'سيف': 'seif',
                'امير': 'amir',
                'ادم': 'adam',
                'تامر': 'tamer',
                'هيثم': 'hetham',
                'فاروق': 'farouk',
                'اشرف': 'ashraf',
                'بهاء': 'bahaa', // Wait, 'بهاء' is initially 'بها' or 'بهاء'? 'ء' isn't handled. We'll handle 'ء' inside replace?
                // Female names
                'مريم': 'mariam',
                'فاطمه': 'fatma',
                'ساره': 'sara',
                'نور': 'nour',
                'ياسمين': 'yasmine',
                'دنيا': 'donia',
                'اميره': 'amira',
                'روان': 'rawan',
                'شهد': 'shahd',
                'سلمي': 'salma',
                'فرح': 'farah',
                'رنا': 'rana',
                'هاجر': 'hagar',
                'ملك': 'malak',
                'جني': 'jana',
                'رقيه': 'rokaya',
                'حبيبه': 'habiba',
                'ندي': 'nada',
                'شروق': 'shorouk',
                'مروه': 'marwa',
                'نورهان': 'nourhan',
                'امنيه': 'omnia',
                'مي': 'mai',
                'هلا': 'hala',
                'بسمه': 'basma',
                'نهي': 'noha',
                'ريهام': 'reham',
                'غاده': 'ghada',
                'مني': 'mona',
                'مها': 'maha',
                'دعاء': 'doaa', // Again, 'ء' requires handling
                'شيرين': 'shireen'
            };

            // Fix trailing 'ء' missing in regex filter
            normalized = normalized.replace(/ء/g, "a");

            // Hybrid Transliteration Logic: Dictionary + Algorithmic
            normalized = normalized.split(/\s+/).map(word => {
                // 1. Check the explicit list first
                if (smartMap[word]) return smartMap[word];

                // 2. Automated fallback for words not in the list (Website Logic)
                let mapped = word.split('').map(c => arMap[c] || c).join('');
                if (mapped.length <= 2) return mapped;

                let result = "";
                const isVowel = (c) => /[aeiouy]/.test(c);

                for (let i = 0; i < mapped.length; i++) {
                    const char = mapped[i];
                    const next = mapped[i + 1];
                    result += char;

                    // Phonetic cluster bridge logic
                    if (!isVowel(char) && next && !isVowel(next)) {
                        const isDigraph = (char === 'k' && next === 'h') || (char === 's' && next === 'h');
                        if (!isDigraph) {
                            if (i === 1 || (i > 1 && !/[aeiouy]/.test(result))) {
                                result += 'a';
                            }
                        }
                    }
                }

                // Trailing cluster correction
                if (result.length >= 4 && !isVowel(result[result.length - 1]) && !isVowel(result[result.length - 2])) {
                    result = result.slice(0, -1) + 'a' + result.slice(-1);
                }
                return result;
            }).join(' ');
        }
        return normalized;
    }

    transliterate(text) {
        let result = text;
        if (this.options.transliterationMode === 'phonetic') {
            result = result.replace(/ph/g, 'f').replace(/tion/g, 'shn')
                .replace(/th/g, 't').replace(/dh/g, 'd')
                .replace(/gh/g, 'g')
                .replace(/ck/g, 'k').replace(/x/g, 'ks')
                .replace(/c(e|i|y)/g, 's$1').replace(/c/g, 'k');
        }
        if (this.options.standardizeVelars) {
            result = result.replace(/[qg]/g, 'k');
        }
        if (this.options.removeVowels) {
            if (this.options.keepLongVowels) {
                result = result.replace(/aa|ee|oo/g, (m) => m[0]); // Keep one vowel character for longs
                result = result.replace(/[eio](?![eio])/g, ''); // Drop short vowels
            } else {
                result = result.replace(/[aeiou]/g, '');
            }
        }
        if (this.options.collapseRepeated) {
            result = result.replace(/(.)\1+/g, '$1');
        } else if (!this.options.preserveDoubleConsonants) {
            result = result.replace(/([^aeiouy])\1+/g, '$1');
        }
        return result;
    }

    getConceptByWord(word, lang) {
        if (!this.semanticMap) return null;

        const normInput = this.simplifyForLookup(word, lang);

        // 1. Check direct key match (usually english key)
        if (this.semanticMap[normInput]) return this.semanticMap[normInput];

        // 2. Loop through map entries for language specific match
        for (const conceptKey in this.semanticMap) {
            const concept = this.semanticMap[conceptKey];
            if (concept[lang] && this.simplifyForLookup(concept[lang], lang) === normInput) {
                return concept;
            }
        }
        return null;
    }

    simplifyForLookup(text, lang) {
        if (!text) return '';
        let s = text.toLowerCase().trim();
        if (lang === 'ar') {
            s = s.replace(/[\u064B-\u065F]/g, "") // remove harakat
                .replace(/[أإآ]/g, "ا")
                .replace(/ة/g, "ه")
                .replace(/ى/g, "ي");
        } else if (lang === 'de') {
            s = s.replace(/ä/g, 'ae').replace(/ö/g, 'oe')
                .replace(/ü/g, 'ue').replace(/ß/g, 'ss');
        }
        return s.replace(/[^\w\u0600-\u06FFäöüß]/gi, '');
    }

    getDeterminative(word, lang) {
        if (!this.options.useDeterminatives) return '';
        if (this.options.determinativeCategory !== 'auto') {
            return this.determinatives[this.options.determinativeCategory] || '';
        }

        // Auto-detect using concept DB
        const concept = this.getConceptByWord(word, lang);
        if (concept && concept.det) return concept.det;
        if (concept) return this.determinatives.abstract;

        return '';
    }

    /**
     * Cross Language Converter: Translates input from one natural language to another mapped language
     */
    crossTranslateWord(word, sourceLang, targetLang) {
        if (sourceLang === targetLang || targetLang === 'auto') return { word: word, isSemanticTranslate: false };

        const concept = this.getConceptByWord(word, sourceLang);
        if (concept && concept[targetLang]) {
            return { word: concept[targetLang], isSemanticTranslate: true };
        }

        return { word: word, isSemanticTranslate: false }; // phonetic fallback
    }

    /**
     * Parse multi-digit numbers into Hieroglyphic representation
     */
    parseNumber(numStr) {
        const num = parseInt(numStr);
        if (isNaN(num)) return [];

        let remaining = num;
        let glyphs = [];
        const units = [1000000, 100000, 10000, 1000, 100, 10, 1];

        units.forEach(unit => {
            const count = Math.floor(remaining / unit);
            if (count > 0) {
                const glyph = this.dictionary.numbers[unit.toString()];
                for (let j = 0; j < count; j++) {
                    glyphs.push({ char: unit.toString(), glyph: glyph, type: 'number' });
                }
                remaining %= unit;
            }
        });

        // Special case for 10 which has its own symbol, but symbols 1-9 are strokes
        // handled correctly by the loop above for unit=1.

        return glyphs;
    }

    mapToGlyphs(str) {
        // Check if string is a number
        if (/^\d+$/.test(str)) {
            return this.parseNumber(str);
        }

        let glyphs = [];
        let i = 0;
        while (i < str.length) {
            let matchClass = 'uniliterals';
            let matchText = str[i];
            let stepLength = 1;

            if (this.options.mappingMode === 'mixed') {
                let tri = str.substr(i, 4);
                let bi = str.substr(i, 2);

                if (this.options.mappingPriority === 'accuracy') {
                    if (tri.length >= 3 && this.dictionary.triliterals[tri]) {
                        matchText = tri; stepLength = tri.length; matchClass = 'triliterals';
                    } else if (bi.length === 2 && this.dictionary.biliterals[bi]) {
                        matchText = bi; stepLength = 2; matchClass = 'biliterals';
                    }
                }
            }

            let glyph = (this.dictionary[matchClass] && this.dictionary[matchClass][matchText]) ||
                this.dictionary.uniliterals[matchText] || matchText;

            glyphs.push({ char: matchText, glyph: glyph, type: matchClass });
            i += stepLength;
        }
        return glyphs;
    }

    /**
     * Main translation entry-point processing the pipeline
     */
    translate(inputText) {
        const pipeline = {
            original: inputText,
            detectedLanguage: '',
            baseLanguage: this.options.baseLanguage,
            behaviorMode: this.options.behaviorMode,
            normalized: '',
            transliterated: '',
            words: [],
            finalString: ''
        };

        pipeline.detectedLanguage = this.detectLanguage(inputText);
        let actualTargetLang = pipeline.detectedLanguage;

        // Resolve Target Language
        if (this.options.behaviorMode === 'normalize' && this.options.baseLanguage !== 'auto') {
            actualTargetLang = this.options.baseLanguage;
        }

        pipeline.activeOperationalLanguage = actualTargetLang;

        let words = inputText.split(/\s+/);
        let finalOutput = [];

        words.forEach(rawWord => {
            const cleanWord = rawWord.toLowerCase().replace(/[^\w\u0600-\u06FFäöüß]/gi, '');

            // 1. Language Base Conversion
            let processingWord = cleanWord;
            let conversionInfo = { word: cleanWord, isSemanticTranslate: false };

            if (this.options.behaviorMode === 'normalize') {
                conversionInfo = this.crossTranslateWord(cleanWord, pipeline.detectedLanguage, actualTargetLang);
                processingWord = conversionInfo.word;
            }

            // 9. Semantic Direct Mapping Override
            const conceptLookup = this.getConceptByWord(processingWord, actualTargetLang);
            if ((this.options.translationMode === 'semantic' || this.options.translationMode === 'hybrid') && conceptLookup && conceptLookup.hiero) {
                const semanticGlyph = conceptLookup.hiero;
                const wordDef = [{ char: processingWord, glyph: semanticGlyph, type: 'semantic' }];

                // Keep record of cross-translation conversion step for transparency mapping
                wordDef[0].conversionRecord = conversionInfo;

                pipeline.words.push(wordDef);
                finalOutput.push(semanticGlyph);
                return;
            }

            // Phonetic Sequence Process
            const normWord = this.normalizeInput(processingWord, actualTargetLang);
            pipeline.normalized += normWord + ' ';

            const transWord = this.transliterate(normWord);
            pipeline.transliterated += transWord + ' ';

            const glyphMapping = this.mapToGlyphs(transWord);

            // Inject translation conversion details for transparency
            if (glyphMapping.length > 0) {
                glyphMapping[0].conversionRecord = conversionInfo;
            }

            let wordGlyphs = glyphMapping.map(g => g.glyph).join('');

            // 5. Determinatives Layer Integration
            if (this.options.useDeterminatives) {
                // If it translated to a different language, we check determinative using the processed word in the actual target lang
                const det = this.getDeterminative(processingWord, actualTargetLang);
                if (det) {
                    wordGlyphs += det;
                    glyphMapping.push({ char: '[det]', glyph: det, type: 'determinative' });
                }
            }

            pipeline.words.push(glyphMapping);
            finalOutput.push(wordGlyphs);
        });

        // 7. Direction
        if (this.options.direction === 'rtl' || (this.options.direction === 'auto' && pipeline.language === 'ar')) {
            finalOutput.reverse();
        }

        pipeline.finalString = finalOutput.join(' 𓊖 '); // Using City determinative as space

        if (this.options.outputVariants === 'multiple') {
            pipeline.alternatives = [
                finalOutput.join(' 𓊖 '),
                finalOutput.map(w => w.split('').reverse().join('')).join(' 𓊖 ') // Just a simple variant (reversed characters)
            ];
        }

        if (this.options.debug) console.log('HieroEngine Pipeline:', pipeline);
        return pipeline;
    }

    /**
     * 8. Language Comparison Mode
     * Outputs mapping translation results side by side based on configured target base languages versus the original.
     */
    compareBaseLanguages(inputText) {
        const originalBase = this.options.baseLanguage;
        const originalMode = this.options.behaviorMode;

        // 1. Preserve original behavior
        this.options.behaviorMode = 'preserve';
        this.options.baseLanguage = 'auto'; // Original language
        const originalTranslation = this.translate(inputText);

        // 2. En/De/Ar Normalization behavior
        const multiLingualTests = ['en', 'de', 'ar'];
        const comparisons = {
            original: {
                lang: originalTranslation.detectedLanguage,
                struct: originalTranslation.transliterated.trim() || 'semantic',
                glyph: originalTranslation.finalString
            }
        };

        this.options.behaviorMode = 'normalize';
        multiLingualTests.forEach(lang => {
            if (lang === originalTranslation.detectedLanguage) return; // Skip duplicating original calculation

            this.options.baseLanguage = lang;
            const res = this.translate(inputText);
            comparisons[`normalized_${lang}`] = {
                langTarget: lang,
                wasTranslated: res.words.some(w => w.some(g => g.conversionRecord && g.conversionRecord.isSemanticTranslate)),
                struct: res.transliterated.trim() || 'semantic',
                glyph: res.finalString
            };
        });

        // Restore engine state
        this.options.baseLanguage = originalBase;
        this.options.behaviorMode = originalMode;

        return { comparisons: comparisons, originalInput: inputText };
    }
}

// Global Export for usage
window.HieroglyphEngine = HieroglyphEngine;

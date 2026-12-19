/* ============================================================
 * homework.js —— 综合考试 ·「作业」模块（MusicXML 题库）
 * ------------------------------------------------------------
 * 依据《MusicXML使用原则.md》「九、接入步骤」实现：
 *   1. 一份 MusicXML = 一道题（播放 / 标准答案 / 回看三合一）
 *   2. 全部题型统一走 MusicXmlCore.parse / play / compare
 *   3. 4 次作业，每次 100 分；题型：
 *      单音、音程音准、和弦、2/4 节奏、3/4 节奏、旋律
 *   4. 播放次数不限（点一次播一次）
 *   5. 年级 / 班级不同，作业题库相互独立（localStorage 按 学校|年级班级 隔离）
 *   6. 任课教师可逐题上传 / 导入 MusicXML；学生端只能播放与作答
 * ============================================================ */
(function () {
    'use strict';

    const MC = window.MusicXmlCore;
    if (!MC) {
        console.error('homework.js：未找到 MusicXmlCore，请确认已加载 lib/musicxml-core.js');
        return;
    }

    /* ---------------- 常量 ---------------- */
    const BANK_KEY = 'listening_hw_bank_v1';          // 教师题库（按 学校|年级班级 隔离）
    const TEACHER_CLASS_KEY = 'listening_hw_teacher_class_v1';
    const RESULT_KEY_PREFIX = 'listening_hw_';
    const DIV = 4;                                    // 示例谱例：每四分音符 4 divisions

    const ASSIGNMENTS = [
        { id: 'A1', name: '作业一', tag: '基础听辨' },
        { id: 'A2', name: '作业二', tag: '音程与和弦' },
        { id: 'A3', name: '作业三', tag: '节奏与旋律' },
        { id: 'A4', name: '作业四', tag: '综合训练' }
    ];

    // 六种题型分值合计 100（顺序即题号）
    // 计分标准与综合考试一致：
    //   单音 10 个 × 每音 1 分 = 10
    //   音程 10 个 × 2 音 × 每音 1 分 = 20
    //   和弦 10 个 × 3 音 × 每音 1 分 = 30
    //   节奏 拍号 2 分 + 4 小节 × 每小节 2 分 = 10
    //   旋律 调号 2 分 + 拍号 2 分 + 8 小节 × 每小节 2 分 = 20
    const QUESTION_DEFS = [
        { key: 'single', type: 'single', name: '单音听辨', short: '单音', score: 10, input: 'pitch', itemCount: 10, notesPerItem: 1, scorePerNote: 1, tip: '共 10 个单音，每音 1 分；点选一个音后自动跳到下一个小题。' },
        { key: 'interval', type: 'interval', name: '音程音准听辨', short: '音程', score: 20, input: 'pitch', itemCount: 10, notesPerItem: 2, scorePerNote: 1, tip: '共 10 个音程，每个 2 个音；每音 1 分，共 20 分（不分先后）。' },
        { key: 'chord', type: 'chord', name: '和弦听辨', short: '和弦', score: 30, input: 'pitch', itemCount: 10, notesPerItem: 3, maxNotes: 4, itemFull: 3, scorePerNote: 1, tip: '共 10 个和弦，每个 3 或 4 个音；3 音题每音 1 分，4 音题每音 0.75 分。' },
        { key: 'rhythm24', type: 'rhythm', name: '2/4节奏听辨', short: '节奏一', studentName: '节奏听辨（一）', score: 10, input: 'rhythm', timeSig: '2/4', barCount: 4, scoreTimeSig: 2, scorePerBar: 2, timbre: 'click', tip: '拍号 2 分 + 4 小节 × 每小节 2 分。可先选拍号再写节奏，也可先写节奏最后选拍号。' },
        { key: 'rhythm34', type: 'rhythm', name: '3/4节奏听辨', short: '节奏二', studentName: '节奏听辨（二）', score: 10, input: 'rhythm', timeSig: '3/4', barCount: 4, scoreTimeSig: 2, scorePerBar: 2, timbre: 'click', tip: '拍号 2 分 + 4 小节 × 每小节 2 分。可先选拍号再写节奏，也可先写节奏最后选拍号。' },
        { key: 'melody', type: 'melody', name: '旋律听辨', short: '旋律', score: 20, input: 'melody', barCount: 8, scoreKey: 2, scoreTimeSig: 2, scorePerBar: 2, tip: '调号 2 分、拍号 2 分、8 小节 × 每小节 2 分。调号/拍号与音符的输入顺序不限。' }
    ];

    // 学生作答时的拍号选项（不提前标记哪个是正确答案）
    const MELODY_TS_OPTIONS = ['2/4', '3/4', '4/4'];

    // 六种题型的默认练习速度（BPM）：单音 / 音程 / 和弦 65，节奏 / 旋律 45
    // 学生可在答题页左下角用 − / + 以 5 BPM 为步长自行调节；题目播放跟随该速度
    const PRACTICE_BPM = { pitch: 65, rhythm: 45, melody: 45 };

    function defaultBpmFor(def) {
        if (!def) return PRACTICE_BPM.pitch;
        return PRACTICE_BPM[def.input] || PRACTICE_BPM.pitch;
    }

    // 纯函数：题目播放速度统一取节拍器 BPM；没有有效 BPM 时才回退到谱面 tempo / 题型默认值
    function playbackTempoFor(def, bpm, parsed) {
        const b = Number(bpm);
        if (isFinite(b) && b > 0) return b;
        return (parsed && parsed.tempo) || defaultBpmFor(def);
    }

    // 学生作答时的调号选项（-7..7，覆盖 MusicXML 常见调号）
    const MELODY_KEY_OPTIONS = (function () {
        const out = [];
        for (let f = -7; f <= 7; f++) {
            const k = MC.keyInfo(f, 'major');
            out.push({ spec: k.spec, name: k.keyName });
        }
        for (let f = -7; f <= 7; f++) {
            const k = MC.keyInfo(f, 'minor');
            out.push({ spec: k.spec, name: k.keyName });
        }
        return out;
    })();

    const MELODY_DURATIONS = [
        { label: '四分', beats: 1 },
        { label: '八分', beats: 0.5 },
        { label: '十六分', beats: 0.25 },
        { label: '二分', beats: 2 },
        { label: '附点四分', beats: 1.5 },
        { label: '附点八分', beats: 0.75 },
        { label: '全音', beats: 4 }
    ];

    const MELODY_RESTS = [
        { label: '四分休止', beats: 1 },
        { label: '八分休止', beats: 0.5 },
        { label: '二分休止', beats: 2 },
        { label: '全休止', beats: 4 }
    ];

    const FALLBACK_RHYTHM_1 = ['四分', '2个八分', '4个十六分', '前十六', '后十六', '小切分', '小附点', '小后附点', '三连音'];
    const FALLBACK_RHYTHM_2 = ['二分', '八分大切分', '十六分大切分', '前十六大切分', '后十六大切分', '八分大附点', '八分大后附点', '十六分大附点', '十六分大后附点'];

    // 单音符 / 休止（用于不在固定节奏型内的自由时值与休止位置）
    const HW_RHYTHM_EXTRA = {
        '单四分': [{ beats: 1 }],
        '单八分': [{ beats: 0.5 }],
        '单十六分': [{ beats: 0.25 }],
        '单二分': [{ beats: 2 }],
        '单附点四分': [{ beats: 1.5 }],
        '单附点八分': [{ beats: 0.75 }],
        '单附点二分': [{ beats: 3 }],
        '休止1拍': [{ beats: 1, rest: true }],
        '休止半拍': [{ beats: 0.5, rest: true }],
        '休止1/4拍': [{ beats: 0.25, rest: true }],
        '休止2拍': [{ beats: 2, rest: true }]
    };


    /* ---------------- 状态 ---------------- */
    const state = {
        view: 'list',              // list | detail | result
        assignmentId: null,
        currentIndex: 0,
        answers: {},               // pitch -> {items:[[midi],...]}；rhythm -> [{beat,durBeats,midi}]；melody -> {notes:[],keySpec,keyName}
        pitchCursor: {},           // qid -> 当前小题下标（单音/音程/和弦）
        timeSigAnswers: {},        // qid -> 学生选择的拍号（节奏/旋律计分项）
        melodyDur: 1,
        melodyDurLabel: '四分',
        melodyOctave: 4,          // 快速记写：当前八度
        melodyAcc: 0,             // 快速记写：当前升降号（1=♯，-1=♭，0=还原）
        melodyDot: false,         // 快速记写：附点开关
        melodyTriplet: false,     // 快速记写：三连音开关（每音 1/3 拍）
        melodyRestMode: false,    // 快速记写：休止开关
        melodyCursor: {},         // qid -> 当前定位的拍（用于五线谱光标/定点修改）
        rhythmCursor: {},          // qid -> {bar, beat}
        rhythmBars: {},            // qid -> [[{id, pattern, beat}]]
        rhythmSeq: {},             // qid -> [insertionId]
        rhythmSeqId: 0,
        playHandle: null,
        a4Handle: null,
        playCounts: {},
        metronomeOn: false,
        metronomeBpm: 80,
        metronomeQid: null,
        metronomeTimer: null,
        metronomeCtx: null,
        metronomeNextTime: 0,
        metronomeBeat: 0,
        teacherPreview: false,     // 教师查看标准答案
        lastResult: null,
        startedAt: 0
    };

    const parsedCache = new Map();

    // 对外的界面操作入口（供 HTML 内联 onclick 使用）
    const HomeworkApp = {};
    window.HomeworkApp = HomeworkApp;

    /* ---------------- 通用工具 ---------------- */
    function $(id) { return document.getElementById(id); }

    function esc(v) {
        return String(v == null ? '' : v)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function readJSON(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) return fallback;
            const v = JSON.parse(raw);
            return v == null ? fallback : v;
        } catch (e) { return fallback; }
    }

    function writeJSON(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

    function downloadText(fileName, text, mime) {
        const blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1500);
    }

    function formatTime(sec) {
        const s = Math.max(0, Math.floor(sec || 0));
        return Math.floor(s / 60) + '分' + String(s % 60).padStart(2, '0') + '秒';
    }

    function isTeacher() {
        try { return typeof isTeacherUser === 'function' && isTeacherUser(); }
        catch (e) { return false; }
    }

    function getUserInfo() {
        let saved = null;
        try { saved = (typeof getSavedUserInfo === 'function') ? getSavedUserInfo() : null; } catch (e) { }
        if (saved && (saved.school || saved.majorClass || saved.name)) return saved;
        if (typeof chordAppState !== 'undefined' && chordAppState.userInfo) return chordAppState.userInfo;
        return {};
    }

    function getSchool() { return String(getUserInfo().school || '').trim(); }

    function getTeacherClass() {
        try { return String(localStorage.getItem(TEACHER_CLASS_KEY) || '').trim(); } catch (e) { return ''; }
    }

    function setTeacherClass(v) {
        try { localStorage.setItem(TEACHER_CLASS_KEY, String(v || '').trim()); } catch (e) { }
    }

    // 学生取自己的「专业班级」；教师取「当前编辑班级」（教师身份本身不是班级）
    function currentClass() {
        return isTeacher() ? getTeacherClass() : String(getUserInfo().majorClass || '').trim();
    }

    function contextKey() {
        const school = getSchool();
        const cls = currentClass();
        if (!school || !cls) return '';
        return normalizeBankContextKey(school + '|' + cls);
    }

    // 题库共享规则：
    //   每年级「音乐学1/2/3班」→ 该年级「音乐学班」
    //   「音乐学卓越班」→ 独立题库
    //   「音乐表演班」→ 该年级「音乐表演班」共享
    function normalizeClassName(cls) {
        const s = String(cls || '').trim();
        if (!s) return '';
        const gradeMatch = s.match(/(20\d{2})\s*级/);
        const grade = gradeMatch ? gradeMatch[1] + '级' : '';
        if (/音乐学\s*卓越/.test(s)) return grade + '音乐学卓越班';
        if (/音乐学\s*[1-3]\s*班/.test(s) || /音乐学\s*班/.test(s)) return grade + '音乐学班';
        if (/音乐表演/.test(s)) return grade + '音乐表演班';
        return s;
    }

    function normalizeBankContextKey(ctx) {
        const s = String(ctx || '').trim();
        if (!s) return '';
        const i = s.indexOf('|');
        if (i < 0) return normalizeClassName(s);
        const school = s.slice(0, i).trim();
        const cls = s.slice(i + 1).trim();
        return school + '|' + normalizeClassName(cls);
    }

    function qidOf(aid, key) { return aid + '::' + key; }

    function getAssignment(aid) { return ASSIGNMENTS.find(a => a.id === aid) || null; }
    function getDef(key) { return QUESTION_DEFS.find(d => d.key === key) || null; }
    function getDefByIndex(i) { return QUESTION_DEFS[i] || null; }

    function currentAssignment() { return getAssignment(state.assignmentId); }
    function currentDef() { return getDefByIndex(state.currentIndex); }
    function currentQid() { return qidOf(state.assignmentId, currentDef().key); }

    // 学生端的节奏题不直接显示“2/4/3/4”，避免提前泄露计分项
    function displayName(def) {
        return (!isTeacher() && def && def.studentName) ? def.studentName : (def ? def.name : '');
    }

    function resetAnswerFor(qid, def) {
        if (!def) { delete state.answers[qid]; return; }
        if (def.input === 'pitch') {
            state.answers[qid] = { items: Array.from({ length: def.itemCount }, () => []) };
        } else if (def.input === 'rhythm') {
            state.answers[qid] = [];
        } else {
            state.answers[qid] = { notes: [], keySpec: '', keyName: '' };
        }
        state.pitchCursor[qid] = 0;
        state.timeSigAnswers[qid] = '';
        delete state.rhythmBars[qid];
        delete state.rhythmSeq[qid];
        delete state.rhythmCursor[qid];
        delete state.melodyCursor[qid];
    }

    function ensureAnswerState(qid, def, parsed) {
        if (!def) return;
        if (def.input === 'pitch') {
            const st = state.answers[qid];
            if (!st || !Array.isArray(st.items) || st.items.length !== def.itemCount) {
                state.answers[qid] = { items: Array.from({ length: def.itemCount }, () => []) };
            }
            if (typeof state.pitchCursor[qid] !== 'number') state.pitchCursor[qid] = 0;
        } else if (def.input === 'rhythm') {
            if (!Array.isArray(state.answers[qid])) state.answers[qid] = [];
            ensureRhythm(qid, parsed);
            if (typeof state.timeSigAnswers[qid] !== 'string') state.timeSigAnswers[qid] = '';
        } else {
            const st = state.answers[qid];
            if (!st || !Array.isArray(st.notes)) state.answers[qid] = { notes: [], keySpec: '', keyName: '' };
            if (typeof state.timeSigAnswers[qid] !== 'string') state.timeSigAnswers[qid] = '';
        }
    }

    function pitchAnswerItems(qid) {
        const st = state.answers[qid];
        return (st && Array.isArray(st.items)) ? st.items : [];
    }

    function melodyAnswerState(qid) {
        const st = state.answers[qid];
        return (st && Array.isArray(st.notes)) ? st : { notes: [], keySpec: '', keyName: '' };
    }

    function melodyAnswerNotes(qid) { return melodyAnswerState(qid).notes; }

    function selectedTimeSig(qid) { return state.timeSigAnswers[qid] || ''; }

    function keyNameForSpec(spec) {
        const k = MELODY_KEY_OPTIONS.find(x => x.spec === spec);
        return k ? k.name : (spec || '');
    }

    function hasAnswer(qid, def) {
        if (!def) return false;
        const st = state.answers[qid];
        if (def.input === 'pitch') return !!(st && Array.isArray(st.items) && st.items.some(a => a && a.length));
        if (def.input === 'rhythm') return !!(selectedTimeSig(qid) || (state.rhythmBars[qid] || []).some(b => b.length));
        const m = melodyAnswerState(qid);
        return !!(selectedTimeSig(qid) || m.keySpec || m.notes.length);
    }

    /* ---------------- 题库存储（按班级隔离） ---------------- */
    function migrateBankContexts(bank) {
        if (!bank || !bank.contexts || typeof bank.contexts !== 'object') return false;
        let changed = false;
        const next = {};
        Object.keys(bank.contexts).forEach(oldKey => {
            const src = bank.contexts[oldKey] || {};
            const targetKey = normalizeBankContextKey(oldKey);
            if (targetKey !== oldKey) changed = true;
            if (!next[targetKey]) next[targetKey] = { questions: {}, updatedAt: 0 };
            const target = next[targetKey];
            const srcQuestions = src.questions && typeof src.questions === 'object' ? src.questions : {};
            Object.keys(srcQuestions).forEach(qid => {
                const rec = srcQuestions[qid];
                const old = target.questions[qid];
                if (!old || (rec && (rec.updatedAt || 0) >= (old.updatedAt || 0))) {
                    target.questions[qid] = rec;
                }
            });
            target.updatedAt = Math.max(target.updatedAt || 0, src.updatedAt || 0);
        });
        if (changed) {
            bank.contexts = next;
            try { writeJSON(BANK_KEY, bank); } catch (e) { /* 存储空间不足时仅使用内存迁移结果 */ }
        }
        return changed;
    }

    function readBank() {
        const b = readJSON(BANK_KEY, null);
        if (!b || typeof b !== 'object') return { contexts: {} };
        if (!b.contexts || typeof b.contexts !== 'object') b.contexts = {};
        migrateBankContexts(b);
        return b;
    }

    function getContextBank(ctx, create) {
        ctx = normalizeBankContextKey(ctx);
        if (!ctx) return null;
        const bank = readBank();
        const resolved = resolveBankContext(ctx, bank);
        const targetKey = resolved.key || ctx;
        if (!bank.contexts[targetKey]) {
            if (!create) return null;
            bank.contexts[targetKey] = { questions: {}, updatedAt: Date.now() };
        }
        if (!bank.contexts[targetKey].questions) bank.contexts[targetKey].questions = {};
        return bank.contexts[targetKey];
    }

    function _analysisSchoolCompatible(a, b) {
        const x = String(a || '').trim();
        const y = String(b || '').trim();
        if (!x || !y) return false;
        return x === y || x.indexOf(y) === 0 || y.indexOf(x) === 0;
    }

    // 兼容学校填写差异（如“内蒙古民族大学”与“内蒙古民族大学音乐学院”）：
    // 先精确匹配；找不到时，仅当同班级组在题库中唯一时自动匹配。
    function resolveBankContext(ctx, bank) {
        ctx = normalizeBankContextKey(ctx);
        const data = bank || readBank();
        if (!ctx) return { requested: '', key: '', exact: false };
        if (data.contexts && data.contexts[ctx]) {
            return { requested: ctx, key: ctx, exact: true };
        }
        const i = ctx.indexOf('|');
        const school = i >= 0 ? ctx.slice(0, i) : '';
        const cls = i >= 0 ? ctx.slice(i + 1) : ctx;
        const classNorm = normalizeClassName(cls);
        const hasGrade = /(20\d{2})\s*级/.test(cls);
        const keys = Object.keys(data.contexts || {});
        const sameClass = keys.filter(k => {
            const j = k.indexOf('|');
            if (j < 0) return false;
            const kNorm = normalizeClassName(k.slice(j + 1));
            return kNorm === classNorm || (!hasGrade && kNorm.endsWith(classNorm));
        });
        const compatible = sameClass.filter(k => {
            const j = k.indexOf('|');
            return j >= 0 && _analysisSchoolCompatible(school, k.slice(0, j));
        });
        const pool = compatible.length ? compatible : sameClass;
        if (pool.length === 1) {
            return { requested: ctx, key: pool[0], exact: false };
        }
        return { requested: ctx, key: '', exact: false };
    }

    function bankContextInfo() {
        const requested = contextKey();
        const info = resolveBankContext(requested);
        return { requested, resolved: info.key, exact: info.exact };
    }

    function getQuestionRecord(aid, key) {
        const c = getContextBank(contextKey(), false);
        return (c && c.questions[qidOf(aid, key)]) || null;
    }

    function saveQuestionRecord(aid, key, rec) {
        const ctx = contextKey();
        if (!ctx) throw new Error('请先填写学校与年级班级');
        const bank = readBank();
        if (!bank.contexts[ctx]) bank.contexts[ctx] = { questions: {}, updatedAt: 0 };
        if (!bank.contexts[ctx].questions) bank.contexts[ctx].questions = {};
        bank.contexts[ctx].questions[qidOf(aid, key)] = rec;
        bank.contexts[ctx].updatedAt = Date.now();
        try {
            writeJSON(BANK_KEY, bank);
        } catch (e) {
            throw new Error('保存失败：浏览器本地存储空间不足，请清理后再试（单题 MusicXML 建议小于 200KB）');
        }
        parsedCache.clear();
    }

    function removeQuestionRecord(aid, key) {
        const ctx = contextKey();
        if (!ctx) return;
        const bank = readBank();
        const c = bank.contexts[ctx];
        if (!c || !c.questions) return;
        delete c.questions[qidOf(aid, key)];
        c.updatedAt = Date.now();
        writeJSON(BANK_KEY, bank);
        parsedCache.clear();
    }

    function getConfiguredCount(aid) {
        return QUESTION_DEFS.reduce((n, d) => n + (getQuestionRecord(aid, d.key) ? 1 : 0), 0);
    }

    /* ---------------- 作业包合并与站点自动同步 ----------------
     * 支持两种作业包：
     *   1) 单班包：{ context:'学校|班级', questions:{ 'A1::single': {xml,...} } }
     *   2) 全站包：{ contexts:{ '学校|班级': { questions:{...} } } }
     * 站点根目录放置 homework-bank.json 后，学生打开作业页会自动同步
     * （只补充本地没有或更旧的题，不覆盖本机教师更新）。
     */
    function mergeBankPack(pack, opts) {
        if (!pack || typeof pack !== 'object') return 0;
        const o = opts || {};
        const bank = readBank();
        let count = 0;

        function mergeQuestions(ctx, questions, meta) {
            ctx = normalizeBankContextKey(ctx);
            if (!ctx || !questions || typeof questions !== 'object') return;
            if (!bank.contexts[ctx]) bank.contexts[ctx] = { questions: {}, updatedAt: 0 };
            const target = bank.contexts[ctx];
            if (!target.questions) target.questions = {};
            Object.keys(questions).forEach(qid => {
                const rec = questions[qid];
                if (!rec || typeof rec.xml !== 'string') return;
                const old = target.questions[qid];
                if (o.onlyNewer && old && (old.updatedAt || 0) >= (rec.updatedAt || 0)) return;
                target.questions[qid] = rec;
                count++;
            });
            target.updatedAt = Math.max(target.updatedAt || 0, (meta && meta.updatedAt) || 0);
        }

        if (pack.contexts && typeof pack.contexts === 'object') {
            const only = o.onlyContext ? normalizeBankContextKey(o.onlyContext) : '';
            if (only) {
                // 学生只导入自己班级的题库，避免把其他班级的 72 道题全部写入本机
                const picked = resolveBankContext(only, { contexts: pack.contexts });
                if (picked.key && pack.contexts[picked.key]) {
                    const c = pack.contexts[picked.key] || {};
                    mergeQuestions(only, c.questions, c);
                }
            } else {
                Object.keys(pack.contexts).forEach(ctx => {
                    const c = pack.contexts[ctx] || {};
                    mergeQuestions(ctx, c.questions, c);
                });
            }
        } else if (pack.questions && typeof pack.questions === 'object') {
            mergeQuestions(pack.context || contextKey(), pack.questions, pack);
        }

        if (count) {
            try {
                writeJSON(BANK_KEY, bank);
                parsedCache.clear();
            } catch (e) {
                console.warn('作业包合并失败：本地存储空间不足', e);
                return 0;
            }
        }
        return count;
    }

    let remoteSynced = false;
    let remoteSyncing = null;
    let remoteSyncStatus = 'idle';
    function setRemoteSyncStatus(status, message) {
        remoteSyncStatus = status;
        const el = $('hw-bank-sync-status');
        if (el) el.textContent = message || '';
    }
    function syncRemoteBank(force) {
        if (remoteSyncing) {
            // 页面刚打开时可能已有一次同步在途；强制刷新直接发起新请求，不等待旧请求
            if (!force) return remoteSyncing;
            remoteSyncing = null;
        }
        if (remoteSynced && !force) return Promise.resolve(0);
        remoteSynced = true;
        if (typeof fetch !== 'function') return Promise.resolve(0);
        setRemoteSyncStatus('syncing', '⏳ 正在同步题库，请稍候…');
        // 加时间戳，避开浏览器 / GitHub Pages 对同名 JSON 的缓存
        const url = 'homework-bank.json?t=' + Date.now();
        remoteSyncing = fetch(url, { cache: 'no-store' })
            .then(r => (r && r.ok) ? r.json() : null)
            .then(pack => {
                if (!pack) {
                    setRemoteSyncStatus('error', '⚠️ 题库文件未找到，请点“刷新题库”重试');
                    if (state.view === 'list') renderHomeworkHome();
                    return 0;
                }
                const n = mergeBankPack(pack, {
                    onlyNewer: true,
                    onlyContext: isTeacher() ? '' : contextKey()
                });
                setRemoteSyncStatus(n > 0 ? 'ok' : 'empty', n > 0 ? '' : '⚠️ 题库已下载，但没有匹配到当前班级');
                if (state.view === 'list') renderHomeworkHome();
                return n;
            })
            .catch(() => {
                setRemoteSyncStatus('error', '⚠️ 题库同步失败，请检查网络后点“刷新题库”');
                if (state.view === 'list') renderHomeworkHome();
                return 0;
            })
            .finally(() => { remoteSyncing = null; });
        return remoteSyncing;
    }

    // 学生自助刷新：只清题库缓存，不删除个人信息、作业成绩和学习数据
    function refreshBank() {
        if (!contextKey()) {
            alert('请先在首页填写并保存学校、专业班级和姓名，再刷新题库。');
            return;
        }
        if (!confirm('将清除本机保存的作业题库缓存，并重新从网站获取最新题库。\n\n不会删除学校、班级、姓名、作业成绩和学习数据。\n\n确定继续？')) return;
        try { localStorage.removeItem(BANK_KEY); } catch (e) { }
        parsedCache.clear();
        remoteSynced = false;
        const status = $('hw-bank-refresh-status');
        if (status) status.textContent = '正在刷新题库…';
        syncRemoteBank(true).then(n => {
            renderHomeworkHome();
            const info = bankContextInfo();
            setTimeout(() => {
                alert(n > 0
                    ? '题库已刷新：本题库同步 ' + n + ' 道题（4 次作业 × 6 题）。\n题库定位：' + (info.resolved || info.requested)
                    : '没有获取到本题库。\n请求定位：' + (info.requested || '未设置') +
                        '\n' + (info.resolved ? ('已匹配：' + info.resolved) : '题库中没有找到该学校 / 班级，请核对填写格式。'));
            }, 80);
        });
    }

    function getParsedQuestion(aid, key) {
        const rec = getQuestionRecord(aid, key);
        if (!rec || !rec.xml) return null;
        const cacheKey = [contextKey(), aid, key, rec.updatedAt || 0].join('::');
        if (parsedCache.has(cacheKey)) return parsedCache.get(cacheKey);
        try {
            const parsed = MC.parse(rec.xml);
            // 记录谱号（MusicXmlCore 的解析结果不含谱号，这里从原始 XML 识别一次）
            parsed.clef = /<clef[^>]*>[\s\S]*?<sign>\s*F\s*<\/sign>/i.test(rec.xml) ? 'bass' : 'treble';
            parsedCache.set(cacheKey, parsed);
            return parsed;
        } catch (e) {
            console.warn('MusicXML 解析失败：' + aid + '/' + key, e);
            return null;
        }
    }

    /* ---------------- 成绩存储（按 学校|班级|姓名 隔离） ---------------- */
    function studentResultKey() {
        const ui = getUserInfo();
        const name = String(ui.name || '').trim();
        if (!name) return null;
        const school = String(ui.school || '').trim();
        const teacher = isTeacher();
        const cls = teacher ? currentClass() : String(ui.majorClass || '').trim();
        // 教师的试答成绩也按「当前编辑班级」隔离，避免切换班级后看到别班成绩
        const who = teacher ? ('教师:' + name) : name;
        return RESULT_KEY_PREFIX + [school, cls, who].join('|');
    }

    function readResults() { const key = studentResultKey(); return key ? readJSON(key, {}) : {}; }

    function saveResultRecord(res) {
        const key = studentResultKey();
        if (!key) return;
        let all = readJSON(key, {});
        if (!all || typeof all !== 'object') all = {};
        all[res.assignmentId] = {
            assignmentId: res.assignmentId,
            assignmentName: res.assignmentName,
            total: res.total,
            full: res.full,
            byType: res.byType,
            details: res.details,
            elapsed: res.elapsed,
            endTime: res.endTime,
            savedAt: Date.now()
        };
        try { writeJSON(key, all); } catch (e) { console.warn('成绩保存失败', e); }
    }

    /* ---------------- 谱例校验 ---------------- */
    function measureNoteCount(m) {
        return ((m && m.notes) || []).filter(n => !n.rest && n.midi != null).length;
    }

    function measureIsFull(parsed, m) {
        if (!m || !m.notes || !m.notes.length) return false;
        const start = m.startBeat || 0;
        let end = 0;
        m.notes.forEach(n => {
            const e = (n.beat - start) + (n.durBeats || 0);
            if (e > end) end = e;
        });
        return Math.abs(end - (m.beats || parsed.beatsPerMeasure)) <= 0.02;
    }

    function validateParsed(key, parsed) {
        if (!parsed) return '无法解析 MusicXML';
        const def = getDef(key);
        if (!def) return '未知题型';
        const measures = parsed.measures || [];
        const notes = (parsed.notes || []).filter(n => !n.rest && n.midi != null);
        if (!notes.length) return '谱例中没有可播放的音符';

        if (def.input === 'pitch') {
            if (measures.length !== def.itemCount) {
                return def.name + '需要 ' + def.itemCount + ' 个小节（每个小节 1 个' +
                    (def.key === 'single' ? '音' : (def.key === 'interval' ? '音程' : '和弦')) +
                    '，当前 ' + measures.length + ' 小节）';
            }
            for (let i = 0; i < measures.length; i++) {
                const c = measureNoteCount(measures[i]);
                if (def.key === 'chord') {
                    if (c !== 3 && c !== 4) {
                        return '第 ' + (i + 1) + ' 小节应为 3 或 4 个音（当前 ' + c + ' 个）；不接受 5 音及以上';
                    }
                } else if (c !== def.notesPerItem) {
                    return '第 ' + (i + 1) + ' 小节应有 ' + def.notesPerItem + ' 个音（当前 ' + c + ' 个）';
                }
                if (!measureIsFull(parsed, measures[i])) {
                    return '第 ' + (i + 1) + ' 小节时值未填满，请用休止符补齐后重新导出';
                }
            }
            return '';
        }

        if (def.input === 'rhythm') {
            if (parsed.timeSig !== def.timeSig) {
                return '拍号应为 ' + def.timeSig + '（当前 ' + parsed.timeSig + '，请修改谱例后重新导出）';
            }
            if (measures.length !== def.barCount) {
                return '节奏题需要 ' + def.barCount + ' 个小节（当前 ' + measures.length + ' 小节）';
            }
            for (let i = 0; i < measures.length; i++) {
                if (!measureIsFull(parsed, measures[i])) {
                    return '第 ' + (i + 1) + ' 小节时值未填满，请用休止符补齐后重新导出';
                }
            }
            return '';
        }

        if (def.input === 'melody') {
            if (MELODY_TS_OPTIONS.indexOf(parsed.timeSig) < 0) {
                return '旋律题拍号需为 2/4、3/4 或 4/4（当前 ' + parsed.timeSig + '）';
            }
            if (!MELODY_KEY_OPTIONS.some(k => k.spec === parsed.keySpec)) {
                return '无法识别旋律题调号（当前 ' + (parsed.keySpec || '—') + '）';
            }
            if (measures.length !== def.barCount) {
                return '旋律题需要 ' + def.barCount + ' 个小节（当前 ' + measures.length + ' 小节）';
            }
            for (let i = 0; i < measures.length; i++) {
                if (!measureIsFull(parsed, measures[i])) {
                    return '第 ' + (i + 1) + ' 小节时值未填满，请用休止符补齐后重新导出';
                }
            }
            return '';
        }

        return '';
    }


    /* ---------------- 示例谱例（教师一键生成，便于试听 / 流程测试） ---------------- */
    function makeRng(seed) {
        let s = (seed >>> 0) || 1;
        return function () {
            s = (s * 1664525 + 1013904223) >>> 0;
            return s / 4294967296;
        };
    }

    function parsePitchName(p) {
        const m = /^([A-Ga-g])([#b]*)(-?\d+)$/.exec(String(p || '').trim());
        if (!m) return { step: 'C', alter: 0, octave: 4 };
        let alter = 0;
        (m[2] || '').split('').forEach(c => { alter += (c === '#' ? 1 : (c === 'b' ? -1 : 0)); });
        return { step: m[1].toUpperCase(), alter: alter, octave: parseInt(m[3], 10) || 4 };
    }

    function unitType(units) {
        if (units >= 16) return 'whole';
        if (units >= 6) return 'half';
        if (units >= 4) return 'quarter';
        if (units >= 2) return 'eighth';
        return '16th';
    }

    function xNoteXml(units, type, pitch, opts) {
        const o = opts || {};
        let s = '<note>';
        if (o.chord) s += '<chord/>';
        if (o.rest) {
            s += '<rest/>';
        } else {
            const p = (typeof pitch === 'string') ? parsePitchName(pitch) : (pitch || parsePitchName('C4'));
            s += '<pitch><step>' + p.step + '</step>'
                + (p.alter ? '<alter>' + p.alter + '</alter>' : '')
                + '<octave>' + p.octave + '</octave></pitch>';
        }
        s += '<duration>' + units + '</duration><voice>1</voice><type>' + type + '</type></note>';
        return s;
    }

    function buildMusicXml(meta) {
        const beats = meta.beats || 4;
        const beatType = meta.beatType || 4;
        const clef = meta.clef === 'bass' ? { sign: 'F', line: 4 } : { sign: 'G', line: 2 };
        let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
        xml += '<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">\n';
        xml += '<score-partwise version="3.1">\n';
        xml += '<work><work-title>' + esc(meta.title || '听辨作业示例') + '</work-title></work>\n';
        xml += '<part-list><score-part id="P1"><part-name>Music</part-name></score-part></part-list>\n';
        xml += '<part id="P1">\n';
        (meta.measures || []).forEach((notes, mi) => {
            xml += '<measure number="' + (mi + 1) + '">';
            if (mi === 0) {
                xml += '<attributes><divisions>' + DIV + '</divisions>'
                    + '<key><fifths>' + (meta.fifths || 0) + '</fifths><mode>' + (meta.mode || 'major') + '</mode></key>'
                    + '<time><beats>' + beats + '</beats><beat-type>' + beatType + '</beat-type></time>'
                    + '<clef><sign>' + clef.sign + '</sign><line>' + clef.line + '</line></clef></attributes>'
                    + '<sound tempo="' + (meta.tempo || 80) + '"/>';
            }
            notes.forEach(n => { xml += xNoteXml(n.units, n.type || unitType(n.units), n.pitch, n); });
            xml += '</measure>';
        });
        xml += '</part></score-partwise>';
        return xml;
    }

    function noteWithSemitones(base, semis) { return MC.midiName(MC.pitchToMidi(base) + semis); }


    function demoXml(ai, key) {
        const rng = makeRng(ai * 977 + key.length * 131 + key.charCodeAt(0) * 17 + (key.charCodeAt(1) || 7));
        const pick = arr => arr[Math.floor(rng() * arr.length)];
        const scale = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5'];
        const roots = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B3', 'C5'];

        if (key === 'single') {
            const measures = [];
            for (let i = 0; i < 10; i++) measures.push([{ units: 16, type: 'whole', pitch: pick(scale) }]);
            return buildMusicXml({ title: '单音示例（10 音）', beats: 4, measures: measures });
        }

        if (key === 'interval') {
            const measures = [];
            for (let i = 0; i < 10; i++) {
                const root = pick(roots);
                const semis = pick([2, 3, 4, 5, 7, 8, 9, 12]);
                measures.push([
                    { units: 16, type: 'whole', pitch: root },
                    { units: 16, type: 'whole', pitch: noteWithSemitones(root, semis), chord: true }
                ]);
            }
            return buildMusicXml({ title: '音程示例（10 个）', beats: 4, measures: measures });
        }

        if (key === 'chord') {
            const triads = [[0, 4, 7], [0, 3, 7], [0, 3, 6], [0, 4, 8]];
            const measures = [];
            for (let i = 0; i < 10; i++) {
                const root = pick(roots);
                // 每 5 个出现一个 4 音减减七，其余为 3 音和弦
                const chord = (i % 5 === 4) ? [0, 3, 6, 9] : pick(triads);
                measures.push(chord.map((s, j) => ({
                    units: 16, type: 'whole', pitch: noteWithSemitones(root, s), chord: j > 0
                })));
            }
            return buildMusicXml({ title: '和弦示例（10 个，含 4 音减减七）', beats: 4, measures: measures });
        }

        if (key === 'rhythm24') {
            const patterns = [[4, 4], [2, 2, 4], [1, 1, 1, 1, 4], [4, 2, 2], [3, 1, 4], [2, 4, 2], [1, 1, 2, 4]];
            const measures = [];
            for (let m = 0; m < 4; m++) measures.push(pick(patterns).map(u => ({ units: u, type: unitType(u), pitch: 'A4' })));
            return buildMusicXml({ title: '2/4 节奏示例（4 小节）', beats: 2, beatType: 4, measures: measures });
        }

        if (key === 'rhythm34') {
            const patterns = [[4, 4, 4], [2, 2, 4, 4], [4, 2, 2, 4], [3, 1, 4, 4], [6, 6], [2, 2, 2, 2, 4], [4, 4, 2, 2]];
            const measures = [];
            for (let m = 0; m < 4; m++) measures.push(pick(patterns).map(u => ({ units: u, type: unitType(u), pitch: 'A4' })));
            return buildMusicXml({ title: '3/4 节奏示例（4 小节）', beats: 3, beatType: 4, measures: measures });
        }

        if (key === 'melody') {
            const patterns = [[4, 4, 4, 4], [2, 2, 2, 2, 4, 4], [4, 2, 2, 4, 4], [2, 2, 4, 4, 4]];
            const measures = [];
            let idx = Math.floor(rng() * 5);
            for (let m = 0; m < 8; m++) {
                measures.push(pick(patterns).map(u => {
                    idx = Math.max(0, Math.min(scale.length - 1, idx + Math.floor(rng() * 5) - 2));
                    return { units: u, type: unitType(u), pitch: scale[idx] };
                }));
            }
            return buildMusicXml({
                title: '旋律示例（8 小节）', beats: 4, beatType: 4,
                fifths: 0, mode: 'major', measures: measures
            });
        }

        return '';
    }


    /* ============================================================
     * 一、作业列表
     * ============================================================ */
    function renderListView() {
        const ui = getUserInfo();
        const teacher = isTeacher();
        const ctx = contextKey();
        const results = readResults();
        const bankInfo = bankContextInfo();
        const totalScore = QUESTION_DEFS.reduce((s, d) => s + d.score, 0);
        let html = '<div class="hw-hero">'
            + '<div class="hw-hero-title">📚 听辨作业</div>'
            + '<div class="hw-hero-sub">共 ' + ASSIGNMENTS.length + ' 次作业，每次 ' + totalScore + ' 分；播放次数不限，点一次播一次。</div>'
            + '<div class="hw-context">'
            + '<span><b>学校：</b>' + esc(ui.school || '未填写') + '</span>'
            + '<span><b>' + (teacher ? '编辑班级' : '专业班级') + '：</b>' + esc(currentClass() || '未设置') + '</span>'
            + '<span><b>姓名：</b>' + esc(ui.name || '未填写') + '</span>'
            + '</div></div>';

        if (teacher) {
            html += '<div class="hw-teacher-bar">'
                + '<span class="hw-badge">任课教师</span>'
                + '<label class="hw-class-field">当前编辑班级（年级班级）'
                + '<input id="hw-teacher-class-input" class="hw-input" type="text" placeholder="如：2025级音乐学1班" value="' + esc(getTeacherClass()) + '">'
                + '</label>'
                + '<button class="btn" onclick="HomeworkApp.saveTeacherClass()">切换 / 保存班级</button>'
                + '<button class="btn" onclick="HomeworkApp.fillDemo()">生成示例谱例</button>'
                + '<button class="btn" onclick="HomeworkApp.exportBank()">导出本班作业包</button>'
                + '<button class="btn" onclick="HomeworkApp.exportAll()">导出全部班级（站点包）</button>'
                + '<button class="btn" onclick="HomeworkApp.importBankFile()">导入作业包</button>'
                + '</div>'
                + '<p class="hw-note">教师上传的谱例只对「当前编辑班级」生效；切换班级后可分别给不同年级 / 班级布置不同作业。学生端不显示任何编辑按钮。<br>题库共享：同年级音乐学1/2/3班共用「音乐学班」题库；音乐学卓越班独立；音乐表演班共用「音乐表演班」题库。</p>';
        } else {
            html += '<p class="hw-note">' + (ctx
                ? '作业按「学校 + 年级班级」区分；同年级音乐学1/2/3班共享音乐学班题库，音乐学卓越班独立，音乐表演班共享音乐表演班题库。'
                : '请先在首页填写并保存学校、专业班级与姓名，再进入作业。') + '</p>';
            if (ctx) {
                html += '<div class="hw-bank-refresh">'
                    + '<button class="btn" onclick="HomeworkApp.refreshBank()">🔄 题库不显示 / 不更新？刷新题库</button>'
                    + '<span id="hw-bank-refresh-status" class="hw-bank-refresh-status"></span>'
                    + '</div>';
            }
        }

        if (ctx) {
            const targetText = bankInfo.resolved
                ? ('已匹配：' + bankInfo.resolved + (bankInfo.exact ? '' : '（按班级自动匹配）'))
                : '未找到对应题库';
            html += '<p class="hw-bank-context">题库定位：' + esc(bankInfo.requested) + ' → ' + esc(targetText) + '</p>';
            const syncMessages = {
                syncing: '⏳ 正在同步题库，请稍候…',
                error: '⚠️ 题库同步失败，请检查网络后点“刷新题库”',
                empty: '⚠️ 题库已下载，但没有匹配到当前班级，请核对“题库定位”',
                idle: '题库尚未同步，可点“刷新题库”'
            };
            html += '<p id="hw-bank-sync-status" class="hw-bank-sync-status">' + esc(syncMessages[remoteSyncStatus] || '') + '</p>';
        }

        html += '<div class="hw-grid">';
        ASSIGNMENTS.forEach(a => {
            const configured = getConfiguredCount(a.id);
            const r = results[a.id];
            let status = '';
            if (r) status = '已完成：<b>' + r.total + ' / ' + r.full + ' 分</b>';
            else if (configured >= QUESTION_DEFS.length) status = '<span class="hw-ok">题库已就绪，可开始</span>';
            else status = '<span class="hw-warn">已配置 ' + configured + '/' + QUESTION_DEFS.length + ' 题' +
                (configured === 0 ? '，请核对上方“题库定位”或点击刷新题库' : '') + '</span>';
            const actionable = teacher || configured > 0;
            html += '<div class="hw-card">'
                + '<div class="hw-card-head"><h4>' + esc(a.name) + '</h4><span class="hw-card-tag">' + esc(a.tag) + '</span></div>'
                + '<div class="hw-card-score">100<span>分</span></div>'
                + '<p class="hw-card-sub">' + QUESTION_DEFS.map(d => d.short + d.score).join(' · ') + '</p>'
                + '<p class="hw-card-status">' + status + '</p>'
                + '<button class="btn primary hw-card-btn" ' + (actionable ? '' : 'disabled') + ' onclick="HomeworkApp.open(\'' + a.id + '\')">' + (r ? '再次练习' : '进入作业') + '</button>'
                + '</div>';
        });
        html += '</div>';

        if (!MC || typeof MC.play !== 'function') {
            html += '<p class="hw-warn">未加载 MusicXML 核心库，无法播放与判分，请检查 lib/musicxml-core.js。</p>';
        }
        return html;
    }

    function renderHomeworkHome() {
        const root = $('homework-app');
        if (!root) return;
        stopPlayback();
        stopStandardA4();
        stopMetronome();
        state.view = 'list';
        state.assignmentId = null;
        root.innerHTML = renderListView();
        syncRemoteBank();
    }

    function saveTeacherClass() {
        const input = $('hw-teacher-class-input');
        const v = input ? input.value.trim() : '';
        if (!v) { alert('请填写年级班级（如 2025级音乐学1班）'); return; }
        setTeacherClass(v);
        parsedCache.clear();
        alert('已切换到：' + v + '\n该班级的作业独立保存，不会影响其他班级。');
        renderHomeworkHome();
    }

    function openAssignment(aid) {
        if (!contextKey()) {
            alert(isTeacher() ? '请先设置「当前编辑班级」' : '请先在首页填写并保存学校、专业班级与姓名');
            return;
        }
        state.assignmentId = aid;
        state.currentIndex = 0;
        state.answers = {};
        state.pitchCursor = {};
        state.timeSigAnswers = {};
        state.rhythmCursor = {};
        state.rhythmBars = {};
        state.melodyCursor = {};
        state.rhythmSeq = {};
        state.playCounts = {};
        state.metronomeQid = null;
        state.teacherPreview = false;
        state.startedAt = Date.now();
        state.view = 'detail';
        renderDetail();
    }

    function backToList() {
        stopPlayback();
        stopMetronome();
        renderHomeworkHome();
    }


    /* ============================================================
     * 二、作业作答（详情页）
     * ============================================================ */
    function renderDetail() {
        const root = $('homework-app');
        if (!root) return;
        stopPlayback();
        stopStandardA4();
        stopMetronome();
        const a = currentAssignment();
        if (!a) { renderHomeworkHome(); return; }
        const def = currentDef();
        const rec = getQuestionRecord(a.id, def.key);
        const teacher = isTeacher();
        const totalScore = QUESTION_DEFS.reduce((s, d) => s + d.score, 0);

        let html = '<div class="hw-detail-head">'
            + '<button class="btn" onclick="HomeworkApp.backToList()">← 返回作业列表</button>'
            + '<div class="hw-detail-title">' + esc(a.name) + ' <span class="hw-detail-sub">（满分 ' + totalScore + ' 分）</span></div>'
            + '<div class="hw-detail-class">' + esc(getSchool() || '—') + ' · ' + esc(currentClass() || '未设置') + '</div>'
            + '</div>';

        html += '<div class="exam-nav-bar hw-nav">';
        QUESTION_DEFS.forEach((d, i) => {
            const active = i === state.currentIndex ? ' active' : '';
            const done = hasAnswer(qidOf(a.id, d.key), d);
            const configured = !!getQuestionRecord(a.id, d.key);
            html += '<button class="exam-nav-btn' + active + '" onclick="HomeworkApp.selectQuestion(' + i + ')">'
                + '<span class="nav-q-num">第' + (i + 1) + '题</span>' + esc(d.short)
                + (done ? '<span class="hw-nav-done">✓</span>' : (configured ? '' : '<span class="hw-nav-miss">!</span>'))
                + '</button>';
        });
        html += '</div>';

        const parsedNow = getParsedQuestion(a.id, def.key);
        const invalidMsg = rec ? (!parsedNow ? 'MusicXML 解析失败，请重新上传' : validateParsed(def.key, parsedNow)) : '';
        let teacherHint = '';
        if (teacher && parsedNow) {
            if (def.input === 'rhythm') {
                teacherHint = '标准拍号 ' + def.timeSig + ' · ' + def.barCount + ' 小节';
            } else if (def.input === 'melody') {
                teacherHint = '标准：' + (parsedNow.keyName || parsedNow.keySpec || '—') + ' · ' + parsedNow.timeSig + ' · ' + def.barCount + ' 小节';
            } else if (def.key === 'chord') {
                teacherHint = def.itemCount + ' 个和弦 · 3/4 音 · 3 音题每音 1 分，4 音题每音 0.75 分';
            } else {
                teacherHint = def.itemCount + ' 个' + (def.key === 'single' ? '单音' : (def.key === 'interval' ? '音程' : '和弦')) + ' · 每音 ' + def.scorePerNote + ' 分';
            }
        }

        html += '<div class="hw-q-card">'
            + '<div class="hw-q-head">'
            + '<div class="hw-q-title">第' + (state.currentIndex + 1) + '题 ' + esc(displayName(def))
            + ' <span class="hw-q-score">（' + def.score + '分）</span></div>'
            + '<div class="hw-q-state ' + (rec ? 'ok' : 'warn') + '">'
            + (rec ? '已上传：' + esc(rec.fileName || 'MusicXML') : '尚未上传谱例') + '</div>'
            + '</div>'
            + '<div class="hw-q-toolbar">'
            + '<button class="btn primary" onclick="HomeworkApp.play()" ' + (parsedNow ? '' : 'disabled') + '>▶ 播放（不限次数）</button>'
            + '<button class="btn" onclick="HomeworkApp.stop()">⏹ 停止</button>'
            + '<span class="hw-play-count" id="hw-play-count">已播放 ' + (state.playCounts[currentQid()] || 0) + ' 次</span>'
            + (teacher
                ? '<button class="btn hw-teacher-btn" onclick="HomeworkApp.importQuestion()">📥 上传 / 替换 MusicXML</button>'
                + '<button class="btn" onclick="HomeworkApp.toggleTeacherAnswer()">' + (state.teacherPreview ? '隐藏标准答案' : '查看标准答案') + '</button>'
                + '<button class="btn" onclick="HomeworkApp.clearQuestion()">🗑 清空该题谱例</button>'
                : '')
            + '</div>'
            + '<p class="hw-q-tip">' + esc(def.tip) + '</p>'
            + (invalidMsg ? '<p class="hw-warn">谱例不符合当前评分标准：' + esc(invalidMsg) + '。' + (teacher ? '请重新上传。' : '请联系任课教师重新上传。') + '</p>' : '')
            + (teacherHint ? '<p class="hw-teacher-hint">教师参考：' + esc(teacherHint) + '</p>' : '');

        if (teacher && state.teacherPreview) {
            html += '<div class="hw-answer-label">标准答案（仅教师可见）</div>'
                + '<div id="hw-answer-staff" class="exam-staff-container hw-staff"></div>';
        }
        html += '<div id="hw-selector-area" class="hw-selector-area"></div>';
        html += '<div class="hw-answer-label">答题区（做题时不显示标准谱面）</div>'
            + '<div id="hw-staff" class="exam-staff-container hw-staff"></div>'
            + '<div id="hw-answer-summary" class="hw-answer-summary"></div>'
            + '<div id="hw-input-area" class="hw-input-area"></div>'
            + '</div>';

        html += '<div class="hw-footer">'
            + '<button class="btn" onclick="HomeworkApp.prevQuestion()" ' + (state.currentIndex === 0 ? 'disabled' : '') + '>上一题</button>'
            + '<span class="hw-footer-pos">' + (state.currentIndex + 1) + ' / ' + QUESTION_DEFS.length + '</span>'
            + '<button class="btn" onclick="HomeworkApp.nextQuestion()" ' + (state.currentIndex === QUESTION_DEFS.length - 1 ? 'disabled' : '') + '>下一题</button>'
            + '<button class="btn primary hw-submit-btn" onclick="HomeworkApp.submit()">提交作业</button>'
            + '</div>';

        html += '<div id="hw-toolbar" class="hw-toolbar" aria-label="练习工具"></div>';

        root.innerHTML = html;
        renderPracticeToolbar();
        renderCurrentQuestion();
    }


    function selectQuestion(i) {
        if (i < 0 || i >= QUESTION_DEFS.length) return;
        stopPlayback();
        state.currentIndex = i;
        state.teacherPreview = false;
        renderDetail();
    }

    function prevQuestion() { selectQuestion(state.currentIndex - 1); }
    function nextQuestion() { selectQuestion(state.currentIndex + 1); }

    function renderCurrentQuestion() {
        const a = currentAssignment();
        if (!a) return;
        const def = currentDef();
        const parsed = getParsedQuestion(a.id, def.key);
        renderSelectorArea(def);
        // #hw-staff 由 renderAnswerSummary() 按当前作答实时上屏
        if (isTeacher() && state.teacherPreview) {
            renderStaffInto('hw-answer-staff', parsed, true, { perSystem: 5, systemH: 120 });
        }
        renderInputArea(parsed, def);
        renderAnswerSummary();
        updateMetronomeUI();
    }

    // 小题 / 拍号 / 调号选择（放在五线谱上方，避免遮挡）
    function renderSelectorArea(def) {
        const el = $('hw-selector-area');
        if (!el) return;
        const qid = currentQid();
        el.innerHTML = '';
        if (!def) return;

        if (def.input === 'pitch') {
            ensureAnswerState(qid, def, getParsedQuestion(state.assignmentId, def.key));
            const items = pitchAnswerItems(qid);
            const cur = state.pitchCursor[qid] || 0;
            let html = '<div class="hw-item-bar">';
            for (let i = 0; i < def.itemCount; i++) {
                const has = items[i] && items[i].length;
                html += '<button class="hw-item-btn' + (i === cur ? ' active' : '') + (has ? ' done' : '')
                    + '" onclick="HomeworkApp.selectPitchItem(' + i + ')">' + (i + 1) + '</button>';
            }
            html += '</div>';
            el.innerHTML = html;
            return;
        }

        if (def.input === 'rhythm') {
            const selected = selectedTimeSig(qid);
            el.innerHTML = '<div class="hw-selector-bar"><span class="hw-selector-label">拍号（2分）：</span>'
                + tsButtonsHtml(selected)
                + '<span class="hw-selector-status">' + (selected ? '已选 ' + esc(selected) : '尚未选择（可先写节奏）') + '</span></div>';
            return;
        }

        if (def.input === 'melody') {
            ensureAnswerState(qid, def, getParsedQuestion(state.assignmentId, def.key));
            const st = melodyAnswerState(qid);
            const selected = selectedTimeSig(qid);
            el.innerHTML = '<div class="hw-selector-bar hw-melody-selectors">'
                + '<label class="hw-key-field">调号（2分）：'
                + '<select id="hw-key-select" onchange="HomeworkApp.setMelodyKey(this.value)">'
                + '<option value="">未选择</option>'
                + MELODY_KEY_OPTIONS.map(k => '<option value="' + esc(k.spec) + '"' + (k.spec === st.keySpec ? ' selected' : '') + '>' + esc(k.name) + '</option>').join('')
                + '</select></label>'
                + '<span class="hw-selector-label">拍号（2分）：</span>'
                + tsButtonsHtml(selected)
                + '<span class="hw-selector-status">' + (selected ? '已选 ' + esc(selected) : '尚未选择（可先写音符）') + '</span>'
                + '</div>';
        }
    }

    function blankStaffOptions(def, qid) {
        if (!def) return {};
        if (def.input === 'pitch') return { showKey: true, showTime: true, perSystem: 5, systemH: 120 };
        if (def.input === 'rhythm') {
            const ts = selectedTimeSig(qid);
            return { showKey: false, showTime: !!ts, timeSig: ts || def.timeSig, perSystem: 4, systemH: 120 };
        }
        const st = melodyAnswerState(qid);
        const ts = selectedTimeSig(qid);
        return {
            showKey: !!st.keySpec,
            showTime: !!ts,
            keySpec: st.keySpec || 'C',
            timeSig: ts || '4/4',
            perSystem: 4,
            systemH: 120
        };
    }

    function renderStaffInto(elId, parsed, showNotes, opts) {
        const el = $(elId);
        if (!el) return;
        el.innerHTML = '';
        if (!parsed) {
            el.innerHTML = '<div class="hw-empty">该题尚未配置谱例'
                + (isTeacher() ? '，请点击上方「上传 / 替换 MusicXML」' : '，请联系任课教师上传') + '</div>';
            return;
        }
        const o = opts || {};
        let src = parsed;
        if (!showNotes && (o.timeSig !== undefined || o.keySpec !== undefined)) {
            src = Object.assign({}, parsed, {
                keySpec: o.keySpec !== undefined ? o.keySpec : parsed.keySpec,
                timeSig: o.timeSig !== undefined ? o.timeSig : parsed.timeSig
            });
        }
        try {
            MC.renderStaff(el, src, {
                showNotes: !!showNotes,
                clef: parsed.clef || 'treble',
                maxWidth: 960,
                perSystem: o.perSystem,
                systemH: o.systemH,
                keySpec: !showNotes && o.showKey === false ? false : true,
                timeSig: !showNotes && o.showTime === false ? false : true
            });
        } catch (e) {
            el.innerHTML = '<div class="hw-empty">五线谱渲染失败：' + esc(e && e.message ? e.message : e) + '</div>';
        }
    }

    /* ---------- 学生作答的五线谱实时上屏 ---------- */
    function studentDurFromBeats(beats) {
        const b = Number(beats) || 0;
        if (b >= 3.75) return 'w';
        if (b >= 2.75) return 'hd';
        if (b >= 1.75) return 'h';
        if (b >= 1.25) return 'qd';
        if (b >= 0.9) return 'q';
        if (b >= 0.65) return '8d';
        if (b >= 0.4) return '8';
        return '16';
    }

    function studentNoteFromMidi(midi, beat, durBeats) {
        const name = MC.midiName(midi); // 例如 C#4 / A#4
        const m = /^([A-G])([#b]?)(-?\d+)$/.exec(name) || [];
        const step = m[1] || 'C';
        const acc = m[2] || '';
        const octave = parseInt(m[3], 10) || 4;
        const alter = acc === '#' ? 1 : (acc === 'b' ? -1 : 0);
        return {
            index: 0,
            measure: 0,
            beat: Math.round((Number(beat) || 0) * 1000) / 1000,
            durUnits: 0,
            durBeats: Math.round((Number(durBeats) || 0) * 1000) / 1000,
            dur: studentDurFromBeats(durBeats),
            rest: false,
            midi: midi,
            pitch: name,
            alter: alter,
            vex: step.toLowerCase() + '/' + octave,
            staff: 1
        };
    }

    // 把当前学生的作答构造成 MusicXmlCore.renderStaff 需要的谱例结构
    function buildStudentStaffParsed(def, parsed) {
        const qid = currentQid();
        let bpb = parsed.beatsPerMeasure || parseInt(String(parsed.timeSig || '4/4').split('/')[0], 10) || 4;
        let timeSig = parsed.timeSig;
        let keySpec = parsed.keySpec;

        if (def.input === 'pitch') {
            const items = pitchAnswerItems(qid);
            const measures = Array.from({ length: def.itemCount }, (_, i) => ({
                index: i,
                startBeat: i * bpb,
                beats: bpb,
                notes: []
            }));
            items.forEach((arr, i) => {
                (arr || []).slice().sort((a, b) => a - b).forEach(midi => {
                    measures[i].notes.push(studentNoteFromMidi(midi, i * bpb, bpb));
                });
            });
            return Object.assign({}, parsed, {
                measures: measures,
                beatsPerMeasure: bpb,
                beatType: parsed.beatType || 4,
                timeSig: timeSig,
                keySpec: keySpec
            });
        }

        if (def.input === 'rhythm') {
            const ts = selectedTimeSig(qid) || def.timeSig || parsed.timeSig || '4/4';
            bpb = parseInt(String(ts).split('/')[0], 10) || bpb;
            timeSig = ts;
            const bars = state.rhythmBars[qid] || [];
            const measures = Array.from({ length: def.barCount }, (_, i) => ({
                index: i,
                startBeat: i * bpb,
                beats: bpb,
                notes: []
            }));
            for (let i = 0; i < def.barCount; i++) {
                rhythmBarNotesFromBars(bars, i, bpb, true).forEach(n => {
                    if (n.rest) {
                        measures[i].notes.push(studentRestFromBeat(n.beat, n.durBeats));
                    } else if (n.midi != null) {
                        measures[i].notes.push(studentNoteFromMidi(n.midi, n.beat, n.durBeats));
                    }
                });
            }
            return Object.assign({}, parsed, {
                measures: measures,
                beatsPerMeasure: bpb,
                beatType: parsed.beatType || 4,
                timeSig: timeSig,
                keySpec: keySpec
            });
        }

        // melody
        const ts = selectedTimeSig(qid) || parsed.timeSig || '4/4';
        bpb = parseInt(String(ts).split('/')[0], 10) || bpb;
        timeSig = ts;
        const st = melodyAnswerState(qid);
        keySpec = st.keySpec || parsed.keySpec;
        const measures = Array.from({ length: def.barCount }, (_, i) => ({
            index: i,
            startBeat: i * bpb,
            beats: bpb,
            notes: []
        }));
        (st.notes || []).forEach(n => {
            const mi = Math.max(0, Math.min(def.barCount - 1, Math.floor((n.beat || 0) / bpb)));
            if (n.rest) {
                measures[mi].notes.push(studentRestFromBeat(n.beat, n.durBeats));
                return;
            }
            if (n.midi == null) return;
            measures[mi].notes.push(studentNoteFromMidi(n.midi, n.beat, n.durBeats));
        });
        return Object.assign({}, parsed, {
            measures: measures,
            beatsPerMeasure: bpb,
            beatType: parsed.beatType || 4,
            timeSig: timeSig,
            keySpec: keySpec
        });
    }

    function renderStudentStaff(def, parsed) {
        const el = $('hw-staff');
        if (!el) return;
        if (!parsed) {
            el.innerHTML = '<div class="hw-empty">该题尚未配置谱例'
                + (isTeacher() ? '，请点击上方「上传 / 替换 MusicXML」' : '，请联系任课教师上传') + '</div>';
            return;
        }
        // 节奏/旋律借用听辨模块的 VexFlow 渲染（符杠、三连音、按小节排版）
        if (def.input === 'rhythm' && renderRhythmAnswerStaff(def, parsed)) return;
        if (def.input === 'melody' && renderMelodyAnswerStaff(def, parsed)) return;
        const o = blankStaffOptions(def, currentQid());
        const src = buildStudentStaffParsed(def, parsed);
        try {
            MC.renderStaff(el, src, {
                showNotes: true,
                clef: parsed.clef || 'treble',
                maxWidth: 960,
                perSystem: o.perSystem,
                systemH: o.systemH,
                keySpec: o.showKey !== false,
                timeSig: o.showTime !== false
            });
        } catch (e) {
            el.innerHTML = '<div class="hw-empty">五线谱渲染失败：' + esc(e && e.message ? e.message : e) + '</div>';
        }
    }

    function studentRestFromBeat(beat, durBeats) {
        return {
            index: 0,
            measure: 0,
            beat: Math.round((Number(beat) || 0) * 1000) / 1000,
            durUnits: 0,
            durBeats: Math.round((Number(durBeats) || 0) * 1000) / 1000,
            dur: studentDurFromBeats(durBeats),
            rest: true,
            midi: null,
            pitch: '',
            alter: 0,
            vex: 'b/4',
            staff: 1
        };
    }

    function studentDurationInfo(beats) {
        const b = Number(beats) || 0;
        if (Math.abs(b - 1 / 3) < 0.02) return { duration: 'triplet', dots: 0 };
        if (b >= 3.75) return { duration: 'w', dots: 0 };
        if (b >= 2.75) return { duration: 'h', dots: 1 };
        if (b >= 1.75) return { duration: 'h', dots: 0 };
        if (b >= 1.25) return { duration: 'q', dots: 1 };
        if (b >= 0.9) return { duration: 'q', dots: 0 };
        if (b >= 0.65) return { duration: '8', dots: 1 };
        if (b >= 0.4) return { duration: '8', dots: 0 };
        return { duration: '16', dots: 0 };
    }

    function studentGhostDescriptors(beats) {
        let left = Number(beats) || 0;
        const out = [];
        const units = [
            { beats: 4, duration: 'w', dots: 0 },
            { beats: 3, duration: 'h', dots: 1 },
            { beats: 2, duration: 'h', dots: 0 },
            { beats: 1.5, duration: 'q', dots: 1 },
            { beats: 1, duration: 'q', dots: 0 },
            { beats: 0.75, duration: '8', dots: 1 },
            { beats: 0.5, duration: '8', dots: 0 },
            { beats: 0.25, duration: '16', dots: 0 }
        ];
        while (left > 1e-6) {
            const u = units.find(x => x.beats <= left + 1e-6);
            if (!u) break;
            out.push({ duration: u.duration, dots: u.dots, beats: u.beats, rest: true, ghost: true, breakBeam: true });
            left -= u.beats;
        }
        if (left > 1e-6) {
            out.push({ duration: '16', dots: 0, beats: left, rest: true, ghost: true, breakBeam: true });
        }
        return out;
    }

    function studentRhythmDescriptors(barEntries, bpb) {
        const out = [];
        let cursor = 0;
        (barEntries || []).slice().sort((a, b) => a.beat - b.beat).forEach(entry => {
            const entryBeat = Number(entry.beat) || 0;
            const gap = entryBeat - cursor;
            if (gap > 0.01) {
                out.push(...studentGhostDescriptors(gap));
                cursor = entryBeat;
            }
            let entryBeats = 0;
            const descStart = out.length;
            const map = getRhythmMap(entry.pattern) || [];
            map.forEach(ev => {
                const info = studentDurationInfo(ev.beats || 0);
                out.push({
                    duration: info.duration,
                    dots: info.dots,
                    beats: ev.beats || 0,
                    rest: !!ev.rest
                });
                entryBeats += ev.beats || 0;
            });
            // 多音符节奏型末尾断开符杠（保持内置节奏型的原有分组）；
            // 自由单音符（单八分/单十六分等）不强制断开，交给 buildVexRhythmNotes 按拍位自动分组，
            // 这样「八分休止 + 两个十六分」「十六分休止 + 三个十六分」中休止后的音符能正确相连。
            if (map.length > 1 && out.length > descStart) out[out.length - 1].breakBeam = true;
            cursor = Math.max(cursor, entryBeat + entryBeats);
        });
        if (bpb && cursor < bpb - 0.01) out.push(...studentGhostDescriptors(bpb - cursor));
        return out;
    }

    function studentMelodyNoteForVex(n) {
        const info = studentDurationInfo(n.durBeats);
        if (n.rest) return { pitch: 'rest', duration: info.duration, dots: info.dots, rest: true };
        return { pitch: MC.midiName(n.midi), duration: info.duration, dots: info.dots, rest: false };
    }

    // 调号 spec -> VexFlow 调号名（按 fifths 取，大小调共用同一调号）
    const VEX_KEY_BY_FIFTHS = ['Cb', 'Gb', 'Db', 'Ab', 'Eb', 'Bb', 'F', 'C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#'];
    function vexKeyForSpec(spec, fallbackFifths) {
        for (let f = -7; f <= 7; f++) {
            if (MC.keyInfo(f, 'major').spec === spec || MC.keyInfo(f, 'minor').spec === spec) {
                return VEX_KEY_BY_FIFTHS[f + 7];
            }
        }
        const f = Math.max(-7, Math.min(7, Number(fallbackFifths) || 0));
        return VEX_KEY_BY_FIFTHS[f + 7];
    }

    // 在 VexFlow SVG 上加虚线光标与按拍的点击热区
    function addHomeworkStaffCursor(el, geoms, bpb, cursorBar, cursorBeat, onPick) {
        const svg = el.querySelector('svg');
        if (!svg || !geoms.length) return;
        const NS = 'http://www.w3.org/2000/svg';
        geoms.forEach(g => {
            const beatW = (g.noteEnd - g.noteStart) / Math.max(1, bpb);
            for (let b = 0; b < bpb; b++) {
                const rect = document.createElementNS(NS, 'rect');
                rect.setAttribute('x', String(g.noteStart + b * beatW));
                rect.setAttribute('y', String(g.top));
                rect.setAttribute('width', String(beatW));
                rect.setAttribute('height', String(g.height));
                rect.setAttribute('fill', 'transparent');
                rect.setAttribute('cursor', 'pointer');
                rect.addEventListener('click', function () { onPick(g.bar, b); });
                svg.appendChild(rect);
            }
            if (g.bar === cursorBar) {
                const cb = Math.max(0, Math.min(bpb, Number(cursorBeat) || 0));
                const line = document.createElementNS(NS, 'line');
                const x = g.noteStart + cb * beatW;
                line.setAttribute('x1', String(x));
                line.setAttribute('y1', String(g.top + 4));
                line.setAttribute('x2', String(x));
                line.setAttribute('y2', String(g.top + g.height - 4));
                line.setAttribute('stroke', '#ff9800');
                line.setAttribute('stroke-width', '2');
                line.setAttribute('stroke-dasharray', '5,4');
                line.setAttribute('pointer-events', 'none');
                svg.appendChild(line);
            }
        });
    }

    // 节奏答题区：借用节奏听辨模块的 buildVexRhythmNotes（符尾相连、三连音、小节线）
    function renderRhythmAnswerStaff(def, parsed) {
        const el = $('hw-staff');
        if (!el) return false;
        if (typeof Vex === 'undefined' || !Vex.Flow || typeof buildVexRhythmNotes !== 'function') return false;
        const VF = Vex.Flow;
        const qid = currentQid();
        const ts = selectedTimeSig(qid) || def.timeSig || parsed.timeSig || '2/4';
        const bpb = parseInt(String(ts).split('/')[0], 10) || 2;
        const bars = state.rhythmBars[qid] || [];
        const descriptors = [];
        for (let i = 0; i < def.barCount; i++) descriptors.push(studentRhythmDescriptors(bars[i], bpb));

        const widths = descriptors.map((desc, i) => {
            const beats = desc.reduce((s, d) => s + (d.beats || 0), 0) || bpb;
            const extraFirst = i === 0 ? 120 : 0;
            return Math.max(90, 40 + extraFirst + beats * 55);
        });
        const totalWidth = widths.reduce((s, w) => s + w, 0) + 40;
        const baseWidth = el.clientWidth > 0 ? el.clientWidth : 700;
        const width = Math.max(baseWidth - 24, totalWidth);
        const height = 110;

        el.innerHTML = '';
        const renderer = new VF.Renderer(el, VF.Renderer.Backends.SVG);
        renderer.resize(width, height);
        const ctx = renderer.getContext();
        const geoms = [];
        let x = 10;
        for (let i = 0; i < def.barCount; i++) {
            const stave = new VF.Stave(x, 15, widths[i]);
            if (i === 0) {
                stave.addClef('treble').addTimeSignature(ts);
                stave.setBegBarType(VF.Barline.type.SINGLE);
            } else {
                stave.setBegBarType(VF.Barline.type.NONE);
            }
            stave.setEndBarType(i === def.barCount - 1 ? VF.Barline.type.END : VF.Barline.type.SINGLE);
            stave.setContext(ctx).draw();

            const desc = descriptors[i] || [];
            if (desc.length) {
                const built = buildVexRhythmNotes(desc, 'b/4');
                if (built.notes.length) {
                    const voice = new VF.Voice({ num_beats: built.totalBeats || bpb, beat_value: 4 });
                    voice.addTickables(built.notes);
                    const noteArea = stave.getNoteEndX() - stave.getNoteStartX();
                    new VF.Formatter().joinVoices([voice]).format([voice], noteArea);
                    voice.draw(ctx, stave);
                    built.beams.forEach(b => { try { b.setContext(ctx); b.draw(); } catch (e) { } });
                    built.tuplets.forEach(t => { try { t.setContext(ctx); t.draw(); } catch (e) { } });
                }
            }
            geoms.push({
                bar: i,
                noteStart: stave.getNoteStartX(),
                noteEnd: stave.getNoteEndX(),
                top: 8,
                height: height - 16
            });
            x += widths[i];
        }

        const cursor = state.rhythmCursor[qid] || { bar: 0, beat: 0 };
        addHomeworkStaffCursor(el, geoms, bpb, cursor.bar, cursor.beat, function (bar, beat) {
            state.rhythmCursor[qid] = { bar: bar, beat: beat };
            renderRhythmInput(parsed, def);
            renderAnswerSummary();
        });
        return true;
    }

    // 旋律答题区：借用旋律听辨模块的 buildMelodyVexNotes（符杠、三连音、按小节换行）
    function renderMelodyAnswerStaff(def, parsed) {
        const el = $('hw-staff');
        if (!el) return false;
        if (typeof Vex === 'undefined' || !Vex.Flow || typeof buildMelodyVexNotes !== 'function') return false;
        const VF = Vex.Flow;
        const qid = currentQid();
        const st = melodyAnswerState(qid);
        const o = blankStaffOptions(def, qid);
        const ts = selectedTimeSig(qid) || parsed.timeSig || '4/4';
        const bpb = parseInt(String(ts).split('/')[0], 10) || 4;
        const keySpec = st.keySpec || parsed.keySpec;
        const keyFifths = parsed.key && typeof parsed.key.fifths === 'number' ? parsed.key.fifths : 0;
        const vexKey = vexKeyForSpec(keySpec, keyFifths);
        const beatsPerMeasure = bpb;
        const beatValue = parseInt(String(ts).split('/')[1], 10) || 4;

        const measures = Array.from({ length: def.barCount }, () => []);
        (st.notes || []).forEach(n => {
            const mi = Math.max(0, Math.min(def.barCount - 1, Math.floor((n.beat || 0) / bpb)));
            measures[mi].push(n);
        });
        const vexMeasures = measures.map(list => {
            const out = list.map(studentMelodyNoteForVex);
            const used = list.reduce((s, n) => s + (n.durBeats || 0), 0);
            if (used < bpb - 0.01) out.push(...studentGhostDescriptors(bpb - used));
            return out;
        });

        const baseWidths = vexMeasures.map(m => {
            const beats = m.reduce((s, n) => s + (n.duration === 'triplet' ? 1 / 3 : getNoteBeatsForDuration(n.duration, n.dots || 0)), 0) || beatsPerMeasure;
            return Math.max(80, 30 + beats * 50);
        });
        const measuresPerLine = 4;
        const lines = [];
        for (let i = 0; i < def.barCount; i += measuresPerLine) {
            const row = [];
            for (let j = i; j < Math.min(i + measuresPerLine, def.barCount); j++) row.push(j);
            lines.push(row);
        }
        const lineHeight = 80;
        const lineStartExtra = (lineIdx) => 40 + (lineIdx === 0 ? 40 : 0);
        const lineWidths = lines.map((line, li) => line.reduce((s, mi, pos) => s + baseWidths[mi] + (pos === 0 ? lineStartExtra(li) : 0), 0));
        const width = Math.max(...lineWidths) + 20;
        const height = lines.length * lineHeight + 16;

        el.innerHTML = '';
        const renderer = new VF.Renderer(el, VF.Renderer.Backends.SVG);
        renderer.resize(width, height);
        const ctx = renderer.getContext();
        const geoms = [];

        lines.forEach((lineMeasures, li) => {
            const lineY = li * lineHeight + 8;
            let x = 10;
            lineMeasures.forEach((mi, posInLine) => {
                const isLineStart = posInLine === 0;
                const extra = isLineStart ? lineStartExtra(li) : 0;
                const stave = new VF.Stave(x, lineY - 10, baseWidths[mi] + extra);
                if (isLineStart) {
                    stave.addClef('treble');
                    if (o.showKey !== false) stave.addKeySignature(vexKey);
                    if (li === 0 && o.showTime !== false) stave.addTimeSignature(ts);
                    stave.setBegBarType(VF.Barline.type.SINGLE);
                } else {
                    stave.setBegBarType(VF.Barline.type.NONE);
                }
                const isLast = (li === lines.length - 1 && posInLine === lineMeasures.length - 1);
                stave.setEndBarType(isLast ? VF.Barline.type.END : VF.Barline.type.SINGLE);
                stave.setContext(ctx).draw();

                const m = vexMeasures[mi] || [];
                if (m.length) {
                    const built = buildMelodyVexNotes(m, vexKey);
                    if (built.notes.length) {
                        const voice = new VF.Voice({ num_beats: built.totalBeats || beatsPerMeasure, beat_value: beatValue });
                        voice.addTickables(built.notes);
                        const noteArea = stave.getNoteEndX() - stave.getNoteStartX();
                        new VF.Formatter().joinVoices([voice]).format([voice], noteArea);
                        voice.draw(ctx, stave);
                        built.beams.forEach(b => { try { b.setContext(ctx); b.draw(); } catch (e) { } });
                        built.tuplets.forEach(t => { try { t.setContext(ctx); t.draw(); } catch (e) { } });
                    }
                }
                geoms.push({
                    bar: mi,
                    noteStart: stave.getNoteStartX(),
                    noteEnd: stave.getNoteEndX(),
                    top: lineY - 12,
                    height: lineHeight - 12
                });
                x += baseWidths[mi] + extra;
            });
        });

        const cursorBeat = state.melodyCursor[qid] != null
            ? state.melodyCursor[qid]
            : (st.notes || []).reduce((s, n) => s + (n.durBeats || 0), 0);
        const cBar = Math.max(0, Math.min(def.barCount - 1, Math.floor(cursorBeat / bpb)));
        const localBeat = Math.max(0, Math.min(bpb, cursorBeat - cBar * bpb));
        addHomeworkStaffCursor(el, geoms, bpb, cBar, localBeat, function (bar, beat) {
            state.melodyCursor[qid] = bar * bpb + beat;
            renderMelodyInput(parsed, def);
            renderAnswerSummary();
        });
        return true;
    }

    function durLabel(beats) {
        if (Math.abs(beats - 1 / 3) < 0.01) return '三连音';
        const d = MELODY_DURATIONS.find(x => Math.abs(x.beats - beats) < 0.01);
        return d ? d.label : (Math.round(beats * 100) / 100) + '拍';
    }

    function renderAnswerSummary() {
        const def = currentDef();
        if (def) renderStudentStaff(def, getParsedQuestion(state.assignmentId, def.key));
        const el = $('hw-answer-summary');
        if (!el) return;
        const qid = currentQid();
        let text = '尚未作答';

        if (def.input === 'pitch') {
            const items = pitchAnswerItems(qid);
            const answered = items.filter(a => a && a.length).length;
            text = '已答 ' + answered + '/' + def.itemCount + ' 个　'
                + items.map((arr, i) => (i + 1) + '.' + (arr && arr.length
                    ? arr.slice().sort((x, y) => x - y).map(MC.midiName).join('+')
                    : '—')).join('  ');
        } else if (def.input === 'rhythm') {
            const bars = state.rhythmBars[qid] || [];
            text = '拍号：' + (selectedTimeSig(qid) || '未选择') + '；小节：'
                + bars.map((b, i) => (i + 1) + (b.length ? '✓' : '—')).join(' ');
        } else {
            const st = melodyAnswerState(qid);
            const restCount = st.notes.filter(n => n.rest).length;
            text = '调号：' + (st.keySpec ? (st.keyName || keyNameForSpec(st.keySpec)) : '未选择')
                + '；拍号：' + (selectedTimeSig(qid) || '未选择')
                + '；已输入 ' + (st.notes.length - restCount) + ' 个音'
                + (restCount ? '、' + restCount + ' 个休止' : '');
        }
        el.innerHTML = '<span class="hw-answer-title">你的作答：</span>' + esc(text);
    }


    /* ============================================================
     * 三、播放与作答输入
     * ============================================================ */
    function stopPlayback() {
        if (state.playHandle) {
            try { state.playHandle.stop(); } catch (e) { }
            state.playHandle = null;
        }
    }

    /* ---------- 浮动练习工具：标准音 A4 / 节拍器 ---------- */

    function currentParsedQuestion() {
        const a = currentAssignment();
        const def = currentDef();
        if (!a || !def) return null;
        return getParsedQuestion(a.id, def.key);
    }

    // 进入新题目时套用该题型的默认速度；同一题内保留学生自己的调节
    function ensureQuestionTempo() {
        const qid = currentQid();
        if (state.metronomeQid !== qid) {
            stopMetronome();
            state.metronomeQid = qid;
            state.metronomeBpm = defaultBpmFor(currentDef());
        }
        return state.metronomeBpm;
    }

    // 六种题型（单音/音程/和弦/节奏/旋律）都用当前节拍器 BPM 播放
    function currentPlaybackTempo(parsed) {
        return playbackTempoFor(currentDef(), ensureQuestionTempo(), parsed);
    }

    function stopStandardA4() {
        if (state.a4Handle) {
            try { state.a4Handle.stop(); } catch (e) { }
            state.a4Handle = null;
        }
        const btn = $('hw-a4-btn');
        if (btn) btn.classList.remove('playing');
    }

    // 合成音兜底（单个音，用于采样缺失的音符）
    function synthNoteAt(ctx, when, dur, midi, gain, item, h) {
        const f = 440 * Math.pow(2, ((midi == null ? 60 : midi) - 69) / 12);
        const master = ctx.createGain();
        master.gain.value = Math.max(0.02, Math.min(0.9, gain));
        master.connect((typeof window !== 'undefined' && typeof window.getAppAudioOutput === 'function' && window.getAppAudioOutput(ctx)) || ctx.destination);
        const o1 = ctx.createOscillator(); o1.type = 'triangle'; o1.frequency.value = f;
        const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * 2;
        const g2 = ctx.createGain(); g2.gain.value = 0.22;
        o1.connect(master); o2.connect(g2); g2.connect(master);
        o1.start(when); o2.start(when);
        o1.stop(when + dur + 0.1); o2.stop(when + dur + 0.1);
        item.gain = master;
        item.synth = [o1, o2];
        let pending = 2;
        const done = function () {
            pending -= 1;
            if (pending <= 0) {
                const i = (h && h.active) ? h.active.indexOf(item) : -1;
                if (i >= 0) h.active.splice(i, 1);
                if (h && h.maybeFinish) h.maybeFinish();
            }
        };
        o1.onended = done; o2.onended = done;
    }

    // 用 app.js 的真实钢琴采样（MusyngKite）按时间表播放一组音符，返回可停止的句柄
    function playSampledNotes(notes, opts) {
        const ctx = (typeof window !== 'undefined' && window.audioContext) || null;
        if (!ctx) return null;
        const o = opts || {};
        const beatSec = 60 / (o.tempo || 80);
        const startAt = ctx.currentTime + (typeof o.delay === 'number' ? o.delay : 0.08);
        const gain = typeof o.gain === 'number' ? o.gain : 0.5;
        const list = (notes || []).slice().sort((a, b) => (a.beat || 0) - (b.beat || 0));
        const store = (typeof pianoSamples !== 'undefined' && pianoSamples) || {};

        const h = { stopped: false, timer: null, idx: 0, active: [], endAt: startAt, duration: 0, finished: null, stop: null };
        let finishResolve = null;
        let finished = false;
        h.finished = new Promise(function (res) { finishResolve = res; });

        function finish() {
            if (finished) return;
            finished = true;
            if (h.timer) { clearInterval(h.timer); h.timer = null; }
            if (finishResolve) finishResolve();
        }

        function maybeFinish() {
            if (h.idx >= list.length && h.active.length === 0) finish();
        }
        h.maybeFinish = maybeFinish;

        function scheduleOne(n) {
            if (!n || n.rest || n.midi == null) return;
            const when = startAt + (n.beat || 0) * beatSec;
            // 按 ×0.92 提前截断，形成音与音之间自然的“断开”感
            const dur = Math.max(0.08, (n.durBeats || 1) * beatSec * 0.92);
            const note = MC.midiName(n.midi);
            const buf = store[note];
            const item = { when: when, dur: dur, src: null, gain: null, synth: [] };
            if (buf) {
                const src = ctx.createBufferSource();
                const g = ctx.createGain();
                src.buffer = buf;
                g.gain.value = gain;
                src.connect(g);
                g.connect((typeof window !== 'undefined' && typeof window.getAppAudioOutput === 'function' && window.getAppAudioOutput(ctx)) || ctx.destination);
                // 采样长度不足时循环延音，保证长时值能持续到截断点
                if (buf.duration > 0 && buf.duration < dur) {
                    src.loop = true;
                    let ls = Math.max(0.02, Math.min(0.6, buf.duration * 0.35));
                    let le = Math.max(ls + 0.05, buf.duration - 0.03);
                    le = Math.min(le, buf.duration);
                    ls = Math.max(0, Math.min(ls, le - 0.02));
                    src.loopStart = ls;
                    src.loopEnd = le;
                }
                src.start(when);
                try { src.stop(when + dur + 0.05); } catch (e) { }
                item.src = src;
                item.gain = g;
                src.onended = function () {
                    const i = h.active.indexOf(item);
                    if (i >= 0) h.active.splice(i, 1);
                    maybeFinish();
                };
            } else {
                synthNoteAt(ctx, when, dur, n.midi, gain, item, h);
            }
            h.active.push(item);
            h.endAt = Math.max(h.endAt, when + dur + 0.05);
        }

        function tick() {
            if (h.stopped) return;
            while (h.idx < list.length) {
                const n = list[h.idx];
                const when = startAt + (n.beat || 0) * beatSec;
                if (when > ctx.currentTime + 0.15) break;
                scheduleOne(n);
                h.idx += 1;
            }
            if (h.idx >= list.length) {
                if (h.timer) { clearInterval(h.timer); h.timer = null; }
                maybeFinish();
            }
        }

        h.timer = setInterval(tick, 30);
        tick();
        h.duration = Math.max(0, h.endAt - startAt);
        h.stop = function () {
            if (h.stopped) return;
            h.stopped = true;
            if (h.timer) { clearInterval(h.timer); h.timer = null; }
            const now = ctx.currentTime;
            h.active.slice().forEach(function (it) {
                if (it.src && it.when <= now + 0.01) { try { it.src.stop(); } catch (e) { } }
                (it.synth || []).forEach(function (s) { try { s.stop(); } catch (e) { } });
                try { if (it.gain) it.gain.disconnect(); } catch (e) { }
            });
            h.active = [];
            finish();
        };
        return h;
    }

    function playStandardA4() {
        stopStandardA4();
        try {
            MC.unlockAudio();
            if (typeof ensureAudioReady === 'function') { try { ensureAudioReady(); } catch (e) { } }
            // A4 = MIDI 69，约 1 秒；优先真实钢琴采样，缺失/未就绪时合成兜底；不计入播放次数与判分
            let handle = playSampledNotes([{ beat: 0, durBeats: 1, midi: 69 }], { tempo: 60, gain: 0.6, delay: 0.02 });
            if (!handle) {
                handle = MC.play([{ beat: 0, durBeats: 1, midi: 69 }], { tempo: 60, timbre: 'piano', gain: 0.6 });
            }
            const current = handle || null;
            state.a4Handle = current;
            const btn = $('hw-a4-btn');
            if (btn) btn.classList.add('playing');
            const clear = () => {
                if (state.a4Handle !== current) return;
                state.a4Handle = null;
                if (btn) btn.classList.remove('playing');
            };
            if (handle && handle.finished && typeof handle.finished.then === 'function') {
                handle.finished.then(clear, clear);
            } else {
                setTimeout(clear, 1000);
            }
        } catch (e) {
            alert('标准音播放失败：' + (e && e.message ? e.message : e));
        }
    }

    // 返回当前题已选拍号，未选返回 0：此时节拍器等分点击，不做小节重音，避免泄露标准拍号
    function metronomeBeatsPerBar() {
        const def = currentDef();
        if (!def || (def.input !== 'rhythm' && def.input !== 'melody')) return 0;
        const ts = selectedTimeSig(currentQid());
        if (!ts) return 0;
        return parseInt(String(ts).split('/')[0], 10) || 0;
    }

    function scheduleMetronomeClick(ctx, when, accent) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.value = accent ? 1760 : 1175;
        const level = accent ? 0.22 : 0.12;
        gain.gain.setValueAtTime(0.0001, when);
        gain.gain.exponentialRampToValueAtTime(level, when + 0.003);
        gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.055);
        osc.connect(gain);
        gain.connect((typeof window !== 'undefined' && typeof window.getAppAudioOutput === 'function' && window.getAppAudioOutput(ctx)) || ctx.destination);
        osc.start(when);
        osc.stop(when + 0.07);
    }

    function metronomeTick() {
        const ctx = state.metronomeCtx;
        if (!ctx || !state.metronomeOn) return;
        // 标签切换 / 离开综合考试页 / 工具栏被移除时自动停，避免后台继续响
        const page = document.getElementById('comprehensive-exam-page');
        const hwSec = document.getElementById('exam-homework-section');
        if (!page || !page.classList.contains('active') || !hwSec || hwSec.style.display === 'none' || !$('hw-metronome-btn')) {
            stopMetronome();
            return;
        }
        const bpm = Math.max(40, Math.min(208, state.metronomeBpm || defaultBpmFor(currentDef())));
        const bpb = metronomeBeatsPerBar();
        while (state.metronomeNextTime < ctx.currentTime + 0.15) {
            const accent = bpb > 0 && (state.metronomeBeat % bpb === 0);
            scheduleMetronomeClick(ctx, state.metronomeNextTime, accent);
            state.metronomeBeat += 1;
            state.metronomeNextTime += 60 / bpm;
        }
    }

    function startMetronome() {
        if (state.metronomeOn) return;
        try {
            MC.unlockAudio();
            const Ctor = window.AudioContext || window.webkitAudioContext;
            if (!Ctor) { alert('当前浏览器不支持节拍器音频'); return; }
            if (!state.metronomeCtx) state.metronomeCtx = new Ctor();
            if (state.metronomeCtx.state === 'suspended') state.metronomeCtx.resume();
            state.metronomeOn = true;
            state.metronomeBeat = 0;
            state.metronomeNextTime = state.metronomeCtx.currentTime + 0.1;
            state.metronomeTimer = setInterval(metronomeTick, 25);
            updateMetronomeUI();
        } catch (e) {
            state.metronomeOn = false;
            alert('节拍器启动失败：' + (e && e.message ? e.message : e));
        }
    }

    function stopMetronome() {
        if (state.metronomeTimer) {
            clearInterval(state.metronomeTimer);
            state.metronomeTimer = null;
        }
        state.metronomeOn = false;
        updateMetronomeUI();
    }

    function toggleMetronome() {
        if (state.metronomeOn) stopMetronome();
        else startMetronome();
    }

    function changeMetronomeBpm(delta) {
        const base = state.metronomeBpm || defaultBpmFor(currentDef());
        const next = base + delta;
        state.metronomeBpm = Math.max(40, Math.min(208, next));
        if (state.metronomeOn && state.metronomeCtx) {
            // 立即按新速度重新起拍，避免旧速度的下一拍已经排队
            state.metronomeBeat = 0;
            state.metronomeNextTime = state.metronomeCtx.currentTime + 0.05;
        }
        updateMetronomeUI();
    }

    function resetMetronomePhase() {
        if (!state.metronomeOn || !state.metronomeCtx) return;
        state.metronomeBeat = 0;
        state.metronomeNextTime = state.metronomeCtx.currentTime + 0.05;
    }

    function updateMetronomeUI() {
        const btn = $('hw-metronome-btn');
        const bpmEl = $('hw-metronome-bpm');
        const tsEl = $('hw-metronome-ts');
        if (btn) {
            btn.classList.toggle('active', !!state.metronomeOn);
            btn.textContent = state.metronomeOn ? '⏹ 节拍器' : '▶ 节拍器';
            btn.title = state.metronomeOn ? '停止节拍器' : '开始节拍器（速度可调）';
        }
        if (bpmEl) bpmEl.textContent = String(Math.round(state.metronomeBpm || defaultBpmFor(currentDef())));
        if (tsEl) {
            const ts = selectedTimeSig(currentQid());
            tsEl.textContent = ts ? ts : '等分';
            tsEl.title = ts ? '重音按你选择的拍号' : '未选拍号时等分点击，不做小节重音';
        }
    }

    function renderPracticeToolbar() {
        const host = $('hw-toolbar');
        if (!host) return;
        const def = currentDef();
        if (!def) { host.innerHTML = ''; return; }

        const showA4 = def.input === 'pitch' || def.input === 'melody';
        // 六种题型都提供节拍器：单音/音程/和弦默认 65 BPM，节奏/旋律默认 45 BPM，均可自行调节
        const showMetronome = true;
        ensureQuestionTempo();

        let html = '<div class="hw-practice-tools">';
        if (showA4) {
            html += '<button id="hw-a4-btn" class="hw-tool-btn hw-a4-btn" title="播放标准音 A4（440Hz，不计入播放次数）">A4</button>';
        }
        if (showMetronome) {
            html += '<div class="hw-metronome-box">'
                + '<button id="hw-metronome-btn" class="hw-tool-btn hw-metronome-btn" title="开始节拍器（速度可调，题目播放跟随该速度）">▶ 节拍器</button>'
                + '<span class="hw-metro-bpm-wrap"><button class="hw-bpm-btn" data-hw-bpm="-5" title="减慢 5 BPM">−</button>'
                + '<span class="hw-metro-bpm" id="hw-metronome-bpm">' + Math.round(state.metronomeBpm) + '</span>'
                + '<button class="hw-bpm-btn" data-hw-bpm="5" title="加快 5 BPM">+</button></span>'
                + '<span class="hw-metro-unit">BPM</span>'
                + '<span class="hw-metro-ts" id="hw-metronome-ts">等分</span>'
                + '</div>';
        }
        html += '</div>';
        host.innerHTML = html;

        const a4 = $('hw-a4-btn');
        if (a4) a4.onclick = playStandardA4;
        const met = $('hw-metronome-btn');
        if (met) met.onclick = toggleMetronome;
        host.querySelectorAll('[data-hw-bpm]').forEach(btn => {
            btn.onclick = function () { changeMetronomeBpm(parseInt(this.getAttribute('data-hw-bpm'), 10) || 0); };
        });
        updateMetronomeUI();
    }

    function playCurrent() {
        const a = currentAssignment();
        const def = currentDef();
        if (!a || !def) return;
        const parsed = getParsedQuestion(a.id, def.key);
        if (!parsed) { alert('该题尚未配置 MusicXML 谱例'); return; }
        stopPlayback();
        stopStandardA4();
        try {
            MC.unlockAudio();
            if (typeof ensureAudioReady === 'function') { try { ensureAudioReady(); } catch (e) { } }
            const tempo = currentPlaybackTempo(parsed);
            let handle = null;
            // 所有题型（含节奏）都用钢琴演奏；优先采样，采样缺失/未就绪时用合成音兜底
            handle = playSampledNotes(parsed.notes || [], { tempo: tempo, gain: 0.5 });
            if (!handle) {
                handle = MC.play(parsed, {
                    // 旋律不再自动补调主音，需要时由学生点浮动 A4 按钮
                    withTonic: false,
                    tempo: tempo,
                    timbre: 'piano',
                    gain: 0.5
                });
            }
            state.playHandle = handle;
            if (handle && handle.finished && typeof handle.finished.then === 'function') {
                handle.finished.then(() => { if (state.playHandle === handle) state.playHandle = null; });
            }
            const qid = currentQid();
            state.playCounts[qid] = (state.playCounts[qid] || 0) + 1;
            updatePlayCount();
        } catch (e) {
            alert('播放失败：' + (e && e.message ? e.message : e));
        }
    }

    function updatePlayCount() {
        const el = $('hw-play-count');
        if (el) el.textContent = '已播放 ' + (state.playCounts[currentQid()] || 0) + ' 次';
    }

    function renderInputArea(parsed, def) {
        const el = $('hw-input-area');
        if (!el) return;
        el.innerHTML = '';
        if (!parsed) return;
        if (def.input === 'pitch') renderPitchInput(parsed, def);
        else if (def.input === 'rhythm') renderRhythmInput(parsed, def);
        else renderMelodyInput(parsed, def);
    }

    /* ---------- 单音 / 音程 / 和弦：按小题逐个点选 ---------- */
    function pitchItemMaxNotes(def, parsed, idx) {
        const exp = parsed ? expectedPitchItems(parsed)[idx] : null;
        if (exp && exp.midis.length) return exp.midis.length;
        return def.maxNotes || def.notesPerItem || 1;
    }

    function renderPitchInput(parsed, def) {
        const el = $('hw-input-area');
        if (!el) return;
        const qid = currentQid();
        ensureAnswerState(qid, def, parsed);
        const items = pitchAnswerItems(qid);
        const cur = state.pitchCursor[qid] || 0;
        const unit = def.key === 'single' ? '音' : (def.key === 'interval' ? '音程' : '和弦');
        const maxNotes = pitchItemMaxNotes(def, parsed, cur);
        const curNotes = (items[cur] || []).slice().sort((a, b) => a - b);

        let html = '<div class="hw-item-status">第 ' + (cur + 1) + ' / ' + def.itemCount + ' 个' + unit
            + ' · 已选 ' + curNotes.length + ' / ' + maxNotes + ' 个音'
            + (curNotes.length ? '：' + esc(curNotes.map(MC.midiName).join(' + ')) : '')
            + '</div>';
        html += '<div class="hw-piano-head">在钢琴上点出第 ' + (cur + 1) + ' 个' + unit
            + '（最多 ' + maxNotes + ' 个音；再次点击已选音可取消）</div>'
            + '<div id="hw-piano"></div>';
        html += '<div class="hw-inline-actions">'
            + '<button class="btn" onclick="HomeworkApp.clearPitchItem()">清空当前小题</button>'
            + '<button class="btn" onclick="HomeworkApp.nextPitchItem()">下一小题 →</button>'
            + '</div>';
        el.innerHTML = html;

        const selected = new Set(curNotes.map(m => MC.midiName(m)));
        if (typeof renderSharedPiano === 'function') {
            renderSharedPiano($('hw-piano'), {
                onNotePress: n => handlePitchInput(n),
                selectedNotes: selected,
                pianoId: 'hw-piano'
            });
        } else {
            el.innerHTML = '<div class="hw-empty">钢琴键盘组件未加载</div>';
        }
    }

    function selectPitchItem(i) {
        const def = currentDef();
        if (!def || def.input !== 'pitch') return;
        if (i < 0 || i >= def.itemCount) return;
        state.pitchCursor[currentQid()] = i;
        renderSelectorArea(def);
        renderPitchInput(getParsedQuestion(state.assignmentId, def.key) || {}, def);
        renderAnswerSummary();
    }

    function nextPitchItem() {
        const def = currentDef();
        if (!def || def.input !== 'pitch') return;
        const qid = currentQid();
        const cur = state.pitchCursor[qid] || 0;
        state.pitchCursor[qid] = Math.min(def.itemCount - 1, cur + 1);
        renderSelectorArea(def);
        renderPitchInput(getParsedQuestion(state.assignmentId, def.key) || {}, def);
        renderAnswerSummary();
    }

    function clearPitchItem() {
        const def = currentDef();
        if (!def || def.input !== 'pitch') return;
        const qid = currentQid();
        ensureAnswerState(qid, def, getParsedQuestion(state.assignmentId, def.key));
        const cur = state.pitchCursor[qid] || 0;
        const st = state.answers[qid];
        if (st && st.items) st.items[cur] = [];
        renderSelectorArea(def);
        renderPitchInput(getParsedQuestion(state.assignmentId, def.key) || {}, def);
        renderAnswerSummary();
    }

    function handlePitchInput(noteName) {
        const def = currentDef();
        if (!def || def.input !== 'pitch') return;
        const midi = MC.pitchToMidi(noteName);
        if (midi == null) return;
        const qid = currentQid();
        const parsed = getParsedQuestion(state.assignmentId, def.key);
        ensureAnswerState(qid, def, parsed);
        const st = state.answers[qid];
        const idx = state.pitchCursor[qid] || 0;
        const maxNotes = pitchItemMaxNotes(def, parsed, idx);
        let arr = (st.items[idx] || []).slice();

        if (def.key === 'single') {
            st.items[idx] = [midi];
            if (idx < def.itemCount - 1) state.pitchCursor[qid] = idx + 1;
        } else {
            const pos = arr.indexOf(midi);
            if (pos >= 0) {
                arr.splice(pos, 1);
            } else {
                if (arr.length >= maxNotes) arr.shift();
                arr.push(midi);
            }
            arr.sort((x, y) => x - y);
            st.items[idx] = arr;
            if (pos < 0 && arr.length === maxNotes && idx < def.itemCount - 1) {
                state.pitchCursor[qid] = idx + 1;
            }
        }
        renderSelectorArea(def);
        renderPitchInput(parsed || {}, def);
        renderAnswerSummary();
    }


    /* ---------- 2/4、3/4 节奏：按拍填入节奏型 ---------- */
    function getRhythmMap(pattern) {
        if (HW_RHYTHM_EXTRA[pattern]) return HW_RHYTHM_EXTRA[pattern];
        if (typeof RHYTHM_DURATION_MAP !== 'undefined' && RHYTHM_DURATION_MAP && RHYTHM_DURATION_MAP[pattern]) {
            return RHYTHM_DURATION_MAP[pattern];
        }
        return null;
    }

    function allRhythmPatterns() {
        const out = {};
        if (typeof RHYTHM_DURATION_MAP !== 'undefined' && RHYTHM_DURATION_MAP) {
            Object.keys(RHYTHM_DURATION_MAP).forEach(k => {
                out[k] = RHYTHM_DURATION_MAP[k].map(e => ({ beats: e.beats || 0, rest: !!e.rest }));
            });
        }
        Object.keys(HW_RHYTHM_EXTRA).forEach(k => {
            out[k] = HW_RHYTHM_EXTRA[k].map(e => ({ beats: e.beats || 0, rest: !!e.rest }));
        });
        return out;
    }

    function rhythmNeed(pattern) {
        const map = getRhythmMap(pattern);
        if (!map) return 0;
        return map.reduce((s, ev) => s + (ev.beats || 0), 0);
    }

    function entryEnd(entry) { return entry.beat + rhythmNeed(entry.pattern); }

    function ensureRhythm(qid, parsed) {
        const barCount = Math.max(1, Math.min(16, (parsed && parsed.measures && parsed.measures.length) || 4));
        const existing = state.rhythmBars[qid];
        if (!existing || existing.length !== barCount) {
            state.rhythmBars[qid] = Array.from({ length: barCount }, () => []);
            state.rhythmSeq[qid] = [];
            state.rhythmCursor[qid] = { bar: 0, beat: 0 };
            state.answers[qid] = [];
        }
    }

    function rhythmBarNotesFromBars(bars, barIndex, bpb, includeRests) {
        const entries = (bars && bars[barIndex]) || [];
        const notes = [];
        entries.slice().sort((a, b) => a.beat - b.beat).forEach(entry => {
            const map = getRhythmMap(entry.pattern) || [];
            let beat = barIndex * bpb + entry.beat;
            map.forEach(ev => {
                if (!ev.rest) {
                    notes.push({
                        beat: Math.round(beat * 100) / 100,
                        durBeats: Math.round((ev.beats || 0) * 100) / 100,
                        midi: 72
                    });
                } else if (includeRests) {
                    notes.push({
                        beat: Math.round(beat * 100) / 100,
                        durBeats: Math.round((ev.beats || 0) * 100) / 100,
                        midi: null,
                        rest: true
                    });
                }
                beat += ev.beats || 0;
            });
        });
        return notes;
    }

    function rhythmBarTextFromBars(bars, barIndex) {
        const entries = ((bars && bars[barIndex]) || []).slice().sort((a, b) => a.beat - b.beat);
        return entries.length ? entries.map(e => e.pattern).join(' | ') : '空';
    }

    function rhythmDurLabel(beats) {
        const b = Math.round((beats || 0) * 100) / 100;
        const map = [
            [4, '全音'], [3, '附点二分'], [2, '二分'], [1.5, '附点四分'], [1, '四分'],
            [0.75, '附点八分'], [0.5, '八分'], [0.25, '十六分'], [1 / 3, '三连音']
        ];
        for (let i = 0; i < map.length; i++) {
            if (Math.abs(map[i][0] - b) < 0.02) return map[i][1];
        }
        return b + '拍';
    }

    function rhythmNotesText(notes) {
        if (!notes || !notes.length) return '空';
        return notes.slice().sort((a, b) => a.beat - b.beat)
            .map(n => (n.rest ? '休止' : '') + rhythmDurLabel(n.durBeats)).join(' ');
    }

    function rebuildRhythmAnswer(qid, parsed) {
        const bpb = (parsed && parsed.beatsPerMeasure) || 2;
        const bars = state.rhythmBars[qid] || [];
        const notes = [];
        bars.forEach((entries, bi) => {
            rhythmBarNotesFromBars(bars, bi, bpb).forEach(n => notes.push(n));
        });
        state.answers[qid] = notes;
    }

    function tsButtonsHtml(selected) {
        return '<span class="hw-ts-buttons">' + MELODY_TS_OPTIONS.map(ts =>
            '<button class="hw-ts-btn' + (ts === selected ? ' active' : '') + '" onclick="HomeworkApp.setTimeSig(\'' + ts + '\')">' + ts + '</button>'
        ).join('') + '</span>';
    }

    function setTimeSig(ts) {
        const def = currentDef();
        if (!def) return;
        const qid = currentQid();
        state.timeSigAnswers[qid] = ts;
        // 拍号是学生自己选的，节拍器可按此加重音；重新起拍避免相位错位
        resetMetronomePhase();
        renderCurrentQuestion();
    }

    function renderRhythmInput(parsed, def) {
        const el = $('hw-input-area');
        if (!el) return;
        const qid = currentQid();
        ensureRhythm(qid, parsed);
        const bars = state.rhythmBars[qid];
        const bpb = parsed.beatsPerMeasure || parseInt(parsed.timeSig.split('/')[0], 10) || 2;
        const cur = state.rhythmCursor[qid] || { bar: 0, beat: 0 };
        const selected = selectedTimeSig(qid);
        const list1 = (typeof EXAM_RHYTHM_1BEAT !== 'undefined' && Array.isArray(EXAM_RHYTHM_1BEAT)) ? EXAM_RHYTHM_1BEAT : FALLBACK_RHYTHM_1;
        const list2 = (typeof EXAM_RHYTHM_2BEAT !== 'undefined' && Array.isArray(EXAM_RHYTHM_2BEAT)) ? EXAM_RHYTHM_2BEAT : FALLBACK_RHYTHM_2;

        const posText = cur.beat >= bpb - 1e-6
            ? ('第' + (cur.bar + 1) + '小节已填满')
            : ('第' + (cur.bar + 1) + '小节 · 第' + (Math.floor(cur.beat) + 1) + '拍');

        let html = '<div class="hw-rhythm-head">当前输入位置：' + esc(posText) + '</div>';
        html += '<div class="hw-rhythm-bars">';
        bars.forEach((entries, i) => {
            const chips = entries.slice().sort((a, b) => a.beat - b.beat).map(e =>
                '<span class="hw-rhythm-chip">' + esc(e.pattern) + '<i>' + (Math.floor(e.beat) + 1) + '拍</i></span>'
            ).join('');
            html += '<div class="hw-rhythm-bar' + (i === cur.bar ? ' active' : '') + '">'
                + '<span class="hw-rhythm-bar-label">第' + (i + 1) + '小节</span>'
                + '<span class="hw-rhythm-bar-body">' + (chips || '<i class="hw-rhythm-empty">空</i>') + '</span>'
                + '</div>';
        });
        html += '</div>';

        html += '<div class="hw-float-input"><div class="hw-pattern-group"><div class="hw-pattern-title">1 拍节奏型</div><div class="hw-pattern-buttons">';
        list1.filter(p => getRhythmMap(p)).forEach(p => {
            html += '<button class="hw-pattern-btn" onclick="HomeworkApp.rhythmInsert(\'' + esc(p) + '\')">' + esc(p) + '</button>';
        });
        html += '</div></div>';

        html += '<div class="hw-pattern-group"><div class="hw-pattern-title">2 拍节奏型</div><div class="hw-pattern-buttons">';
        list2.filter(p => getRhythmMap(p)).forEach(p => {
            html += '<button class="hw-pattern-btn" onclick="HomeworkApp.rhythmInsert(\'' + esc(p) + '\')">' + esc(p) + '</button>';
        });
        html += '</div></div>';

        html += '<div class="hw-pattern-group"><div class="hw-pattern-title">单音符 / 休止（自由时值）</div><div class="hw-pattern-buttons">';
        Object.keys(HW_RHYTHM_EXTRA).forEach(p => {
            html += '<button class="hw-pattern-btn' + (HW_RHYTHM_EXTRA[p][0].rest ? ' hw-rest-btn' : '') + '" onclick="HomeworkApp.rhythmInsert(\'' + esc(p) + '\')">' + esc(p) + '</button>';
        });
        html += '</div></div></div>';

        html += '<div class="hw-inline-actions">'
            + '<button class="btn" onclick="HomeworkApp.rhythmUndo()">↩ 撤销上一个</button>'
            + '<button class="btn" onclick="HomeworkApp.rhythmClear()">清空本题</button>'
            + '</div>';
        el.innerHTML = html;
    }


    function handleRhythmInsert(pattern) {
        const def = currentDef();
        if (!def || def.input !== 'rhythm') return;
        const parsed = getParsedQuestion(state.assignmentId, def.key);
        if (!parsed) return;
        const qid = currentQid();
        ensureRhythm(qid, parsed);
        const bars = state.rhythmBars[qid];
        const bpb = parsed.beatsPerMeasure || parseInt(parsed.timeSig.split('/')[0], 10) || 2;
        const need = rhythmNeed(pattern);
        if (!need) return;

        const cur = state.rhythmCursor[qid] || { bar: 0, beat: 0 };
        let barIdx = cur.bar;
        let beat = cur.beat;
        let guard = 0;
        while (guard++ < 128) {
            if (barIdx >= bars.length) { alert('最后一小节已填满，请撤销或清空后重填'); return; }
            if (beat + need > bpb + 1e-6) { barIdx += 1; beat = 0; continue; }
            const conflicts = bars[barIdx].filter(e => e.beat < beat + need - 1e-6 && entryEnd(e) > beat + 1e-6);
            if (conflicts.length) {
                const ids = conflicts.map(c => c.id);
                bars[barIdx] = bars[barIdx].filter(e => ids.indexOf(e.id) < 0);
                state.rhythmSeq[qid] = (state.rhythmSeq[qid] || []).filter(id => ids.indexOf(id) < 0);
                continue;
            }
            break;
        }

        const id = ++state.rhythmSeqId;
        bars[barIdx].push({ id: id, pattern: pattern, beat: beat });
        bars[barIdx].sort((a, b) => a.beat - b.beat);
        if (!state.rhythmSeq[qid]) state.rhythmSeq[qid] = [];
        state.rhythmSeq[qid].push(id);

        const next = beat + need;
        if (next >= bpb - 1e-6) {
            state.rhythmCursor[qid] = (barIdx + 1 < bars.length)
                ? { bar: barIdx + 1, beat: 0 }
                : { bar: barIdx, beat: bpb };
        } else {
            state.rhythmCursor[qid] = { bar: barIdx, beat: next };
        }

        rebuildRhythmAnswer(qid, parsed);
        renderRhythmInput(parsed, def);
        renderAnswerSummary();
    }

    function rhythmUndo() {
        const def = currentDef();
        if (!def || def.input !== 'rhythm') return;
        const parsed = getParsedQuestion(state.assignmentId, def.key);
        if (!parsed) return;
        const qid = currentQid();
        ensureRhythm(qid, parsed);
        const seq = state.rhythmSeq[qid] || [];
        if (!seq.length) return;
        const id = seq.pop();
        const bars = state.rhythmBars[qid];
        let foundBar = -1;
        let foundBeat = 0;
        for (let bi = 0; bi < bars.length; bi++) {
            const idx = bars[bi].findIndex(e => e.id === id);
            if (idx >= 0) {
                foundBar = bi;
                foundBeat = bars[bi][idx].beat;
                bars[bi].splice(idx, 1);
                break;
            }
        }
        if (foundBar >= 0) state.rhythmCursor[qid] = { bar: foundBar, beat: foundBeat };
        rebuildRhythmAnswer(qid, parsed);
        renderRhythmInput(parsed, def);
        renderAnswerSummary();
    }

    function rhythmClear() {
        const def = currentDef();
        if (!def || def.input !== 'rhythm') return;
        const parsed = getParsedQuestion(state.assignmentId, def.key);
        if (!parsed) return;
        const qid = currentQid();
        ensureRhythm(qid, parsed);
        state.rhythmBars[qid] = state.rhythmBars[qid].map(() => []);
        state.rhythmSeq[qid] = [];
        state.rhythmCursor[qid] = { bar: 0, beat: 0 };
        state.answers[qid] = [];
        state.timeSigAnswers[qid] = '';
        renderCurrentQuestion();
    }


    /* ---------- 旋律：选时值 + 钢琴逐音输入 ---------- */
    function renderMelodyInput(parsed, def) {
        const el = $('hw-input-area');
        if (!el) return;
        const qid = currentQid();
        ensureAnswerState(qid, def, parsed);
        const st = melodyAnswerState(qid);
        const selectedTS = selectedTimeSig(qid);
        const bpb = parseInt((selectedTS || (parsed && parsed.timeSig) || '4/4').split('/')[0], 10) || 4;
        const cursorBeat = melodyCursorBeat(qid, st.notes);
        const cursorBar = Math.min(def.barCount, Math.floor(cursorBeat / bpb) + 1);
        const cursorBeatInBar = Math.floor(cursorBeat % bpb) + 1;

        let html = '<div class="hw-melody-head">当前输入位置：第 ' + cursorBar + ' 小节 · 第 ' + cursorBeatInBar + ' 拍（点击上方五线谱可定位修改）</div>';
        html += '<div class="hw-melody-head"><span class="hw-melody-label">当前时值：</span>';
        MELODY_DURATIONS.forEach(d => {
            const active = Math.abs(state.melodyDur - d.beats) < 0.01 ? ' active' : '';
            html += '<button class="hw-dur-btn' + active + '" onclick="HomeworkApp.setMelodyDur(' + d.beats + ',\'' + d.label + '\')">' + d.label + '</button>';
        });
        html += '</div>';

        html += '<div class="hw-melody-head"><span class="hw-melody-label">插入休止：</span>';
        MELODY_RESTS.forEach(r => {
            html += '<button class="hw-dur-btn hw-rest-dur" onclick="HomeworkApp.melodyRest(' + r.beats + ',\'' + r.label + '\')">' + r.label + '</button>';
        });
        html += '</div>';

        html += '<div class="hw-melody-list">' + (st.notes.length
            ? st.notes.map((n, i) => n.rest
                ? '<span class="hw-note-chip hw-rest-chip">' + (i + 1) + '. 休止 <em>' + durLabel(n.durBeats) + '</em></span>'
                : '<span class="hw-note-chip">' + (i + 1) + '. ' + MC.midiName(n.midi) + ' <em>' + durLabel(n.durBeats) + '</em></span>').join('')
            : '<span class="hw-empty-inline">尚未输入音符</span>') + '</div>';

        html += '<div class="hw-float-input"><div class="qe-bar" id="hw-quick-entry">'
            + '<div class="qe-row"><span class="qe-label">音名</span>'
            + ['C', 'D', 'E', 'F', 'G', 'A', 'B'].map(l =>
                '<button class="qe-btn qe-note" onclick="HomeworkApp.melodyQuickNote(\'' + l + '\')">' + l + '</button>').join('')
            + '<button class="qe-btn qe-acc' + (state.melodyAcc === 1 ? ' active' : '') + '" data-qe-acc="1" onclick="HomeworkApp.melodyQuickAcc(1)" title="升号（下一次输入生效）">♯</button>'
            + '<button class="qe-btn qe-acc' + (state.melodyAcc === -1 ? ' active' : '') + '" data-qe-acc="-1" onclick="HomeworkApp.melodyQuickAcc(-1)" title="降号（下一次输入生效）">♭</button>'
            + '<button class="qe-btn qe-oct" onclick="HomeworkApp.melodyQuickOctave(-1)" title="降八度">◀</button>'
            + '<span class="qe-oct-display" id="hw-qe-octave">' + (state.melodyOctave || 4) + '</span>'
            + '<button class="qe-btn qe-oct" onclick="HomeworkApp.melodyQuickOctave(1)" title="升八度">▶</button>'
            + '</div>'
            + '<div class="qe-row"><span class="qe-label">时值</span>'
            + [[2, '2', '二分'], [1, '4', '四分'], [0.5, '8', '八分'], [0.25, '16', '十六分']].map(d =>
                '<button class="qe-btn qe-dur' + (Math.abs(state.melodyDur - d[0]) < 0.01 ? ' active' : '') + '" data-qe-dur="' + d[0] + '" onclick="HomeworkApp.melodyQuickDur(' + d[0] + ')" title="' + d[2] + '音符">' + d[1] + '</button>').join('')
            + '<button class="qe-btn qe-dot' + (state.melodyDot ? ' active' : '') + '" onclick="HomeworkApp.melodyQuickDot()" title="附点（与 2/4/8/16 组合，如 4 + · = 附点四分）">·</button>'
            + '<button class="qe-btn qe-triplet' + (state.melodyTriplet ? ' active' : '') + '" onclick="HomeworkApp.melodyQuickTriplet()" title="三连音（每音 1/3 拍，连点三次为一组）">三连</button>'
            + '<button class="qe-btn qe-rest' + (state.melodyRestMode ? ' active' : '') + '" onclick="HomeworkApp.melodyQuickRest()" title="休止：点亮后点时值或音名，输入对应休止符">休止</button>'
            + '<button class="qe-btn qe-undo" onclick="HomeworkApp.melodyUndo()" title="删除末音">⌫</button>'
            + '</div>'
            + '<div class="qe-hint">点音名直接加音；键盘 A S D F G H J · 1-4 时值 · . 附点 · T 三连 · R 休止 · #/B 升降 · ←→ 八度 · Backspace 删除</div>'
            + '</div>';
        html += '<div class="hw-piano-head">点击钢琴键追加音符（当前时值：' + esc(state.melodyDurLabel) + '）</div><div id="hw-piano"></div></div>';
        html += '<div class="hw-inline-actions">'
            + '<button class="btn" onclick="HomeworkApp.melodyUndo()">↩ 撤销最后一个</button>'
            + '<button class="btn" onclick="HomeworkApp.melodyClear()">清空本题</button>'
            + '</div>';
        el.innerHTML = html;

        if (typeof renderSharedPiano === 'function') {
            renderSharedPiano($('hw-piano'), {
                onNotePress: n => handleMelodyInput(n),
                selectedNotes: new Set(),
                pianoId: 'hw-piano'
            });
        }
    }

    function setMelodyDur(beats, label) {
        state.melodyDur = beats;
        state.melodyDurLabel = label;
        state.melodyDot = false;
        state.melodyTriplet = false;
        state.melodyRestMode = false;
        const def = currentDef();
        const parsed = getParsedQuestion(state.assignmentId, def.key);
        renderMelodyInput(parsed || {}, def);
        renderAnswerSummary();
    }

    function setMelodyKey(spec) {
        const def = currentDef();
        if (!def || def.input !== 'melody') return;
        const qid = currentQid();
        ensureAnswerState(qid, def, getParsedQuestion(state.assignmentId, def.key));
        const st = melodyAnswerState(qid);
        st.keySpec = spec || '';
        st.keyName = spec ? keyNameForSpec(spec) : '';
        renderCurrentQuestion();
    }

    function melodyCursorBeat(qid, notes) {
        const total = (notes || []).reduce((s, n) => s + (n.durBeats || 0), 0);
        const c = state.melodyCursor[qid];
        if (c == null || !isFinite(c)) return total;
        return Math.max(0, Math.min(total, c));
    }

    // 在光标拍位写入/替换一个音符或休止符；后面的音只做整体位移，不清空
    function editMelodyAtCursor(qid, def, note, bpb) {
        const st = melodyAnswerState(qid);
        const notes = st.notes || [];
        const total = notes.reduce((s, n) => s + (n.durBeats || 0), 0);
        let cursor = state.melodyCursor[qid];
        if (cursor == null || !isFinite(cursor)) cursor = total;
        cursor = Math.max(0, Math.min(total, cursor));

        let idx = -1;
        let start = 0;
        for (let i = 0; i < notes.length; i++) {
            const end = start + (notes[i].durBeats || 0);
            if (cursor < end - 0.001) { idx = i; break; }
            start = end;
        }
        const next = notes.slice();
        if (idx >= 0) next.splice(idx, 1, note);
        else next.push(note);

        if (next.length > 96) { alert('本题音符过多（上限 96 个）'); return false; }
        const maxBeats = def.barCount * bpb;
        const newTotal = next.reduce((s, n) => s + (n.durBeats || 0), 0);
        if (newTotal > maxBeats + 1e-6) {
            alert('已达到 ' + def.barCount + ' 小节上限，请先撤销或清空');
            return false;
        }

        let b = 0;
        next.forEach(n => { n.beat = Math.round(b * 1000) / 1000; b += n.durBeats || 0; });
        st.notes = next;
        const afterIdx = idx >= 0 ? idx : next.length - 1;
        let after = 0;
        for (let i = 0; i <= afterIdx && i < next.length; i++) after += next[i].durBeats || 0;
        state.melodyCursor[qid] = Math.round(after * 1000) / 1000;
        return true;
    }

    function handleMelodyInput(noteName) {
        const def = currentDef();
        if (!def || def.input !== 'melody') return;
        const midi = MC.pitchToMidi(noteName);
        if (midi == null) return;
        const qid = currentQid();
        const parsed = getParsedQuestion(state.assignmentId, def.key);
        ensureAnswerState(qid, def, parsed);
        const bpb = parseInt((selectedTimeSig(qid) || (parsed && parsed.timeSig) || '4/4').split('/')[0], 10) || 4;
        if (!editMelodyAtCursor(qid, def, {
            durBeats: melodyQuickEffectiveBeats(),
            midi: midi,
            rest: false
        }, bpb)) return;
        renderMelodyInput(parsed || {}, def);
        renderAnswerSummary();
    }

    /* ---------- 旋律快速记写条：音名 + 升降号 + 八度 + 2/4/8/16 + 附点/三连/休止 ---------- */
    function melodyQuickOctaveClamp(v) {
        return Math.max(3, Math.min(5, Math.round(Number(v) || 4)));
    }

    function refreshMelodyInput() {
        const def = currentDef();
        if (!def || def.input !== 'melody') return;
        renderMelodyInput(getParsedQuestion(state.assignmentId, def.key) || {}, def);
        renderAnswerSummary();
    }

    // 快速记写实际写入的拍数：三连音每音 1/3 拍；附点 ×1.5
    function melodyQuickEffectiveBeats() {
        if (state.melodyTriplet) return 1 / 3;
        const base = Number(state.melodyDur) || 1;
        return state.melodyDot ? base * 1.5 : base;
    }

    function insertMelodyQuickRest() {
        const beats = melodyQuickEffectiveBeats();
        state.melodyRestMode = false;
        melodyRest(beats, '休止');
    }

    function melodyQuickNote(letter) {
        if (state.melodyRestMode) { insertMelodyQuickRest(); return; }
        const pitch = letter + (state.melodyAcc > 0 ? '#' : (state.melodyAcc < 0 ? 'b' : '')) + melodyQuickOctaveClamp(state.melodyOctave);
        state.melodyAcc = 0; // 升降号只作用于下一次输入
        handleMelodyInput(pitch); // 内部会重新渲染
    }

    function melodyQuickAcc(acc) {
        state.melodyAcc = (state.melodyAcc === acc) ? 0 : acc;
        refreshMelodyInput();
    }

    function melodyQuickOctave(delta) {
        state.melodyOctave = melodyQuickOctaveClamp((state.melodyOctave || 4) + delta);
        refreshMelodyInput();
    }

    function melodyQuickDur(beats) {
        const map = { 2: '二分', 1: '四分', 0.5: '八分', 0.25: '十六分' };
        state.melodyDur = beats;
        state.melodyDurLabel = map[beats] || '四分';
        state.melodyTriplet = false;
        if (state.melodyRestMode) insertMelodyQuickRest();
        else refreshMelodyInput();
    }

    function melodyQuickDot() {
        state.melodyDot = !state.melodyDot;
        if (state.melodyDot) state.melodyTriplet = false;
        refreshMelodyInput();
    }

    function melodyQuickTriplet() {
        state.melodyTriplet = !state.melodyTriplet;
        if (state.melodyTriplet) state.melodyDot = false;
        refreshMelodyInput();
    }

    function melodyQuickRest() {
        state.melodyRestMode = !state.melodyRestMode;
        refreshMelodyInput();
    }

    function melodyRest(beats, label) {
        const def = currentDef();
        if (!def || def.input !== 'melody') return;
        const qid = currentQid();
        const parsed = getParsedQuestion(state.assignmentId, def.key);
        ensureAnswerState(qid, def, parsed);
        const bpb = parseInt((selectedTimeSig(qid) || (parsed && parsed.timeSig) || '4/4').split('/')[0], 10) || 4;
        if (!editMelodyAtCursor(qid, def, {
            durBeats: beats,
            midi: null,
            rest: true
        }, bpb)) return;
        renderMelodyInput(parsed || {}, def);
        renderAnswerSummary();
    }

    function melodyUndo() {
        const def = currentDef();
        if (!def || def.input !== 'melody') return;
        const qid = currentQid();
        const st = melodyAnswerState(qid);
        st.notes.pop();
        state.melodyCursor[qid] = (st.notes || []).reduce((s, n) => s + (n.durBeats || 0), 0);
        renderMelodyInput(getParsedQuestion(state.assignmentId, def.key) || {}, def);
        renderAnswerSummary();
    }

    function melodyClear() {
        const def = currentDef();
        if (!def || def.input !== 'melody') return;
        const qid = currentQid();
        ensureAnswerState(qid, def, getParsedQuestion(state.assignmentId, def.key));
        const st = melodyAnswerState(qid);
        st.notes = [];
        st.keySpec = '';
        st.keyName = '';
        state.timeSigAnswers[qid] = '';
        state.melodyCursor[qid] = 0;
        renderCurrentQuestion();
    }


    /* ============================================================
     * 四、判分与结束页
     * ============================================================ */
    /* ============================================================
     * 四、判分（与综合考试计分标准一致）
     * ============================================================ */
    function midiListText(arr) {
        return (arr && arr.length) ? arr.slice().sort((a, b) => a - b).map(MC.midiName).join(' + ') : '未填';
    }

    function expectedPitchItems(parsed) {
        const out = [];
        (parsed.measures || []).forEach((m, mi) => {
            const midis = (m.notes || []).filter(n => !n.rest && n.midi != null)
                .map(n => n.midi).sort((a, b) => a - b);
            if (midis.length) out.push({ measure: mi, midis: midis });
        });
        return out;
    }

    function matchMidiMultiset(expected, answer) {
        const pool = (answer || []).slice();
        let hit = 0;
        (expected || []).forEach(m => {
            const idx = pool.indexOf(m);
            if (idx >= 0) { hit++; pool.splice(idx, 1); }
        });
        return hit;
    }

    // 单音 / 音程 / 和弦：每音 1 分（按小题逐个计分）
    function scorePitchQuestion(def, parsed, answerState) {
        const expItems = expectedPitchItems(parsed);
        const answerItems = (answerState && answerState.items) || [];
        const items = [];
        let got = 0, hitNotes = 0, expectedNotes = 0;
        for (let i = 0; i < def.itemCount; i++) {
            const exp = expItems[i] ? expItems[i].midis : [];
            const user = (answerItems[i] || []).slice().sort((a, b) => a - b);
            const itemFull = def.key === 'chord'
                ? (def.itemFull || 3)
                : (def.notesPerItem * def.scorePerNote);
            const notePoints = exp.length ? itemFull / exp.length : 0;
            const hit = exp.length ? matchMidiMultiset(exp, user) : 0;
            const itemGot = Math.round(hit * notePoints * 100) / 100;
            hitNotes += hit;
            expectedNotes += exp.length;
            items.push({
                index: i, user: user, correct: exp,
                got: itemGot, full: itemFull,
                ok: exp.length > 0 && itemGot >= itemFull - 1e-6
            });
            got += itemGot;
        }
        const full = def.score;
        got = Math.min(got, full);
        const detail = def.key === 'chord'
            ? '和弦音命中 ' + hitNotes + '/' + expectedNotes + '（3 音题每音 1 分，4 音题每音 0.75 分）'
            : '音符命中 ' + hitNotes + '/' + expectedNotes + '（每音 ' + def.scorePerNote + ' 分）';
        return {
            got: Math.round(got * 100) / 100,
            full: full,
            items: items,
            detail: detail
        };
    }

    // 节奏：拍号 2 分 + 每小节 2 分（拍号错则小节不得分，与综合考试一致）
    function scoreRhythmQuestion(def, parsed, answer) {
        const selectedTS = (answer && answer.timeSig) || '';
        const tsOk = selectedTS === parsed.timeSig;
        const bpb = parsed.beatsPerMeasure || parseInt(parsed.timeSig.split('/')[0], 10) || 2;
        const bars = (answer && answer.bars) || null;
        const flatNotes = (answer && answer.notes) || [];
        let got = tsOk ? def.scoreTimeSig : 0;
        const barResults = [];
        for (let i = 0; i < def.barCount; i++) {
            const expAll = (parsed.measures[i] && parsed.measures[i].notes) || [];
            const expSounded = expAll.filter(n => !n.rest && n.midi != null)
                .map(n => ({ beat: n.beat, durBeats: n.durBeats, midi: n.midi }));
            const ans = bars
                ? rhythmBarNotesFromBars(bars, i, bpb)
                : flatNotes.filter(n => Math.floor((n.beat || 0) / bpb) === i);
            const cmp = MC.compare('rhythm', expSounded, ans, { full: def.scorePerBar, tolerance: 0.26 });
            const barOk = tsOk && ((expSounded.length === 0 && ans.length === 0) || cmp.ratio >= 0.999);
            const barGot = barOk ? def.scorePerBar : 0;
            got += barGot;
            barResults.push({
                bar: i,
                user: bars ? rhythmBarTextFromBars(bars, i) : rhythmNotesText(ans),
                correct: rhythmNotesText(expAll),
                ok: barOk, got: barGot, full: def.scorePerBar
            });
        }
        const hitBars = barResults.filter(b => b.ok).length;
        return {
            got: Math.round(got * 10) / 10,
            full: def.score,
            tsOk: tsOk,
            selectedTS: selectedTS,
            correctTS: parsed.timeSig,
            barResults: barResults,
            detail: '拍号 ' + (tsOk ? def.scoreTimeSig : 0) + '/' + def.scoreTimeSig
                + '；小节命中 ' + hitBars + '/' + def.barCount
                + '（每小节 ' + def.scorePerBar + ' 分）'
        };
    }

    function melodyNotesText(notes) {
        if (!notes || !notes.length) return '空';
        return notes.slice().sort((a, b) => a.beat - b.beat)
            .map(n => n.rest ? ('休止(' + durLabel(n.durBeats) + ')') : (MC.midiName(n.midi) + '(' + durLabel(n.durBeats) + ')')).join(' ');
    }

    // 旋律：调号 2 分 + 拍号 2 分 + 每小节 2 分（拍号错则小节不得分）
    function scoreMelodyQuestion(def, parsed, answer) {
        const selectedKey = (answer && answer.keySpec) || '';
        const selectedTS = (answer && answer.timeSig) || '';
        const notes = (answer && answer.notes) || [];
        const keyOk = selectedKey === parsed.keySpec;
        const tsOk = selectedTS === parsed.timeSig;
        let got = (keyOk ? def.scoreKey : 0) + (tsOk ? def.scoreTimeSig : 0);

        const bpb = parseInt(((selectedTS || parsed.timeSig) || '4/4').split('/')[0], 10) || parsed.beatsPerMeasure || 4;
        const bars = Array.from({ length: def.barCount }, () => []);
        notes.slice().sort((a, b) => a.beat - b.beat).forEach(n => {
            const i = Math.floor((n.beat || 0) / bpb);
            if (i >= 0 && i < bars.length) bars[i].push(n);
        });

        const barResults = [];
        for (let i = 0; i < def.barCount; i++) {
            const exp = ((parsed.measures[i] && parsed.measures[i].notes) || [])
                .filter(n => !n.rest && n.midi != null)
                .map(n => ({ beat: n.beat, durBeats: n.durBeats, midi: n.midi }));
            const cmp = MC.compare('melody', exp, bars[i].filter(n => !n.rest && n.midi != null), { full: def.scorePerBar, tolerance: 0.26, octaveSensitive: true });
            const ansSounded = bars[i].filter(n => !n.rest && n.midi != null);
            const barOk = tsOk && ((exp.length === 0 && ansSounded.length === 0) || cmp.ratio >= 0.999);
            const barGot = barOk ? def.scorePerBar : 0;
            got += barGot;
            barResults.push({
                bar: i, user: melodyNotesText(bars[i]), correct: melodyNotesText(exp),
                ok: barOk, got: barGot, full: def.scorePerBar
            });
        }
        const hitBars = barResults.filter(b => b.ok).length;
        return {
            got: Math.round(got * 10) / 10,
            full: def.score,
            keyOk: keyOk,
            tsOk: tsOk,
            selectedKey: selectedKey,
            selectedKeyName: selectedKey ? keyNameForSpec(selectedKey) : '',
            correctKey: parsed.keyName || parsed.keySpec || '',
            selectedTS: selectedTS,
            correctTS: parsed.timeSig,
            barResults: barResults,
            detail: '调号 ' + (keyOk ? def.scoreKey : 0) + '/' + def.scoreKey
                + '；拍号 ' + (tsOk ? def.scoreTimeSig : 0) + '/' + def.scoreTimeSig
                + '；小节命中 ' + hitBars + '/' + def.barCount
                + '（每小节 ' + def.scorePerBar + ' 分）'
        };
    }

    function computeResult() {
        const a = currentAssignment();
        if (!a) return null;
        const items = QUESTION_DEFS.map(def => {
            const parsed = getParsedQuestion(a.id, def.key);
            const qid = qidOf(a.id, def.key);
            let r;
            if (!parsed) {
                r = { got: 0, full: def.score, detail: '未配置谱例', items: [], barResults: [] };
            } else if (def.input === 'pitch') {
                r = scorePitchQuestion(def, parsed, state.answers[qid] || { items: [] });
            } else if (def.input === 'rhythm') {
                r = scoreRhythmQuestion(def, parsed, {
                    timeSig: selectedTimeSig(qid),
                    bars: state.rhythmBars[qid] || [],
                    notes: state.answers[qid] || []
                });
            } else {
                const m = melodyAnswerState(qid);
                r = scoreMelodyQuestion(def, parsed, {
                    keySpec: m.keySpec || '',
                    timeSig: selectedTimeSig(qid),
                    notes: m.notes || []
                });
            }
            return Object.assign({
                key: def.key, type: def.type, name: def.name, short: def.short, input: def.input
            }, r);
        });
        const total = items.reduce((s, i) => s + i.got, 0);
        const full = items.reduce((s, i) => s + i.full, 0);
        return {
            assignmentId: a.id,
            assignmentName: a.name,
            total: Math.round(total * 100) / 100,
            full: full,
            byType: items,
            details: items,
            elapsed: Math.floor((Date.now() - (state.startedAt || Date.now())) / 1000),
            endTime: new Date().toLocaleString('zh-CN')
        };
    }

    function invalidConfiguredQuestions(aid) {
        return QUESTION_DEFS.filter(d => {
            if (!getQuestionRecord(aid, d.key)) return false;
            const p = getParsedQuestion(aid, d.key);
            return !p || !!validateParsed(d.key, p);
        });
    }

    function submitHomework() {
        const a = currentAssignment();
        if (!a) return;
        const configured = getConfiguredCount(a.id);
        if (!configured) {
            alert('本班该作业尚未上传任何 MusicXML 谱例，无法作答。' + (isTeacher() ? '请先在题目中上传谱例。' : '请联系任课教师上传。'));
            return;
        }
        const invalid = invalidConfiguredQuestions(a.id);
        if (invalid.length) {
            alert('以下题目的谱例不符合当前评分标准，' + (isTeacher() ? '请重新上传' : '请联系任课教师重新上传') + '：\n'
                + invalid.map(d => d.name).join('、'));
            return;
        }
        const unanswered = QUESTION_DEFS.filter(d => !hasAnswer(qidOf(a.id, d.key), d)).length;
        let msg = '确定提交「' + a.name + '」吗？提交后将自动判分。';
        if (configured < QUESTION_DEFS.length) msg += '\n注意：有 ' + (QUESTION_DEFS.length - configured) + ' 道题尚未配置谱例，将按 0 分计。';
        if (unanswered) msg += '\n还有 ' + unanswered + ' 道题未作答。';
        if (!confirm(msg)) return;
        stopPlayback();
        stopStandardA4();
        stopMetronome();
        const res = computeResult();
        state.lastResult = res;
        saveResultRecord(res);
        try {
            if (typeof learningManager !== 'undefined' && learningManager.recordAssessment) {
                learningManager.recordAssessment('homework', {
                    module: 'homework',
                    title: res.assignmentName || a.name,
                    score: res.total,
                    full: res.full,
                    correct: 0,
                    total: QUESTION_DEFS.length,
                    accuracy: res.full > 0 ? Math.round((res.total / res.full) * 1000) / 10 : 0,
                    elapsed: res.elapsed,
                    userInfo: getUserInfo(),
                    meta: { assignmentId: res.assignmentId }
                });
            }
        } catch (e) { console.warn('作业成绩写入学习分析失败', e); }
        state.view = 'result';
        renderResult();
    }


    function resultPointClass(got, full) {
        return got >= full ? 'correct' : (got > 0 ? 'partial' : 'mismatch');
    }

    function fmtScore(v) {
        const n = Math.round((Number(v) || 0) * 100) / 100;
        return String(n);
    }

    function resultQuestionName(b, forExport) {
        const def = getDef(b.key);
        if (!isTeacher() || forExport) return (def && def.studentName) ? def.studentName : b.name;
        return b.name;
    }

    function renderPitchResultTable(b, opts) {
        const o = opts || {};
        let head = '<tr><th>题号</th>';
        if (o.showOwn) head += '<th>你的答案</th>';
        if (o.showCorrect) head += '<th>正确答案</th>';
        head += '<th>得分</th></tr>';
        let html = '<table class="compare-table">' + head;
        (b.items || []).forEach(it => {
            let row = '<tr><td>' + (it.index + 1) + '</td>';
            if (o.showOwn) row += '<td class="' + resultPointClass(it.got, it.full) + '">' + esc(midiListText(it.user)) + '</td>';
            if (o.showCorrect) row += '<td class="correct">' + esc(midiListText(it.correct)) + '</td>';
            row += '<td>' + fmtScore(it.got) + '/' + fmtScore(it.full) + '</td></tr>';
            html += row;
        });
        html += '</table>';
        return html;
    }

    function renderRhythmResultBody(b, opts) {
        const o = opts || {};
        let html = '';
        if (o.showOwn || o.showCorrect) {
            html += '<p><strong>拍号：</strong>';
            if (o.showOwn) html += '你的答案 <span class="' + (b.tsOk ? 'correct' : 'mismatch') + '">' + esc(b.selectedTS || '未选择') + '</span>';
            if (o.showOwn && o.showCorrect) html += ' | ';
            if (o.showCorrect) html += '正确答案 <span class="correct">' + esc(b.correctTS) + '</span>';
            html += ' <span class="' + (b.tsOk ? 'correct' : 'mismatch') + '">拍号得分 ' + fmtScore(b.tsOk ? 2 : 0) + '/2</span></p>';
        } else {
            html += '<p><strong>拍号得分：</strong>' + fmtScore(b.tsOk ? 2 : 0) + '/2</p>';
        }
        let head = '<tr><th>小节</th>';
        if (o.showOwn) head += '<th>你的答案</th>';
        if (o.showCorrect) head += '<th>正确答案</th>';
        head += '<th>得分</th></tr>';
        html += '<table class="compare-table">' + head;
        (b.barResults || []).forEach(r => {
            let row = '<tr><td>' + (r.bar + 1) + '</td>';
            if (o.showOwn) row += '<td class="' + resultPointClass(r.got, r.full) + '">' + esc(r.user) + '</td>';
            if (o.showCorrect) row += '<td class="correct">' + esc(r.correct) + '</td>';
            row += '<td>' + fmtScore(r.got) + '/' + fmtScore(r.full) + '</td></tr>';
            html += row;
        });
        html += '</table>';
        return html;
    }

    function renderMelodyResultBody(b, opts) {
        const o = opts || {};
        let html = '';
        if (o.showOwn || o.showCorrect) {
            html += '<p><strong>调号：</strong>';
            if (o.showOwn) html += '你的答案 <span class="' + (b.keyOk ? 'correct' : 'mismatch') + '">' + esc(b.selectedKeyName || '未选择') + '</span>';
            if (o.showOwn && o.showCorrect) html += ' | ';
            if (o.showCorrect) html += '正确答案 <span class="correct">' + esc(b.correctKey) + '</span>';
            html += ' <span class="' + (b.keyOk ? 'correct' : 'mismatch') + '">调号得分 ' + fmtScore(b.keyOk ? 2 : 0) + '/2</span></p>';
            html += '<p><strong>拍号：</strong>';
            if (o.showOwn) html += '你的答案 <span class="' + (b.tsOk ? 'correct' : 'mismatch') + '">' + esc(b.selectedTS || '未选择') + '</span>';
            if (o.showOwn && o.showCorrect) html += ' | ';
            if (o.showCorrect) html += '正确答案 <span class="correct">' + esc(b.correctTS) + '</span>';
            html += ' <span class="' + (b.tsOk ? 'correct' : 'mismatch') + '">拍号得分 ' + fmtScore(b.tsOk ? 2 : 0) + '/2</span></p>';
        } else {
            html += '<p><strong>调号得分：</strong>' + fmtScore(b.keyOk ? 2 : 0) + '/2　'
                + '<strong>拍号得分：</strong>' + fmtScore(b.tsOk ? 2 : 0) + '/2</p>';
        }
        let head = '<tr><th>小节</th>';
        if (o.showOwn) head += '<th>你的答案</th>';
        if (o.showCorrect) head += '<th>正确答案</th>';
        head += '<th>得分</th></tr>';
        html += '<table class="compare-table">' + head;
        (b.barResults || []).forEach(r => {
            let row = '<tr><td>' + (r.bar + 1) + '</td>';
            if (o.showOwn) row += '<td class="' + resultPointClass(r.got, r.full) + '">' + esc(r.user) + '</td>';
            if (o.showCorrect) row += '<td class="correct">' + esc(r.correct) + '</td>';
            row += '<td>' + fmtScore(r.got) + '/' + fmtScore(r.full) + '</td></tr>';
            html += row;
        });
        html += '</table>';
        return html;
    }

    function buildResultHTML(r, opts) {
        const o = opts || {};
        const ui = getUserInfo();
        const pct = r.full > 0 ? r.total / r.full : 0;
        const grade = pct >= 0.9 ? '优秀' : pct >= 0.75 ? '良好' : pct >= 0.6 ? '及格' : '不及格';
        const weak = r.byType.filter(b => b.full > 0 && b.got / b.full < 0.6);

        let html = '<div class="hw-result">'
            + '<div class="test-end-header"><h2>🎉 ' + esc(r.assignmentName) + '完成！</h2>'
            + '<p>' + (o.forExport ? '以下是您的成绩报告（不含答案，导出信息设置与综合考试结束页一致）' : '以下是您的成绩报告（导出信息设置与综合考试结束页一致）') + '</p></div>'
            + '<div class="compact-user-info">'
            + '<p><strong>学校：</strong>' + esc(ui.school || '未填写') + '</p>'
            + '<p><strong>专业班级：</strong>' + esc(ui.majorClass || '未填写') + '</p>'
            + '<p><strong>姓名：</strong>' + esc(ui.name || '未填写') + '</p>'
            + '<p><strong>指导教师：</strong>' + esc(ui.teacher || '未填写') + '</p>'
            + '<p><strong>测试结束时间：</strong>' + esc(r.endTime) + '</p>'
            + '<p><strong>作业名称：</strong>' + esc(r.assignmentName) + '</p>'
            + '</div>'
            + '<div class="exam-result-summary">'
            + '<div class="exam-result-score">' + fmtScore(r.total) + '<span class="ers-unit"> / ' + fmtScore(r.full) + ' 分</span></div>'
            + '<div class="exam-result-grade">' + grade + '</div>'
            + '<div class="exam-result-breakdown">';

        r.byType.forEach(b => {
            const done = b.got >= b.full - 1e-6;
            const color = done ? '#81c784' : (b.got > 0 ? '#FFB74D' : '#ef9a9a');
            html += '<div class="erb-item"><div class="erb-label">' + esc(resultQuestionName(b, o.forExport)) + '</div>'
                + '<div class="erb-value" style="color:' + color + '">' + fmtScore(b.got) + '/' + fmtScore(b.full) + '</div></div>';
        });
        html += '</div></div>';

        r.byType.forEach((b, idx) => {
            const parsed = getParsedQuestion(r.assignmentId, b.key);
            const cls = b.got >= b.full - 1e-6 ? 'full' : (b.got > 0 ? 'partial' : 'zero');
            html += '<div class="exam-comparison-card expanded" id="hw-rc-' + idx + '">'
                + '<div class="exam-comparison-header" onclick="document.getElementById(\'hw-rc-' + idx + '\').classList.toggle(\'expanded\')">'
                + '<span class="ec-title">第' + (idx + 1) + '题 ' + esc(resultQuestionName(b, o.forExport)) + '</span>'
                + '<span class="ec-score ' + cls + '">' + fmtScore(b.got) + '/' + fmtScore(b.full) + '分</span>'
                + '</div>'
                + '<div class="exam-comparison-body">'
                + '<p class="hw-detail-line">' + esc(b.detail || '') + (b.got >= b.full - 1e-6 ? '（全对）' : '') + '</p>';
            if (parsed) {
                if (b.input === 'pitch') html += renderPitchResultTable(b, o);
                else if (b.input === 'rhythm') html += renderRhythmResultBody(b, o);
                else if (b.input === 'melody') html += renderMelodyResultBody(b, o);
                if (o.showCorrect) {
                    html += '<div class="hw-answer-label">标准答案谱面</div>'
                        + '<div class="hw-result-staff" id="hw-result-staff-' + idx + '"></div>';
                }
            } else {
                html += '<p class="hw-warn">该题未配置谱例</p>';
            }
            html += '</div></div>';
        });

        html += '<div class="exam-analysis-section"><h4>📊 简要分析</h4>'
            + '<p>总分 ' + fmtScore(r.total) + '/' + fmtScore(r.full) + '，用时 ' + formatTime(r.elapsed) + '。'
            + (weak.length
                ? '以下题型需要加强练习：' + weak.map(w => '<span class="weak-tag">' + esc(resultQuestionName(w, o.forExport)) + ' (' + fmtScore(w.got) + '/' + fmtScore(w.full) + ')</span>').join('')
                : '各题型表现均衡，继续保持！')
            + '</p></div>';

        if (!o.forExport) {
            html += '<div class="end-page-buttons">'
                + '<button class="btn primary" onclick="HomeworkApp.capture()">📷 截图保存成绩</button>'
                + '<button class="btn" onclick="HomeworkApp.retry()">🔁 再次作答</button>'
                + '<button class="btn" onclick="HomeworkApp.backToList()">← 返回作业列表</button>'
                + '</div>';
        }
        const copyrightOwner = (typeof APP_COPYRIGHT_INFO !== 'undefined') ? APP_COPYRIGHT_INFO.owner : '音乐听觉智能训练系统';
        const copyrightSchool = (typeof getCopyrightSchool === 'function') ? getCopyrightSchool() : '内蒙古民族大学音乐学院';
        const copyrightNotice = (typeof APP_COPYRIGHT_INFO !== 'undefined') ? APP_COPYRIGHT_INFO.notice : '仅供个人学习与非营利教学使用，商业使用需书面授权';
        html += '<div class="hw-copyright-footer">'
            + '<div>© 2026 ' + esc(copyrightOwner) + ' · ' + esc(copyrightSchool) + '</div>'
            + '<div>' + esc(copyrightNotice) + '</div>'
            + '</div>';
        html += '</div>';
        return html;
    }

    function renderResult() {
        const root = $('homework-app');
        if (!root) return;
        stopPlayback();
        stopMetronome();
        const r = state.lastResult;
        if (!r) { renderHomeworkHome(); return; }
        const opts = { showOwn: true, showCorrect: isTeacher(), forExport: false };
        root.innerHTML = buildResultHTML(r, opts);
        root.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (opts.showCorrect) {
            r.byType.forEach((b, idx) => {
                const parsed = getParsedQuestion(r.assignmentId, b.key);
                if (parsed) renderStaffInto('hw-result-staff-' + idx, parsed, true, { perSystem: 5, systemH: 120 });
            });
        }
    }

    function captureResult() {
        if (typeof captureElementAsImage !== 'function') { alert('截屏组件未加载'); return; }
        const r = state.lastResult;
        if (!r) return;
        const name = r.assignmentName || '听辨作业';
        // 预录导出：单独渲染一份不含学生答案/标准答案的成绩报告，页面本身仍保留完整内容
        const exportEl = document.createElement('div');
        exportEl.id = 'hw-export-view';
        exportEl.className = 'exercise-page';
        exportEl.style.cssText = 'position:fixed;left:0;top:0;width:480px;z-index:99999;box-sizing:border-box;background:#0a1a2a;color:#e0e0e0;padding:10px;';
        exportEl.innerHTML = buildResultHTML(r, { showOwn: false, showCorrect: false, forExport: true });
        document.body.appendChild(exportEl);
        const cleanup = () => {
            try { if (exportEl.parentNode) exportEl.parentNode.removeChild(exportEl); } catch (e) { }
        };
        requestAnimationFrame(() => {
            captureElementAsImage(exportEl, name, cleanup, cleanup);
        });
    }

    function retryHomework() {
        const a = currentAssignment();
        if (!a) { renderHomeworkHome(); return; }
        state.answers = {};
        state.pitchCursor = {};
        state.timeSigAnswers = {};
        state.rhythmCursor = {};
        state.rhythmBars = {};
        state.melodyCursor = {};
        state.rhythmSeq = {};
        state.playCounts = {};
        state.metronomeQid = null;
        state.teacherPreview = false;
        state.currentIndex = 0;
        state.startedAt = Date.now();
        state.view = 'detail';
        stopMetronome();
        renderDetail();
    }

    /* ============================================================
     * 五、任课教师：逐题上传 / 导入 MusicXML
     * ============================================================ */
    function toggleTeacherAnswer() {
        if (!isTeacher()) return;
        state.teacherPreview = !state.teacherPreview;
        renderDetail();
    }

    function importQuestion() {
        if (!isTeacher()) return;
        if (!contextKey()) { alert('请先设置「当前编辑班级」'); return; }
        const a = currentAssignment();
        const def = currentDef();
        if (!a || !def) return;

        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.musicxml,.xml,.mxl,text/xml,application/xml';
        input.onchange = function () {
            const file = input.files && input.files[0];
            if (!file) return;
            MC.readFile(file).then(function (xml) {
                const parsed = MC.parse(xml);
                const err = validateParsed(def.key, parsed);
                if (err) {
                    alert('谱例不符合「' + def.name + '」要求：\n' + err + '\n\n请修改谱例后重新导出。');
                    return;
                }
                saveQuestionRecord(a.id, def.key, {
                    xml: xml,
                    fileName: file.name,
                    updatedAt: Date.now()
                });
                // 谱例换了，重置该题作答与节奏输入
                const qid = qidOf(a.id, def.key);
                resetAnswerFor(qid, def);
                state.metronomeQid = null;
                state.teacherPreview = false;
                alert('已保存：' + file.name + '\n该题只对当前班级（' + currentClass() + '）生效。');
                renderDetail();
            }).catch(function (e) {
                alert('导入失败：' + (e && e.message ? e.message : e));
            });
        };
        input.click();
    }

    function clearQuestion() {
        if (!isTeacher()) return;
        const a = currentAssignment();
        const def = currentDef();
        if (!a || !def) return;
        if (!getQuestionRecord(a.id, def.key)) { alert('该题尚未上传谱例'); return; }
        if (!confirm('确定清空「' + a.name + ' · ' + def.name + '」在当前班级（' + currentClass() + '）的谱例吗？')) return;
        removeQuestionRecord(a.id, def.key);
        resetAnswerFor(qidOf(a.id, def.key), def);
        state.metronomeQid = null;
        state.teacherPreview = false;
        renderDetail();
    }

    function fillDemoQuestions() {
        if (!isTeacher()) return;
        if (!contextKey()) { alert('请先设置「当前编辑班级」'); return; }
        if (!confirm('将为当前班级中「尚未上传」的题目生成示例谱例，方便试听与流程测试；已上传的题目不会被覆盖。是否继续？')) return;
        let count = 0;
        try {
            ASSIGNMENTS.forEach((a, ai) => {
                QUESTION_DEFS.forEach(def => {
                    if (getQuestionRecord(a.id, def.key)) return;
                    const xml = demoXml(ai, def.key);
                    if (!xml) return;
                    saveQuestionRecord(a.id, def.key, {
                        xml: xml,
                        fileName: '示例-' + def.name + '.musicxml',
                        updatedAt: Date.now(),
                        demo: true
                    });
                    count++;
                });
            });
        } catch (e) {
            alert('生成示例谱例失败：' + (e && e.message ? e.message : e));
            return;
        }
        alert(count ? ('已生成 ' + count + ' 道示例谱例。') : '当前班级的所有题目都已配置，无需生成。');
        renderHomeworkHome();
    }


    function exportBank() {
        if (!isTeacher()) return;
        const ctx = contextKey();
        if (!ctx) { alert('请先设置「当前编辑班级」'); return; }
        const c = getContextBank(ctx, false);
        if (!c || !c.questions || !Object.keys(c.questions).length) {
            alert('当前班级还没有上传任何谱例');
            return;
        }
        const pack = {
            type: 'listening-homework-bank',
            version: 1,
            context: ctx,
            school: getSchool(),
            className: currentClass(),
            exportedAt: new Date().toISOString(),
            questions: c.questions
        };
        downloadText('听辨作业包_' + getSchool() + '_' + currentClass() + '.json',
            JSON.stringify(pack, null, 2), 'application/json;charset=utf-8');
    }

    // 导出全部班级：生成可直接放到站点根目录的 homework-bank.json
    function exportAllBank() {
        if (!isTeacher()) return;
        const bank = readBank();
        const ctxs = bank.contexts || {};
        const keys = Object.keys(ctxs).filter(k => ctxs[k] && ctxs[k].questions && Object.keys(ctxs[k].questions).length);
        if (!keys.length) { alert('还没有任何班级上传谱例'); return; }
        const pack = {
            type: 'listening-homework-bank',
            version: 1,
            exportedAt: new Date().toISOString(),
            contexts: {}
        };
        keys.forEach(k => { pack.contexts[k] = ctxs[k]; });
        downloadText('homework-bank.json', JSON.stringify(pack, null, 2), 'application/json;charset=utf-8');
    }

    function importBankFile() {
        if (!isTeacher()) return;
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json,application/json';
        input.onchange = function () {
            const file = input.files && input.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function () {
                try {
                    const pack = JSON.parse(String(reader.result || ''));
                    if (!pack || (!pack.questions && !pack.contexts)) throw new Error('不是有效的作业包');
                    let valid = 0;
                    if (pack.contexts && typeof pack.contexts === 'object') {
                        Object.keys(pack.contexts).forEach(ctx => {
                            const qs = pack.contexts[ctx] && pack.contexts[ctx].questions;
                            if (!qs) return;
                            valid += Object.keys(qs).filter(k => qs[k] && typeof qs[k].xml === 'string').length;
                        });
                    } else {
                        valid = Object.keys(pack.questions).filter(k => pack.questions[k] && typeof pack.questions[k].xml === 'string').length;
                    }
                    if (!valid) throw new Error('作业包中没有可用的题目');
                    const target = pack.contexts
                        ? '作业包中的全部班级'
                        : ('作业包中的班级「' + (pack.context || currentClass() || '未设置') + '」');
                    if (!confirm('将把作业包中的 ' + valid + ' 道谱例合并到' + target + '，同名题目会被覆盖。是否继续？')) return;
                    const merged = mergeBankPack(pack, { onlyNewer: false });
                    if (!merged) throw new Error('没有可导入的题目');
                    alert('导入完成，共 ' + merged + ' 道题。');
                    renderHomeworkHome();
                } catch (e) {
                    alert('导入失败：' + (e && e.message ? e.message : e));
                }
            };
            reader.readAsText(file, 'utf-8');
        };
        input.click();
    }

    /* ============================================================
     * 六、对外接口与初始化
     * ============================================================ */
    Object.assign(HomeworkApp, {
        renderHome: renderHomeworkHome,
        open: openAssignment,
        backToList: backToList,
        selectQuestion: selectQuestion,
        prevQuestion: prevQuestion,
        nextQuestion: nextQuestion,
        play: playCurrent,
        stop: stopPlayback,
        pitchInput: handlePitchInput,
        selectPitchItem: selectPitchItem,
        nextPitchItem: nextPitchItem,
        clearPitchItem: clearPitchItem,
        setTimeSig: setTimeSig,
        rhythmInsert: handleRhythmInsert,
        rhythmUndo: rhythmUndo,
        rhythmClear: rhythmClear,
        refreshBank: refreshBank,
        setMelodyDur: setMelodyDur,
        setMelodyKey: setMelodyKey,
        melodyInput: handleMelodyInput,
        melodyQuickNote: melodyQuickNote,
        melodyQuickAcc: melodyQuickAcc,
        melodyQuickOctave: melodyQuickOctave,
        melodyQuickDur: melodyQuickDur,
        melodyQuickDot: melodyQuickDot,
        melodyQuickTriplet: melodyQuickTriplet,
        melodyQuickRest: melodyQuickRest,
        melodyRest: melodyRest,
        melodyUndo: melodyUndo,
        melodyClear: melodyClear,
        submit: submitHomework,
        retry: retryHomework,
        capture: captureResult,
        saveTeacherClass: saveTeacherClass,
        importQuestion: importQuestion,
        clearQuestion: clearQuestion,
        toggleTeacherAnswer: toggleTeacherAnswer,
        fillDemo: fillDemoQuestions,
        exportBank: exportBank,
        exportAll: exportAllBank,
        importBankFile: importBankFile
    });

    // showExamTab 在 app.js 中通过该全局函数进入作业列表
    window.renderHomeworkHome = renderHomeworkHome;

    // 供自动化回归测试使用（不参与界面逻辑）
    window.HomeworkAppTest = {
        demoXml: demoXml,
        validateParsed: validateParsed,
        defaultBpmFor: defaultBpmFor,
        playbackTempoFor: playbackTempoFor,
        rhythmPatterns: allRhythmPatterns,
        studentRhythmDescriptors: studentRhythmDescriptors,
        scorePitchQuestion: scorePitchQuestion,
        scoreRhythmQuestion: scoreRhythmQuestion,
        scoreMelodyQuestion: scoreMelodyQuestion,
        expectedPitchItems: expectedPitchItems,
        getAnswerState: function (aid, key) { return state.answers[qidOf(aid, key)]; },
        getAnswerNotes: function (aid, key) {
            const def = getDef(key);
            const st = state.answers[qidOf(aid, key)];
            if (!def || !st) return [];
            if (def.input === 'pitch') {
                const out = [];
                (st.items || []).forEach(arr => (arr || []).forEach(m => out.push({ midi: m })));
                return out;
            }
            if (def.input === 'melody') return (st.notes || []).slice();
            return (st || []).slice();
        },
        getRhythmState: function (aid, key) {
            const qid = qidOf(aid, key);
            return {
                bars: JSON.parse(JSON.stringify(state.rhythmBars[qid] || [])),
                cursor: state.rhythmCursor[qid] || null
            };
        },
        getToolState: function () {
            return {
                bpm: state.metronomeBpm,
                on: !!state.metronomeOn,
                beatsPerBar: metronomeBeatsPerBar(),
                selectedTimeSig: selectedTimeSig(currentQid())
            };
        },
        normalizeClassName: normalizeClassName,
        normalizeBankContextKey: normalizeBankContextKey,
        migrateBankContexts: migrateBankContexts,
        bankContextKey: contextKey,
        bankContextInfo: bankContextInfo,
        getContextBank: getContextBank,
        mergeBankPack: mergeBankPack,
        buildExportHTML: function () {
            return state.lastResult ? buildResultHTML(state.lastResult, { showOwn: false, showCorrect: false, forExport: true }) : '';
        },
        QUESTION_DEFS: QUESTION_DEFS,
        ASSIGNMENTS: ASSIGNMENTS
    };

    /* ---------------- 旋律快速记写：电脑键盘 ---------------- */
    document.addEventListener('keydown', function (e) {
        if (state.view !== 'detail') return;
        const def = currentDef();
        if (!def || def.input !== 'melody') return;
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        const quick = $('hw-quick-entry');
        if (!quick || quick.offsetParent === null) return;
        const tag = String((e.target && e.target.tagName) || '').toLowerCase();
        if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) return;
        const key = String(e.key || '');
        const code = String(e.code || '');
        // 变音记号：#（Shift+3）升号，B 降号
        if (key === '#' || (code === 'Digit3' && e.shiftKey)) { e.preventDefault(); melodyQuickAcc(1); return; }
        if (code === 'KeyB' || (!e.shiftKey && key.toLowerCase() === 'b')) { e.preventDefault(); melodyQuickAcc(-1); return; }
        // 附点 / 三连音 / 休止
        if (key === '.' || code === 'Period') { e.preventDefault(); melodyQuickDot(); return; }
        if (code === 'KeyT' || key.toLowerCase() === 't') { e.preventDefault(); melodyQuickTriplet(); return; }
        if (code === 'KeyR' || key.toLowerCase() === 'r') { e.preventDefault(); melodyQuickRest(); return; }
        const noteCodeMap = { KeyA: 'C', KeyS: 'D', KeyD: 'E', KeyF: 'F', KeyG: 'G', KeyH: 'A', KeyJ: 'B' };
        const noteMap = { a: 'C', s: 'D', d: 'E', f: 'F', g: 'G', h: 'A', j: 'B' };
        const noteLetter = noteCodeMap[code] || noteMap[key.toLowerCase()];
        if (noteLetter) { e.preventDefault(); melodyQuickNote(noteLetter); return; }
        const durCodeMap = { Digit1: 2, Digit2: 1, Digit3: 0.5, Digit4: 0.25 };
        const durMap = { '1': 2, '2': 1, '3': 0.5, '4': 0.25 };
        const durBeats = Object.prototype.hasOwnProperty.call(durCodeMap, code) ? durCodeMap[code] : durMap[key];
        if (durBeats !== undefined) { e.preventDefault(); melodyQuickDur(durBeats); return; }
        if (key === 'ArrowLeft' || code === 'ArrowLeft') { e.preventDefault(); melodyQuickOctave(-1); return; }
        if (key === 'ArrowRight' || code === 'ArrowRight') { e.preventDefault(); melodyQuickOctave(1); return; }
        if (key === 'Backspace' || code === 'Backspace') { e.preventDefault(); melodyUndo(); }
    });

})();

// 应用状态
const chordAppState = {
    currentMode: 'practice', // 'practice' | 'test' | 'leaderboard'
    currentExercise: 'chord',
    currentFunction: 'pitch', // 'pitch' 或 'quality'
    score: 0,
    correct: 0,
    wrong: 0,
    totalQuestions: 0,
    pitchCorrect: 0,
    qualityCorrect: 0,
    isPlaying: false,
    testInProgress: false,
    bpm: 65, // 练习速度（BPM）：和弦默认 65
    difficulty: 1,
    scaleDifficulty: 1,
    currentScale: 'C大调', // 当前调式调性
    scaleNotes: [], // 当前调式包含的音符
    inversion: '0',  // 默认只出原位和弦（0=原位，'all'=全部转位）
    selectedNotes: [], // 存储用户点击的音符
    selectedChordType: null,
    currentChord: null,
    chordOccurrences: {}, // 本次练习/测试中每个和弦的出现次数（避免重复）
    userInfo: {
        school: '',
        majorClass: '',
        name: '',
        teacher: '',
        saved: false
    },
    errorChords: [],
    testHistory: [],
    testStartTime: null,
    testEndTime: null,
    testTimer: null,
    elapsedTime: 0, // 用时（秒）
    elapsedTimeTimer: null, // 用时计时器ID
    leaderboard: [] // 风云榜单数据
};

// 单音练习状态
const singleAppState = {
    currentMode: 'practice', // 'practice' | 'test'
    testInProgress: false, // 测试是否进行中
    bpm: 65, // 练习速度（BPM）：单音默认 65，可在测试模式左下角节拍器调节
    currentVoices: 1, // 1=单声部, 2=双声部, 3=三声部
    currentScale: 'C大调', // 当前调式调性
    currentLevel: '听高音', // '听高音' | '听中音' | '听低音'
    scaleNotes: [], // 当前调式包含的音符
    lastQuestion: null, // 最后一题的音符数组
    previousQuestion: null, // 上一题的音符数组（避免重复）
    lastSubmittedAnswer: null, // 最后提交的答案
    pianoSelection: null, // 琴键上最后一次选择的音
    noteOccurrences: {}, // 本次练习/测试中每个音的出现次数（避免重复）

    // 用户信息（与 chordAppState 共享）
    userInfo: {
        school: '',
        majorClass: '',
        name: '',
        teacher: '',
        saved: false
    },

    // 测试模式专用状态
    score: 0, // 总分
    correct: 0, // 正确数
    wrong: 0, // 错误数
    totalQuestions: 0, // 总题数
    errorQuestions: [], // 错题记录
    testStartTime: null, // 测试开始时间
    testEndTime: null, // 测试结束时间
    testTimer: null, // 计时器
    elapsedTime: 0, // 用时（秒）
    elapsedTimeTimer: null, // 用时计时器ID
    leaderboard: [] // 风云榜单数据
};

// 音程听辨状态
const intervalAppState = {
    currentMode: 'practice', // 'practice' | 'test'
    currentFunction: 'pitch', // 'pitch'(音程音高) | 'quality'(音程性质)
    testInProgress: false, // 测试是否进行中
    bpm: 65, // 练习速度（BPM）：音程默认 65
    currentScale: 'C大调', // 当前调式调性
    scaleNotes: [], // 当前调式包含的音符
    lastQuestion: null, // 最后一题的音程 [note1, note2]
    previousQuestion: null, // 上一题的音程（避免重复）
    selectedIntervalQuality: null, // 用户选择的音程性质
    pianoSelection: [], // 琴键上选择的音符（最多2个）
    intervalOccurrences: {}, // 本次练习/测试中每个音程对的出现次数（避免重复）

    // 用户信息（与其他模式共享）
    userInfo: {
        school: '',
        majorClass: '',
        name: '',
        teacher: '',
        saved: false
    },

    // 测试模式专用状态
    score: 0, // 总分
    correct: 0, // 正确数
    wrong: 0, // 错误数
    totalQuestions: 0, // 总题数
    errorQuestions: [], // 错题记录
    testStartTime: null, // 测试开始时间
    testEndTime: null, // 测试结束时间
    testTimer: null, // 计时器
    elapsedTime: 0, // 用时（秒）
    elapsedTimeTimer: null, // 用时计时器ID
    leaderboard: [] // 风云榜单数据
};

// 节奏听辨状态管理
const rhythmAppState = {
    currentMode: 'practice', // 'practice' | 'test'
    currentFunction: 'rhythm', // 'rhythm'(节奏型) | 'meter'(节拍)
    testInProgress: false,
    score: 0,
    correct: 0,
    wrong: 0,
    totalQuestions: 0,
    errorQuestions: [],
    testStartTime: null,
    testEndTime: null,
    testTimer: null,
    elapsedTime: 0,
    elapsedTimeTimer: null,
    userInfo: {
        school: '',
        majorClass: '',
        name: '',
        teacher: '',
        saved: false
    },
    // 节奏相关状态
    currentRhythm: null, // 当前节奏题目
    selectedRhythm: null, // 用户选择的节奏
    selectedRhythms: [], // 用户选择的所有节奏（数组）
    activeSlotIndex: -1, // 当前激活的槽位索引（-1表示未激活）
    metronomeOn: false, // 节拍器开关
    bpm: 45, // 节拍速度（BPM）：节奏默认 45
    difficulty: 1, // 难度级别
    scaleDifficulty: 1, // 拍型难度
    paramType: 'rhythm', // 当前参数类型：'rhythm'(节奏型) 或 'meter'(节拍)
    rhythmOccurrences: {}, // 本次练习/测试中每个节奏型的出现次数（避免重复）
    // 节拍听辨专用状态
    meterBeatsPerMeasure: 2, // 每小节拍数（从节拍参数获取）
    measureRhythms: [], // 每个小节已选择的节奏型数组（二维数组）
    measureBeatsFilled: [], // 每个小节已填充的拍数
    restModeOn: false // 节拍听辨：休止开关
};

// 旋律听辨状态管理
const melodyAppState = {
    currentMode: 'practice', // 'practice' | 'test'
    testInProgress: false,
    score: 0,
    correct: 0,
    wrong: 0,
    totalQuestions: 0,
    errorQuestions: [],
    testStartTime: null,
    testEndTime: null,
    testTimer: null,
    elapsedTime: 0,
    elapsedTimeTimer: null,
    userInfo: {
        school: '',
        majorClass: '',
        name: '',
        teacher: '',
        saved: false
    },
    // 旋律相关状态
    currentMelody: null, // 当前旋律题目 {title, key, timeSignature, notes, musicxml}
    selectedKey: null, // 用户选择的调性
    selectedTimeSignature: null, // 用户选择的拍号
    inputNotes: [], // 用户输入的音符 [{pitch, duration, dots}]
    editBeat: null, // 当前定位的拍位（五线谱虚线光标/定点修改）
    currentPitch: null, // 当前选中的音高（钢琴键）
    currentDuration: 'q', // 当前选中的时值
    currentDots: 0, // 当前附点数
    restModeOn: false, // 休止符开关
    isPlaying: false,
    stopRequested: false, // 请求停止播放的标志
    bpm: 45, // 练习速度（BPM）：旋律默认 45
    quickAcc: 0, // 快速记写：当前升降号（1=♯，-1=♭，0=还原）
    quickOctave: 4, // 快速记写：当前八度
    osmd: null, // OSMD实例
    vexflowRenderer: null, // VexFlow渲染器
    vexflowContext: null,
    vexflowStave: null,
    loadedMelodies: [], // 从melodies/文件夹加载的预置曲目
    melodySource: 'library', // 题源：'library'题库 | 'generated'系统编写
    leaderboard: [],
    testAnalysis: [], // 测试结果分析记录
    activeAudioNodes: [] // 当前活跃的音频节点（用于立即停止）
};

// 音符表 - 钢琴键盘范围 C3 至 C6
const allNotes = [
    { note: 'C3', name: 'C', display: 'C3', type: 'white', octave: 3, position: 0, group: 'group1' },
    { note: 'C#3', name: 'C#', display: 'C#3<br>Db3', type: 'black', octave: 3, position: 0.5, group: 'group1' },
    { note: 'D3', name: 'D', display: 'D3', type: 'white', octave: 3, position: 1, group: 'group1' },
    { note: 'D#3', name: 'D#', display: 'D#3<br>Eb3', type: 'black', octave: 3, position: 1.5, group: 'group1' },
    { note: 'E3', name: 'E', display: 'E3', type: 'white', octave: 3, position: 2, group: 'group1' },
    { note: 'F3', name: 'F', display: 'F3', type: 'white', octave: 3, position: 3, group: 'group1' },
    { note: 'F#3', name: 'F#', display: 'F#3<br>Gb3', type: 'black', octave: 3, position: 3.5, group: 'group1' },
    { note: 'G3', name: 'G', display: 'G3', type: 'white', octave: 3, position: 4, group: 'group1' },
    { note: 'G#3', name: 'G#', display: 'G#3<br>Ab3', type: 'black', octave: 3, position: 4.5, group: 'group1' },
    { note: 'A3', name: 'A', display: 'A3', type: 'white', octave: 3, position: 5, group: 'group1' },
    { note: 'A#3', name: 'A#', display: 'A#3<br>Bb3', type: 'black', octave: 3, position: 5.5, group: 'group1' },
    { note: 'B3', name: 'B', display: 'B3', type: 'white', octave: 3, position: 6, group: 'group1' },
    { note: 'C4', name: 'C', display: 'C4', type: 'white', octave: 4, position: 7, group: 'group2' },
    { note: 'C#4', name: 'C#', display: 'C#4<br>Db4', type: 'black', octave: 4, position: 7.5, group: 'group2' },
    { note: 'D4', name: 'D', display: 'D4', type: 'white', octave: 4, position: 8, group: 'group2' },
    { note: 'D#4', name: 'D#', display: 'D#4<br>Eb4', type: 'black', octave: 4, position: 8.5, group: 'group2' },
    { note: 'E4', name: 'E', display: 'E4', type: 'white', octave: 4, position: 9, group: 'group2' },
    { note: 'F4', name: 'F', display: 'F4', type: 'white', octave: 4, position: 10, group: 'group2' },
    { note: 'F#4', name: 'F#', display: 'F#4<br>Gb4', type: 'black', octave: 4, position: 10.5, group: 'group2' },
    { note: 'G4', name: 'G', display: 'G4', type: 'white', octave: 4, position: 11, group: 'group2' },
    { note: 'G#4', name: 'G#', display: 'G#4<br>Ab4', type: 'black', octave: 4, position: 11.5, group: 'group2' },
    { note: 'A4', name: 'A', display: 'A4', type: 'white', octave: 4, position: 12, group: 'group2' },
    { note: 'A#4', name: 'A#', display: 'A#4<br>Bb4', type: 'black', octave: 4, position: 12.5, group: 'group2' },
    { note: 'B4', name: 'B', display: 'B4', type: 'white', octave: 4, position: 13, group: 'group2' },
    { note: 'C5', name: 'C', display: 'C5', type: 'white', octave: 5, position: 14, group: 'group3' },
    { note: 'C#5', name: 'C#', display: 'C#5<br>Db5', type: 'black', octave: 5, position: 14.5, group: 'group3' },
    { note: 'D5', name: 'D', display: 'D5', type: 'white', octave: 5, position: 15, group: 'group3' },
    { note: 'D#5', name: 'D#', display: 'D#5<br>Eb5', type: 'black', octave: 5, position: 15.5, group: 'group3' },
    { note: 'E5', name: 'E', display: 'E5', type: 'white', octave: 5, position: 16, group: 'group3' },
    { note: 'F5', name: 'F', display: 'F5', type: 'white', octave: 5, position: 17, group: 'group3' },
    { note: 'F#5', name: 'F#', display: 'F#5<br>Gb5', type: 'black', octave: 5, position: 17.5, group: 'group3' },
    { note: 'G5', name: 'G', display: 'G5', type: 'white', octave: 5, position: 18, group: 'group3' },
    { note: 'G#5', name: 'G#', display: 'G#5<br>Ab5', type: 'black', octave: 5, position: 18.5, group: 'group3' },
    { note: 'A5', name: 'A', display: 'A5', type: 'white', octave: 5, position: 19, group: 'group3' },
    { note: 'A#5', name: 'A#', display: 'A#5<br>Bb5', type: 'black', octave: 5, position: 19.5, group: 'group3' },
    { note: 'B5', name: 'B', display: 'B5', type: 'white', octave: 5, position: 20, group: 'group3' },
    { note: 'C6', name: 'C', display: 'C6', type: 'white', octave: 6, position: 21, group: 'group4' }
];

// 等音映射表 - 用于判断两个音名是否表示同一个音高
const enharmonicMap = {
    'C#': 'Db', 'Db': 'C#',
    'D#': 'Eb', 'Eb': 'D#',
    'F#': 'Gb', 'Gb': 'F#',
    'G#': 'Ab', 'Ab': 'G#',
    'A#': 'Bb', 'Bb': 'A#'
};

// 检查两个音符是否为等音（同一音高的不同名称）
function areEnharmonic(note1, note2) {
    // 完全相同
    if (note1 === note2) return true;

    // 提取音名和八度
    const match1 = note1.match(/^([A-G][#b]?)(\d)$/);
    const match2 = note2.match(/^([A-G][#b]?)(\d)$/);

    if (!match1 || !match2) return false;

    const [, name1, octave1] = match1;
    const [, name2, octave2] = match2;

    // 八度不同，不是等音
    if (octave1 !== octave2) return false;

    // 检查是否为等音映射
    return enharmonicMap[name1] === name2 || enharmonicMap[name2] === name1;
}

// 扩展允许的音符集合，包括等音形式
function enrichAllowedNotes(notes) {
    const allowed = new Set();
    (notes || []).forEach(n => {
        allowed.add(n);
        const match = n.match(/^([A-G][#b]?)(\d)$/);
        if (match) {
            const [, noteName, octave] = match;
            const enharmonic = enharmonicMap[noteName];
            if (enharmonic) {
                allowed.add(enharmonic + octave);
            }
        }
    });
    return allowed;
}

// 音程类型配置
const intervalTypes = [
    { semitones: 0, name: '纯一度', abbr: 'P1' },
    { semitones: 1, name: '小二度', abbr: 'm2' },
    { semitones: 2, name: '大二度', abbr: 'M2' },
    { semitones: 3, name: '小三度', abbr: 'm3' },
    { semitones: 4, name: '大三度', abbr: 'M3' },
    { semitones: 5, name: '纯四度', abbr: 'P4' },
    { semitones: 6, name: '增四度', abbr: 'A4' },
    { semitones: 6, name: '减五度', abbr: 'd5' },
    { semitones: 7, name: '纯五度', abbr: 'P5' },
    { semitones: 8, name: '小六度', abbr: 'm6' },
    { semitones: 9, name: '大六度', abbr: 'M6' },
    { semitones: 10, name: '小七度', abbr: 'm7' },
    { semitones: 11, name: '大七度', abbr: 'M7' },
    { semitones: 12, name: '纯八度', abbr: 'P8' }
];

// 计算两个音符之间的半音数
function getIntervalSemitones(note1, note2) {
    const freq1 = getFrequency(note1);
    const freq2 = getFrequency(note2);

    // 确保 note1 是较低的音
    const lowerFreq = Math.min(freq1, freq2);
    const higherFreq = Math.max(freq1, freq2);

    // 计算半音数：12 * log2(频率比)
    const semitones = Math.round(12 * Math.log2(higherFreq / lowerFreq));
    return semitones;
}

// 根据半音数获取音程名称
function getIntervalName(semitones) {
    const interval = intervalTypes.find(iv => iv.semitones === semitones);
    return interval ? interval.name : '未知音程';
}

// 音程级别配置
const intervalLevelConfig = {
    1: {
        name: "1级: 常见二、三度",
        description: "大小二度、大小三度",
        intervals: [1, 2, 3, 4] // 小二度、大二度、小三度、大三度
    },
    2: {
        name: "2级: 加入四、五度",
        description: "二、三度 + 纯四度、增四度/减五度、纯五度",
        intervals: [1, 2, 3, 4, 5, 6, 7] // 增加纯四度、增四度/减五度、纯五度
    },
    3: {
        name: "3级: 全部单音程",
        description: "所有单音程（一度到八度）",
        intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] // 全部音程
    }
};

// 和弦数据模型 - 按照难度分级
const chordTypes = [
    { name: "大三", type: "major", difficulty: 1, intervals: [0, 4, 7], description: "大三度+小三度" },
    { name: "小三", type: "minor", difficulty: 1, intervals: [0, 3, 7], description: "小三度+大三度" },
    { name: "增三", type: "augmented", difficulty: 1, intervals: [0, 4, 8], description: "大三度+大三度" },
    { name: "减三", type: "diminished", difficulty: 1, intervals: [0, 3, 6], description: "小三度+小三度" },
    { name: "大七", type: "major7", difficulty: 3, intervals: [0, 4, 7, 11], description: "大三和弦+大七度（大大七）" },
    { name: "属七", type: "dominant7", difficulty: 2, intervals: [0, 4, 7, 10], description: "大三和弦+小七度（大小七）" },
    { name: "小大七", type: "minorMajor7", difficulty: 3, intervals: [0, 3, 7, 11], description: "小三和弦+大七度（小大七）" },
    { name: "小七", type: "minor7", difficulty: 2, intervals: [0, 3, 7, 10], description: "小三和弦+小七度（小小七）" },
    { name: "半减七", type: "halfDiminished7", difficulty: 2, intervals: [0, 3, 6, 10], description: "减三和弦+小七度（减小七）" },
    { name: "减七", type: "diminished7", difficulty: 2, intervals: [0, 3, 6, 9], description: "减三和弦+减七度（减减七）" },
    { name: "增七", type: "augmented7", difficulty: 3, intervals: [0, 4, 8, 11], description: "增三和弦+大七度（增大七）" },
    { name: "属七升五", type: "dominant7sharp5", difficulty: 7, intervals: [0, 4, 8, 10], description: "增三和弦+小七度" },
    { name: "属七降五", type: "dominant7flat5", difficulty: 7, intervals: [0, 4, 6, 10], description: "减五度+小七度" },
    { name: "大九", type: "major9", difficulty: 7, intervals: [0, 4, 7, 11, 14], description: "大七和弦+大九度" },
    { name: "小九", type: "minor9", difficulty: 7, intervals: [0, 3, 7, 10, 14], description: "小七和弦+大九度" },
    { name: "属九", type: "dominant9", difficulty: 7, intervals: [0, 4, 7, 10, 14], description: "属七和弦+大九度" },
    { name: "挂二", type: "sus2", difficulty: 7, intervals: [0, 2, 7], description: "大二度+纯五度" },
    { name: "挂四", type: "sus4", difficulty: 7, intervals: [0, 5, 7], description: "纯四度+纯五度" },
    { name: "属七挂四", type: "dominant7sus4", difficulty: 7, intervals: [0, 5, 7, 10], description: "挂四和弦+小七度" }
];

// 调式难度配置（用于单音/调式选择）
const scaleDifficultyConfig = {
    1: {
        name: "1级: 无升降调号调",
        description: "C自然/和声大调、a自然/和声小调",
        scales: {
            "C自然大调": ["C", "D", "E", "F", "G", "A", "B"],
            "C和声大调": ["C", "D", "E", "F", "G", "Ab", "B"],
            "a自然小调": ["A", "B", "C", "D", "E", "F", "G"],
            "a和声小调": ["A", "B", "C", "D", "E", "F", "G#"]
        },
        notes: ['G3', 'A3', 'B3', 'C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G#3', 'G#4']
    },
    2: {
        name: "2级: 一升调号调",
        description: "G自然/和声大调、e自然/和声小调",
        scales: {
            "G自然大调": ["G", "A", "B", "C", "D", "E", "F#"],
            "G和声大调": ["G", "A", "B", "C", "D", "Eb", "F#"],
            "e自然小调": ["E", "F#", "G", "A", "B", "C", "D"],
            "e和声小调": ["E", "F#", "G", "A", "B", "C", "D#"]
        },
        notes: ['G3', 'A3', 'B3', 'C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'F#3', 'F#4', 'D#4']
    },
    3: {
        name: "3级: 一降调号调",
        description: "F自然/和声大调、d自然/和声小调",
        scales: {
            "F自然大调": ["F", "G", "A", "Bb", "C", "D", "E"],
            "F和声大调": ["F", "G", "A", "Bb", "C", "Db", "E"],
            "d自然小调": ["D", "E", "F", "G", "A", "Bb", "C"],
            "d和声小调": ["D", "E", "F", "G", "A", "Bb", "C#"]
        },
        notes: ['G3', 'A3', 'A#3', 'A#4', 'C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'C5', 'D5', 'E5', 'F5', 'C#4', 'C#5']
    },
    4: {
        name: "4级: 二升调号调",
        description: "D自然/和声大调、b自然/和声小调",
        scales: {
            "D自然大调": ["D", "E", "F#", "G", "A", "B", "C#"],
            "D和声大调": ["D", "E", "F#", "G", "A", "Bb", "C#"],
            "b自然小调": ["B", "C#", "D", "E", "F#", "G", "A"],
            "b和声小调": ["B", "C#", "D", "E", "F#", "G", "A#"]
        },
        notes: ['B3', 'C#4', 'D4', 'E4', 'F#4', 'G4', 'A4', 'B4', 'C#5', 'D5', 'E5', 'A#3', 'A#4']
    },
    5: {
        name: "5级: 二降调号调",
        description: "Bb自然/和声大调、g自然/和声小调",
        scales: {
            "Bb自然大调": ["Bb", "C", "D", "Eb", "F", "G", "A"],
            "Bb和声大调": ["Bb", "C", "D", "Eb", "F", "Gb", "A"],
            "g自然小调": ["G", "A", "Bb", "C", "D", "Eb", "F"],
            "g和声小调": ["G", "A", "Bb", "C", "D", "Eb", "F#"]
        },
        notes: ['G3', 'A3', 'A#3', 'Bb3', 'Bb4', 'A#4', 'C4', 'C5', 'D4', 'D5', 'D#4', 'Eb4', 'Eb5', 'F4', 'F5', 'G4', 'A4', 'F#4', 'Gb4']
    },
    6: {
        name: "6级: 三升调号调",
        description: "A自然/和声大调、f#自然/和声小调",
        scales: {
            "A自然大调": ["A", "B", "C#", "D", "E", "F#", "G#"],
            "A和声大调": ["A", "B", "C#", "D", "E", "F", "G#"],
            "f#自然小调": ["F#", "G#", "A", "B", "C#", "D", "E"],
            "f#和声小调": ["F#", "G#", "A", "B", "C#", "D", "E#"]
        },
        notes: ['G#3', 'A3', 'B3', 'C#4', 'D4', 'E4', 'F#4', 'G#4', 'A4', 'B4', 'C#5', 'D5', 'E5', 'F5']
    },
    7: {
        name: "7级: 三降调号调",
        description: "Eb自然/和声大调、c自然/和声小调",
        scales: {
            "Eb自然大调": ["Eb", "F", "G", "Ab", "Bb", "C", "D"],
            "Eb和声大调": ["Eb", "F", "G", "Ab", "Bb", "Cb", "D"],
            "c自然小调": ["C", "D", "Eb", "F", "G", "Ab", "Bb"],
            "c和声小调": ["C", "D", "Eb", "F", "G", "Ab", "B"]
        },
        notes: ['G3', 'G#3', 'A#3', 'B3', 'C4', 'D4', 'D#4', 'F4', 'G4', 'G#4', 'A#4', 'C5', 'D5', 'D#5', 'F5', 'B4']
    },
    8: {
        name: "8级: 所有调式",
        description: "所有调式的音符",
        scales: {
            "所有调式": ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
        },
        notes: allNotes.map(note => note.note)
    }
};

// 根据级别生成调式内的音符（扩展到 C3-C6 全范围，含等音映射）
function buildScaleNotesForLevel(level) {
    const config = scaleDifficultyConfig[level];
    if (!config) return allNotes.map(n => n.note);
    // 收集所有调式的音名（含等音映射）
    const allowedNames = new Set();
    Object.values(config.scales).forEach(scale => {
        (scale || []).forEach(name => {
            allowedNames.add(name);
            const enh = enharmonicMap[name];
            if (enh) allowedNames.add(enh);
        });
    });
    // 从 allNotes 筛选调式内的音符（name 或 name 的等音在集合中）
    return allNotes.filter(n => {
        if (allowedNames.has(n.name)) return true;
        const enh = enharmonicMap[n.name];
        return enh ? allowedNames.has(enh) : false;
    }).map(n => n.note);
}

// 应用调式限制到旋律听辨的钢琴琴键（根据 selectedKey 激活调式内琴键）
function applyMelodyScaleRestrictions() {
    let scaleNotes;
    if (melodyAppState.selectedKey) {
        scaleNotes = buildScaleNotesForLevel(parseInt(melodyAppState.selectedKey, 10));
    } else {
        scaleNotes = allNotes.map(n => n.note); // 未选调式时全部激活
    }
    const allowed = enrichAllowedNotes(scaleNotes);
    const piano = document.getElementById('piano-melody');
    if (!piano) return;
    piano.querySelectorAll('.white-key, .black-key').forEach(key => {
        const note = key.dataset.note;
        if (!allowed.has(note)) {
            key.classList.add('disabled');
            key.dataset.disabled = 'true';
        } else {
            key.classList.remove('disabled');
            delete key.dataset.disabled;
        }
    });
}

// 难度配置
const difficultyConfig = {
    1: {
        name: "1级: 基础三和弦",
        description: "大三和弦、小三和弦、增三和弦、减三和弦",
        chords: chordTypes.filter(c => c.difficulty <= 1)
    },
    2: {
        name: "2级: 三和弦与常用七和弦",
        description: "加入大小七、小小七、减小七、减减七（混合出题）",
        chords: chordTypes.filter(c => c.difficulty <= 2)
    },
    3: {
        name: "3级: 其他七和弦",
        description: "加入大大七、小大七、增大七（不常用七和弦）",
        chords: chordTypes.filter(c => c.difficulty <= 3)
    },
};

// WebPiano 原生 Web Audio API 钢琴音色
const pianoMetrics = { spacing: null, offset: null, whiteWidth: null };

// MIDI 支持 - 直接移植自 Web Piano
let midiAccess = null;
let midiInputs = [];
const activeNotes = new Set(); // 跟踪当前按下的 MIDI 音符
let midiInitialized = false; // 防止重复初始化

// 全局触摸锁 - 防止移动端触摸事件触发后合成的mousedown事件导致双响
let lastPianoTouchTime = 0;
const PIANO_TOUCH_LOCK_MS = 300; // 触摸锁持续时间（毫秒）

// ============================================================
// 全局音量控制（主增益 + 限幅器）
// 所有播放节点统一接入主增益：调节一次，全 App 声音同步变化
// ============================================================
const APP_VOLUME_STORAGE_KEY = 'earTrainingMasterVolume';
const APP_VOLUME_DEFAULT = 1;   // 100% = 原有音量
const APP_VOLUME_MAX = 4;       // 400% = 最大放大三倍
const APP_VOLUME_MIN = 0;

function clampAppVolume(v) {
    const n = Number(v);
    if (!isFinite(n)) return APP_VOLUME_DEFAULT;
    return Math.max(APP_VOLUME_MIN, Math.min(APP_VOLUME_MAX, n));
}

function loadAppMasterVolume() {
    try {
        const raw = localStorage.getItem(APP_VOLUME_STORAGE_KEY);
        if (raw === null || raw === '') return APP_VOLUME_DEFAULT;
        return clampAppVolume(parseFloat(raw));
    } catch (e) {
        return APP_VOLUME_DEFAULT;
    }
}

function saveAppMasterVolume(v) {
    try { localStorage.setItem(APP_VOLUME_STORAGE_KEY, String(v)); } catch (e) { }
}

let appMasterVolume = loadAppMasterVolume();
const appAudioChains = new WeakMap();   // AudioContext -> { input, limiter }
const appAudioContexts = [];            // 已接入主音量的 AudioContext，用于实时更新增益

// 获取某个 AudioContext 的主音量输入节点；所有发声节点都应连接到这里，而不是直接连 destination
function getAppAudioOutput(ctx) {
    const target = ctx || window.audioContext;
    if (!target) return null;
    let chain = appAudioChains.get(target);
    if (!chain) {
        try {
            const input = target.createGain();
            input.gain.value = appMasterVolume;
            // 限幅器：仅在高音量（>100%）峰值接近 0dB 时介入，避免破音
            const limiter = target.createDynamicsCompressor();
            limiter.threshold.value = -1;
            limiter.knee.value = 0;
            limiter.ratio.value = 20;
            limiter.attack.value = 0.002;
            limiter.release.value = 0.1;
            input.connect(limiter);
            limiter.connect(target.destination);
            chain = { input: input, limiter: limiter };
        } catch (e) {
            return target.destination;
        }
        appAudioChains.set(target, chain);
        appAudioContexts.push(target);
    }
    return chain.input;
}
window.getAppAudioOutput = getAppAudioOutput;

// Tone.js 使用独立音频上下文，这里同步其主输出音量
function applyToneMasterVolume(v) {
    if (typeof Tone === 'undefined') return;
    try {
        const dest = Tone.Destination || (typeof Tone.getDestination === 'function' ? Tone.getDestination() : null);
        if (!dest) return;
        if (v <= 0.0001) {
            dest.mute = true;
        } else {
            dest.mute = false;
            const db = 20 * Math.log10(v);
            if (dest.volume) {
                if (typeof dest.volume.rampTo === 'function') dest.volume.rampTo(db, 0.02);
                else dest.volume.value = db;
            }
        }
    } catch (e) { /* Tone 未就绪时忽略 */ }
}

let appVolumeUI = null;

function updateAppVolumeUI() {
    if (!appVolumeUI) return;
    const pct = Math.round(appMasterVolume * 100);
    appVolumeUI.slider.value = String(pct);
    // 滑杆 0~400 映射到 0~100% 的已填充比例
    appVolumeUI.slider.style.setProperty('--vol', (pct / APP_VOLUME_MAX) + '%');
    appVolumeUI.slider.setAttribute('aria-valuetext', pct <= 0 ? '静音' : pct + '%');
    appVolumeUI.valueEl.textContent = pct <= 0 ? '静音' : pct + '%';
    const icon = appVolumeUI.icon;
    if (icon) {
        icon.className = 'fas ' + (pct <= 0 ? 'fa-volume-xmark' : (pct < 50 ? 'fa-volume-low' : 'fa-volume-high'));
    }
    appVolumeUI.fab.classList.toggle('muted', pct <= 0);
    appVolumeUI.fab.title = '全局音量：' + (pct <= 0 ? '静音' : pct + '%');
}

function toggleAppVolumePanel(force) {
    if (!appVolumeUI) return;
    const open = typeof force === 'boolean' ? force : appVolumeUI.panel.hidden;
    appVolumeUI.panel.hidden = !open;
    appVolumeUI.fab.classList.toggle('open', open);
    appVolumeUI.fab.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function setAppMasterVolume(v, opts) {
    const next = clampAppVolume(v);
    appMasterVolume = next;
    if (!opts || opts.persist !== false) saveAppMasterVolume(next);
    appAudioContexts.forEach(ctx => {
        const chain = appAudioChains.get(ctx);
        if (!chain) return;
        try {
            const now = ctx.currentTime;
            chain.input.gain.cancelScheduledValues(now);
            chain.input.gain.setTargetAtTime(next, now, 0.02);
        } catch (e) {
            try { chain.input.gain.value = next; } catch (e2) { }
        }
    });
    applyToneMasterVolume(next);
    updateAppVolumeUI();
}

function initMasterVolumeControl() {
    if (appVolumeUI && document.getElementById('app-volume-control')) {
        updateAppVolumeUI();
        return;
    }
    const existing = document.getElementById('app-volume-control');
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

    const wrap = document.createElement('div');
    wrap.id = 'app-volume-control';
    wrap.innerHTML = `
        <div class="app-volume-panel" id="app-volume-panel" hidden>
            <div class="app-volume-head">
                <span class="app-volume-title">🔊 全局音量</span>
                <span class="app-volume-value" id="app-volume-value">100%</span>
            </div>
            <input type="range" id="app-volume-slider" min="0" max="400" step="5" value="100" aria-label="全局音量调节">
            <div class="app-volume-scale"><span>静音</span><span>100%</span><span>200%</span><span>400%</span></div>
            <div class="app-volume-actions">
                <button type="button" id="app-volume-test" class="app-volume-btn">试听</button>
                <button type="button" id="app-volume-reset" class="app-volume-btn">重置 100%</button>
            </div>
            <div class="app-volume-note">调一次，整个 App 的播放声音一起变化（超过 100% 自动限幅防破音，最高 400%）</div>
        </div>
        <button type="button" id="app-volume-fab" class="app-volume-fab" aria-label="全局音量调节" aria-expanded="false" title="全局音量">
            <i class="fas fa-volume-high" aria-hidden="true"></i>
        </button>`;
    document.body.appendChild(wrap);

    const panel = wrap.querySelector('#app-volume-panel');
    const fab = wrap.querySelector('#app-volume-fab');
    const slider = wrap.querySelector('#app-volume-slider');
    const valueEl = wrap.querySelector('#app-volume-value');
    const icon = wrap.querySelector('#app-volume-fab i');

    fab.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleAppVolumePanel();
        try { ensureAudioReady(); } catch (e2) { }
    });

    slider.addEventListener('input', function () {
        const pct = parseInt(this.value, 10) || 0;
        setAppMasterVolume(pct / 100);
    });

    const testBtn = wrap.querySelector('#app-volume-test');
    testBtn.addEventListener('click', function () {
        Promise.resolve(ensureAudioReady()).then(function () {
            // 试听音走正常播放通道，听到的就是当前全局音量
            playNoteWithWebAudio('A4', 1.0, 0.8);
        }).catch(function (e) { console.warn('音量试听失败：', e); });
    });

    const resetBtn = wrap.querySelector('#app-volume-reset');
    resetBtn.addEventListener('click', function () {
        setAppMasterVolume(APP_VOLUME_DEFAULT);
    });

    document.addEventListener('click', function (e) {
        if (!appVolumeUI || appVolumeUI.panel.hidden) return;
        if (!appVolumeUI.wrap.contains(e.target)) toggleAppVolumePanel(false);
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && appVolumeUI && !appVolumeUI.panel.hidden) toggleAppVolumePanel(false);
    });

    appVolumeUI = { wrap: wrap, panel: panel, fab: fab, slider: slider, valueEl: valueEl, icon: icon };
    updateAppVolumeUI();
}

function ensureAudioReady() {
    if (!window.audioContext) {
        window.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    // 初始化全局主音量链路（所有播放声音都会经过它）
    getAppAudioOutput(window.audioContext);
    // 首次激活时后台加载真实钢琴采样（失败自动退回合成音色）
    loadPianoSamples();
    if (window.audioContext.state === 'suspended') {
        return window.audioContext.resume();
    }
    return Promise.resolve();
}

// ============================================================
// 真实钢琴采样（MusyngKite 开源采样，渐进增强 + 合成兜底）
// 采样位于 samples/piano/，黑键用降号命名（Db/Eb/Gb/Ab/Bb）
// ============================================================
const pianoSamples = {};             // 升号音名 -> AudioBuffer
let pianoSamplesLoading = false;
let pianoSamplesReady = false;
let pianoSamplesLoadPromise = null;
let pianoSamplesResolve = null;
const SAMPLE_BASE_PATH = 'samples/piano/';
const activeSampleSources = new Map(); // 持续按压中的采样 -> { source, gain }

// 将 app 内升号音名（如 C#4）转换为采样文件名（Db4）
function sampleFileNameFor(note) {
    const flatMap = { 'C#': 'Db', 'D#': 'Eb', 'F#': 'Gb', 'G#': 'Ab', 'A#': 'Bb' };
    const m = note.match(/^([A-G][#b]?)(\d)$/);
    if (!m) return null;
    let name = m[1];
    const oct = m[2];
    if (flatMap[name]) name = flatMap[name];
    return name + oct;
}

function loadPianoSamples() {
    if (pianoSamplesReady) return Promise.resolve(true);
    if (pianoSamplesLoading) return pianoSamplesLoadPromise || Promise.resolve(false);

    pianoSamplesLoading = true;
    pianoSamplesLoadPromise = new Promise(resolve => { pianoSamplesResolve = resolve; });

    const ctx = window.audioContext;
    if (!ctx || typeof fetch !== 'function') {
        finishSampleLoad([]);
        return pianoSamplesLoadPromise;
    }

    const notes = Array.isArray(allNotes) ? allNotes.map(n => n.note) : [];
    if (notes.length === 0) {
        finishSampleLoad([]);
        return pianoSamplesLoadPromise;
    }

    let pending = notes.length;
    notes.forEach(note => {
        const file = sampleFileNameFor(note);
        if (!file) {
            if (--pending === 0) finishSampleLoad(notes);
            return;
        }
        fetch(SAMPLE_BASE_PATH + file + '.mp3')
            .then(res => {
                if (!res.ok) throw new Error('missing ' + file);
                return res.arrayBuffer();
            })
            .then(buf => ctx.decodeAudioData(buf))
            .then(audioBuf => { pianoSamples[note] = audioBuf; })
            .catch(() => { /* 单个采样失败静默忽略，该音走合成兜底 */ })
            .finally(() => {
                if (--pending === 0) finishSampleLoad(notes);
            });
    });
    return pianoSamplesLoadPromise;
}

function finishSampleLoad(notes) {
    pianoSamplesLoading = false;
    pianoSamplesReady = Object.keys(pianoSamples).length > 0;
    if (pianoSamplesResolve) {
        pianoSamplesResolve(pianoSamplesReady);
        pianoSamplesResolve = null;
    }
    console.log(`🎹 钢琴采样就绪：${Object.keys(pianoSamples).length}/${notes.length}（缺失部分自动用合成音色）`);
}

// 等待采样加载（用于综合考试等需要“一开口就是采样钢琴”的场景）
function waitForPianoSamples(timeoutMs) {
    if (pianoSamplesReady) return Promise.resolve(true);
    const p = loadPianoSamples();
    const timeout = new Promise(resolve => setTimeout(() => resolve(false), timeoutMs || 2500));
    return Promise.race([p || Promise.resolve(false), timeout]);
}

function playSampleNote(note, duration, volume) {
    const ctx = window.audioContext;
    const buf = pianoSamples[note];
    if (!ctx || !buf) return false;

    const src = ctx.createBufferSource();
    const gain = ctx.createGain();
    src.buffer = buf;

    const now = ctx.currentTime;
    const end = now + duration;
    const peak = Math.min(1, (volume || 1) * 0.9);

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.005);
    // 采样自带自然衰减，仅在结尾做防爆音淡出
    gain.gain.setValueAtTime(peak, Math.max(now + 0.005, end - 0.15));
    gain.gain.exponentialRampToValueAtTime(0.001, end);

    src.connect(gain);
    gain.connect(getAppAudioOutput(ctx));
    src.start(now);
    src.stop(end + 0.05);

    // 与合成路径一致：纳入旋律音频追踪，便于立即停止
    melodyAppState.activeAudioNodes.push(src);
    src.onended = () => {
        const i = melodyAppState.activeAudioNodes.indexOf(src);
        if (i >= 0) melodyAppState.activeAudioNodes.splice(i, 1);
    };

    return true;
}

function startSampleNote(note, volume) {
    const ctx = window.audioContext;
    const buf = pianoSamples[note];
    if (!ctx || !buf) return false;

    if (activeSampleSources.has(note)) stopSampleNote(note);

    const src = ctx.createBufferSource();
    const gain = ctx.createGain();
    src.buffer = buf;

    const now = ctx.currentTime;
    const peak = Math.min(1, (volume || 1) * 0.9);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.005);

    src.connect(gain);
    gain.connect(getAppAudioOutput(ctx));
    src.start(now);

    activeSampleSources.set(note, { source: src, gain });
    return true;
}

function stopSampleNote(note) {
    if (!activeSampleSources.has(note)) return;
    const ctx = window.audioContext;
    const now = ctx.currentTime;
    const { source, gain } = activeSampleSources.get(note);

    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(0, now + 0.1);
    try { source.stop(now + 0.12); } catch (e) { /* 已停止 */ }

    setTimeout(() => {
        try { source.disconnect(); } catch (e) {}
        try { gain.disconnect(); } catch (e) {}
    }, 200);

    activeSampleSources.delete(note);
}

function setupAudioUnlock() {
    // 创建音频激活提示
    const audioHint = document.createElement('div');
    audioHint.id = 'audio-unlock-hint';
    audioHint.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.9);
        color: white;
        padding: 20px 30px;
        border-radius: 15px;
        font-size: 16px;
        text-align: center;
        z-index: 10000;
        display: none;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
        pointer-events: auto; /* 确保点击事件能被捕获 */
    `;
    audioHint.innerHTML = '🔊 点击屏幕任意位置激活音频';
    document.body.appendChild(audioHint);

    let audioUnlocked = false;
    let showHintTimer = null;

    const unlock = async (e) => {
        if (audioUnlocked) return;
        audioUnlocked = true;

        // 关键修复：立即取消待显示的提示框定时器
        if (showHintTimer) {
            clearTimeout(showHintTimer);
            showHintTimer = null;
        }

        console.log('🔓 尝试激活音频...');

        try {
            // 1. 激活原生 AudioContext
            await ensureAudioReady();
            console.log('✅ AudioContext 已激活:', window.audioContext.state);

            // 2. 激活 Tone.js（关键！移动端必须）
            if (typeof Tone !== 'undefined') {
                await Tone.start();
                console.log('✅ Tone.js 已激活');

                // 3. 立即播放一个测试音（确保音频链路通畅）
                const testSynth = new Tone.Synth().toDestination();
                testSynth.volume.value = -20; // 降低音量
                testSynth.triggerAttackRelease("C4", "32n");
                console.log('🎵 测试音已播放');
            }

            // 隐藏提示 - 使用安全方式
            if (audioHint && audioHint.parentNode) {
                audioHint.style.opacity = '0';
                audioHint.style.transition = 'opacity 0.3s';
                setTimeout(() => {
                    if (audioHint.parentNode) {
                        audioHint.parentNode.removeChild(audioHint);
                    }
                }, 300);
            }

            console.log('✅ 音频系统完全激活！');

        } catch (err) {
            console.error('❌ 音频激活失败:', err);
            audioUnlocked = false; // 允许重试

            // 显示错误提示
            if (audioHint && audioHint.parentNode) {
                audioHint.innerHTML = '❌ 激活失败，请再点击一次';
                audioHint.style.background = 'rgba(255, 0, 0, 0.9)';
            }
        } finally {
            // 移除事件监听器
            document.removeEventListener('pointerdown', unlock);
            document.removeEventListener('touchstart', unlock);
            document.removeEventListener('keydown', unlock);
        }
    };

    // 检测是否为移动设备
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    // 移动设备立即显示提示，桌面设备只在需要时显示
    if (isMobile || (window.audioContext && window.audioContext.state === 'suspended')) {
        showHintTimer = setTimeout(() => {
            // 关键修复：检查是否已激活，避免提示框在激活后才显示
            if (!audioUnlocked && audioHint.parentNode) {
                audioHint.style.display = 'block';
            }
        }, 500);
    }

    // 监听多种交互事件（移动端优先 touchstart）
    document.addEventListener('touchstart', unlock, { once: true, passive: false });
    document.addEventListener('pointerdown', unlock, { once: true });
    document.addEventListener('mousedown', unlock, { once: true });
    document.addEventListener('keydown', unlock, { once: true });
}

// ==================== MIDI 支持功能 ====================

// MIDI 音符编号到音符名称的映射
function midiNoteToNoteName(midiNote) {
    const noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const octave = Math.floor(midiNote / 12) - 1;
    const noteIndex = midiNote % 12;
    return noteNames[noteIndex] + octave;
}

// 更新 MIDI 状态显示
function updateMidiStatus(isConnected, deviceName = '') {
    // 更新所有页面的 MIDI 状态
    const pages = ['chord', 'single', 'interval'];
    pages.forEach(page => {
        const statusText = document.getElementById(`midi-status-text-${page}`);
        if (statusText) {
            if (isConnected) {
                statusText.textContent = `已连接 (${deviceName})`;
                statusText.style.color = '#4CAF50';
                // 隐藏连接按钮
                const connectBtn = document.getElementById(`connect-midi-btn-${page}`);
                if (connectBtn) connectBtn.style.display = 'none';
            } else if (deviceName === '等待连接') {
                statusText.textContent = '点击页面任意位置或点击下方按钮以连接 MIDI 设备';
                statusText.style.color = '#FFA500';
            } else {
                statusText.textContent = '未连接';
                statusText.style.color = '#999';
            }
        }
    });
}

// 处理 MIDI 消息
function handleMIDIMessage(event) {
    const [command, note, velocity] = event.data;

    // Note On (144) 或 Note Off (128)
    if (command === 144 && velocity > 0) {
        // ✅ 确保 AudioContext 已激活（每次 MIDI 输入都检查）
        ensureAudioReady();

        // 音符按下
        const noteName = midiNoteToNoteName(note);
        const noteObj = allNotes.find(n => n.note === noteName);

        if (noteObj) {
            activeNotes.add(note);

            // ✅ 根据当前页面调用相应的处理函数（使用正确的选择器 .page.active）
            const currentPage = document.querySelector('.page.active');
            if (currentPage) {
                const pageId = currentPage.id;
                if (pageId === 'single-page') {
                    handlePianoNoteOnSingle(noteObj);
                } else if (pageId === 'interval-page') {
                    handlePianoNoteOnInterval(noteObj);
                } else {
                    // 默认使用和弦处理
                    handlePianoNoteOnChord(noteObj);
                }
            } else {
                handlePianoNoteOnChord(noteObj);
            }
        }
    } else if (command === 128 || (command === 144 && velocity === 0)) {
        // 音符释放
        const noteName = midiNoteToNoteName(note);
        activeNotes.delete(note);

        // 停止声音
        stopNoteWithWebAudio(noteName);

        // 移除高亮
        removeHighlightKey(noteName);
    }
}

// 初始化 MIDI 访问
// 初始化 MIDI 访问 - 移植自 Web Piano
async function initMIDI() {
    if (midiInitialized) {
        console.log('MIDI 已经初始化过了');
        return;
    }

    console.log(' 开始初始化 MIDI...');

    // 先激活 AudioContext（用户交互触发）
    await ensureAudioReady();
    console.log('✅ AudioContext 已激活');

    // 检查浏览器支持
    if (!navigator.requestMIDIAccess) {
        console.warn('⚠️ 浏览器不支持 Web MIDI API');
        updateMidiStatus(false);
        return;
    }

    try {
        console.log('📡 请求 MIDI 访问权限...');
        midiAccess = await navigator.requestMIDIAccess({ sysex: false });
        midiInitialized = true;

        console.log('✅ MIDI 访问已授予');

        // 监听 MIDI 设备连接/断开
        midiAccess.onstatechange = (event) => {
            console.log('🔄 MIDI 设备状态变化:', event.port.name, event.port.state);
            refreshMIDIInputs();
        };

        // 遍历所有 MIDI 输入设备并连接
        for (let input of midiAccess.inputs.values()) {
            connectMidiInput(input);
        }

        refreshMIDIInputs();

        console.log('✅ MIDI 初始化成功，可用设备:', Array.from(midiAccess.inputs.keys()));
    } catch (error) {
        console.warn('⚠️ MIDI 初始化失败（若无MIDI设备可忽略）:', error.message);
        updateMidiStatus(false);
    }
}

// 连接单个 MIDI 输入设备 - 移植自 Web Piano
function connectMidiInput(input) {
    input.onmidimessage = (message) => {
        handleMIDIMessage(message);
    };
    console.log('✅ 已连接 MIDI 设备:', input.name);
}

// 刷新 MIDI 输入设备列表
function refreshMIDIInputs() {
    if (!midiAccess) return;

    // 清除旧的监听器
    midiInputs.forEach(input => {
        input.onmidimessage = null;
    });
    midiInputs = [];

    let connectedDevice = '';

    // 遍历所有输入端口
    for (let input of midiAccess.inputs.values()) {
        if (input.state === 'connected') {
            console.log('MIDI 输入设备:', input.name, input.manufacturer);
            connectedDevice = input.name;

            // 设置消息处理器
            input.onmidimessage = handleMIDIMessage;
            midiInputs.push(input);
        }
    }

    if (midiInputs.length > 0) {
        updateMidiStatus(true, connectedDevice);
        console.log(`已连接 ${midiInputs.length} 个 MIDI 设备`);
    } else {
        updateMidiStatus(false);
    }
}

// 初始化 MIDI 连接按钮 - 简化版
function initMidiConnectButtons() {
    console.log('🔘 初始化 MIDI 连接按钮...');
    const pages = ['chord', 'single', 'interval'];

    pages.forEach(page => {
        const btn = document.getElementById(`connect-midi-btn-${page}`);

        if (!btn) {
            console.warn(`⚠️ 未找到 ${page} 页面的 MIDI 连接按钮`);
            return;
        }

        console.log(`✅ 找到 ${page} 页面的 MIDI 连接按钮`);

        btn.addEventListener('click', async (e) => {
            e.stopPropagation();
            console.log(`🖱️ 用户点击 ${page} 页面的 MIDI 连接按钮`);

            // 直接调用 initMIDI，它内部会检查是否已经初始化
            await initMIDI();
        });
    });

    console.log('✅ MIDI 连接按钮初始化完成');
}

function getFrequency(note) {
    const noteMap = {
        'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'D#': 3, 'Eb': 3,
        'E': 4, 'F': 5, 'F#': 6, 'Gb': 6, 'G': 7, 'G#': 8, 'Ab': 8,
        'A': 9, 'A#': 10, 'Bb': 10, 'B': 11
    };
    const match = note.match(/^([A-G][#b]?)(\d)$/);
    if (!match) return 440;
    const noteName = match[1];
    const octave = parseInt(match[2]);
    const semitone = noteMap[noteName];
    if (semitone === undefined) return 440;
    const midiNote = (octave + 1) * 12 + semitone;
    return 440 * Math.pow(2, (midiNote - 69) / 12);
}

// 活跃的音符追踪（用于控制声音持续时间）
const activeOscillators = new Map(); // note -> { oscillators, gains, masterGain }

// 钢琴音色合成（更接近真实钢琴）
function playNoteWithWebAudio(note, duration = 2.5, volume = 1.0) {
    // 优先使用真实钢琴采样（加载失败自动走下方合成兜底）
    if (pianoSamplesReady && playSampleNote(note, duration, volume)) return;

    const ctx = window.audioContext;
    const now = ctx.currentTime;
    const freq = getFrequency(note);

    // 创建主增益节点 - 提高基础音量
    const masterGain = ctx.createGain();
    masterGain.gain.value = volume * 0.7; // 从 0.5 提高到 0.7

    // 添加低通滤波器 - 高截止频率保留明亮高频
    const lowpassFilter = ctx.createBiquadFilter();
    lowpassFilter.type = 'lowpass';
    lowpassFilter.frequency.value = 16000;
    lowpassFilter.Q.value = 0.5;

    lowpassFilter.connect(masterGain);
    masterGain.connect(getAppAudioOutput(ctx));

    const oscillators = [];
    const gains = [];

    // 基频 + 少量泛音（正弦波叠加，基频主导，更接近真实钢琴）
    const harmonics = [
        { ratio: 1, amp: 1.0, type: 'sine', sustain: 0.35, end: 0.95 },  // 基频（纯正弦，主导）
        { ratio: 2, amp: 0.30, type: 'sine', sustain: 0.18, end: 0.65 }, // 2次泛音
        { ratio: 3, amp: 0.18, type: 'sine', sustain: 0.12, end: 0.45 }, // 3次泛音
        { ratio: 4, amp: 0.12, type: 'sine', sustain: 0.08, end: 0.30 }, // 4次泛音
        { ratio: 5, amp: 0.07, type: 'sine', sustain: 0.05, end: 0.20 }, // 5次泛音
        { ratio: 6, amp: 0.04, type: 'sine', sustain: 0.03, end: 0.14 }, // 6次泛音
    ];

    harmonics.forEach((h, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = h.type;
        osc.frequency.value = freq * h.ratio;

        // 每个泛音独立包络：高频泛音起音更快、衰减更快、结束更早，模拟真实钢琴
        const attackTime = Math.max(0.0015, 0.004 - idx * 0.0006);
        const decayTime = Math.max(0.05, 0.3 - idx * 0.05);
        const noteEnd = now + duration * h.end;

        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(h.amp, now + attackTime);
        gain.gain.exponentialRampToValueAtTime(Math.max(h.amp * h.sustain, 0.001), now + attackTime + decayTime);
        gain.gain.exponentialRampToValueAtTime(0.001, noteEnd);

        osc.connect(gain);
        gain.connect(lowpassFilter);

        osc.start(now);
        osc.stop(noteEnd + 0.05);

        oscillators.push(osc);
        gains.push(gain);
    });

    // 添加击弦噪声（模拟琴槌击弦的机械声）- 短促克制
    const noiseDuration = 0.04;
    const bufferSize = ctx.sampleRate * noiseDuration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    const noiseGain = ctx.createGain();
    const noiseFilter = ctx.createBiquadFilter();

    noise.buffer = buffer;
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = freq * 3;
    noiseFilter.Q.value = 1.5;
    noiseGain.gain.setValueAtTime(0.14, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + noiseDuration);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain);
    noise.start(now);
    noise.stop(now + noiseDuration);

    // 追踪活跃音频节点，用于立即停止
    const allOsc = [...oscillators, noise];
    allOsc.forEach(osc => {
        melodyAppState.activeAudioNodes.push(osc);
        osc.onended = () => {
            const idx = melodyAppState.activeAudioNodes.indexOf(osc);
            if (idx >= 0) melodyAppState.activeAudioNodes.splice(idx, 1);
        };
    });
}

// 立即停止所有旋律播放的音频
function stopMelodyAudio() {
    melodyAppState.stopRequested = true;
    melodyAppState.isPlaying = false;
    // 立即停止所有活跃的音频节点
    melodyAppState.activeAudioNodes.forEach(osc => {
        try { osc.stop(0); } catch (e) { /* already stopped */ }
        try { osc.disconnect(); } catch (e) { /* ignore */ }
    });
    melodyAppState.activeAudioNodes = [];
}

// 启动一个可控制的音符（用于 MIDI 和鼠标持续按压）
function startNoteWithWebAudio(note, volume = 1.0) {
    // 优先使用真实钢琴采样（加载失败自动走下方合成兜底）
    if (pianoSamplesReady && startSampleNote(note, volume)) return;

    const ctx = window.audioContext;
    const now = ctx.currentTime;
    const freq = getFrequency(note);

    // 如果已经在播放，先停止
    if (activeOscillators.has(note)) {
        stopNoteWithWebAudio(note);
    }

    // 创建主增益节点
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, now);
    masterGain.gain.linearRampToValueAtTime(volume * 0.6, now + 0.005);

    // 添加低通滤波器 - 高截止频率保留明亮高频
    const lowpassFilter = ctx.createBiquadFilter();
    lowpassFilter.type = 'lowpass';
    lowpassFilter.frequency.value = 16000;
    lowpassFilter.Q.value = 0.5;

    lowpassFilter.connect(masterGain);
    masterGain.connect(getAppAudioOutput(ctx));

    const oscillators = [];
    const gains = [];

    // 钢琴谐波结构（正弦波叠加，基频主导）
    const harmonics = [
        { ratio: 1, amp: 1.0, type: 'sine', sustain: 0.35 },
        { ratio: 2, amp: 0.30, type: 'sine', sustain: 0.18 },
        { ratio: 3, amp: 0.18, type: 'sine', sustain: 0.12 },
        { ratio: 4, amp: 0.12, type: 'sine', sustain: 0.08 },
        { ratio: 5, amp: 0.07, type: 'sine', sustain: 0.05 },
        { ratio: 6, amp: 0.04, type: 'sine', sustain: 0.03 },
    ];

    harmonics.forEach((h, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = h.type;
        osc.frequency.value = freq * h.ratio;

        // 每个泛音独立包络：高频泛音起音更快、衰减更快、延音更低，模拟真实钢琴
        const attackTime = Math.max(0.0015, 0.004 - idx * 0.0006);
        const decayTime = Math.max(0.05, 0.3 - idx * 0.05);

        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(h.amp, now + attackTime);
        gain.gain.exponentialRampToValueAtTime(Math.max(h.amp * h.sustain, 0.001), now + attackTime + decayTime);

        osc.connect(gain);
        gain.connect(lowpassFilter);

        osc.start(now);

        oscillators.push(osc);
        gains.push(gain);
    });

    // 添加击弦噪声
    const noiseDuration = 0.04;
    const bufferSize = ctx.sampleRate * noiseDuration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    const noiseGain = ctx.createGain();
    const noiseFilter = ctx.createBiquadFilter();

    noise.buffer = buffer;
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = freq * 3;
    noiseFilter.Q.value = 1.5;
    noiseGain.gain.setValueAtTime(0.14, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + noiseDuration);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain);
    noise.start(now);
    noise.stop(now + noiseDuration);

    // 保存引用以便后续停止
    activeOscillators.set(note, {
        oscillators: oscillators,
        gains: [...gains, masterGain, lowpassFilter],
        masterGain: masterGain
    });
}

// 停止一个音符
function stopNoteWithWebAudio(note) {
    // 若当前是采样播放，则先停止采样
    if (activeSampleSources.has(note)) {
        stopSampleNote(note);
        return;
    }
    if (!activeOscillators.has(note)) return;

    const ctx = window.audioContext;
    const now = ctx.currentTime;
    const { oscillators, gains, masterGain } = activeOscillators.get(note);

    // 平滑淡出
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(masterGain.gain.value, now);
    masterGain.gain.linearRampToValueAtTime(0, now + 0.1);

    // 停止所有振荡器
    oscillators.forEach(osc => {
        try {
            osc.stop(now + 0.1);
        } catch (e) {
            // 忽略已经停止的振荡器
        }
    });

    // 清理
    setTimeout(() => {
        oscillators.forEach(osc => osc.disconnect());
        gains.forEach(gain => gain.disconnect());
        masterGain.disconnect();
    }, 150);

    activeOscillators.delete(note);
}

/* ---------------- 全局浮动练习工具（各题型测试模式） ---------------- */
// 测试模式下六种题型都显示：A4（单音/音程/和弦/旋律）+ 节拍器（全部题型）；练习模式保持原样
const practiceToolsState = {
    module: null,
    metronomeOn: false,
    bpm: 65,
    timer: null
};
let practiceToolsLastKey = '';

// 各模块默认练习速度（BPM）：单音 / 音程 / 和弦 65，节奏 / 旋律 45
const PRACTICE_BPM_DEFAULTS = { single: 65, interval: 65, chord: 65, rhythm: 45, melody: 45 };
const PRACTICE_BPM_MIN = 40;
const PRACTICE_BPM_MAX = 208;

function practiceModuleState(mod) {
    return {
        single: singleAppState,
        interval: intervalAppState,
        chord: chordAppState,
        rhythm: rhythmAppState,
        melody: melodyAppState
    }[mod] || null;
}

function defaultPracticeBpm(mod) { return PRACTICE_BPM_DEFAULTS[mod] || PRACTICE_BPM_DEFAULTS.single; }

function clampPracticeBpm(v, mod) {
    const n = Math.round(Number(v));
    if (!isFinite(n) || n <= 0) return defaultPracticeBpm(mod);
    return Math.max(PRACTICE_BPM_MIN, Math.min(PRACTICE_BPM_MAX, n));
}

function getModuleBpm(mod) {
    const st = practiceModuleState(mod);
    const b = st ? Number(st.bpm) : NaN;
    return (isFinite(b) && b > 0) ? clampPracticeBpm(b, mod) : defaultPracticeBpm(mod);
}

function setModuleBpm(mod, bpm) {
    const v = clampPracticeBpm(bpm, mod);
    const st = practiceModuleState(mod);
    if (st) st.bpm = v;
    // 旋律页自带的节拍器复用 rhythmAppState，保持同步
    if (mod === 'melody' && typeof rhythmAppState !== 'undefined') rhythmAppState.bpm = v;
    syncModuleBpmUI(mod, v);
    return v;
}

// 模块自带的 BPM 滑块 / 显示与浮动节拍器保持一致
function syncModuleBpmUI(mod, bpm) {
    const v = clampPracticeBpm(bpm, mod);
    if (mod === 'rhythm' || mod === 'melody') {
        const slider = document.getElementById(mod + '-bpm');
        if (slider) slider.value = v;
        const disp = document.getElementById('bpm-display-' + mod);
        if (disp) disp.textContent = v;
    }
    if (mod === 'melody') {
        const lbl = document.querySelector('label[for="melody-bpm"]');
        if (lbl) lbl.textContent = `节拍器 (${v})`;
    }
}

// 一拍的秒数：所有题型的播放时长都按各自 BPM 换算
function practiceBeatSeconds(mod) { return 60 / getModuleBpm(mod); }

// 模块自带的 BPM 滑块改变时，同步浮动节拍器显示
function syncPracticeToolsBpm(mod, bpm) {
    if (practiceToolsState.module !== mod) return;
    practiceToolsState.bpm = clampPracticeBpm(bpm, mod);
    ptUpdateMetronomeUI();
}

function ensurePracticeToolsEl() {
    let el = document.getElementById('practice-tools-fab');
    if (!el) {
        el = document.createElement('div');
        el.id = 'practice-tools-fab';
        el.className = 'hw-toolbar';
        el.setAttribute('aria-label', '练习工具');
        document.body.appendChild(el);
    }
    return el;
}

function practiceToolsKey() {
    const page = (document.querySelector('.page.active') || {}).id || '';
    const map = { 'single-page': 'single', 'interval-page': 'interval', 'chord-page': 'chord', 'rhythm-page': 'rhythm', 'melody-page': 'melody' };
    const mod = map[page] || null;
    if (!mod) return 'none';
    const st = { single: singleAppState, interval: intervalAppState, chord: chordAppState, rhythm: rhythmAppState, melody: melodyAppState }[mod];
    return mod + ':' + (st && st.currentMode);
}

function ptPlayClick() {
    const ctx = window.audioContext;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'square';
    osc.frequency.value = 1200;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.2, now + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(g);
    g.connect(getAppAudioOutput(ctx));
    osc.start(now);
    osc.stop(now + 0.06);
}

function ptStartMetronome() {
    if (practiceToolsState.metronomeOn) return;
    try { ensureAudioReady(); } catch (e) { }
    practiceToolsState.metronomeOn = true;
    const bpm = clampPracticeBpm(practiceToolsState.bpm || getModuleBpm(practiceToolsState.module), practiceToolsState.module);
    practiceToolsState.timer = setInterval(ptPlayClick, 60000 / bpm);
    ptPlayClick();
    ptUpdateMetronomeUI();
}

function ptStopMetronome(update) {
    if (practiceToolsState.timer) { clearInterval(practiceToolsState.timer); practiceToolsState.timer = null; }
    practiceToolsState.metronomeOn = false;
    if (update !== false) ptUpdateMetronomeUI();
}

function ptToggleMetronome() {
    if (practiceToolsState.metronomeOn) ptStopMetronome();
    else ptStartMetronome();
}

function ptChangeBpm(delta) {
    const mod = practiceToolsState.module;
    const base = clampPracticeBpm(practiceToolsState.bpm || getModuleBpm(mod), mod);
    const next = clampPracticeBpm(base + delta, mod);
    practiceToolsState.bpm = next;
    // 写回模块状态，模块自身的播放/节拍器也会跟着用这个速度
    if (mod) setModuleBpm(mod, next);
    if (practiceToolsState.metronomeOn) { ptStopMetronome(false); ptStartMetronome(); }
    ptUpdateMetronomeUI();
}

function ptPlayA4() {
    try {
        ensureAudioReady();
        playNoteWithWebAudio('A4', 1.2, 0.7);
        const btn = document.getElementById('pt-a4-btn');
        if (btn) { btn.classList.add('playing'); setTimeout(() => btn.classList.remove('playing'), 1100); }
    } catch (e) { }
}

function ptUpdateMetronomeUI() {
    const btn = document.getElementById('pt-met-btn');
    if (btn) {
        btn.classList.toggle('active', !!practiceToolsState.metronomeOn);
        btn.textContent = practiceToolsState.metronomeOn ? '⏹ 节拍器' : '▶ 节拍器';
    }
    const bpmEl = document.getElementById('pt-bpm');
    if (bpmEl) bpmEl.textContent = String(Math.round(practiceToolsState.bpm || getModuleBpm(practiceToolsState.module)));
}

function renderPracticeTools() {
    const key = practiceToolsKey();
    if (key === practiceToolsLastKey) { ptUpdateMetronomeUI(); return; }
    practiceToolsLastKey = key;

    const el = ensurePracticeToolsEl();
    const page = (document.querySelector('.page.active') || {}).id || '';
    const map = { 'single-page': 'single', 'interval-page': 'interval', 'chord-page': 'chord', 'rhythm-page': 'rhythm', 'melody-page': 'melody' };
    const mod = map[page] || null;
    const st = mod ? { single: singleAppState, interval: intervalAppState, chord: chordAppState, rhythm: rhythmAppState, melody: melodyAppState }[mod] : null;
    const inTest = !!(st && st.currentMode === 'test');
    if (!inTest) {
        ptStopMetronome(false);
        practiceToolsState.module = null;
        el.innerHTML = '';
        return;
    }

    if (practiceToolsState.module !== mod) {
        ptStopMetronome(false);
        practiceToolsState.module = mod;
        // 该模块的速度：单音/音程/和弦 65，节奏/旋律 45；同一模块内保留学生上次的调节
        setModuleBpm(mod, getModuleBpm(mod));
        practiceToolsState.bpm = getModuleBpm(mod);
    }

    const showA4 = mod === 'single' || mod === 'interval' || mod === 'chord' || mod === 'melody';
    // 六种题型都给节拍器（默认速度见 PRACTICE_BPM_DEFAULTS，学生可自行调节）
    const showMet = true;
    let html = '<div class="hw-practice-tools">';
    if (showA4) html += '<button id="pt-a4-btn" class="hw-tool-btn hw-a4-btn" title="标准音 A4（440Hz，不计入播放次数）">A4</button>';
    if (showMet) {
        html += '<div class="hw-metronome-box">'
            + '<button id="pt-met-btn" class="hw-tool-btn hw-metronome-btn" title="节拍器（速度可调，题目播放跟随该速度）">▶ 节拍器</button>'
            + '<span class="hw-metro-bpm-wrap"><button class="hw-bpm-btn" data-pt-bpm="-5" title="减慢 5 BPM">−</button>'
            + '<span class="hw-metro-bpm" id="pt-bpm">' + Math.round(practiceToolsState.bpm) + '</span>'
            + '<button class="hw-bpm-btn" data-pt-bpm="5" title="加快 5 BPM">+</button></span>'
            + '<span class="hw-metro-unit">BPM</span>'
            + '<span class="hw-metro-ts" id="pt-ts">等分</span>'
            + '</div>';
    }
    html += '</div>';
    el.innerHTML = html;

    const a4 = document.getElementById('pt-a4-btn');
    if (a4) a4.onclick = ptPlayA4;
    const met = document.getElementById('pt-met-btn');
    if (met) met.onclick = ptToggleMetronome;
    el.querySelectorAll('[data-pt-bpm]').forEach(b => {
        b.onclick = function () { ptChangeBpm(parseInt(this.getAttribute('data-pt-bpm'), 10) || 0); };
    });
    ptUpdateMetronomeUI();
}

setInterval(renderPracticeTools, 400);

// 页面管理
const pageManager = {
    currentPage: 'home',
    switchToPage(pageId) {
        // 确保只有一个页面是active的
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
            this.currentPage = pageId;
            document.title = this.getPageTitle(pageId);

            console.log('切换到页面:', pageId);
            console.log('当前active页面:', document.querySelector('.page.active')?.id);
        }
        if (pageId === 'chord-page') { setChordInteractiveVisibility(true); this.initializeChordPage(); initChordPage(); }
        else if (pageId === 'melody-page') { setMelodyInteractiveVisibility(true); initMelodyPage(); }
        else if (pageId === 'interval-page') { setIntervalInteractiveVisibility(true); this.initializeIntervalPage(); initIntervalPage(); }
        else if (pageId === 'single-page') { setSingleInteractiveVisibility(true); this.initializeSinglePage(); initSinglePage(); }
        else if (pageId === 'rhythm-page') { setRhythmInteractiveVisibility(true); initRhythmPage(); }
        else if (pageId === 'chord-test-end-page') {
            setChordInteractiveVisibility(false);
            initEndPage();
        }
        else if (pageId === 'interval-test-end-page') setIntervalInteractiveVisibility(false);
        else if (pageId === 'single-test-end-page') {
            setSingleInteractiveVisibility(false);
            initSingleEndPage();
        }
        else if (pageId === 'rhythm-test-end-page') setRhythmInteractiveVisibility(false);
        else if (pageId === 'comprehensive-exam-page') initExamPage();
        renderPracticeTools();
    },
    getPageTitle(pageId) {
        const titles = {
            'home-page': '音乐听觉智能训练系统',
            'chord-page': '和弦听辨 - 音乐听觉智能训练系统',
            'chord-test-end-page': '和弦听辨结果 - 音乐听觉智能训练系统',
            'single-page': '单音听辨 - 音乐听觉智能训练系统',
            'single-test-end-page': '单音听辨结果 - 音乐听觉智能训练系统',
            'rhythm-page': '节奏听辨 - 音乐听觉智能训练系统',
            'rhythm-test-end-page': '节奏听辨结果 - 音乐听觉智能训练系统',
            'melody-page': '旋律听辨 - 音乐听觉智能训练系统',
            'melody-test-end-page': '旋律听辨结果 - 音乐听觉智能训练系统',
            'learning-report-page': '学习报告 - 音乐听觉智能训练系统',
            'error-book-page': '错题本 - 音乐听觉智能训练系统',
            'adaptive-page': '智能推荐 - 音乐听觉智能训练系统',
            'comprehensive-exam-page': '综合考试 - 音乐听觉智能训练系统'
        };
        return titles[pageId] || '音乐听觉智能训练系统';
    },
    initializeChordPage() {
        if (!window.chordPianoInitialized) {
            // 1. First initialize scale difficulty to set scaleNotes
            initScaleDifficultySelector();
            // 2. Then initialize piano (after scaleNotes is set)
            initChordPiano();
            // 3. Initialize other UI components
            initChordDifficultySelector();
            initInversionSelector();
            initChordButtons();
            window.chordPianoInitialized = true;
        }
        updateChordButtonStates();
        // 确保进入练习模式的初始状态
        startChordPracticeMode();
        switchToPitchIdentificationChord();
    },
    initializeSinglePage() {
        if (!window.singlePianoInitialized) {
            initSinglePiano();
            window.singlePianoInitialized = true;
        }
        // 确保进入练习模式的初始状态
        startSinglePracticeMode();
    },
    initializeIntervalPage() {
        if (!window.intervalPianoInitialized) {
            initIntervalPiano();
            window.intervalPianoInitialized = true;
        }
        // 确保进入练习模式的初始状态
        startIntervalPracticeMode();
        switchToPitchIdentificationInterval();
    }
};

// 版权与学校标识（首页 / 成绩导出共用）
const APP_COPYRIGHT_INFO = {
    year: 2026,
    owner: '音乐听觉智能训练系统',
    school: '内蒙古民族大学音乐学院',
    notice: '仅供个人学习与非营利教学使用，商业使用需书面授权'
};

function getCopyrightSchool() {
    try {
        const ui = JSON.parse(localStorage.getItem('userInfo') || 'null');
        return String((ui && ui.school) || APP_COPYRIGHT_INFO.school).trim() || APP_COPYRIGHT_INFO.school;
    } catch (e) {
        return APP_COPYRIGHT_INFO.school;
    }
}

function updateCopyrightSchoolLabel() {
    const el = document.getElementById('copyright-school-label');
    if (el) el.textContent = '当前学校：' + getCopyrightSchool();
}

// 任课教师本机密码：默认密码由任课教师口头告知，仅保存哈希，不保存明文
const TEACHER_PASSWORD_KEY = 'earTraining_teacherPasswordHash_v1';
const TEACHER_DEFAULT_PASSWORD = '112233';
function hashTeacherPassword(value) {
    let hash = 2166136261;
    const text = String(value == null ? '' : value);
    for (let i = 0; i < text.length; i++) {
        hash ^= text.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    return 'h' + (hash >>> 0).toString(16);
}

const teacherAuthManager = {
    unlocked: false,
    _success: null,
    _cancel: null,

    hasCustomPassword() {
        try { return !!localStorage.getItem(TEACHER_PASSWORD_KEY); } catch (e) { return false; }
    },

    storedHash() {
        try {
            return localStorage.getItem(TEACHER_PASSWORD_KEY) || hashTeacherPassword(TEACHER_DEFAULT_PASSWORD);
        } catch (e) {
            return hashTeacherPassword(TEACHER_DEFAULT_PASSWORD);
        }
    },

    verify(value) {
        return hashTeacherPassword(value) === this.storedHash();
    },

    lock() {
        this.unlocked = false;
        this._success = null;
        this._cancel = null;
    },

    require(success, cancel) {
        if (this.unlocked) {
            if (success) success();
            return;
        }
        this._success = success || null;
        this._cancel = cancel || null;
        const input = document.getElementById('teacher-password-input');
        const modal = document.getElementById('teacher-password-modal');
        const error = document.getElementById('teacher-password-error');
        const hint = document.getElementById('teacher-password-hint');
        if (input) input.value = '';
        if (error) error.textContent = '';
        if (hint) hint.style.display = this.hasCustomPassword() ? 'none' : 'block';
        if (modal) modal.style.display = 'flex';
        setTimeout(() => { if (input) input.focus(); }, 30);
    },

    submit() {
        const input = document.getElementById('teacher-password-input');
        const error = document.getElementById('teacher-password-error');
        if (!this.verify(input ? input.value : '')) {
            if (error) error.textContent = '密码不正确，请重试';
            if (input) { input.value = ''; input.focus(); }
            return;
        }
        const modal = document.getElementById('teacher-password-modal');
        if (modal) modal.style.display = 'none';
        this.unlocked = true;
        const cb = this._success;
        this._success = null;
        this._cancel = null;
        if (cb) cb();
    },

    cancel() {
        const modal = document.getElementById('teacher-password-modal');
        if (modal) modal.style.display = 'none';
        const cb = this._cancel;
        this._success = null;
        this._cancel = null;
        if (cb) cb();
    },

    openChangePassword() {
        this.require(() => {
            const modal = document.getElementById('teacher-password-change-modal');
            ['teacher-current-password', 'teacher-new-password', 'teacher-confirm-password'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.value = '';
            });
            const error = document.getElementById('teacher-password-change-error');
            if (error) error.textContent = '';
            if (modal) modal.style.display = 'flex';
        });
    },

    saveChangedPassword() {
        const current = (document.getElementById('teacher-current-password') || {}).value || '';
        const next = (document.getElementById('teacher-new-password') || {}).value || '';
        const confirm = (document.getElementById('teacher-confirm-password') || {}).value || '';
        const error = document.getElementById('teacher-password-change-error');
        if (!this.verify(current)) { if (error) error.textContent = '当前密码不正确'; return; }
        if (next.length < 4 || next.length > 20) { if (error) error.textContent = '新密码请设置为 4~20 位'; return; }
        if (next !== confirm) { if (error) error.textContent = '两次输入的新密码不一致'; return; }
        try { localStorage.setItem(TEACHER_PASSWORD_KEY, hashTeacherPassword(next)); }
        catch (e) { if (error) error.textContent = '密码保存失败，请检查浏览器存储权限'; return; }
        const modal = document.getElementById('teacher-password-change-modal');
        if (modal) modal.style.display = 'none';
        this.unlocked = true;
        if (typeof userManager !== 'undefined') userManager.showSaveStatus('教师密码已更新', 'success');
        setTimeout(() => { if (typeof userManager !== 'undefined') userManager.hideSaveStatus(); }, 1800);
    }
};

// 用户信息管理
const userManager = {
    currentRole() {
        const roleEl = document.getElementById('user-role');
        if (roleEl) return roleEl.value === 'teacher' ? 'teacher' : 'student';
        const classEl = document.getElementById('major-class');
        return classEl && classEl.value.trim() === '任课教师' ? 'teacher' : 'student';
    },

    syncRoleForm(role) {
        const roleEl = document.getElementById('user-role');
        const classEl = document.getElementById('major-class');
        if (roleEl && role !== 'teacher' && role !== 'student') role = roleEl.value;
        if (roleEl) roleEl.value = role;
        const pwdBtn = document.getElementById('change-teacher-password');
        if (pwdBtn) pwdBtn.style.display = role === 'teacher' ? 'inline-flex' : 'none';
        if (!classEl) return;
        if (role === 'teacher') {
            classEl.value = '任课教师';
            classEl.readOnly = true;
        } else {
            classEl.readOnly = false;
            if (classEl.value.trim() === '任课教师') classEl.value = '';
        }
    },

    saveUserInfo() {
        const school = document.getElementById('school').value.trim();
        const role = this.currentRole();
        if (role === 'teacher' && typeof teacherAuthManager !== 'undefined' && !teacherAuthManager.unlocked) {
            teacherAuthManager.require(() => this.saveUserInfo());
            return;
        }
        this.syncRoleForm(role);
        const majorClassEl = document.getElementById('major-class');
        const name = document.getElementById('name').value.trim();
        const teacher = document.getElementById('teacher').value.trim();
        // 教师身份沿用原有「专业班级 = 任课教师」判定，避免出卷/作业权限失效。
        const majorClass = role === 'teacher' ? '任课教师' : majorClassEl.value.trim();
        if (!school || !majorClass || !name || !teacher) { this.showSaveStatus('请填写所有用户信息！', 'error'); return; }

        // 同步到所有模块的用户信息
        const userInfo = { school, majorClass, name, teacher, role, saved: true };
        chordAppState.userInfo = { ...userInfo };
        singleAppState.userInfo = { ...userInfo };
        intervalAppState.userInfo = { ...userInfo };
        rhythmAppState.userInfo = { ...userInfo };
        melodyAppState.userInfo = { ...userInfo };

        localStorage.setItem('userInfo', JSON.stringify(userInfo));
        try {
            if (role === 'teacher') localStorage.setItem('teacherModeEnabled', '1');
            else localStorage.removeItem('teacherModeEnabled');
        } catch (e) { }
        updateCopyrightSchoolLabel();
        updateTeacherHomeButton();
        this.showSaveStatus(role === 'teacher' ? '任课教师信息已保存 · 荣誉卡自动满级' : '信息已保存', 'success');
        setTimeout(() => { this.hideSaveStatus(); }, 700);
        // 切换用户后，荣誉形象按新用户重新加载；同一用户只刷新，不丢形象。
        if (typeof honorManager !== 'undefined') honorManager.onUserChanged();
        // 首次/新设备保存信息后，提示添加到桌面；勾选“下次不再显示”后不再自动弹出
        setTimeout(() => {
            if (typeof installGuideManager !== 'undefined') installGuideManager.open(false);
        }, 450);
        setTimeout(() => {
            if (typeof honorManager !== 'undefined') honorManager.scheduleWelcome();
        }, 1400);
    },
    loadUserInfo() {
        const savedInfo = localStorage.getItem('userInfo');
        if (savedInfo) {
            try {
                const userInfo = JSON.parse(savedInfo);
                // 旧的访客体验缓存已取消：清掉「访客 / 体验」身份，回到正常填写流程
                if (userInfo && userInfo.school === '访客' && userInfo.majorClass === '体验') {
                    try { localStorage.removeItem('userInfo'); } catch (e) { }
                    return;
                }
                // 同步到所有模块的用户信息
                chordAppState.userInfo = { ...userInfo, saved: true };
                singleAppState.userInfo = { ...userInfo, saved: true };
                intervalAppState.userInfo = { ...userInfo, saved: true };
                rhythmAppState.userInfo = { ...userInfo, saved: true };
                melodyAppState.userInfo = { ...userInfo, saved: true };

                document.getElementById('school').value = userInfo.school || '';
                document.getElementById('major-class').value = userInfo.majorClass || '';
                document.getElementById('name').value = userInfo.name || '';
                document.getElementById('teacher').value = userInfo.teacher || '';
                const role = userInfo.role || (userInfo.majorClass === '任课教师' ? 'teacher' : 'student');
                this.syncRoleForm(role);
                updateCopyrightSchoolLabel();
                updateTeacherHomeButton();
                this.showSaveStatus('已加载保存的用户信息', 'success');
                setTimeout(() => this.hideSaveStatus(), 2000);
            } catch (e) { console.error('加载用户信息失败:', e); }
        }
    },
    switchUser() {
        if (!confirm('切换用户会清空本机保存的用户信息，学习记录仍保留。确定切换吗？')) return;
        if (typeof teacherAuthManager !== 'undefined') teacherAuthManager.lock();
        try {
            localStorage.removeItem('userInfo');
            localStorage.removeItem('teacherModeEnabled');
        } catch (e) { }
        ['school', 'major-class', 'name', 'teacher'].forEach(id => {
            const el = document.getElementById(id);
            if (el) { el.value = ''; el.readOnly = false; }
        });
        this.syncRoleForm('student');
        updateTeacherHomeButton();
        const userInfo = { school: '', majorClass: '', name: '', teacher: '', role: 'student', saved: false };
        chordAppState.userInfo = { ...userInfo };
        singleAppState.userInfo = { ...userInfo };
        intervalAppState.userInfo = { ...userInfo };
        rhythmAppState.userInfo = { ...userInfo };
        melodyAppState.userInfo = { ...userInfo };
        updateCopyrightSchoolLabel();
        if (typeof honorManager !== 'undefined') honorManager.onUserChanged();
        this.showSaveStatus('已切换用户，请填写新用户信息', 'success');
        setTimeout(() => this.hideSaveStatus(), 2400);
    },
    showSaveStatus(message, type) {
        const statusEl = document.getElementById('save-status');
        if (statusEl) { statusEl.textContent = message; statusEl.className = `save-status ${type}`; statusEl.style.display = 'block'; }
    },
    hideSaveStatus() {
        const statusEl = document.getElementById('save-status');
        if (statusEl) { statusEl.style.display = 'none'; statusEl.textContent = ''; statusEl.className = 'save-status'; }
    }
};

// 统一的设备类型识别（安装引导、截图保存等处共用）
// 说明：华为 / 鸿蒙机型 UA 可能包含 HUAWEI、HuaweiBrowser、HarmonyOS、OpenHarmony、ArkWeb、HMSCore 等标识
function detectDeviceKind(ua) {
    const s = String(ua || '');
    const maxTouch = (typeof navigator !== 'undefined' && navigator.maxTouchPoints) || 0;
    const iPad = /iPad/.test(s) || (/Macintosh/.test(s) && maxTouch > 1);
    if (/MicroMessenger|wxwork|WeCom|Lark|DingTalk|QQ\//i.test(s)) return 'wechat';
    if (/iPhone|iPad|iPod/i.test(s) || iPad) return 'ios';
    if (/HarmonyOS|OpenHarmony|ArkWeb|HuaweiBrowser|HMSCore|HUAWEI/i.test(s)) return 'huawei';
    if (/Android/i.test(s)) return 'android';
    return 'desktop';
}

// 添加到桌面 / 创建快捷方式引导
const installGuideManager = {
    KEY: 'earTraining_installGuide_v1',
    state: { dismissed: false, installed: false, lastShownAt: 0 },
    deferredPrompt: null,
    _autoTimer: null,

    init() {
        this.state = this.readState();
        if (this.isStandalone()) {
            this.state.installed = true;
            this.saveState();
            this.hideEntry();
            return;
        }
        this.bind();
        if (this.hasSavedUser()) this.scheduleAutoShow();
    },

    readState() {
        try {
            const raw = localStorage.getItem(this.KEY);
            const data = raw ? JSON.parse(raw) : null;
            return Object.assign({ dismissed: false, installed: false, lastShownAt: 0 }, data || {});
        } catch (e) {
            return { dismissed: false, installed: false, lastShownAt: 0 };
        }
    },

    saveState() {
        try { localStorage.setItem(this.KEY, JSON.stringify(this.state)); } catch (e) { }
    },

    isStandalone() {
        try {
            return window.matchMedia('(display-mode: standalone)').matches
                || window.matchMedia('(display-mode: fullscreen)').matches
                || navigator.standalone === true;
        } catch (e) {
            return false;
        }
    },

    hasSavedUser() {
        try {
            const ui = JSON.parse(localStorage.getItem('userInfo') || 'null');
            return !!(ui && ui.name && ui.majorClass);
        } catch (e) {
            return false;
        }
    },

    detectDeviceFromUA(ua) {
        return detectDeviceKind(ua);
    },

    detectDevice() {
        return this.detectDeviceFromUA(navigator.userAgent || '');
    },

    bind() {
        const openBtn = document.getElementById('install-guide-open-btn');
        if (openBtn) openBtn.addEventListener('click', () => this.open(true));
        const closeBtn = document.getElementById('install-guide-close');
        if (closeBtn) closeBtn.addEventListener('click', () => this.close(true));
        const laterBtn = document.getElementById('install-guide-later');
        if (laterBtn) laterBtn.addEventListener('click', () => this.close(true));
        const primaryBtn = document.getElementById('install-guide-primary');
        if (primaryBtn) primaryBtn.addEventListener('click', () => this.primaryAction());

        window.addEventListener('beforeinstallprompt', event => {
            event.preventDefault();
            this.deferredPrompt = event;
            this.render();
        });
        window.addEventListener('appinstalled', () => {
            this.deferredPrompt = null;
            this.state.installed = true;
            this.state.dismissed = true;
            this.saveState();
            this.hideEntry();
            this.close(false);
        });
    },

    scheduleAutoShow() {
        clearTimeout(this._autoTimer);
        this._autoTimer = setTimeout(() => this.open(false), 700);
    },

    open(manual) {
        if (this.isStandalone()) return;
        if (!manual && (this.state.dismissed || this.state.installed)) return;
        if (!manual && !this.hasSavedUser()) return;
        // 自动引导只在首页出现；用户已经开始练习时不要打断
        if (!manual) {
            const home = document.getElementById('home-page');
            if (!home || !home.classList.contains('active')) return;
        }
        const modal = document.getElementById('install-guide-modal');
        if (!modal || modal.style.display === 'flex') return;
        this.render();
        const checkbox = document.getElementById('install-guide-dont-show');
        if (checkbox) checkbox.checked = false;
        modal.style.display = 'flex';
        this.state.lastShownAt = Date.now();
        this.saveState();
    },



    render() {
        const device = this.detectDevice();
        const label = document.getElementById('install-guide-device-label');
        const steps = document.getElementById('install-guide-steps');
        const primary = document.getElementById('install-guide-primary');
        if (!steps) return;

        const labels = {
            ios: 'iPhone / iPad · Safari',
            android: 'Android · Chrome',
            huawei: '华为 / 鸿蒙浏览器',
            wechat: '微信 / 学习通等内嵌浏览器',
            desktop: '电脑浏览器'
        };
        if (label) label.textContent = labels[device] || '当前设备';

        const step = (n, text) => `<div class="install-guide-step"><span class="install-guide-step-num">${n}</span><span>${text}</span></div>`;
        let html = '';
        if (device === 'ios') {
            html = step(1, '点击 Safari 底部（或顶部）的 <strong>分享</strong> 按钮')
                + step(2, '在菜单中向下找到 <strong>“添加到主屏幕”</strong>')
                + step(3, '点击右上角 <strong>“添加”</strong>，桌面就会出现“听音训练”图标')
                + '<p class="install-guide-tip">Safari 不支持网页一键安装，请按上面步骤操作。</p>';
        } else if (device === 'huawei') {
            html = step(1, '打开华为 / 鸿蒙系统浏览器的菜单')
                + step(2, '选择 <strong>“添加到桌面”</strong> 或 <strong>“添加到主屏幕”</strong>')
                + step(3, '确认后从桌面打开“听音训练”')
                + '<p class="install-guide-tip">不同鸿蒙版本的菜单名称可能不同；如果找不到，可改用 Edge 浏览器。</p>';
        } else if (device === 'android') {
            html = step(1, '点击浏览器右上角的 <strong>“⋮”</strong> 菜单')
                + step(2, '选择 <strong>“添加到主屏幕”</strong> 或 <strong>“安装应用”</strong>')
                + step(3, '点击“添加 / 安装”，以后从桌面直接打开')
                + '<p class="install-guide-tip">如果出现系统安装提示，也可以直接点击“安装”。</p>';
        } else if (device === 'wechat') {
            html = step(1, '点击右上角 <strong>“…”</strong>')
                + step(2, '选择 <strong>“在浏览器中打开”</strong>')
                + step(3, '在系统浏览器中再按对应设备的步骤添加到桌面')
                + '<p class="install-guide-tip">微信 / 学习通内嵌浏览器不能直接创建桌面图标。</p>';
        } else {
            html = step(1, '先看地址栏右侧有没有 <strong>安装</strong> 小图标（显示器 / 向下箭头样式）；有的话直接点击它。')
                + step(2, '没有图标时，点击右上角 <strong>“⋮”</strong> → <strong>“保存并分享”</strong>（旧版 Chrome 是“更多工具”）→ <strong>“安装页面为应用”</strong> 或 <strong>“创建快捷方式”</strong>')
                + step(3, '如果只看到 <strong>“创建快捷方式”</strong>，选择它也可以；创建后从桌面、开始菜单或 <strong>chrome://apps</strong> 打开')
                + '<p class="install-guide-tip">Chrome 版本不同，菜单名称可能略有差异；没有地址栏安装图标不代表失败，请按菜单路径操作。</p>';
        }
        steps.innerHTML = html;

        if (primary) {
            primary.textContent = this.deferredPrompt ? '立即添加到桌面' : '知道了，去添加';
            primary.disabled = false;
        }
    },

    async primaryAction() {
        if (this.deferredPrompt) {
            const prompt = this.deferredPrompt;
            this.deferredPrompt = null;
            try {
                prompt.prompt();
                const choice = await prompt.userChoice;
                if (choice && choice.outcome === 'accepted') {
                    this.state.installed = true;
                    this.state.dismissed = true;
                    this.saveState();
                    this.hideEntry();
                    this.close(false);
                    return;
                }
            } catch (e) { /* 某些浏览器取消安装时抛错，继续展示步骤 */ }
            this.render();
            return;
        }
        this.close(true);
    },

    close(saveCheckbox) {
        const modal = document.getElementById('install-guide-modal');
        const checkbox = document.getElementById('install-guide-dont-show');
        if (saveCheckbox && checkbox && checkbox.checked) {
            this.state.dismissed = true;
            this.saveState();
        }
        if (modal) modal.style.display = 'none';
        // 安装引导关闭后再安排“欢迎回来”，避免两个弹窗同时出现
        if (typeof honorManager !== 'undefined') {
            setTimeout(() => honorManager.scheduleWelcome(), 800);
        }
    },

    hideEntry() {
        const btn = document.getElementById('install-guide-open-btn');
        if (btn) btn.style.display = 'none';
    }
};

function registerAppServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (!/^https?:$/.test(location.protocol)) return;
    navigator.serviceWorker.register('sw.js').catch(err => {
        console.warn('Service Worker 注册失败（不影响正常使用）', err);
    });
}

// ==================== 荣誉系统（等级卡 / 形象 / 欢迎回来 / XP 建议） ====================
const HONOR_PROFILE_KEY = 'earTraining_honorProfile_v1';
const HONOR_PROFILE_SCOPED_PREFIX = 'earTraining_honorProfile_v1::';
const HONOR_DB_NAME = 'earTrainingHonorDB';
const HONOR_DB_STORE = 'avatarBlobs';
const HONOR_SKIN_COLORS = { light: '#f2d5c0', warm: '#d8a47f', tan: '#b87b50', deep: '#7a4e35' };
const HONOR_LEVEL_UNLOCKS = {
    1: '基础圆环与初始称号牌',
    2: '青蓝边框与等级徽章',
    3: '乐工蓝边框与音符角标',
    4: '银色边框与静态光晕',
    5: '金色边框与称号牌描边',
    6: '发光边框与轻量粒子',
    7: '桂冠边框与星轨光环',
    8: '皇冠边框与满级光环'
};

const honorManager = {
    profile: null,
    draftAvatar: null,
    _avatarObjectUrl: null,
    _welcomeTimer: null,
    _profileKey: '',

    defaultProfile() {
        return {
            avatar: {
                mode: 'generated', hair: 'short', skin: 'warm', outfit: 'uniform',
                accessory: 'headphones', outfitColor: '#4db6ac', bgColor: '#102433',
                assetId: '', mime: '', animated: false, dataUrl: ''
            },
            welcome: { lastShownDate: '' }
        };
    },

    init() {
        this.profile = this.loadProfile();
        this._profileKey = this.profileKey();
        // 首次迁移/新用户初始化时落盘，避免旧全局配置已清除但当前用户还没保存。
        this.saveProfile();
        this.bind();
        this.render();
        this.scheduleWelcome();
    },

    userRecord() {
        try {
            return JSON.parse(localStorage.getItem('userInfo') || 'null') || {};
        } catch (e) {
            return {};
        }
    },

    userName() {
        return String(this.userRecord().name || '').trim() || '未填写';
    },

    isTeacher() {
        try { return typeof isTeacherUser === 'function' && isTeacherUser(); }
        catch (e) { return false; }
    },

    identityKey() {
        const ui = this.userRecord();
        const name = String(ui.name || '').trim();
        const className = String(ui.majorClass || '').trim();
        if (!name && !className) return 'guest';
        const role = this.isTeacher() ? 'teacher' : 'student';
        return [role, String(ui.school || '').trim(), className, name].join('|');
    },

    profileKey() {
        return HONOR_PROFILE_SCOPED_PREFIX + encodeURIComponent(this.identityKey());
    },

    loadProfile() {
        const base = this.defaultProfile();
        const key = this.profileKey();
        try {
            let raw = localStorage.getItem(key);
            // 兼容旧版全局形象：只迁移给当前已保存用户，迁移后清掉旧键，避免下一个用户继承。
            if (!raw && this.identityKey() !== 'guest') {
                raw = localStorage.getItem(HONOR_PROFILE_KEY);
                if (raw) {
                    try { localStorage.removeItem(HONOR_PROFILE_KEY); } catch (e) { }
                }
            }
            const saved = JSON.parse(raw || 'null');
            if (saved && typeof saved === 'object') {
                base.avatar = Object.assign(base.avatar, saved.avatar || {});
                base.welcome = Object.assign(base.welcome, saved.welcome || {});
            }
        } catch (e) { }
        return base;
    },

    saveProfile() {
        try { localStorage.setItem(this.profileKey(), JSON.stringify(this.profile)); } catch (e) { }
    },

    // 用户保存/切换后重新加载对应形象；同一用户重复保存只刷新卡片，不丢形象。
    onUserChanged() {
        const nextKey = this.profileKey();
        this.closeAvatarEditor();
        this.closeWelcome();
        if (nextKey === this._profileKey) {
            this.render();
            return;
        }
        this._profileKey = nextKey;
        this.profile = this.loadProfile();
        this.render();
        this.scheduleWelcome();
    },

    bind() {
        const edit = document.getElementById('honor-edit-btn');
        if (edit) edit.addEventListener('click', () => this.openAvatarEditor());
        const avatarShell = document.querySelector('.honor-avatar-shell');
        if (avatarShell) {
            avatarShell.style.cursor = 'pointer';
            avatarShell.title = '点击编辑荣誉形象';
            avatarShell.addEventListener('click', () => this.openAvatarEditor());
        }
        const close = document.getElementById('honor-avatar-close');
        if (close) close.addEventListener('click', () => this.closeAvatarEditor());
        const save = document.getElementById('honor-save-avatar');
        if (save) save.addEventListener('click', () => this.saveAvatarEditor());
        const reset = document.getElementById('honor-reset-avatar');
        if (reset) reset.addEventListener('click', () => this.resetAvatarEditor());
        const uploadBtn = document.getElementById('honor-upload-btn');
        const fileInput = document.getElementById('honor-avatar-file');
        if (uploadBtn && fileInput) {
            uploadBtn.addEventListener('click', () => fileInput.click());
            fileInput.addEventListener('change', () => this.handleAvatarFile(fileInput.files && fileInput.files[0]));
        }
        ['honor-hair', 'honor-skin', 'honor-outfit', 'honor-accessory', 'honor-outfit-color', 'honor-bg-color'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('input', () => this.readAvatarControls());
        });
        const wc = document.getElementById('honor-welcome-close-x');
        if (wc) wc.addEventListener('click', () => this.closeWelcome());
        const wl = document.getElementById('honor-welcome-later');
        if (wl) wl.addEventListener('click', () => this.closeWelcome());
        const wg = document.getElementById('honor-welcome-go');
        if (wg) wg.addEventListener('click', () => this.goFirstSuggestion());
    },

    hasSavedUser() {
        try {
            const ui = JSON.parse(localStorage.getItem('userInfo') || 'null');
            return !!(ui && ui.name && ui.majorClass);
        } catch (e) { return false; }
    },

    levelInfo() {
        // 任课教师身份直接展示最高荣誉称号，不写入学生 XP 数据，也不伪造学习记录。
        if (this.isTeacher()) {
            return getLevelInfo(LEVEL_CONFIG[LEVEL_CONFIG.length - 1].xpRequired);
        }
        const data = (typeof learningManager !== 'undefined') ? learningManager.init() : { xp: 0 };
        return getLevelInfo(data.xp || 0);
    },

    frameClass(level) {
        return 'honor-frame-lv' + Math.max(1, Math.min(8, Number(level) || 1));
    },

    render() {
        const info = this.levelInfo();
        const card = document.getElementById('honor-card');
        if (!card) return;
        const isTeacher = this.isTeacher();
        card.classList.toggle('honor-teacher', isTeacher);
        for (let i = 1; i <= 8; i++) card.classList.remove('honor-frame-lv' + i);
        card.classList.add(this.frameClass(info.level));
        const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
        set('honor-owner', '用户：' + this.userName());
        set('honor-title', info.name + ' · ' + info.sublevel);
        set('honor-level-badge', 'Lv.' + info.level);
        set('honor-level-text', 'Lv.' + info.level + ' / 8' + (isTeacher ? ' · 任课教师' : ''));
        // 显示累计 XP，同时保留当前等级内进度；升级后本级会从 0 开始，不能让用户误以为总 XP 归零。
        set('honor-xp-text', info.nextName
            ? ('累计 ' + info.xp + ' XP · 本级 ' + info.currentXp + '/' + info.nextLevelXp)
            : ('累计 ' + info.xp + ' XP · 已满级'));
        set('honor-next-text', isTeacher
            ? '任课教师专享 · 最高荣誉称号'
            : (info.nextName ? ('距「' + info.nextName + '」还需 ' + (info.nextLevelXp - info.currentXp) + ' XP') : '已满级 · 大司乐'));
        const fill = document.getElementById('honor-xp-fill');
        if (fill) fill.style.width = info.progress + '%';
        this.renderSuggestions();
        this.applyAvatar();
    },



    suggestions() {
        const info = this.levelInfo();
        if (this.isTeacher()) {
            return [
                { action: 'report', title: '查看班级学习分析', text: '了解班级薄弱环节与阶段水平', xp: 0 },
                { action: 'homework', title: '检查听辨作业', text: '进入综合考试 → 作业查看或布置', xp: 0 }
            ];
        }
        const planSuggestion = typeof getStudyPlanHonorSuggestion === 'function' ? getStudyPlanHonorSuggestion() : null;
        if (!info.nextName) {
            return [
                { action: 'home', title: '已满级 · 大司乐', text: '保持练习，挑战更高正确率和榜单名次', xp: 0 },
                planSuggestion || { action: 'exam', title: '去参加一次综合考试', text: '保持状态，刷新自己的最好成绩', xp: 0 }
            ];
        }
        const gap = Math.max(1, info.nextLevelXp - info.currentXp);
        let weakest = 'single';
        try {
            const stats = learningManager.getLearningStats();
            const rows = Object.entries(stats.accuracyByType || {})
                .filter(([, v]) => v && v.total > 0)
                .sort((a, b) => a[1].rate - b[1].rate);
            if (rows.length) weakest = rows[0][0];
        } catch (e) { }
        const names = { single: '单音', interval: '音程', chord: '和弦', rhythm: '节奏', melody: '旋律' };
        const count = Math.max(1, Math.ceil(gap / 2));
        return [
            {
                action: weakest,
                title: '练' + (names[weakest] || '单音') + '：答对 ' + count + ' 题',
                text: '约 +' + (count * 2) + ' XP，' + (count * 2 >= gap ? '可升级' : '继续积累'),
                xp: count * 2
            },
            planSuggestion || (gap <= 10
                ? { action: 'exam', title: '完成一次测试（90% 以上）', text: '可获 +10 XP', xp: 10 }
                : { action: 'daily', title: '完成今日学习目标', text: '可获 +20 XP', xp: 20 })
        ];
    },

    renderSuggestions() {
        const root = document.getElementById('honor-suggestions');
        if (!root) return;
        root.innerHTML = this.suggestions().map((s, i) =>
            '<button type="button" class="honor-suggestion" data-action="' + s.action + '">'
            + '<span class="honor-suggestion-index">' + (i + 1) + '</span>'
            + '<span class="honor-suggestion-copy"><strong>' + s.title + '</strong><em>' + s.text + '</em></span>'
            + '<span class="honor-suggestion-arrow">›</span></button>'
        ).join('');
        root.querySelectorAll('[data-action]').forEach(btn =>
            btn.addEventListener('click', () => this.goAction(btn.getAttribute('data-action'))));
    },

    goAction(action) {
        if (action === 'daily') {
            this.closeWelcome();
            if (typeof showSignInModal === 'function') showSignInModal();
            return;
        }
        if (action === 'home') {
            this.closeWelcome();
            if (typeof pageManager !== 'undefined') pageManager.switchToPage('home-page');
            return;
        }
        if (action === 'plan') {
            this.closeWelcome();
            if (typeof showStudyPlan === 'function') showStudyPlan();
            const modal = document.getElementById('plan-modal');
            if (modal) modal.style.display = 'flex';
            return;
        }
        if (action === 'report') {
            this.closeWelcome();
            if (typeof showLearningPathModal === 'function') showLearningPathModal();
            return;
        }
        if (action === 'homework') {
            this.closeWelcome();
            if (typeof pageManager !== 'undefined') pageManager.switchToPage('comprehensive-exam-page');
            if (typeof showExamTab === 'function') showExamTab('homework');
            return;
        }
        if (action === 'exam') {
            this.closeWelcome();
            if (typeof pageManager !== 'undefined') pageManager.switchToPage('comprehensive-exam-page');
            return;
        }
        const map = { single: 'single-page', interval: 'interval-page', chord: 'chord-page', rhythm: 'rhythm-page', melody: 'melody-page' };
        this.closeWelcome();
        if (map[action] && typeof pageManager !== 'undefined') pageManager.switchToPage(map[action]);
    },

    scheduleWelcome() {
        clearTimeout(this._welcomeTimer);
        this._welcomeTimer = setTimeout(() => this.showWelcomeIfNeeded(), 1600);
    },

    showWelcomeIfNeeded() {
        if (!this.profile || !this.hasSavedUser()) return;
        const home = document.getElementById('home-page');
        if (!home || !home.classList.contains('active')) return;
        const installModal = document.getElementById('install-guide-modal');
        if (installModal && installModal.style.display === 'flex') {
            this._welcomeTimer = setTimeout(() => this.showWelcomeIfNeeded(), 2500);
            return;
        }
        const today = new Date().toLocaleDateString('zh-CN');
        if (this.profile.welcome.lastShownDate === today) return;
        const modal = document.getElementById('honor-welcome-modal');
        if (!modal) return;
        const info = this.levelInfo();
        const list = this.suggestions();
        const isTeacher = this.isTeacher();
        const title = document.getElementById('honor-welcome-title');
        const level = document.getElementById('honor-welcome-level');
        const next = document.getElementById('honor-welcome-next');
        const sug = document.getElementById('honor-welcome-suggestions');
        if (title) title.textContent = '欢迎回来，尊敬的「' + this.userName() + '」';
        if (level) level.textContent = 'Lv.' + info.level + ' ' + info.name + ' · ' + info.sublevel + (isTeacher ? ' · 任课教师' : '');
        if (next) next.textContent = isTeacher
            ? '任课教师专享 · 最高荣誉称号'
            : (info.nextName
                ? '距「' + info.nextName + '」还需 ' + (info.nextLevelXp - info.currentXp) + ' XP'
                : '已满级 · 大司乐');
        if (sug) {
            sug.innerHTML = list.map((s, i) =>
                '<div class="honor-welcome-suggestion"><b>' + (i + 1) + '.</b> ' + s.title + ' <span>' + s.text + '</span></div>'
            ).join('');
        }
        this.profile.welcome.lastShownDate = today;
        this.saveProfile();
        modal.style.display = 'flex';
        this.applyAvatar();
    },

    closeWelcome() {
        const modal = document.getElementById('honor-welcome-modal');
        if (modal) modal.style.display = 'none';
    },

    goFirstSuggestion() {
        const list = this.suggestions();
        if (list.length) this.goAction(list[0].action);
        else this.closeWelcome();
    },

    /* ---------- 形象：系统生成 / 上传静态、动态 ---------- */
    applyAvatar() {
        const src = this.avatarSource();
        ['honor-avatar-img', 'honor-welcome-avatar', 'honor-avatar-preview', 'levelup-avatar'].forEach(id => {
            const el = document.getElementById(id);
            if (el && src) el.src = src;
        });
    },

    avatarSource() {
        const a = this.profile.avatar;
        if (a.mode === 'upload' && a.dataUrl) return a.dataUrl;
        if (a.mode === 'upload' && a.assetId) {
            this.loadAvatarBlob(a.assetId).then(blob => {
                if (!blob) return;
                if (this._avatarObjectUrl) URL.revokeObjectURL(this._avatarObjectUrl);
                this._avatarObjectUrl = URL.createObjectURL(blob);
                ['honor-avatar-img', 'honor-welcome-avatar', 'honor-avatar-preview', 'levelup-avatar'].forEach(id => {
                    const el = document.getElementById(id);
                    if (el) el.src = this._avatarObjectUrl;
                });
            });
        }
        return this.generatedAvatarSvg(a);
    },

    generatedAvatarSvg(a) {
        const skin = HONOR_SKIN_COLORS[a.skin] || HONOR_SKIN_COLORS.warm;
        const hairColor = a.hair === 'long' ? '#3b2a24' : '#2b2320';
        const outfit = a.outfitColor || '#4db6ac';
        const bg = a.bgColor || '#102433';
        const outfitDetail = {
            uniform: '<path d="M104 176 L128 196 L152 176" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="4"/>',
            shirt: '<path d="M112 174 L128 190 L144 174" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="4"/>',
            hoodie: '<path d="M96 190 Q128 210 160 190" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="5"/>',
            stage: '<path d="M88 184 Q128 218 168 184" fill="none" stroke="#ffd966" stroke-width="5"/>'
        }[a.outfit] || '';
        const hair = {
            short: '<path d="M78 105 Q78 52 128 52 Q178 52 178 105 Q166 82 128 80 Q90 82 78 105Z" fill="' + hairColor + '"/>',
            long: '<path d="M76 108 Q76 48 128 48 Q180 48 180 108 L188 190 L162 190 Q172 128 166 96 Q150 80 128 80 Q106 80 90 96 Q84 128 94 190 L68 190Z" fill="' + hairColor + '"/>',
            ponytail: '<path d="M78 105 Q78 52 128 52 Q178 52 178 105 Q166 82 128 80 Q90 82 78 105Z" fill="' + hairColor + '"/><circle cx="184" cy="112" r="20" fill="' + hairColor + '"/>',
            curly: '<path d="M72 108 Q68 54 128 50 Q188 54 184 108 Q174 82 156 86 Q162 68 146 72 Q138 58 126 76 Q112 60 108 78 Q92 68 94 90 Q82 82 72 108Z" fill="' + hairColor + '"/>',
            hat: '<path d="M76 104 Q76 58 128 58 Q180 58 180 104Z" fill="#ffb347"/><rect x="64" y="98" width="128" height="16" rx="8" fill="#e0a030"/>'
        }[a.hair] || '';
        const accessory = {
            headphones: '<path d="M64 126 Q64 54 128 54 Q192 54 192 126" fill="none" stroke="#80cbc4" stroke-width="10"/><rect x="52" y="118" width="18" height="42" rx="9" fill="#80cbc4"/><rect x="186" y="118" width="18" height="42" rx="9" fill="#80cbc4"/>',
            glasses: '<circle cx="106" cy="122" r="16" fill="none" stroke="#263238" stroke-width="5"/><circle cx="150" cy="122" r="16" fill="none" stroke="#263238" stroke-width="5"/><path d="M122 122H134" stroke="#263238" stroke-width="5"/>',
            bow: '<path d="M128 178 L106 166 L106 190Z" fill="#ffd966"/><path d="M128 178 L150 166 L150 190Z" fill="#ffd966"/><circle cx="128" cy="178" r="5" fill="#ffb347"/>',
            none: ''
        }[a.accessory] || '';
        const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">'
            + '<rect width="256" height="256" rx="52" fill="' + bg + '"/>'
            + '<circle cx="128" cy="128" r="110" fill="rgba(255,255,255,0.07)" stroke="rgba(255,217,102,0.65)" stroke-width="5"/>'
            + '<path d="M52 232 Q58 172 128 172 Q198 172 204 232Z" fill="' + outfit + '"/>'
            + outfitDetail
            + '<circle cx="128" cy="118" r="52" fill="' + skin + '"/>'
            + '<circle cx="106" cy="122" r="5" fill="#2b2320"/><circle cx="150" cy="122" r="5" fill="#2b2320"/>'
            + '<path d="M114 145 Q128 154 142 145" fill="none" stroke="#8d4b3c" stroke-width="4" stroke-linecap="round"/>'
            + hair + accessory + '</svg>';
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    },

    openAvatarEditor() {
        if (!this.profile) this.profile = this.loadProfile();
        this.draftAvatar = Object.assign({}, this.profile.avatar);
        this.fillAvatarControls();
        this.setAvatarEditorStatus('');
        const level = this.levelInfo();
        const hint = document.getElementById('honor-avatar-level-hint');
        if (hint) hint.textContent = '当前 Lv.' + level.level + ' ' + level.name + ' · 等级边框/光环会叠加在形象外侧';
        const modal = document.getElementById('honor-avatar-modal');
        if (modal) modal.style.display = 'flex';
        this.previewDraftAvatar();
    },

    fillAvatarControls() {
        const a = this.draftAvatar || this.profile.avatar;
        const set = (id, value) => { const el = document.getElementById(id); if (el && value != null) el.value = value; };
        set('honor-hair', a.hair);
        set('honor-skin', a.skin);
        set('honor-outfit', a.outfit);
        set('honor-accessory', a.accessory);
        set('honor-outfit-color', a.outfitColor);
        set('honor-bg-color', a.bgColor);
    },

    readAvatarControls() {
        if (!this.draftAvatar) this.draftAvatar = Object.assign({}, this.profile.avatar);
        const get = id => { const el = document.getElementById(id); return el ? el.value : ''; };
        this.draftAvatar.mode = 'generated';
        this.draftAvatar.hair = get('honor-hair') || 'short';
        this.draftAvatar.skin = get('honor-skin') || 'warm';
        this.draftAvatar.outfit = get('honor-outfit') || 'uniform';
        this.draftAvatar.accessory = get('honor-accessory') || 'none';
        this.draftAvatar.outfitColor = get('honor-outfit-color') || '#4db6ac';
        this.draftAvatar.bgColor = get('honor-bg-color') || '#102433';
        this.previewDraftAvatar();
    },

    previewDraftAvatar() {
        const a = this.draftAvatar || this.profile.avatar;
        const img = document.getElementById('honor-avatar-preview');
        if (!img) return;
        if (a.mode === 'upload' && a.dataUrl) { img.src = a.dataUrl; return; }
        if (a.mode === 'upload' && a.assetId) {
            this.loadAvatarBlob(a.assetId).then(blob => {
                if (blob) {
                    if (this._avatarObjectUrl) URL.revokeObjectURL(this._avatarObjectUrl);
                    this._avatarObjectUrl = URL.createObjectURL(blob);
                    img.src = this._avatarObjectUrl;
                }
            });
            return;
        }
        img.src = this.generatedAvatarSvg(a);
    },

    setAvatarEditorStatus(text) {
        const el = document.getElementById('honor-avatar-upload-status');
        if (el) el.textContent = text || '';
    },

    handleAvatarFile(file) {
        if (!file) return;
        if (!/^image\/(png|jpeg|webp|gif|apng)$/i.test(file.type)) {
            this.setAvatarEditorStatus('不支持该格式，请选择 PNG / JPG / WebP / GIF / APNG');
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            this.setAvatarEditorStatus('图片过大（上限 5MB），请压缩或更换图片');
            return;
        }
        const id = 'avatar_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
        const animated = /gif|apng|webp/i.test(file.type);
        this.putAvatarBlob(id, file).then(() => {
            if (!this.draftAvatar) this.draftAvatar = Object.assign({}, this.profile.avatar);
            this.draftAvatar.mode = 'upload';
            this.draftAvatar.assetId = id;
            this.draftAvatar.mime = file.type;
            this.draftAvatar.animated = animated;
            this.draftAvatar.dataUrl = '';
            if (this._avatarObjectUrl) URL.revokeObjectURL(this._avatarObjectUrl);
            this._avatarObjectUrl = URL.createObjectURL(file);
            const img = document.getElementById('honor-avatar-preview');
            if (img) img.src = this._avatarObjectUrl;
            this.setAvatarEditorStatus(animated ? '已选择动态形象（保存后生效）' : '已选择静态形象（保存后生效）');
        }).catch(() => {
            if (animated) {
                this.setAvatarEditorStatus('动态图片存储失败，请换一张较小的图片');
                return;
            }
            const reader = new FileReader();
            reader.onload = () => {
                if (!this.draftAvatar) this.draftAvatar = Object.assign({}, this.profile.avatar);
                this.draftAvatar.mode = 'upload';
                this.draftAvatar.assetId = '';
                this.draftAvatar.dataUrl = reader.result;
                this.draftAvatar.animated = false;
                const img = document.getElementById('honor-avatar-preview');
                if (img) img.src = reader.result;
                this.setAvatarEditorStatus('已选择静态形象（保存后生效）');
            };
            reader.readAsDataURL(file);
        });
    },

    saveAvatarEditor() {
        if (!this.draftAvatar) return;
        this.profile.avatar = Object.assign({}, this.draftAvatar);
        this.saveProfile();
        this.applyAvatar();
        this.closeAvatarEditor();
        this.render();
    },

    closeAvatarEditor() {
        const modal = document.getElementById('honor-avatar-modal');
        if (modal) modal.style.display = 'none';
    },

    resetAvatarEditor() {
        this.draftAvatar = this.defaultProfile().avatar;
        this.fillAvatarControls();
        this.previewDraftAvatar();
        this.setAvatarEditorStatus('已恢复系统生成形象，点击“保存形象”生效');
    },

    openAvatarDB() {
        return new Promise((resolve, reject) => {
            if (!window.indexedDB) { reject(new Error('IndexedDB 不可用')); return; }
            const req = indexedDB.open(HONOR_DB_NAME, 1);
            req.onupgradeneeded = () => {
                if (!req.result.objectStoreNames.contains(HONOR_DB_STORE)) req.result.createObjectStore(HONOR_DB_STORE);
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error || new Error('IndexedDB 打开失败'));
        });
    },

    putAvatarBlob(id, blob) {
        return this.openAvatarDB().then(db => new Promise((resolve, reject) => {
            const tx = db.transaction(HONOR_DB_STORE, 'readwrite');
            tx.objectStore(HONOR_DB_STORE).put(blob, id);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        }));
    },

    loadAvatarBlob(id) {
        return this.openAvatarDB().then(db => new Promise((resolve, reject) => {
            const tx = db.transaction(HONOR_DB_STORE, 'readonly');
            const req = tx.objectStore(HONOR_DB_STORE).get(id);
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => reject(req.error);
        })).catch(() => null);
    }
};

function initChordPiano() {
    const piano = document.getElementById('piano-chord');
    if (!piano) return;
    piano.innerHTML = '';
    const whiteNotes = allNotes.filter(n => n.type === 'white');
    whiteNotes.forEach((note, index) => {
        const key = document.createElement('div');
        key.className = 'white-key';
        key.innerHTML = `<span class="note-name">${note.display}</span>`;
        key.dataset.note = note.note;
        key.dataset.index = index;
        const octaveLabel = document.createElement('div');
        octaveLabel.className = `octave-label ${note.group}`;
        if (note.group === 'group1') octaveLabel.textContent = '小字组';
        else if (note.group === 'group2') octaveLabel.textContent = '小字一组';
        else if (note.group === 'group3') octaveLabel.textContent = '小字二组'; else if (note.group === 'group4') octaveLabel.textContent = '小字三组';
        key.appendChild(octaveLabel);
        // 桌面端事件（添加触摸锁检查，防止移动端双响）
        key.addEventListener('mousedown', (e) => {
            // 如果是触摸事件触发的合成mousedown，跳过执行
            if (Date.now() - lastPianoTouchTime < PIANO_TOUCH_LOCK_MS) return;
            e.preventDefault();
            handlePianoNoteOnChord(note);
        });
        key.addEventListener('mouseup', () => handlePianoNoteOffChord(note));
        key.addEventListener('mouseleave', () => handlePianoNoteOffChord(note));

        // 移动端触摸事件（按下立即发声，支持滚动）
        let touchStartX = 0;
        let touchStartY = 0;
        let isScrolling = false;
        let hasPlayed = false;

        key.addEventListener('touchstart', (e) => {
            // 记录触摸时间，用于防止合成mousedown双响
            lastPianoTouchTime = Date.now();
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            isScrolling = false;
            hasPlayed = false;

            // 按下时立即发声（关键：按下就播放）
            handlePianoNoteOnChord(note);
            hasPlayed = true;
        }, { passive: true });

        key.addEventListener('touchmove', (e) => {
            const touchX = e.touches[0].clientX;
            const touchY = e.touches[0].clientY;
            const diffX = Math.abs(touchX - touchStartX);
            const diffY = Math.abs(touchY - touchStartY);

            // 如果水平移动距离大于垂直移动，认为是滚动
            if (diffX > diffY && diffX > 10) {
                isScrolling = true;
                // 滚动时停止发声
                if (hasPlayed) {
                    handlePianoNoteOffChord(note);
                    hasPlayed = false;
                }
            }
        }, { passive: true });

        key.addEventListener('touchend', (e) => {
            // 如果已经因为滚动停止了，就不再处理
            if (!isScrolling && hasPlayed) {
                // 点击结束，停止发声
                handlePianoNoteOffChord(note);
            }
        }, { passive: true });
        piano.appendChild(key);
    });
    invalidatePianoMetrics();
    updatePianoMetrics('piano-chord');
    const blackNotes = allNotes.filter(n => n.type === 'black');
    blackNotes.forEach(note => {
        const key = document.createElement('div');
        key.className = 'black-key';
        key.innerHTML = `<span class="note-name">${note.display}</span>`;
        key.dataset.note = note.note;
        key.style.left = calculateBlackKeyLeft(note.position);
        // 桌面端事件（添加触摸锁检查，防止移动端双响）
        key.addEventListener('mousedown', (e) => {
            // 如果是触摸事件触发的合成mousedown，跳过执行
            if (Date.now() - lastPianoTouchTime < PIANO_TOUCH_LOCK_MS) return;
            e.preventDefault();
            handlePianoNoteOnChord(note);
        });
        key.addEventListener('mouseup', () => handlePianoNoteOffChord(note));
        key.addEventListener('mouseleave', () => handlePianoNoteOffChord(note));

        // 移动端触摸事件（按下立即发声，支持滚动）
        let touchStartX = 0;
        let touchStartY = 0;
        let isScrolling = false;
        let hasPlayed = false;

        key.addEventListener('touchstart', (e) => {
            // 记录触摸时间，用于防止合成mousedown双响
            lastPianoTouchTime = Date.now();
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            isScrolling = false;
            hasPlayed = false;

            // 按下时立即发声
            handlePianoNoteOnChord(note);
            hasPlayed = true;
        }, { passive: true });

        key.addEventListener('touchmove', (e) => {
            const touchX = e.touches[0].clientX;
            const touchY = e.touches[0].clientY;
            const diffX = Math.abs(touchX - touchStartX);
            const diffY = Math.abs(touchY - touchStartY);

            // 如果水平移动距离大于垂直移动，认为是滚动
            if (diffX > diffY && diffX > 10) {
                isScrolling = true;
                // 滚动时停止发声
                if (hasPlayed) {
                    handlePianoNoteOffChord(note);
                    hasPlayed = false;
                }
            }
        }, { passive: true });

        key.addEventListener('touchend', (e) => {
            if (!isScrolling && hasPlayed) {
                // 点击结束，停止发声
                handlePianoNoteOffChord(note);
            }
        }, { passive: true });
        piano.appendChild(key);
    });
    // 注意：不在这里调用 applyScaleRestrictionsToPiano()，因为 initScaleDifficultySelector 已经通过 updateChordScaleNotesByLevel 调用了 applyChordScaleRestrictions()
    positionBlackKeys('piano-chord');
}

function initChordDifficultySelector() {
    const select = document.getElementById('difficulty-chord');
    select.innerHTML = '';
    const keys = Object.keys(difficultyConfig).map(k => parseInt(k, 10)).sort((a, b) => a - b);
    keys.forEach(i => { const option = document.createElement('option'); option.value = i; option.textContent = difficultyConfig[i].name; select.appendChild(option); });
    const defaultKey = keys && keys.length ? keys[0] : 1;
    if (!keys.includes(chordAppState.difficulty)) chordAppState.difficulty = defaultKey;
    select.value = chordAppState.difficulty;
    select.addEventListener('change', function () { chordAppState.difficulty = parseInt(this.value); updateChordStatus(difficultyConfig[chordAppState.difficulty].description); initChordButtons(); updateInversionOptions(); });
}

function initScaleDifficultySelector() {
    const select = document.getElementById('scale-difficulty-chord');
    if (!select) return;
    select.innerHTML = '';
    for (let i = 1; i <= 8; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = scaleDifficultyConfig[i].name;
        select.appendChild(option);
    }
    select.value = chordAppState.scaleDifficulty || 1;
    // 使用 updateChordScaleNotesByLevel 来正确初始化并应用琴键限制
    updateChordScaleNotesByLevel(chordAppState.scaleDifficulty || 1);
    select.addEventListener('change', function () {
        const val = parseInt(this.value, 10);
        if (!isNaN(val)) {
            updateChordScaleNotesByLevel(val);
        }
    });
}

function initInversionSelector() {
    const select = document.getElementById('inversion-chord'); if (!select) return; select.addEventListener('change', function () { chordAppState.inversion = this.value; updateChordStatus('已切换转位类型: ' + (this.selectedOptions[0]?.text || this.value)); }); updateInversionOptions();
}

function updateInversionOptions() {
    const select = document.getElementById('inversion-chord'); if (!select) return; select.innerHTML = '';
    const config = difficultyConfig[chordAppState.difficulty] || { chords: [] };
    let maxInv = 0; config.chords.forEach(ch => { const inv = Math.max(0, ch.intervals.length - 1); if (inv > maxInv) maxInv = inv; });
    const allOpt = document.createElement('option'); allOpt.value = 'all'; allOpt.textContent = '全部'; select.appendChild(allOpt);
    const labels = ['原位', '一转', '二转', '三转'];
    for (let i = 0; i <= maxInv; i++) { const o = document.createElement('option'); o.value = String(i); o.textContent = labels[i] || `第${i}转位`; select.appendChild(o); }
    const prev = chordAppState.inversion || 'all'; const exists = Array.from(select.options).some(opt => opt.value === String(prev)); select.value = exists ? String(prev) : 'all'; chordAppState.inversion = select.value;
}

function applyScaleRestrictionsToPiano() {
    const allowed = enrichAllowedNotes(chordAppState.scaleNotes);
    const piano = document.getElementById('piano-chord');
    if (!piano) return;
    const keys = piano.querySelectorAll('.white-key, .black-key');
    keys.forEach(key => {
        const note = key.dataset.note;
        if (!allowed.has(note)) {
            key.classList.add('disabled');
            key.dataset.disabled = 'true';
        } else {
            key.classList.remove('disabled');
            delete key.dataset.disabled;
        }
    });
}

function findCandidatesForChord(chord, allowedSet, allowedInversions) {
    const candidates = [];
    for (let rootIndex = 0; rootIndex < allNotes.length; rootIndex++) {
        for (const inv of allowedInversions) {
            const intervals = chord.intervals.map((it, idx) => (idx < inv ? it + 12 : it));
            const notes = [];
            let ok = true;
            for (const interval of intervals) {
                const idx = rootIndex + interval;
                if (idx < 0 || idx >= allNotes.length) { ok = false; break; }
                const noteObj = allNotes[idx];
                if (!allowedSet.has(noteObj.note)) { ok = false; break; }
                notes.push(noteObj);
            }
            if (ok) candidates.push({ rootIndex, inversion: inv, notes });
        }
    }
    return candidates;
}

function findCandidatesAcrossChords(chordList, allowedSet, allowedInversions) {
    const results = [];
    for (const chord of chordList) { const cands = findCandidatesForChord(chord, allowedSet, allowedInversions); if (cands && cands.length) results.push({ chord, candidates: cands }); }
    return results;
}

function showAdjustmentOptions(message) {
    const statusEl = document.getElementById('status-chord'); if (!statusEl) return; statusEl.innerHTML = '';
    const msgDiv = document.createElement('div'); msgDiv.textContent = message; statusEl.appendChild(msgDiv);
    const btnContainer = document.createElement('div'); btnContainer.style.display = 'flex'; btnContainer.style.gap = '8px'; btnContainer.style.justifyContent = 'center'; btnContainer.style.marginTop = '8px';
    const allowAllBtn = document.createElement('button'); allowAllBtn.className = 'btn'; allowAllBtn.textContent = '允许全部转位'; allowAllBtn.addEventListener('click', () => { autoAllowAllInversions(); });
    const lowerDiffBtn = document.createElement('button'); lowerDiffBtn.className = 'btn'; lowerDiffBtn.textContent = '自动降低难度'; lowerDiffBtn.addEventListener('click', () => { autoLowerDifficulty(); });
    const cancelBtn = document.createElement('button'); cancelBtn.className = 'btn'; cancelBtn.textContent = '取消'; cancelBtn.addEventListener('click', () => { updateChordStatus('已取消调整'); });
    btnContainer.appendChild(allowAllBtn); btnContainer.appendChild(lowerDiffBtn); btnContainer.appendChild(cancelBtn); statusEl.appendChild(btnContainer);
}

function autoAllowAllInversions() { chordAppState.inversion = 'all'; const invSelect = document.getElementById('inversion-chord'); if (invSelect) invSelect.value = 'all'; updateChordStatus('已允许全部转位，正在生成题目...'); setTimeout(() => { playRandomChord(); }, 200); }

function autoLowerDifficulty() {
    const allowedSet = enrichAllowedNotes(chordAppState.scaleNotes);
    const currentInv = chordAppState.inversion; let found = false;
    for (let d = chordAppState.difficulty - 1; d >= 1; d--) {
        const chordList = difficultyConfig[d].chords;
        for (const chord of chordList) {
            const maxInv = Math.max(0, chord.intervals.length - 1);
            let invs = [];
            if (!currentInv || currentInv === 'all') { for (let ii = 0; ii <= maxInv; ii++) invs.push(ii); }
            else { const v = parseInt(currentInv, 10); if (!isNaN(v) && v >= 0 && v <= maxInv) invs = [v]; else invs = [0]; }
            const cands = findCandidatesForChord(chord, allowedSet, invs);
            if (cands && cands.length) {
                chordAppState.difficulty = d; const diffSelect = document.getElementById('difficulty-chord'); if (diffSelect) diffSelect.value = d; initChordButtons(); updateInversionOptions(); updateChordStatus('已自动降低难度至 ' + difficultyConfig[d].name + '，正在生成题目...'); setTimeout(() => playRandomChord(), 200); found = true; break;
            }
        }
        if (found) break;
    }
    if (!found) updateChordStatus('无法通过降低难度找到兼容题目，请尝试允许全部转位或调整调式。');
}

function initChordButtons() {
    const container = document.getElementById('chord-layer'); if (!container) return; container.innerHTML = '';
    const currentDifficultyChords = difficultyConfig[chordAppState.difficulty].chords || [];
    currentDifficultyChords.forEach(chord => {
        const button = document.createElement('button');
        button.className = 'chord-btn';
        button.id = `chord-btn-${chord.type}`; // 添加唯一ID
        button.textContent = chord.name;
        button.dataset.chord = chord.type;
        button.addEventListener('click', () => selectChordType(chord));
        container.appendChild(button);
    });
    updateInversionOptions();
}

function switchChordTab(tabName) {
    document.querySelectorAll('.chord-tab').forEach(tab => tab.classList.remove('active'));
    document.getElementById(`${tabName}-chord-tab`).classList.add('active');
    document.querySelectorAll('.chord-layer').forEach(layer => layer.classList.remove('active'));
    document.getElementById(`${tabName}-chord-layer`).classList.add('active');
}

function resetNoteSelectionState() { chordAppState.selectedNotes = []; }
function invalidatePianoMetrics() { pianoMetrics.spacing = null; pianoMetrics.offset = null; pianoMetrics.whiteWidth = null; }
function updatePianoMetrics(pianoId = 'piano-chord') {
    const piano = document.getElementById(pianoId); if (!piano) return; const whiteKeys = piano.querySelectorAll('.white-key'); if (!whiteKeys.length) return;
    // 使用offsetWidth/offsetLeft（元素内部坐标系，不受zoom影响）
    const firstRectLeft = whiteKeys[0].offsetLeft;
    pianoMetrics.offset = firstRectLeft;
    pianoMetrics.whiteWidth = whiteKeys[0].offsetWidth;
    if (whiteKeys.length > 1) {
        pianoMetrics.spacing = whiteKeys[1].offsetLeft - whiteKeys[0].offsetLeft;
    } else {
        const whiteKeyStyle = window.getComputedStyle(whiteKeys[0]);
        const marginRight = parseFloat(whiteKeyStyle.marginRight || 0);
        pianoMetrics.spacing = pianoMetrics.whiteWidth + marginRight;
    }
    // 读取实际黑键宽度（从CSS），不要硬编码
    const sampleBlack = piano.querySelector('.black-key');
    pianoMetrics.blackWidth = sampleBlack ? sampleBlack.offsetWidth : 30;
}

function calculateBlackKeyLeft(position) {
    if (pianoMetrics.spacing === null || pianoMetrics.offset === null || pianoMetrics.whiteWidth === null) updatePianoMetrics();
    const blackWidth = pianoMetrics.blackWidth || 30;
    if (pianoMetrics.spacing === null || pianoMetrics.offset === null || pianoMetrics.whiteWidth === null) return '0px';
    const halfWhite = pianoMetrics.whiteWidth / 2;
    const halfBlack = blackWidth / 2;
    const offsetAdjustment = 0;
    return `${pianoMetrics.offset + position * pianoMetrics.spacing + halfWhite - halfBlack + offsetAdjustment}px`;
}

function positionBlackKeys(pianoId = 'piano-chord') {
    const piano = document.getElementById(pianoId); if (!piano) return; requestAnimationFrame(() => { updatePianoMetrics(pianoId); const blackKeys = piano.querySelectorAll('.black-key'); blackKeys.forEach(key => { const noteObj = allNotes.find(n => n.note === key.dataset.note); if (noteObj) { key.style.left = calculateBlackKeyLeft(noteObj.position); } }); });
}

function recordNoteSelection(noteObj) {
    if (!Array.isArray(chordAppState.selectedNotes)) chordAppState.selectedNotes = [];
    chordAppState.selectedNotes.push(noteObj);
    const needCount = (chordAppState.currentChord && chordAppState.currentChord.notes && chordAppState.currentChord.notes.length) ? chordAppState.currentChord.notes.length : 3;
    if (chordAppState.selectedNotes.length > needCount) chordAppState.selectedNotes = chordAppState.selectedNotes.slice(-needCount);
    if (chordAppState.selectedNotes.length === 1) updateChordStatus('已记录第一个音，请继续选择后续音'); else updateChordStatus(`已记录 ${chordAppState.selectedNotes.length} 个音，系统将在提交时以最后 ${needCount} 个音作为答案。`);
}

function getNoteIndex(noteName) { return allNotes.findIndex(n => n.note === noteName); }
function getOrderedNoteSelection() { if (!chordAppState.selectedNotes || chordAppState.selectedNotes.length === 0) return null; const sortedNotes = [...chordAppState.selectedNotes].sort((a, b) => getNoteIndex(a.note) - getNoteIndex(b.note)); return sortedNotes; }

function handlePianoClickChord(noteObj) {
    const allowedSet = enrichAllowedNotes(chordAppState.scaleNotes);
    if (chordAppState.currentMode === 'practice' && !allowedSet.has(noteObj.note)) { updateChordStatus('该音不在所选调式内，无法选择'); return; }
    if (chordAppState.currentMode !== 'test') playSingleNote(noteObj.note);
    highlightKey(noteObj.note);
    if (chordAppState.currentFunction === 'pitch') recordNoteSelection(noteObj);
}

function selectChordType(chord) {
    if (chordAppState.currentFunction === 'quality') {
        // 检查是否有当前题目
        if (!chordAppState.currentChord) {
            updateChordStatus('请先点击"随机播放"生成题目！');
            return;
        }

        chordAppState.selectedChordType = chord;
        document.querySelectorAll('.chord-btn').forEach(btn => btn.classList.remove('active'));
        let targetBtn = document.querySelector(`.chord-btn[data-chord="${chord.type}"]`);
        if (!targetBtn) { const all = Array.from(document.querySelectorAll('.chord-btn')); targetBtn = all.find(b => (b.textContent || '').trim() === (chord.name || '').trim()); }
        if (targetBtn) {
            targetBtn.classList.add('active');
            // 保存按钮ID，用于提交答案时高亮
            chordAppState.selectedChordType.buttonId = targetBtn.id;
        }
        updateChordStatus(`已选择 ${chord.name}，请点击提交答案`);
    }
}

window._melodyKeyHighlightTimers = window._melodyKeyHighlightTimers || [];
function highlightKey(note) {
    // 只高亮当前可见页面的琴键
    const currentPage = document.querySelector('.page.active');
    if (!currentPage) return;

    const key = currentPage.querySelector(`[data-note="${note}"]`);
    if (key) {
        key.classList.add('active');
    }
}

function removeHighlightKey(note) {
    // 只移除当前可见页面的琴键高亮
    const currentPage = document.querySelector('.page.active');
    if (!currentPage) return;

    const key = currentPage.querySelector(`[data-note="${note}"]`);
    if (key) {
        key.classList.remove('active');
    }
}

function highlightChordNotes(notes) {
    const currentPage = document.querySelector('.page.active');
    if (!currentPage) return;
    notes.forEach(note => {
        const key = currentPage.querySelector(`[data-note="${note}"]`);
        if (key) key.classList.add('active');
    });
}

function clearAllHighlights() {
    const currentPage = document.querySelector('.page.active');
    if (!currentPage) return;
    currentPage.querySelectorAll('.white-key.active, .black-key.active').forEach(key => key.classList.remove('active'));
}

window._melodyScheduledHighlightTimers = window._melodyScheduledHighlightTimers || [];
function scheduleKeyHighlight(note, time) {
    const delay = Math.max(0, (time - window.audioContext.currentTime) * 1000);
    const tid = setTimeout(() => {
        highlightKey(note);
        const idx = window._melodyScheduledHighlightTimers.indexOf(tid);
        if (idx !== -1) window._melodyScheduledHighlightTimers.splice(idx, 1);
    }, delay);
    window._melodyScheduledHighlightTimers.push(tid);
} function clearScheduledHighlights() { if (window._melodyScheduledHighlightTimers && window._melodyScheduledHighlightTimers.length) { window._melodyScheduledHighlightTimers.forEach(id => clearTimeout(id)); window._melodyScheduledHighlightTimers = []; } if (window._melodyKeyHighlightTimers && window._melodyKeyHighlightTimers.length) { window._melodyKeyHighlightTimers.forEach(id => clearTimeout(id)); window._melodyKeyHighlightTimers = []; } clearAllHighlights(); }




function playChord() {
    const args = Array.from(arguments);
    const notes = Array.isArray(args[0]) ? args[0] : args;
    if (!notes || notes.length === 0) return;
    chordAppState.isPlaying = true;
    ensureAudioReady().then(() => {
        // 和弦用时值 = 2 拍，按该模块 BPM 换算（默认 65）
        const duration = practiceBeatSeconds('chord') * 2;
        notes.forEach(note => {
            playNoteWithWebAudio(note, duration, 0.8);
        });
        setTimeout(() => {
            chordAppState.isPlaying = false;
        }, duration * 1000 + 40);
    }).catch(err => {
        console.warn('音频播放失败：', err);
        chordAppState.isPlaying = false;
    });
}

function playChordMelodic() {
    const args = Array.from(arguments);
    const notes = Array.isArray(args[0]) ? args[0] : args;
    if (!notes || notes.length === 0) return;
    chordAppState.isPlaying = true;
    ensureAudioReady().then(() => {
        // 逐音播放按该模块 BPM：每音 1 拍，间隔 1 拍（默认 65）
        const beat = practiceBeatSeconds('chord');
        const step = beat * 1000; // 每个音符间隔 1 拍
        const duration = beat * 0.95; // 每个音符持续 0.95 拍，留出断开感

        // 使用 setTimeout 实现逐音播放
        notes.forEach((note, i) => {
            setTimeout(() => {
                playNoteWithWebAudio(note, duration);
            }, i * step);
        });

        // 播放完成后重置状态
        setTimeout(() => {
            chordAppState.isPlaying = false;
        }, (notes.length - 1) * step + duration * 1000 + 100);
    }).catch(err => {
        console.warn('和弦旋律播放失败：', err);
        chordAppState.isPlaying = false;
    });
}

function playSingleNote(note) {
    ensureAudioReady().then(() => {
        playNoteWithWebAudio(note, 1.5, 1.0);
    }).catch(err => {
        console.warn('单音播放失败：', err);
    });
}

function generateRandomChord() {
    const config = difficultyConfig[chordAppState.difficulty];
    const availableChords = config.chords;
    if (availableChords.length === 0) { updateChordStatus('当前难度没有可用的和弦'); return null; }
    const chord = availableChords[Math.floor(Math.random() * availableChords.length)];
    const allowed = enrichAllowedNotes(chordAppState.scaleNotes);
    const candidates = [];
    let allowedInversions = [];
    if (!chordAppState.inversion || chordAppState.inversion === 'all') for (let i = 0; i < chord.intervals.length; i++) allowedInversions.push(i); else { const v = parseInt(chordAppState.inversion, 10); if (!isNaN(v)) allowedInversions = [v]; else allowedInversions = [0]; }
    for (let rootIndex = 0; rootIndex < allNotes.length; rootIndex++) {
        for (const inv of allowedInversions) {
            const intervals = chord.intervals.map((it, idx) => idx < inv ? it + 12 : it);
            const notes = []; let ok = true;
            for (const interval of intervals) { const idx = rootIndex + interval; if (idx < 0 || idx >= allNotes.length) { ok = false; break; } const noteObj = allNotes[idx]; if (!allowed.has(noteObj.note)) { ok = false; break; } notes.push(noteObj); }
            if (ok) candidates.push({ rootIndex, inversion: inv, notes });
        }
    }
    if (candidates.length === 0) { showAdjustmentOptions('无法根据所选调式与转位生成和弦，请调整设置或使用下列自动调整选项：'); return null; }
    // 优先选出现次数最少的和弦（避免重复）
    const minCount = Math.min(...candidates.map(c => chordAppState.chordOccurrences[chord.name + '|' + allNotes[c.rootIndex].note] || 0));
    const leastUsed = candidates.filter(c => (chordAppState.chordOccurrences[chord.name + '|' + allNotes[c.rootIndex].note] || 0) === minCount);
    const chosen = leastUsed[Math.floor(Math.random() * leastUsed.length)];
    const rootNote = allNotes[chosen.rootIndex];
    const sortedNotes = chosen.notes.sort((a, b) => allNotes.findIndex(n => n.note === a.note) - allNotes.findIndex(n => n.note === b.note));
    return { chord: chord, rootNote: rootNote, notes: sortedNotes };
}

function playRandomChord() {
    if (chordAppState.isPlaying) return;
    const chordData = generateRandomChord();
    if (!chordData) {
        console.error('generateRandomChord returned null/undefined');
        return;
    }

    console.log('Generated chordData:', chordData);
    console.log('chordData.type:', chordData.type);

    chordAppState.currentChord = chordData;
    const chordKey = chordData.chord.name + '|' + chordData.rootNote.note;
    chordAppState.chordOccurrences[chordKey] = (chordAppState.chordOccurrences[chordKey] || 0) + 1;
    resetNoteSelectionState();
    chordAppState.selectedChordType = null;
    document.querySelectorAll('.chord-btn').forEach(btn => btn.classList.remove('active'));
    clearTestResult();
    clearAllHighlights();
    const noteNames = chordData.notes.map(note => note.note);
    playChord(noteNames);
    if (chordAppState.currentFunction === 'pitch') {
        updateChordStatus('请点击低、中、高音，系统会在提交时以最后三次点击为答案');
    } else {
        updateChordStatus('请选择和弦性质，确认后点击提交答案');
    }
}

function playCurrentChord() { if (chordAppState.currentChord && !chordAppState.isPlaying) { clearTestResult(); const noteNames = chordAppState.currentChord.notes.map(note => note.note); playChord(noteNames); } }

// 检查音准听辨答案
function checkPitchAnswer() {
    if (!chordAppState.currentChord) {
        updateChordStatus('请先播放一个和弦！');
        return;
    }

    // 获取用户选择的音符（最后3个）
    const userNotes = chordAppState.selectedNotes || [];
    if (userNotes.length < 3) {
        updateChordStatus(`请再选择${3 - userNotes.length}个音`);
        return;
    }

    // 取最后3个音符作为答案
    const lastThreeNotes = userNotes.slice(-3);

    // 对正确答案进行排序（从低到高）
    const correctNotes = chordAppState.currentChord.notes.map(n => n.note);
    const sortedCorrectNotes = [...correctNotes].sort((a, b) => getNoteIndex(a) - getNoteIndex(b));

    // 对用户选择的音符进行排序（从低到高）
    const sortedUserNotes = [...lastThreeNotes].sort((a, b) => getNoteIndex(a) - getNoteIndex(b));

    // 比较两个答案是否相同（考虑等音）
    const isCorrect = (
        (sortedUserNotes[0] === sortedCorrectNotes[0] || areEnharmonic(sortedUserNotes[0], sortedCorrectNotes[0])) &&
        (sortedUserNotes[1] === sortedCorrectNotes[1] || areEnharmonic(sortedUserNotes[1], sortedCorrectNotes[1])) &&
        (sortedUserNotes[2] === sortedCorrectNotes[2] || areEnharmonic(sortedUserNotes[2], sortedCorrectNotes[2]))
    );

    // 仅高亮用户提交的答案，不播放答案声音
    lastThreeNotes.forEach(note => {
        highlightKey(note);
    });

    // 记录学习数据（练习模式和测试模式都记录）
    learningManager.recordResult('chord', {
        question: chordAppState.currentChord.chord.name,
        chordType: chordAppState.currentChord.chord.name,
        correct: isCorrect,
        userAnswer: sortedUserNotes.join(' + '),
        correctAnswer: sortedCorrectNotes.join(' + '),
        mode: 'pitch',
        difficulty: chordAppState.scaleDifficulty || 1,
        learningMode: chordAppState.currentMode || 'practice'
    });

    // 测试模式下记录成绩并自动出下一题
    if (chordAppState.currentMode === 'test') {
        console.log('[checkPitchAnswer] 测试模式 - 答题前:', {
            totalQuestions: chordAppState.totalQuestions,
            correct: chordAppState.correct,
            wrong: chordAppState.wrong,
            score: chordAppState.score
        });

        chordAppState.totalQuestions++;

        if (isCorrect) {
            chordAppState.correct++;
            chordAppState.score += 5; // 每题5分，满分100分（20题）
            updateChordStatus(`✅ 回答正确！+5分`);
            console.log('[checkPitchAnswer] 答对！新成绩:', { score: chordAppState.score, correct: chordAppState.correct });
        } else {
            chordAppState.wrong++;
            // 记录错题 - 保存字符串即可，用于显示
            chordAppState.errorChords.push({
                correctChord: chordAppState.currentChord,
                selectedNotes: lastThreeNotes.map(n => ({
                    note: n,
                    display: n
                }))
            });
            updateChordStatus(`❌ 回答错误。正确答案是：${sortedCorrectNotes.join(' + ')}`);
            console.log('[checkPitchAnswer] 答错！新成绩:', { wrong: chordAppState.wrong });
        }

        updateChordStats();

        // 检查是否达到20题
        if (chordAppState.totalQuestions >= 20) {
            // 20题结束，自动结束测试
            setTimeout(() => {
                endChordTestMode();
            }, 2000);
        } else {
            // 测试模式下自动出下一题（2秒后）
            setTimeout(() => {
                playRandomChord();
                resetNoteSelectionState();
            }, 2000);
        }
    } else {
        // 练习模式：显示对错反馈
        if (isCorrect) {
            updateChordStatus('✅ 回答正确！');
        } else {
            updateChordStatus(`❌ 回答错误。正确答案是：${sortedCorrectNotes.join(' + ')}`);
        }
    }

    // 清空用户选择
    chordAppState.selectedNotes = [];
}

// 检查性质听辨答案
function checkQualityAnswer() {
    console.log('checkQualityAnswer called');
    console.log('selectedChordType:', chordAppState.selectedChordType);
    console.log('selectedNotes:', chordAppState.selectedNotes);
    console.log('currentChord:', chordAppState.currentChord);

    // 检查是否有当前和弦题目
    if (!chordAppState.currentChord) {
        updateChordStatus('请先点击“随机播放”生成题目！');
        return;
    }

    // 检查和弦题目是否有type属性
    if (!chordAppState.currentChord.chord || !chordAppState.currentChord.chord.type) {
        console.error('currentChord.chord.type is undefined:', chordAppState.currentChord);
        updateChordStatus('题目数据异常，请重新点击“随机播放”生成题目！');
        return;
    }

    if (!chordAppState.selectedChordType) {
        updateChordStatus('请先选择一个和弦性质！');
        return;
    }

    // 检查selectedChordType是否有name属性
    if (!chordAppState.selectedChordType.name) {
        console.error('selectedChordType.name is undefined:', chordAppState.selectedChordType);
        updateChordStatus('和弦性质数据异常，请重新选择和弦性质！');
        return;
    }

    // 判断是否正确
    const isCorrect = chordAppState.selectedChordType.name === chordAppState.currentChord.chord.name;

    // 高亮用户选择的和弦性质按钮
    if (chordAppState.selectedChordType && chordAppState.selectedChordType.buttonId) {
        const qualityBtn = document.getElementById(chordAppState.selectedChordType.buttonId);
        if (qualityBtn) {
            qualityBtn.classList.add('active');
        }
    }

    // 记录学习数据（练习模式和测试模式都记录）
    learningManager.recordResult('chord', {
        question: chordAppState.currentChord.chord.name,
        chordType: chordAppState.currentChord.chord.name,
        correct: isCorrect,
        userAnswer: chordAppState.selectedChordType.name,
        correctAnswer: chordAppState.currentChord.chord.name,
        mode: 'quality',
        difficulty: chordAppState.difficulty || 1,
        learningMode: chordAppState.currentMode || 'practice'
    });

    // 测试模式下记录成绩并自动出下一题
    if (chordAppState.currentMode === 'test') {
        console.log('[checkQualityAnswer] 测试模式 - 答题前:', {
            totalQuestions: chordAppState.totalQuestions,
            correct: chordAppState.correct,
            wrong: chordAppState.wrong,
            score: chordAppState.score
        });

        chordAppState.totalQuestions++;

        if (isCorrect) {
            chordAppState.correct++;
            chordAppState.score += 5; // 每题5分，满分100分（20题）
            updateChordStatus(`✅ 回答正确！+5分`);
            console.log('[checkQualityAnswer] 答对！新成绩:', { score: chordAppState.score, correct: chordAppState.correct });
        } else {
            chordAppState.wrong++;
            // 记录错题 - 性质听辨不记录琴键选择
            chordAppState.errorChords.push({
                correctChord: chordAppState.currentChord,
                selectedChordType: chordAppState.selectedChordType
            });
            updateChordStatus(`❌ 回答错误。正确答案是：${chordAppState.currentChord.chord.name}`);
            console.log('[checkQualityAnswer] 答错！新成绩:', { wrong: chordAppState.wrong });
        }

        updateChordStats();

        // 检查是否达到20题
        if (chordAppState.totalQuestions >= 20) {
            // 20题结束，自动结束测试
            setTimeout(() => {
                endChordTestMode();
            }, 2000);
        } else {
            // 测试模式下自动出下一题（2秒后）
            setTimeout(() => {
                playRandomChord();
                resetNoteSelectionState();
                chordAppState.selectedChordType = null;
            }, 2000);
        }
    } else {
        // 练习模式：显示对错反馈
        if (isCorrect) {
            updateChordStatus('✅ 回答正确！');
        } else {
            updateChordStatus(`❌ 回答错误。正确答案是：${chordAppState.currentChord.chord.name}`);
        }
    }

    // 清空用户选择（性质听辨只清空和弦性质选择）
    chordAppState.selectedChordType = null;
}

function submitAnswer() {
    console.log('submitAnswer called, currentFunction:', chordAppState.currentFunction);
    if (chordAppState.currentFunction === 'pitch') {
        console.log('Calling checkPitchAnswer');
        checkPitchAnswer();
    } else {
        console.log('Calling checkQualityAnswer');
        checkQualityAnswer();
    }
}

function showAnswer() {
    if (!chordAppState.currentChord) {
        updateChordStatus('请先播放一个和弦！');
        return;
    }

    if (chordAppState.currentFunction === 'pitch') {
        // 音准听辨：高亮+出声正确答案的音符
        clearAllHighlights();
        const noteNames = chordAppState.currentChord.notes.map(note => note.note);
        highlightChordNotes(noteNames);
        playChord(noteNames);
        updateChordStatus(`正确答案：${chordAppState.currentChord.notes.map(n => n.display.replace('<br>', '/')).join(' - ')}，已高亮并播放`);
    } else {
        // 性质听辨：高亮正确答案的和弦性质按钮 + 高亮+出声正确答案的音符
        clearAllHighlights();

        // 高亮正确的和弦性质按钮
        const correctChordType = chordAppState.currentChord.chord.type;
        const correctBtn = document.querySelector(`.chord-btn[data-chord="${correctChordType}"]`);
        if (correctBtn) {
            correctBtn.classList.add('active');
        }

        // 高亮+出声正确答案的音符
        const noteNames = chordAppState.currentChord.notes.map(note => note.note);
        highlightChordNotes(noteNames);
        playChord(noteNames);

        updateChordStatus(`正确答案：${chordAppState.currentChord.chord.name}，已高亮并播放`);
    }
}

// 结束和弦测试模式
function endChordTestMode() {
    chordAppState.currentMode = 'practice';
    chordAppState.testInProgress = false;
    chordAppState.testEndTime = new Date();

    const endBtn = document.getElementById('end-test-btn-chord');
    if (endBtn) endBtn.style.display = 'none';

    updateChordStatus('测试已结束');

    // 隐藏计分板和计时器
    const statsPanel = document.getElementById('stats-panel-chord');
    if (statsPanel) statsPanel.style.display = 'none';

    const timePanel = document.getElementById('time-panel-chord');
    if (timePanel) timePanel.style.display = 'none';

    // 停止计时器
    stopTimeUpdate();
    stopChordElapsedTimeTimer();

    // 更新风云榜单
    updateChordLeaderboard();
    recordModuleTestAssessment('chord', chordAppState, 100, {
        function: chordAppState.currentFunction,
        scale: chordAppState.currentScale
    });

    // 测试模式按得分率分层奖励经验
    awardTestXp(chordAppState.totalQuestions > 0 ? Math.round(chordAppState.correct / chordAppState.totalQuestions * 100) : 0);

    // 隐藏钢琴、按钮和练习说明，显示测试结果
    const pianoContainer = document.getElementById('piano-container-chord');
    const playControls = document.getElementById('play-controls-chord');
    const testEndContent = document.getElementById('chord-test-end-content');
    const buttonsContainer = document.getElementById('chord-buttons-container');

    if (pianoContainer) pianoContainer.style.display = 'none';
    if (playControls) playControls.style.display = 'none';
    if (buttonsContainer) buttonsContainer.style.display = 'none';
    if (testEndContent) testEndContent.style.display = 'block';

    // 隐藏风云榜单
    const leaderboardContent = document.getElementById('leaderboard-content-chord');
    if (leaderboardContent) leaderboardContent.style.display = 'none';

    // 隐藏练习说明
    const instructions = document.querySelector('#practice-test-content-chord .practice-instructions');
    if (instructions) instructions.style.display = 'none';

    // 显示测试结果分析
    showChordTestEndPage();
}

function showChordTestAnalysis() {
    const testAnalysis = document.getElementById('test-analysis-chord'); let analysisHTML = `
        <h3>测试结果分析</h3>
        <div class="analysis-section">
            <h4>📊 测试概况</h4>
            <p>本次测试共完成 20 题，答对 ${chordAppState.correct} 题，正确率 ${Math.round(chordAppState.correct / 20 * 100)}%。</p>
            <p>音准听辨：${chordAppState.pitchCorrect}/10 正确</p>
            <p>性质听辨：${chordAppState.qualityCorrect}/10 正确</p>
        </div>
    `;
    if (chordAppState.errorChords.length > 0) {
        analysisHTML += `
            <div class="analysis-section">
                <h4>⚠️ 高频错误和弦</h4>
                <p>您对以下和弦的辨识需要加强：</p>
                <ul>`;
        const errorCounts = {};
        chordAppState.errorChords.forEach(error => { const chordName = error.correctChord.chord.name; errorCounts[chordName] = (errorCounts[chordName] || 0) + 1; });
        const highErrorChords = Object.entries(errorCounts).sort((a, b) => b[1] - a[1]).slice(0, 3);
        highErrorChords.forEach(([chord, count]) => { analysisHTML += `<li>${chord} (错误 ${count} 次)</li>`; });
        analysisHTML += `</ul></div>`;
    }
    analysisHTML += `
        <div class="analysis-section">
            <h4>💡 学习建议</h4>
            <p>1. 针对高频错误和弦进行专项练习</p>
            <p>2. 尝试在钢琴上反复弹奏这些和弦，加深印象</p>
            <p>3. 练习时注意区分不同和弦的色彩差异</p>
            <p>4. 保持每天练习，逐步提高和弦辨识能力</p>
        </div>
    `;
    testAnalysis.innerHTML = analysisHTML; testAnalysis.style.display = 'block';
}

function setChordInteractiveVisibility(visible) { const functionTabs = document.querySelector('.function-tabs'); const pianoContainer = document.getElementById('piano-container-chord'); const qualityButtons = document.getElementById('chord-buttons-container'); const playControls = document.getElementById('play-controls-chord'); if (functionTabs) functionTabs.style.display = visible ? 'flex' : 'none'; if (pianoContainer) pianoContainer.style.display = visible ? 'block' : 'none'; if (playControls) playControls.style.display = visible ? 'flex' : 'none'; if (qualityButtons) { if (visible && chordAppState.currentFunction === 'quality') qualityButtons.style.display = 'block'; else qualityButtons.style.display = 'none'; } }

function setSingleInteractiveVisibility(visible) { const pianoContainer = document.getElementById('piano-container-single'); const playControls = document.getElementById('play-controls-single'); if (pianoContainer) pianoContainer.style.display = visible ? 'block' : 'none'; if (playControls) playControls.style.display = visible ? 'flex' : 'none'; }

function setIntervalInteractiveVisibility(visible) { const pianoContainer = document.getElementById('piano-container-interval'); const playControls = document.getElementById('play-controls-interval'); if (pianoContainer) pianoContainer.style.display = visible ? 'block' : 'none'; if (playControls) playControls.style.display = visible ? 'flex' : 'none'; }

function setMelodyInteractiveVisibility(visible) { const pianoContainer = document.getElementById('piano-container-melody'); const playControls = document.getElementById('play-controls-melody'); if (pianoContainer) pianoContainer.style.display = visible ? 'block' : 'none'; if (playControls) playControls.style.display = visible ? 'flex' : 'none'; }

function setRhythmInteractiveVisibility(visible) { const rhythmArea = document.getElementById('rhythm-area'); const playControls = document.getElementById('play-controls-rhythm'); if (rhythmArea) rhythmArea.style.display = visible ? 'block' : 'none'; if (playControls) playControls.style.display = visible ? 'flex' : 'none'; }

// ==================== 按钮状态管理 ====================

function updateChordButtonStates() { const randomPlayBtn = document.getElementById('random-play-btn-chord'); const playBtn = document.getElementById('play-btn-chord'); const melodicBtn = document.getElementById('play-melodic-btn-chord'); const submitBtn = document.getElementById('submit-btn-chord'); const endTestBtn = document.getElementById('end-test-btn-chord'); const unitTestBtn = document.getElementById('unit-test-btn-chord'); const showAnswerBtn = document.getElementById('show-answer-btn-chord'); if (chordAppState.currentMode === 'practice') { if (randomPlayBtn) randomPlayBtn.disabled = false; if (playBtn) playBtn.disabled = false; if (melodicBtn) melodicBtn.disabled = false; if (submitBtn) submitBtn.disabled = false; if (endTestBtn) endTestBtn.style.display = 'none'; if (showAnswerBtn) showAnswerBtn.disabled = false; } else if (chordAppState.currentMode === 'test') { if (randomPlayBtn) randomPlayBtn.disabled = true; if (playBtn) playBtn.disabled = false; if (melodicBtn) melodicBtn.disabled = true; if (submitBtn) submitBtn.disabled = false; if (endTestBtn) endTestBtn.style.display = 'block'; if (showAnswerBtn) showAnswerBtn.disabled = true; } }

// ==================== 模式切换功能 ====================

function switchToPitchIdentificationChord() {
    chordAppState.currentFunction = 'pitch';
    const b1 = document.getElementById('pitch-identification-btn-chord');
    const b2 = document.getElementById('quality-identification-btn-chord');
    if (b1) b1.classList.add('active');
    if (b2) b2.classList.remove('active');
    const cb = document.getElementById('chord-buttons-container');

    // 如果在榜单模式，不显示性质按钮容器
    if (chordAppState.currentMode === 'leaderboard') {
        if (cb) cb.style.display = 'none';
        // 重新渲染榜单
        renderChordLeaderboard();
    } else {
        if (cb) cb.style.display = 'none';
    }

    // 音准听辨模式下始终显示钢琴键盘（包括测试模式）
    const pianoContainer = document.getElementById('piano-container-chord');
    if (pianoContainer) pianoContainer.style.display = 'block';

    resetNoteSelectionState();
    clearAllHighlights(); // 清除所有高亮
    updateChordStatus('请点击低、中、高音，最后三次点击的琴键将作为提交答案');
}

function switchToQualityIdentificationChord() {
    chordAppState.currentFunction = 'quality';
    const b1 = document.getElementById('quality-identification-btn-chord');
    const b2 = document.getElementById('pitch-identification-btn-chord');
    if (b1) b1.classList.add('active');
    if (b2) b2.classList.remove('active');
    resetNoteSelectionState();
    clearAllHighlights(); // 清除所有高亮
    const cb = document.getElementById('chord-buttons-container');

    // 如果在榜单模式，不显示性质按钮容器
    if (chordAppState.currentMode === 'leaderboard') {
        if (cb) cb.style.display = 'none';
        // 重新渲染榜单
        renderChordLeaderboard();
    } else {
        if (cb) cb.style.display = 'block';
    }

    // 性质听辨测试模式下隐藏钢琴键盘
    const pianoContainer = document.getElementById('piano-container-chord');
    if (chordAppState.currentMode === 'test') {
        if (pianoContainer) pianoContainer.style.display = 'none';
    } else {
        if (pianoContainer) pianoContainer.style.display = 'block';
    }

    updateChordStatus('请选择和弦性质，确认后点击提交答案');
}

// 开始和弦练习模式
function startChordPracticeMode() {
    chordAppState.currentMode = 'practice';
    chordAppState.testInProgress = false;

    // 隐藏计分板和时间面板
    const statsPanel = document.getElementById('stats-panel-chord');
    if (statsPanel) statsPanel.style.display = 'none';

    const timePanel = document.getElementById('time-panel-chord');
    if (timePanel) timePanel.style.display = 'none';

    // 显示练习说明
    const instructions = document.querySelector('#practice-test-content-chord .practice-instructions');
    if (instructions) instructions.style.display = 'block';

    // 隐藏测试结束内容和榜单
    const testEndContent = document.getElementById('chord-test-end-content');
    if (testEndContent) testEndContent.style.display = 'none';

    const leaderboardContent = document.getElementById('leaderboard-content-chord');
    if (leaderboardContent) leaderboardContent.style.display = 'none';

    // 显示钢琴和按钮
    setChordInteractiveVisibility(true);

    // 更新状态
    const config = difficultyConfig[chordAppState.difficulty];
    updateChordStatus(`已切换到练习模式 - ${config.name}：${config.description}`);

    // 清除测试结果
    clearTestResult();

    // 更新按钮状态
    updateChordButtonStates();

    // 停止计时器
    stopTimeUpdate();
    stopChordElapsedTimeTimer();
}

// 开始和弦测试模式
function startChordTestMode() {
    if (!chordAppState.userInfo.saved) {
        userManager.showSaveStatus('未保存学生信息（可跳过）', 'error');
        setTimeout(() => userManager.hideSaveStatus(), 1800);
    }

    chordAppState.currentMode = 'test';
    chordAppState.testInProgress = true;
    chordAppState.score = 0;
    chordAppState.correct = 0;
    chordAppState.wrong = 0;
    chordAppState.totalQuestions = 0;
    chordAppState.pitchCorrect = 0;
    chordAppState.qualityCorrect = 0;
    chordAppState.errorChords = [];
    chordAppState.chordOccurrences = {}; // 重置重复计数
    resetNoteSelectionState();
    chordAppState.selectedChordType = null;
    chordAppState.testStartTime = new Date();

    // 隐藏练习说明
    const instructions = document.querySelector('#practice-test-content-chord .practice-instructions');
    if (instructions) instructions.style.display = 'none';

    // 显示计分板和时间面板
    const statsPanel = document.getElementById('stats-panel-chord');
    if (statsPanel) statsPanel.style.display = 'flex';

    const timePanel = document.getElementById('time-panel-chord');
    if (timePanel) timePanel.style.display = 'block';

    // 隐藏测试结束内容和榜单
    const testEndContent = document.getElementById('chord-test-end-content');
    if (testEndContent) testEndContent.style.display = 'none';

    const leaderboardContent = document.getElementById('leaderboard-content-chord');
    if (leaderboardContent) leaderboardContent.style.display = 'none';

    // 启动计时器
    startTimeUpdate();
    startChordElapsedTimeTimer();

    // 更新统计和进度
    updateChordStats();
    updateChordProgress();

    // 更新按钮状态
    updateChordButtonStates();

    // 如果是性质听辨测试模式，隐藏钢琴键盘
    if (chordAppState.currentFunction === 'quality') {
        const pianoContainer = document.getElementById('piano-container-chord');
        if (pianoContainer) pianoContainer.style.display = 'none';
    }

    // 自动出第一题
    playRandomChord();

    updateChordStatus('测试已开始，请认真听题并作答');
}

// ==================== 时间管理功能 ====================
function startTimeUpdate() {
    if (chordAppState.testTimer) clearInterval(chordAppState.testTimer);
    chordAppState.testTimer = setInterval(() => { updateCurrentTime(); }, 1000);
    updateCurrentTime();
}

function stopTimeUpdate() {
    if (chordAppState.testTimer) {
        clearInterval(chordAppState.testTimer);
        chordAppState.testTimer = null;
    }
}

function updateCurrentTime() {
    const timeDisplay = document.getElementById('current-time-chord');
    if (timeDisplay) {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        timeDisplay.textContent = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    }
}

// 启动和弦用时计时器
function startChordElapsedTimeTimer() {
    // 先停止之前的计时器（防止重复启动）
    stopChordElapsedTimeTimer();

    chordAppState.elapsedTime = 0;
    updateChordElapsedTimeDisplay();

    chordAppState.elapsedTimeTimer = setInterval(() => {
        chordAppState.elapsedTime += 0.01; // 每 10 毫秒增加

        // 保护机制：如果用时超过 60 分钟（3600秒），自动停止
        if (chordAppState.elapsedTime > 3600) {
            console.warn('⚠️ 测试用时超过60分钟，自动停止计时器');
            stopChordElapsedTimeTimer();
            updateChordStatus('测试时间过长，已自动结束。请重新开始测试。');
            setTimeout(() => endChordTestMode(), 2000);
            return;
        }

        updateChordElapsedTimeDisplay();
    }, 10);
}

// 停止和弦用时计时器
function stopChordElapsedTimeTimer() {
    if (chordAppState.elapsedTimeTimer) {
        clearInterval(chordAppState.elapsedTimeTimer);
        chordAppState.elapsedTimeTimer = null;
    }
}

// 更新和弦用时显示
function updateChordElapsedTimeDisplay() {
    const elapsedTimeDisplay = document.getElementById('elapsed-time-chord');
    if (elapsedTimeDisplay) {
        const totalSeconds = chordAppState.elapsedTime;
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        const display = `${String(minutes).padStart(2, '0')}:${seconds.toFixed(2).padStart(5, '0')}`;
        elapsedTimeDisplay.textContent = display;
    }
}

function resetChordTestProgress() { if (confirm('确定要清零测试进度吗？这将重置所有分数和进度。')) { chordAppState.score = 0; chordAppState.correct = 0; chordAppState.wrong = 0; chordAppState.totalQuestions = 0; chordAppState.pitchCorrect = 0; chordAppState.qualityCorrect = 0; chordAppState.errorChords = []; chordAppState.testStartTime = new Date(); chordAppState.testEndTime = null; updateChordStats(); updateChordProgress(); if (chordAppState.currentMode === 'test') playRandomChord(); updateChordStatus('测试进度已清零，重新开始测试'); } }

function startChordUnitTestMode() { alert('单元测验功能正在开发中，敬请期待！'); return; }

// 显示和弦测试结束页（在当前页面内显示）
function showChordTestEndPage() {
    // 调试信息：打印当前成绩状态
    console.log('=== 测试结束页显示 ===');
    console.log('score:', chordAppState.score);
    console.log('correct:', chordAppState.correct);
    console.log('wrong:', chordAppState.wrong);
    console.log('totalQuestions:', chordAppState.totalQuestions);
    console.log('elapsedTime:', chordAppState.elapsedTime);
    console.log('errorChords.length:', chordAppState.errorChords.length);

    // 填充学生信息
    document.getElementById('end-school-chord').textContent = chordAppState.userInfo.school;
    document.getElementById('end-major-class-chord').textContent = chordAppState.userInfo.majorClass;
    document.getElementById('end-name-chord').textContent = chordAppState.userInfo.name;
    document.getElementById('end-teacher-chord').textContent = chordAppState.userInfo.teacher;
    document.getElementById('end-total-score-chord').textContent = chordAppState.score;

    // 填充测试结束时间
    const endTime = chordAppState.testEndTime || new Date();
    const fmt = (d) => {
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        const hh = String(d.getHours()).padStart(2, '0');
        const mm = String(d.getMinutes()).padStart(2, '0');
        const ss = String(d.getSeconds()).padStart(2, '0');
        return `${y}-${m}-${day} ${hh}:${mm}:${ss}`;
    };
    document.getElementById('end-time-chord').textContent = fmt(endTime);

    // 生成分析内容
    generateChordAnalysisContent();

    // 隐藏钢琴、按钮、练习说明和状态消息
    const pianoContainer = document.getElementById('piano-container-chord');
    if (pianoContainer) pianoContainer.style.display = 'none';

    const playControls = document.getElementById('play-controls-chord');
    if (playControls) playControls.style.display = 'none';

    const buttonsContainer = document.getElementById('chord-buttons-container');
    if (buttonsContainer) buttonsContainer.style.display = 'none';

    const instructions = document.querySelector('#practice-test-content-chord .practice-instructions');
    if (instructions) instructions.style.display = 'none';

    // 隐藏状态消息
    const statusMessage = document.getElementById('status-chord');
    if (statusMessage) statusMessage.style.display = 'none';

    // 显示测试结束内容
    const testEndContent = document.getElementById('chord-test-end-content');
    if (testEndContent) testEndContent.style.display = 'block';
}

function generateChordAnalysisContent() {
    const analysisContent = document.getElementById('analysis-content-chord');
    let analysisHTML = '';

    // 成绩统计
    analysisHTML += `<div class="analysis-section">`;
    analysisHTML += `<h4>成绩统计</h4>`;

    // 第一行：总题数 + 正确题数 + 错误题数
    analysisHTML += `<div class="stats-row">`;
    analysisHTML += `<span><strong>总题数：</strong>${chordAppState.totalQuestions} 题</span>`;
    analysisHTML += `<span><strong>正确题数：</strong>${chordAppState.correct} 题</span>`;
    analysisHTML += `<span><strong>错误题数：</strong>${chordAppState.wrong} 题</span>`;
    analysisHTML += `</div>`;

    // 第二行：正确率 + 用时
    const accuracy = chordAppState.totalQuestions > 0
        ? ((chordAppState.correct / chordAppState.totalQuestions) * 100).toFixed(1)
        : 0;
    const elapsedSeconds = chordAppState.elapsedTime || 0;
    const minutes = Math.floor(elapsedSeconds / 60);
    const seconds = (elapsedSeconds % 60).toFixed(2);
    const timeStr = `${minutes.toString().padStart(2, '0')}:${seconds.padStart(5, '0')}`;

    analysisHTML += `<div class="stats-row">`;
    analysisHTML += `<span><strong>正确率：</strong>${accuracy}%</span>`;
    analysisHTML += `<span><strong>用时：</strong>${timeStr}</span>`;
    analysisHTML += `</div>`;

    analysisHTML += `</div>`;

    // 测试评语（追加，不是覆盖）
    if (chordAppState.score === 100) {
        analysisHTML += `
            <div class="analysis-section">
                <h4>🎉 完美表现！</h4>
                <p>您在本次和弦听辨测试中获得了满分！表现非常出色！</p>
                <p>建议您可以尝试提高难度级别，继续挑战自己。</p>
            </div>
        `;
    } else if (chordAppState.score >= 80) {
        analysisHTML += `
            <div class="analysis-section">
                <h4>👍 优秀表现</h4>
                <p>您在本次和弦听辨测试中表现优秀，得分 ${chordAppState.score} 分。</p>
                <p>建议继续练习，争取获得更高分数。</p>
            </div>
        `;
    } else if (chordAppState.score >= 60) {
        analysisHTML += `
            <div class="analysis-section">
                <h4>📚 良好基础</h4>
                <p>您在本次和弦听辨测试中表现良好，得分 ${chordAppState.score} 分。</p>
                <p>建议加强练习，特别是对容易混淆的和弦进行专项训练。</p>
            </div>
        `;
    } else {
        analysisHTML += `
            <div class="analysis-section">
                <h4>💪 需要加强</h4>
                <p>您在本次和弦听辨测试中得分 ${chordAppState.score} 分，需要加强练习。</p>
                <p>和弦辨识是音乐学习的基础，建议从简单的三和弦开始练习。</p>
                <p>坚持每天练习，您的和弦辨识能力会逐步提高。</p>
            </div>
        `;
    }
    if (chordAppState.errorChords.length > 0) {
        analysisHTML += `
            <div class="analysis-section">
                <h4>📝 错误分析</h4>
                <p>您在 ${chordAppState.errorChords.length} 道题目中出现了错误，以下是详细分析：</p>
            </div>
        `;
        const wrongAnswersList = document.getElementById('wrong-answers-list-chord');
        const wrongAnswersContent = document.getElementById('wrong-answers-content-chord');
        if (wrongAnswersList) wrongAnswersList.style.display = 'block';
        let wrongAnswersHTML = '';
        chordAppState.errorChords.forEach((error, index) => {
            if (error.selectedNotes && error.selectedNotes.length > 0) {
                // 安全地获取音符显示文本
                const userAns = error.selectedNotes.map(n => {
                    if (!n || !n.display) return '?';
                    return n.display.replace('<br>', '/');
                }).join(' - ');
                const correctAns = error.correctChord.notes.map(n => {
                    if (!n || !n.display) return '?';
                    return n.display.replace('<br>', '/');
                }).join(' - ');
                wrongAnswersHTML += `
                    <div class="wrong-answer-item">
                        <span>第${index + 1}题（音准）：</span>
                        <span>您的答案: ${userAns}</span>
                        <span>正确答案: ${correctAns}</span>
                    </div>
                `;
            } else if (error.selectedChordType) {
                wrongAnswersHTML += `
                    <div class="wrong-answer-item">
                        <span>第${index + 1}题（性质）：</span>
                        <span>您的答案: ${error.selectedChordType.name}</span>
                        <span>正确答案: ${error.correctChord.chord.name}</span>
                    </div>
                `;
            }
        });
        if (wrongAnswersContent) wrongAnswersContent.innerHTML = wrongAnswersHTML;
    }
    let encouragement = '';
    if (chordAppState.score === 100) encouragement = '🎉 太棒了！您已接近完美，继续保持！'; else if (chordAppState.score >= 80) encouragement = '👍 优秀表现，请继续巩固与提高！'; else if (chordAppState.score >= 60) encouragement = '📈 良好基础，继续练习会更稳固成绩！'; else encouragement = '💪 别气馁，多练习、分步骤攻克弱项！';
    analysisHTML += `<div class="analysis-section"><h4>鼓励语</h4><p>${encouragement}</p></div>`;
    analysisContent.innerHTML = analysisHTML;
}

function updateChordStatus(msg) { const statusEl = document.getElementById('status-chord'); if (statusEl) statusEl.textContent = msg; }
function updateTestResult(msg, isCorrect) { const resultEl = document.getElementById('test-result-chord'); if (resultEl) { resultEl.textContent = msg; resultEl.className = `test-result ${isCorrect ? 'correct' : 'wrong'}`; } }
function clearTestResult() { const resultEl = document.getElementById('test-result-chord'); if (resultEl) { resultEl.textContent = ''; resultEl.className = 'test-result'; } }
function updateChordStats() {
    const el1 = document.getElementById('score-chord');
    const el2 = document.getElementById('correct-chord');
    const el3 = document.getElementById('wrong-chord');
    if (el1) el1.textContent = chordAppState.score;
    if (el2) el2.textContent = chordAppState.correct;
    if (el3) el3.textContent = chordAppState.wrong;
}

function updateChordProgress() {
    const el = document.getElementById('progress-chord');
    if (el) el.textContent = `${chordAppState.totalQuestions}题`;
    if (chordAppState.totalQuestions >= 20 && chordAppState.testTimer) {
        stopTimeUpdate();
        stopChordElapsedTimeTimer();
        chordAppState.testEndTime = new Date();

        // 更新风云榜单
        updateChordLeaderboard();

        showChordTestEndPage();
    }
}

// 更新和弦按钮状态
function updateChordButtonStates() {
    const practiceBtn = document.getElementById('practice-btn-chord');
    const testBtn = document.getElementById('test-btn-chord');
    const leaderboardBtn = document.getElementById('leaderboard-btn-chord');
    const endTestBtn = document.getElementById('end-test-btn-chord');
    const randomPlayBtn = document.getElementById('random-play-btn-chord');
    const melodicPlayBtn = document.getElementById('play-melodic-btn-chord');
    const showAnswerBtn = document.getElementById('show-answer-btn-chord');

    if (chordAppState.currentMode === 'test') {
        // 测试模式
        if (practiceBtn) practiceBtn.classList.remove('active');
        if (testBtn) testBtn.classList.add('active');
        if (leaderboardBtn) leaderboardBtn.classList.remove('active');
        if (endTestBtn) endTestBtn.style.display = 'block';
        // 测试模式下锁死随机播放、旋律播放和显示答案按钮
        if (randomPlayBtn) randomPlayBtn.disabled = true;
        if (melodicPlayBtn) melodicPlayBtn.disabled = true;
        if (showAnswerBtn) showAnswerBtn.disabled = true;

        // 测试模式下锁死非当前功能模式的按钮
        const pitchBtn = document.getElementById('pitch-identification-btn-chord');
        const qualityBtn = document.getElementById('quality-identification-btn-chord');
        if (chordAppState.currentFunction === 'pitch') {
            // 和弦音准听辨测试模式：和弦音准听辨按钮激活，和弦性质听辨按钮锁死
            if (pitchBtn) {
                pitchBtn.disabled = false;
                pitchBtn.style.opacity = '';
                pitchBtn.style.cursor = '';
                pitchBtn.style.pointerEvents = '';
            }
            if (qualityBtn) {
                qualityBtn.disabled = true;
                qualityBtn.style.opacity = '0.4';
                qualityBtn.style.cursor = 'not-allowed';
                qualityBtn.style.pointerEvents = 'none';
            }
        } else if (chordAppState.currentFunction === 'quality') {
            // 和弦性质听辨测试模式：和弦性质听辨按钮激活，和弦音准听辨按钮锁死
            if (pitchBtn) {
                pitchBtn.disabled = true;
                pitchBtn.style.opacity = '0.4';
                pitchBtn.style.cursor = 'not-allowed';
                pitchBtn.style.pointerEvents = 'none';
            }
            if (qualityBtn) {
                qualityBtn.disabled = false;
                qualityBtn.style.opacity = '';
                qualityBtn.style.cursor = '';
                qualityBtn.style.pointerEvents = '';
            }
        }
    } else if (chordAppState.currentMode === 'leaderboard') {
        // 榜单模式
        if (practiceBtn) practiceBtn.classList.remove('active');
        if (testBtn) testBtn.classList.remove('active');
        if (leaderboardBtn) leaderboardBtn.classList.add('active');
        if (endTestBtn) endTestBtn.style.display = 'none';
        // 榜单模式下锁死所有播放按钮
        if (randomPlayBtn) randomPlayBtn.disabled = true;
        if (melodicPlayBtn) melodicPlayBtn.disabled = true;
        if (showAnswerBtn) showAnswerBtn.disabled = true;
    } else {
        // 练习模式
        if (practiceBtn) practiceBtn.classList.add('active');
        if (testBtn) testBtn.classList.remove('active');
        if (leaderboardBtn) leaderboardBtn.classList.remove('active');
        if (endTestBtn) endTestBtn.style.display = 'none';
        // 练习模式下启用所有按钮
        if (randomPlayBtn) randomPlayBtn.disabled = false;
        if (melodicPlayBtn) melodicPlayBtn.disabled = false;
        if (showAnswerBtn) showAnswerBtn.disabled = false;

        // 练习模式下解锁功能按钮
        const pitchBtn = document.getElementById('pitch-identification-btn-chord');
        const qualityBtn = document.getElementById('quality-identification-btn-chord');
        if (pitchBtn) {
            pitchBtn.disabled = false;
            pitchBtn.style.opacity = '';
            pitchBtn.style.cursor = '';
            pitchBtn.style.pointerEvents = '';
        }
        if (qualityBtn) {
            qualityBtn.disabled = false;
            qualityBtn.style.opacity = '';
            qualityBtn.style.cursor = '';
            qualityBtn.style.pointerEvents = '';
        }
    }
}

// 更新和弦风云榜单
function updateChordLeaderboard() {
    const userInfo = chordAppState.userInfo;

    // 如果没有学生信息，不记录
    if (!userInfo || !userInfo.name) {
        return;
    }

    // 获取当前设置
    const currentFunction = chordAppState.currentFunction || 'pitch';
    const currentScale = scaleDifficultyConfig[chordAppState.scaleDifficulty]?.name || '未选择';
    const difficultySelect = document.getElementById('difficulty-chord');
    const currentLevel = difficultySelect ? difficultySelect.value || '未选择' : '未选择';

    // 使用组合键存储不同配置的榜单
    const storageKey = `chordLeaderboard_${currentFunction}_${currentScale}_${currentLevel}`;

    // 从 localStorage 加载榜单
    const savedLeaderboard = localStorage.getItem(storageKey);
    chordAppState.leaderboard = savedLeaderboard ? JSON.parse(savedLeaderboard) : [];

    // 添加新记录
    const newRecord = {
        name: userInfo.name,
        school: userInfo.school || '未填写',
        majorClass: userInfo.majorClass || '未填写',
        score: chordAppState.score,
        time: chordAppState.elapsedTime,
        function: currentFunction,
        scale: currentScale,
        level: currentLevel,
        date: chordAppState.testEndTime ? chordAppState.testEndTime.toLocaleString('zh-CN') : new Date().toLocaleString('zh-CN')
    };

    chordAppState.leaderboard.push(newRecord);

    // 排序：先按分数降序，再按用时升序
    chordAppState.leaderboard.sort((a, b) => {
        if (b.score !== a.score) {
            return b.score - a.score; // 分数高的排前面
        }
        return a.time - b.time; // 用时短的排前面
    });

    // 只保留前 10 名
    chordAppState.leaderboard = chordAppState.leaderboard.slice(0, 10);

    // 保存到 localStorage
    localStorage.setItem(storageKey, JSON.stringify(chordAppState.leaderboard));
}

// 显示和弦风云榜单
function showChordLeaderboard() {
    chordAppState.currentMode = 'leaderboard';

    const leaderboardContent = document.getElementById('leaderboard-content-chord');
    const pianoContainer = document.getElementById('piano-container-chord');
    const playControls = document.getElementById('play-controls-chord');
    const testEndContent = document.getElementById('chord-test-end-content');
    const buttonsContainer = document.getElementById('chord-buttons-container');
    const instructions = document.querySelector('#practice-test-content-chord .practice-instructions');
    const statsPanel = document.getElementById('stats-panel-chord');
    const timePanel = document.getElementById('time-panel-chord');
    const statusMessage = document.getElementById('status-chord');

    // 隐藏其他内容（包括钢琴琴键）
    if (pianoContainer) pianoContainer.style.display = 'none';
    if (playControls) playControls.style.display = 'none';
    if (testEndContent) testEndContent.style.display = 'none';
    if (buttonsContainer) buttonsContainer.style.display = 'none';
    if (instructions) instructions.style.display = 'none';
    if (statsPanel) statsPanel.style.display = 'none';
    if (timePanel) timePanel.style.display = 'none';
    if (statusMessage) statusMessage.style.display = 'none';

    // 显示榜单
    if (leaderboardContent) leaderboardContent.style.display = 'block';

    // 更新按钮状态
    updateChordButtonStates();

    // 渲染榜单数据
    renderChordLeaderboard();
}

// 渲染和弦榜单数据
function renderChordLeaderboard() {
    const leaderboardList = document.getElementById('leaderboard-list-chord');
    if (!leaderboardList) return;

    // 获取当前设置
    const currentFunction = chordAppState.currentFunction || 'pitch';
    const currentScale = scaleDifficultyConfig[chordAppState.scaleDifficulty]?.name || '未选择';
    const difficultySelect = document.getElementById('difficulty-chord');
    const currentLevel = difficultySelect ? difficultySelect.value || '未选择' : '未选择';

    // 使用组合键加载对应配置的榜单
    const storageKey = `chordLeaderboard_${currentFunction}_${currentScale}_${currentLevel}`;

    const savedLeaderboard = localStorage.getItem(storageKey);
    const leaderboard = savedLeaderboard ? JSON.parse(savedLeaderboard) : [];

    if (leaderboard.length === 0) {
        leaderboardList.innerHTML = '<div style="text-align: center; padding: 40px; color: rgba(255, 255, 255, 0.5);">暂无榜单数据</div>';
        return;
    }

    let html = '';
    leaderboard.forEach((record, index) => {
        const rank = index + 1;
        const rankClass = rank <= 3 ? `lb-rank-${rank}` : '';
        const timeStr = formatElapsedTime(record.time);

        html += `
            <div class="leaderboard-row ${rankClass}">
                <div class="lb-rank-value">${rank}</div>
                <div class="lb-name-value">${record.name}</div>
                <div class="lb-score-value">${record.score}</div>
                <div class="lb-time-value">${timeStr}</div>
            </div>
        `;
    });

    leaderboardList.innerHTML = html;
}

// 清空和弦榜单
function clearChordLeaderboard() {
    if (confirm('确定要清空风云榜单吗？此操作不可恢复！')) {
        // 获取当前设置
        const currentFunction = chordAppState.currentFunction || 'pitch';
        const currentScale = scaleDifficultyConfig[chordAppState.scaleDifficulty]?.name || '未选择';
        const difficultySelect = document.getElementById('difficulty-chord');
        const currentLevel = difficultySelect ? difficultySelect.value || '未选择' : '未选择';

        // 使用组合键删除对应配置的榜单
        const storageKey = `chordLeaderboard_${currentFunction}_${currentScale}_${currentLevel}`;
        localStorage.removeItem(storageKey);
        chordAppState.leaderboard = [];
        renderChordLeaderboard();
        alert('榜单已清空');
    }
}

// 练习说明折叠/展开（移动端优先：包裹内容用于平滑过渡 + 提升触控体验）
function initPracticeInstructionsToggle() {
    document.querySelectorAll('.practice-instructions').forEach(function (box) {
        const h4 = box.querySelector('h4');
        if (!h4 || h4._toggleBound) return;
        h4._toggleBound = true;

        // 将除标题之外的内容包裹进 .pi-content，以便用 max-height 做平滑过渡
        let content = box.querySelector('.pi-content');
        if (!content) {
            content = document.createElement('div');
            content.className = 'pi-content';
            while (h4.nextSibling) {
                content.appendChild(h4.nextSibling);
            }
            box.appendChild(content);
        }

        h4.addEventListener('click', function (e) {
            // 避免移动端触发默认行为（如文本选择/双击缩放干扰）
            e.preventDefault();
            box.classList.toggle('collapsed');
        });

        // 默认收起，点击标题时展开，节省垂直空间
        box.classList.add('collapsed');
    });
}

function init() {
    // 默认自动加载上次保存的学生信息，避免每次重复输入
    userManager.loadUserInfo();
    updateCopyrightSchoolLabel();
    installGuideManager.init();
    registerAppServiceWorker();
    honorManager.init();
    initHomePage();
    initPracticeInstructionsToggle();
    initChordPage();
    initWindowControls();
    initEndPage();
    window.addEventListener('resize', () => { invalidatePianoMetrics(); positionBlackKeys(); });
    setupAudioUnlock();
    // 全局音量调节按钮（所有页面常驻）
    initMasterVolumeControl();
    setAppMasterVolume(appMasterVolume, { persist: false });

    // 初始化学习功能
    initLearningFeatures();

    // 像 Web Piano 一样：不在页面加载时初始化 MIDI，等待用户首次交互
    console.log('⏳ MIDI 将在用户首次点击或触摸时初始化');
    updateMidiStatus(false, '等待连接');
    initMidiConnectButtons();

    // 在用户首次点击或触摸时初始化 MIDI（与 Web Piano 完全一致）
    document.body.addEventListener('touchstart', () => {
        console.log('👆 检测到触摸事件，初始化 MIDI...');
        initMIDI();
    }, { once: true });

    document.body.addEventListener('click', () => {
        console.log('🖱️ 检测到点击事件，初始化 MIDI...');
        initMIDI();
    }, { once: true });

    console.log('系统初始化完成');
}

function initHomePage() {
    document.querySelectorAll('.mode-card').forEach(card => {
        card.addEventListener('click', function () {
            if (!this.classList.contains('active')) return;
            const mode = this.dataset.mode;
            if (!chordAppState.userInfo.saved) { userManager.showSaveStatus('请先填写并保存学生信息，才能进入练习模式', 'error'); setTimeout(() => userManager.hideSaveStatus(), 3000); return; }
            switch (mode) {
                case 'pitch': pageManager.switchToPage('single-page'); break;
                case 'interval': pageManager.switchToPage('interval-page'); break;
                case 'chord': pageManager.switchToPage('chord-page'); break;
                case 'rhythm': pageManager.switchToPage('rhythm-page'); break;
                case 'melody': pageManager.switchToPage('melody-page'); break;
                case 'comprehensive-exam': pageManager.switchToPage('comprehensive-exam-page'); break;
            }
        });
    });
    const saveBtn = document.getElementById('save-user'); if (saveBtn) saveBtn.addEventListener('click', function () { userManager.saveUserInfo(); });
    const switchBtn = document.getElementById('switch-user'); if (switchBtn) switchBtn.addEventListener('click', function () { userManager.switchUser(); });
    const roleSelect = document.getElementById('user-role');
    if (roleSelect) roleSelect.addEventListener('change', function () {
        const selected = this.value === 'teacher' ? 'teacher' : 'student';
        if (selected === 'teacher' && typeof teacherAuthManager !== 'undefined' && !teacherAuthManager.unlocked) {
            teacherAuthManager.require(
                () => userManager.syncRoleForm('teacher'),
                () => { roleSelect.value = 'student'; userManager.syncRoleForm('student'); }
            );
            return;
        }
        userManager.syncRoleForm(selected);
    });
    const pwdBtn = document.getElementById('change-teacher-password');
    if (pwdBtn) pwdBtn.addEventListener('click', function () { teacherAuthManager.openChangePassword(); });
    const pwdInput = document.getElementById('teacher-password-input');
    if (pwdInput) pwdInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') teacherAuthManager.submit(); });
    const changePwdInput = document.getElementById('teacher-confirm-password');
    if (changePwdInput) changePwdInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') teacherAuthManager.saveChangedPassword(); });
}

// 初始化调式选择器
function initChordScaleSelector() {
    const scaleSelect = document.getElementById('scale-difficulty-chord');
    if (!scaleSelect) return;

    scaleSelect.innerHTML = '';

    // 级别作为可选项，具体调式作为灰色说明
    Object.entries(scaleDifficultyConfig).forEach(([level, config]) => {
        // 级别作为可点击的选项
        const levelOption = document.createElement('option');
        levelOption.value = `level-${level}`;
        levelOption.textContent = config.name;
        levelOption.style.fontWeight = 'bold';
        scaleSelect.appendChild(levelOption);

        // 具体调式作为灰色不可选的说明
        Object.keys(config.scales).forEach(scaleName => {
            const scaleOption = document.createElement('option');
            scaleOption.value = scaleName;
            scaleOption.textContent = `  └ ${scaleName}`; // 缩进显示
            scaleOption.disabled = true; // 灰色不可选
            scaleOption.style.color = '#888';
            scaleSelect.appendChild(scaleOption);
        });
    });

    // 默认选择第一个级别
    scaleSelect.value = 'level-1';
    updateChordScaleNotesByLevel(1);

    // 监听调式变化
    scaleSelect.addEventListener('change', (e) => {
        const value = e.target.value;
        if (value.startsWith('level-')) {
            // 选择了级别
            const level = parseInt(value.replace('level-', ''));
            updateChordScaleNotesByLevel(level);

            // 如果在风云榜单模式，重新渲染榜单
            if (chordAppState.currentMode === 'leaderboard') {
                renderChordLeaderboard();
            }
        }
    });
}

// 根据级别更新音符（和弦听辨）
function updateChordScaleNotesByLevel(level) {
    const config = scaleDifficultyConfig[level];
    if (!config) {
        updateChordStatus('未找到该级别配置');
        return;
    }

    chordAppState.scaleDifficulty = level;
    chordAppState.currentScale = config.name;
    chordAppState.scaleNotes = buildScaleNotesForLevel(level);
    updateChordStatus(`已选择：${config.name}，可用音符 ${chordAppState.scaleNotes.length} 个`);

    // 应用调式限制到钢琴琴键
    applyChordScaleRestrictions();
}

// 应用调式限制到和弦听辨的钢琴琴键
function applyChordScaleRestrictions() {
    const allowed = enrichAllowedNotes(chordAppState.scaleNotes);
    const piano = document.getElementById('piano-chord');
    if (!piano) return;

    piano.querySelectorAll('.white-key, .black-key').forEach(key => {
        const note = key.dataset.note;
        if (!allowed.has(note)) {
            key.classList.add('disabled');
            key.dataset.disabled = 'true';
        } else {
            key.classList.remove('disabled');
            delete key.dataset.disabled;
        }
    });
}

// 初始化级别选项
function updateChordLevelOptions() {
    const select = document.getElementById('difficulty-chord');
    if (!select) return;

    select.innerHTML = '';
    Object.entries(difficultyConfig).forEach(([level, config]) => {
        const option = document.createElement('option');
        option.value = level;
        option.textContent = config.name;
        select.appendChild(option);
    });

    // 设置默认值
    select.value = chordAppState.difficulty;
}

function initChordPage() {
    const backHomeBtn = document.getElementById('back-home-chord');
    if (backHomeBtn) backHomeBtn.addEventListener('click', function () { pageManager.switchToPage('home-page'); });

    // 绑定截屏按钮
    const screenshotBtn = document.getElementById('screenshot-btn-chord');
    if (screenshotBtn) screenshotBtn.addEventListener('click', captureChordPageScreenshot);

    // 绑定模式切换按钮
    const practiceBtn = document.getElementById('practice-btn-chord');
    const testBtn = document.getElementById('test-btn-chord');
    const leaderboardBtn = document.getElementById('leaderboard-btn-chord');
    const endTestBtn = document.getElementById('end-test-btn-chord');

    if (practiceBtn) practiceBtn.addEventListener('click', startChordPracticeMode);
    if (testBtn) testBtn.addEventListener('click', startChordTestMode);
    if (leaderboardBtn) leaderboardBtn.addEventListener('click', showChordLeaderboard);
    if (endTestBtn) endTestBtn.addEventListener('click', endChordTestMode);

    // 绑定功能标签切换
    const pitchBtn = document.getElementById('pitch-identification-btn-chord');
    const qualityBtn = document.getElementById('quality-identification-btn-chord');

    if (pitchBtn) pitchBtn.addEventListener('click', switchToPitchIdentificationChord);
    if (qualityBtn) qualityBtn.addEventListener('click', switchToQualityIdentificationChord);

    // 注意：钢琴初始化移到了 initializeChordPage() 中（页面可见时才调用）

    // 初始化调式选择器
    initChordScaleSelector();

    // 初始化级别选项
    updateChordLevelOptions();

    // 绑定级别选择器变化事件
    const difficultySelect = document.getElementById('difficulty-chord');
    if (difficultySelect) {
        difficultySelect.addEventListener('change', (e) => {
            chordAppState.difficulty = parseInt(e.target.value);
            const config = difficultyConfig[chordAppState.difficulty];
            if (config) {
                updateChordStatus(`已选择：${config.description}`);
            }

            // 如果在风云榜单模式，重新渲染榜单
            if (chordAppState.currentMode === 'leaderboard') {
                renderChordLeaderboard();
            }
        });
    }

    // 绑定播放控制按钮
    const randomPlayBtn = document.getElementById('random-play-btn-chord');
    const playBtn = document.getElementById('play-btn-chord');
    const melodicPlayBtn = document.getElementById('play-melodic-btn-chord');
    const submitBtn = document.getElementById('submit-btn-chord');
    const showAnswerBtn = document.getElementById('show-answer-btn-chord');

    if (randomPlayBtn) randomPlayBtn.addEventListener('click', playRandomChord);
    if (playBtn) playBtn.addEventListener('click', playCurrentChord);
    if (melodicPlayBtn) melodicPlayBtn.addEventListener('click', () => {
        if (chordAppState.currentChord && chordAppState.currentChord.notes && chordAppState.currentChord.notes.length >= 1) {
            // 按音高从低到高排序
            const notes = chordAppState.currentChord.notes.map(n => n.note);
            const sortedNotes = [...notes].sort((a, b) => getNoteIndex(a) - getNoteIndex(b));
            playChordMelodic(sortedNotes);
        } else {
            updateChordStatus('请先播放或生成和弦');
        }
    });
    if (submitBtn) submitBtn.addEventListener('click', submitAnswer);
    if (showAnswerBtn) showAnswerBtn.addEventListener('click', showAnswer);

    // 绑定风云榜单按钮
    const clearLeaderboardBtn = document.getElementById('clear-leaderboard-btn-chord');
    const backFromLeaderboardBtn = document.getElementById('back-from-leaderboard-btn-chord');

    if (clearLeaderboardBtn) clearLeaderboardBtn.addEventListener('click', clearChordLeaderboard);
    if (backFromLeaderboardBtn) backFromLeaderboardBtn.addEventListener('click', () => {
        // 返回练习模式
        startChordPracticeMode();
    });
}

function initEndPage() {
    const viewDetailsBtn = document.getElementById('view-details-btn-chord'); if (viewDetailsBtn) viewDetailsBtn.addEventListener('click', function () { exportTestReport('chord'); });
    const restartBtn = document.getElementById('restart-test-btn-chord'); if (restartBtn) restartBtn.addEventListener('click', function () { startChordTestMode(); });
    const backHomeBtn = document.getElementById('back-to-home-btn-chord'); if (backHomeBtn) backHomeBtn.addEventListener('click', function () { pageManager.switchToPage('home-page'); });
}

function initSingleEndPage() {
    // Deleted:const viewDetailsBtn = document.getElementById('view-details-btn-single');
    // Deleted:const restartBtn = document.getElementById('restart-test-btn-single');
    // Deleted:const backHomeBtn = document.getElementById('back-to-home-btn-single');
    // Deleted:
    // Deleted:if (viewDetailsBtn) viewDetailsBtn.addEventListener('click', function () { exportTestReport('single'); });
    // Deleted:if (restartBtn) restartBtn.addEventListener('click', function () { startSingleTestMode(); });
    // Deleted:if (backHomeBtn) backHomeBtn.addEventListener('click', function () { 
    // Deleted:    // 恢复钢琴和按钮显示
    // Deleted:    const pianoContainer = document.getElementById('piano-container-single');
    // Deleted:    const playControls = document.getElementById('play-controls-single');
    // Deleted:    const testEndContent = document.getElementById('single-test-end-content');
    // Deleted:    
    // Deleted:    if (pianoContainer) pianoContainer.style.display = 'block';
    // Deleted:    if (playControls) playControls.style.display = 'flex';
    // Deleted:    if (testEndContent) testEndContent.style.display = 'none';
    // Deleted:    
    // Deleted:    // 解锁声部选择按钮
    // Deleted:    unlockVoiceButtons();
    // Deleted:    
    // Deleted:    pageManager.switchToPage('home-page'); 
    // Deleted:});

    // 锁死声部选择按钮
    lockVoiceButtons();
}

// 锁死声部选择按钮 - 只锁定其他声部，当前声部保持激活
function lockVoiceButtons() {
    const singleVoiceBtn = document.getElementById('single-voice-btn');
    const twoVoiceBtn = document.getElementById('two-voice-btn');
    const threeVoiceBtn = document.getElementById('three-voice-btn');

    // 根据当前测试的声部，只锁定其他声部按钮
    const currentVoices = singleAppState.currentVoices;

    console.log('=== 开始锁定声部按钮 ===');
    console.log('当前测试声部:', currentVoices);

    if (singleVoiceBtn) {
        if (currentVoices === 1) {
            // 当前是单声部测试，单声部按钮保持激活
            singleVoiceBtn.disabled = false;
            singleVoiceBtn.style.opacity = '';
            singleVoiceBtn.style.cursor = '';
            singleVoiceBtn.style.pointerEvents = '';
            console.log('单声部按钮: 激活');
        } else {
            // 其他声部测试，单声部按钮锁定
            singleVoiceBtn.disabled = true;
            singleVoiceBtn.style.opacity = '0.4';
            singleVoiceBtn.style.cursor = 'not-allowed';
            singleVoiceBtn.style.pointerEvents = 'none';
            console.log('单声部按钮: 已锁定');
        }
    }

    if (twoVoiceBtn) {
        if (currentVoices === 2) {
            // 当前是双声部测试，双声部按钮保持激活
            twoVoiceBtn.disabled = false;
            twoVoiceBtn.style.opacity = '';
            twoVoiceBtn.style.cursor = '';
            twoVoiceBtn.style.pointerEvents = '';
            console.log('双声部按钮: 激活');
        } else {
            // 其他声部测试，双声部按钮锁定
            twoVoiceBtn.disabled = true;
            twoVoiceBtn.style.opacity = '0.4';
            twoVoiceBtn.style.cursor = 'not-allowed';
            twoVoiceBtn.style.pointerEvents = 'none';
            console.log('双声部按钮: 已锁定');
        }
    }

    if (threeVoiceBtn) {
        if (currentVoices === 3) {
            // 当前是三声部测试，三声部按钮保持激活
            threeVoiceBtn.disabled = false;
            threeVoiceBtn.style.opacity = '';
            threeVoiceBtn.style.cursor = '';
            threeVoiceBtn.style.pointerEvents = '';
            console.log('三声部按钮: 激活');
        } else {
            // 其他声部测试，三声部按钮锁定
            threeVoiceBtn.disabled = true;
            threeVoiceBtn.style.opacity = '0.4';
            threeVoiceBtn.style.cursor = 'not-allowed';
            threeVoiceBtn.style.pointerEvents = 'none';
            console.log('三声部按钮: 已锁定');
        }
    }

    console.log('=== 声部按钮锁定完成 ===');
}

// 解锁声部选择按钮
function unlockVoiceButtons() {
    const singleVoiceBtn = document.getElementById('single-voice-btn');
    const twoVoiceBtn = document.getElementById('two-voice-btn');
    const threeVoiceBtn = document.getElementById('three-voice-btn');

    // 练习模式和榜单模式下，所有声部按钮都激活
    if (singleVoiceBtn) {
        singleVoiceBtn.disabled = false;
        singleVoiceBtn.style.opacity = '';
        singleVoiceBtn.style.cursor = '';
        singleVoiceBtn.style.pointerEvents = '';
    }
    if (twoVoiceBtn) {
        twoVoiceBtn.disabled = false;
        twoVoiceBtn.style.opacity = '';
        twoVoiceBtn.style.cursor = '';
        twoVoiceBtn.style.pointerEvents = '';
    }
    if (threeVoiceBtn) {
        threeVoiceBtn.disabled = false;
        threeVoiceBtn.style.opacity = '';
        threeVoiceBtn.style.cursor = '';
        threeVoiceBtn.style.pointerEvents = '';
    }
}

// 锁定音程功能按钮（测试结束页）
function lockIntervalFunctionButtons() {
    const pitchBtn = document.getElementById('pitch-identification-btn-interval');
    const qualityBtn = document.getElementById('quality-identification-btn-interval');

    console.log('=== 开始锁定音程功能按钮 ===');
    console.log('当前测试功能:', intervalAppState.currentFunction);

    if (intervalAppState.currentFunction === 'pitch') {
        // 当前是音程音高测试，音程音高按钮保持激活，音程性质按钮锁定
        if (pitchBtn) {
            pitchBtn.disabled = false;
            pitchBtn.classList.add('active');
            pitchBtn.style.opacity = '';
            pitchBtn.style.cursor = '';
            pitchBtn.style.pointerEvents = '';
            console.log('音程音高按钮: 激活');
        }
        if (qualityBtn) {
            qualityBtn.disabled = true;
            qualityBtn.classList.remove('active');
            qualityBtn.style.opacity = '0.4';
            qualityBtn.style.cursor = 'not-allowed';
            qualityBtn.style.pointerEvents = 'none';
            console.log('音程性质按钮: 已锁定');
        }
    } else if (intervalAppState.currentFunction === 'quality') {
        // 当前是音程性质测试，音程性质按钮保持激活，音程音高按钮锁定
        if (pitchBtn) {
            pitchBtn.disabled = true;
            pitchBtn.classList.remove('active');
            pitchBtn.style.opacity = '0.4';
            pitchBtn.style.cursor = 'not-allowed';
            pitchBtn.style.pointerEvents = 'none';
            console.log('音程音高按钮: 已锁定');
        }
        if (qualityBtn) {
            qualityBtn.disabled = false;
            qualityBtn.classList.add('active');
            qualityBtn.style.opacity = '';
            qualityBtn.style.cursor = '';
            qualityBtn.style.pointerEvents = '';
            console.log('音程性质按钮: 激活');
        }
    }

    console.log('=== 音程功能按钮锁定完成 ===');
}

// 解锁音程功能按钮（练习模式）
function unlockIntervalFunctionButtons() {
    const pitchBtn = document.getElementById('pitch-identification-btn-interval');
    const qualityBtn = document.getElementById('quality-identification-btn-interval');

    // 练习模式下，两个按钮都激活
    if (pitchBtn) {
        pitchBtn.disabled = false;
        pitchBtn.style.opacity = '';
        pitchBtn.style.cursor = '';
        pitchBtn.style.pointerEvents = '';
    }
    if (qualityBtn) {
        qualityBtn.disabled = false;
        qualityBtn.style.opacity = '';
        qualityBtn.style.cursor = '';
        qualityBtn.style.pointerEvents = '';
    }
}

function initWindowControls() {
    const fullscreenBtn = document.getElementById('fullscreen-btn-chord'); if (fullscreenBtn) fullscreenBtn.addEventListener('click', function () { if (!document.fullscreenElement) { document.documentElement.requestFullscreen().catch(err => { console.log(`全屏请求错误: ${err.message}`); }); } else { if (document.exitFullscreen) document.exitFullscreen(); } });
    const closeBtn = document.getElementById('close-btn-chord'); if (closeBtn) closeBtn.addEventListener('click', function () { if (confirm('确定要关闭应用吗？')) { window.close(); } });
}

// 单音听辨练习功能
// 更新状态信息
function updateSingleStatus(message) {
    const statusEl = document.getElementById('status-single');
    if (statusEl) {
        statusEl.textContent = message;
    }
}

// 音程听辨练习功能
// 更新状态信息
function updateIntervalStatus(message) {
    const statusEl = document.getElementById('status-interval');
    if (statusEl) {
        statusEl.textContent = message;
    }
}

// 初始化音程调式调性选择器（复制自单音听辨）
function initIntervalScaleSelector() {
    const scaleSelect = document.getElementById('scale-difficulty-interval');
    if (!scaleSelect) return;

    scaleSelect.innerHTML = '';

    // 级别作为可选项，具体调式作为灰色说明
    Object.entries(scaleDifficultyConfig).forEach(([level, config]) => {
        // 级别作为可点击的选项
        const levelOption = document.createElement('option');
        levelOption.value = `level-${level}`;
        levelOption.textContent = config.name;
        levelOption.style.fontWeight = 'bold';
        scaleSelect.appendChild(levelOption);

        // 具体调式作为灰色不可选的说明
        Object.keys(config.scales).forEach(scaleName => {
            const scaleOption = document.createElement('option');
            scaleOption.value = scaleName;
            scaleOption.textContent = `  └ ${scaleName}`; // 缩进显示
            scaleOption.disabled = true; // 灰色不可选
            scaleOption.style.color = '#888';
            scaleSelect.appendChild(scaleOption);
        });
    });

    // 默认选择第一个级别
    scaleSelect.value = 'level-1';
    updateIntervalScaleNotesByLevel(1);

    // 监听调式变化
    scaleSelect.addEventListener('change', (e) => {
        const value = e.target.value;
        if (value.startsWith('level-')) {
            // 选择了级别
            const level = parseInt(value.replace('level-', ''));
            updateIntervalScaleNotesByLevel(level);

            // 如果在风云榜单模式，重新渲染榜单
            if (intervalAppState.currentMode === 'leaderboard') {
                renderIntervalLeaderboard();
            }
        }
    });
}

// 根据级别更新音符（音程听辨）
function updateIntervalScaleNotesByLevel(level) {
    const config = scaleDifficultyConfig[level];
    if (!config) {
        updateIntervalStatus('未找到该级别配置');
        return;
    }

    intervalAppState.currentScale = config.name;
    intervalAppState.scaleNotes = buildScaleNotesForLevel(level);
    updateIntervalStatus(`已选择：${config.name}，可用音符 ${intervalAppState.scaleNotes.length} 个`);

    // 应用调式限制到钢琴琴键
    applyIntervalScaleRestrictions();
}

// 应用调式限制到音程听辨的钢琴琴键
function applyIntervalScaleRestrictions() {
    const allowed = enrichAllowedNotes(intervalAppState.scaleNotes);
    const piano = document.getElementById('piano-interval');
    if (!piano) return;

    piano.querySelectorAll('.white-key, .black-key').forEach(key => {
        const note = key.dataset.note;
        if (!allowed.has(note)) {
            key.classList.add('disabled');
            key.dataset.disabled = 'true';
        } else {
            key.classList.remove('disabled');
            delete key.dataset.disabled;
        }
    });
}

// 更新音程级别选项
function updateIntervalLevelOptions() {
    const levelSelect = document.getElementById('difficulty-interval');
    if (!levelSelect) return;

    levelSelect.innerHTML = '';

    // 添加3个级别选项
    Object.entries(intervalLevelConfig).forEach(([level, config]) => {
        const option = document.createElement('option');
        option.value = level;
        option.textContent = config.name;
        levelSelect.appendChild(option);
    });

    // 默认选择1级
    levelSelect.value = '1';
    intervalAppState.currentLevel = 1;
    updateIntervalStatus(`已选择：${intervalLevelConfig[1].description}`);
}

// 更新级别选项
function updateSingleLevelOptions() {
    const levelSelect = document.getElementById('difficulty-single');
    if (!levelSelect) return;

    levelSelect.innerHTML = '';

    if (singleAppState.currentVoices === 1) {
        // 单声部：锁死，显示"—"
        levelSelect.disabled = true;
        const option = document.createElement('option');
        option.value = '';
        option.textContent = '—';
        levelSelect.appendChild(option);
    } else if (singleAppState.currentVoices === 2) {
        // 双声部：只有听高音和听低音
        levelSelect.disabled = false;
        const levels = ['听高音', '听低音'];
        levels.forEach(level => {
            const option = document.createElement('option');
            option.value = level;
            option.textContent = level;
            levelSelect.appendChild(option);
        });
    } else {
        // 三声部：听高音、听中音、听低音
        levelSelect.disabled = false;
        const levels = ['听高音', '听中音', '听低音'];
        levels.forEach(level => {
            const option = document.createElement('option');
            option.value = level;
            option.textContent = level;
            levelSelect.appendChild(option);
        });
    }
}

// 更新声部选项卡 UI
function updateSingleVoiceTabsUI() {
    const tabs = {
        1: document.getElementById('single-voice-btn'),
        2: document.getElementById('two-voice-btn'),
        3: document.getElementById('three-voice-btn')
    };

    Object.entries(tabs).forEach(([voice, tab]) => {
        if (tab) {
            if (parseInt(voice) === singleAppState.currentVoices) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        }
    });
}

// 初始化声部选项卡
function initSingleVoiceTabs() {
    const singleVoiceBtn = document.getElementById('single-voice-btn');
    const twoVoiceBtn = document.getElementById('two-voice-btn');
    const threeVoiceBtn = document.getElementById('three-voice-btn');

    if (singleVoiceBtn) {
        singleVoiceBtn.addEventListener('click', () => {
            // 如果按钮被禁用，不执行任何操作
            if (singleVoiceBtn.disabled) return;

            singleAppState.currentVoices = 1;
            updateSingleLevelOptions();
            updateSingleVoiceTabsUI();
            updateSingleStatus('已切换至单声部模式');

            // 如果在榜单模式，重新渲染榜单
            if (singleAppState.currentMode === 'leaderboard') {
                renderLeaderboard();
            }
        });
    }

    if (twoVoiceBtn) {
        twoVoiceBtn.addEventListener('click', () => {
            // 如果按钮被禁用，不执行任何操作
            if (twoVoiceBtn.disabled) return;

            singleAppState.currentVoices = 2;
            updateSingleLevelOptions();
            updateSingleVoiceTabsUI();
            updateSingleStatus('已切换至双声部模式');

            // 如果在榜单模式，重新渲染榜单
            if (singleAppState.currentMode === 'leaderboard') {
                renderLeaderboard();
            }
        });
    }

    if (threeVoiceBtn) {
        threeVoiceBtn.addEventListener('click', () => {
            // 如果按钮被禁用，不执行任何操作
            if (threeVoiceBtn.disabled) return;

            singleAppState.currentVoices = 3;
            updateSingleLevelOptions();
            updateSingleVoiceTabsUI();
            updateSingleStatus('已切换至三声部模式');

            // 如果在榜单模式，重新渲染榜单
            if (singleAppState.currentMode === 'leaderboard') {
                renderLeaderboard();
            }
        });
    }
}

// 随机播放功能
function handleSingleRandomPlay() {
    ensureAudioReady();

    if (singleAppState.scaleNotes.length === 0) {
        updateSingleStatus('请先选择调式调性');
        return;
    }

    // 从当前调式的音符中随机选择
    const availableNotes = singleAppState.scaleNotes;
    let questionNotes = [];
    let isDuplicate = true;
    let attempts = 0;
    const maxAttempts = 100; // 最多尝试100次避免死循环

    // 生成不重复的题目
    while (isDuplicate && attempts < maxAttempts) {
        questionNotes = [];

        // 多声部模式下，需要确保不出现重复音符
        if (singleAppState.currentVoices >= 2) {
            let validQuestion = false;
            let innerAttempts = 0;
            const maxInnerAttempts = 50;

            while (!validQuestion && innerAttempts < maxInnerAttempts) {
                questionNotes = [];

                // 随机选择音符（优先少出现，且不重复）
                const usedInQuestion = new Set();
                for (let i = 0; i < singleAppState.currentVoices; i++) {
                    const pool = availableNotes.filter(n => !usedInQuestion.has(n));
                    const minCount = Math.min(...pool.map(n => singleAppState.noteOccurrences[n] || 0));
                    const leastUsed = pool.filter(n => (singleAppState.noteOccurrences[n] || 0) === minCount);
                    const randomIndex = Math.floor(Math.random() * leastUsed.length);
                    const chosen = leastUsed[randomIndex];
                    usedInQuestion.add(chosen);
                    questionNotes.push(chosen);
                }

                // 检查是否有重复音符
                const uniqueNotes = new Set(questionNotes);
                const hasDuplicates = uniqueNotes.size !== questionNotes.length;

                if (hasDuplicates) {
                    innerAttempts++;
                    continue;
                }

                // 三声部模式下，额外检查音程是否在8度以内
                if (singleAppState.currentVoices === 3) {
                    const frequencies = questionNotes.map(note => getFrequency(note));
                    const minFreq = Math.min(...frequencies);
                    const maxFreq = Math.max(...frequencies);

                    // 8度的频率比是2:1
                    if (maxFreq / minFreq <= 2.0) {
                        validQuestion = true;
                    } else {
                        innerAttempts++;
                    }
                } else {
                    validQuestion = true;
                }
            }
        } else {
            // 单声部模式，优先选出现次数最少的音（避免重复）
            const minCount = Math.min(...availableNotes.map(n => singleAppState.noteOccurrences[n] || 0));
            const leastUsed = availableNotes.filter(n => (singleAppState.noteOccurrences[n] || 0) === minCount);
            const randomIndex = Math.floor(Math.random() * leastUsed.length);
            questionNotes.push(leastUsed[randomIndex]);
        }

        // 检查是否与上一题重复
        if (singleAppState.lastQuestion && singleAppState.lastQuestion.length === questionNotes.length) {
            const isSame = singleAppState.lastQuestion.every((note, index) => note === questionNotes[index]);
            isDuplicate = isSame;
        } else {
            // 第一次出题或声部数不同，不重复
            isDuplicate = false;
        }

        attempts++;
    }

    if (isDuplicate && attempts >= maxAttempts) {
        console.warn('无法生成不重复的题目，使用当前生成');
    }

    // 保存上一题
    singleAppState.previousQuestion = singleAppState.lastQuestion ? [...singleAppState.lastQuestion] : null;

    // 保存题目
    singleAppState.lastQuestion = questionNotes;
    questionNotes.forEach(note => {
        singleAppState.noteOccurrences[note] = (singleAppState.noteOccurrences[note] || 0) + 1;
    });
    singleAppState.pianoSelection = null;
    singleAppState.lastSubmittedAnswer = null;

    // 移除之前的高亮
    document.querySelectorAll('.white-key.active, .black-key.active').forEach(key => {
        key.classList.remove('active');
    });

    // 播放声音（不出题时高亮，避免漏题）；时长按模块 BPM 换算（默认 65，2.5 拍）
    const singleDur = practiceBeatSeconds('single') * 2.5;
    questionNotes.forEach(note => {
        playNoteWithWebAudio(note, singleDur);
    });

    // 测试模式下不显示提示，避免泄露信息
    if (singleAppState.currentMode === 'practice') {
        updateSingleStatus(`已出题：${singleAppState.currentVoices}声部，请听题后在琴键上选择答案`);
    }
}

// 重复播放功能
function handleSingleRepeatPlay() {
    if (!singleAppState.lastQuestion) {
        updateSingleStatus('请先点击"随机播放"出题');
        return;
    }

    ensureAudioReady();
    const singleDur = practiceBeatSeconds('single') * 2.5;
    singleAppState.lastQuestion.forEach(note => {
        playNoteWithWebAudio(note, singleDur);
    });
}

// 旋律播放功能
function handleSingleMelodicPlay() {
    if (!singleAppState.lastQuestion) {
        updateSingleStatus('请先点击"随机播放"出题');
        return;
    }

    if (singleAppState.currentVoices === 1) {
        updateSingleStatus('单声部无需旋律播放');
        return;
    }

    ensureAudioReady();

    // 从低到高排序
    const sortedNotes = [...singleAppState.lastQuestion].sort((a, b) => {
        return getFrequency(a) - getFrequency(b);
    });

    // 逐个播放，间隔 1 拍（只出声，不高亮），按模块 BPM（默认 65）
    const singleBeat = practiceBeatSeconds('single');
    sortedNotes.forEach((note, index) => {
        setTimeout(() => {
            playNoteWithWebAudio(note, singleBeat * 0.95);
        }, index * singleBeat * 1000);
    });
}

// ==================== 音程听辨练习功能 ====================

// 切换到音程音高模式
function switchToPitchIdentificationInterval() {
    intervalAppState.currentFunction = 'pitch';

    // 更新按钮状态
    const pitchBtn = document.getElementById('pitch-identification-btn-interval');
    const qualityBtn = document.getElementById('quality-identification-btn-interval');
    if (pitchBtn) pitchBtn.classList.add('active');
    if (qualityBtn) qualityBtn.classList.remove('active');

    // 隐藏音程按钮容器，显示钢琴键盘
    const buttonsContainer = document.getElementById('interval-buttons-container');
    const pianoContainer = document.getElementById('piano-container-interval');
    if (buttonsContainer) buttonsContainer.style.display = 'none';

    // 如果在榜单模式，不显示钢琴键盘
    if (intervalAppState.currentMode === 'leaderboard') {
        if (pianoContainer) pianoContainer.style.display = 'none';
    } else {
        if (pianoContainer) pianoContainer.style.display = 'block';
    }

    // 如果在榜单模式，重新渲染榜单
    if (intervalAppState.currentMode === 'leaderboard') {
        renderIntervalLeaderboard();
    }

    updateIntervalStatus('已切换到音程音高模式，请点击"随机播放"开始练习');
}

// 切换到音程性质模式
function switchToQualityIdentificationInterval() {
    intervalAppState.currentFunction = 'quality';

    // 更新按钮状态
    const pitchBtn = document.getElementById('pitch-identification-btn-interval');
    const qualityBtn = document.getElementById('quality-identification-btn-interval');
    if (pitchBtn) pitchBtn.classList.remove('active');
    if (qualityBtn) qualityBtn.classList.add('active');

    // 显示音程按钮容器
    const buttonsContainer = document.getElementById('interval-buttons-container');

    // 如果在榜单模式，不显示按钮容器和钢琴键盘
    if (intervalAppState.currentMode === 'leaderboard') {
        if (buttonsContainer) buttonsContainer.style.display = 'none';
    } else {
        if (buttonsContainer) buttonsContainer.style.display = 'block';
    }

    // 练习模式显示钢琴键盘，测试模式和榜单模式隐藏钢琴键盘
    const pianoContainer = document.getElementById('piano-container-interval');
    if (intervalAppState.currentMode === 'test' || intervalAppState.currentMode === 'leaderboard') {
        // 测试模式和榜单模式：隐藏钢琴键盘
        if (pianoContainer) pianoContainer.style.display = 'none';
    } else {
        // 练习模式：显示钢琴键盘，供学生点击出声
        if (pianoContainer) pianoContainer.style.display = 'block';
    }

    // 生成音程性质按钮
    initIntervalQualityButtons();

    // 如果在榜单模式，重新渲染榜单
    if (intervalAppState.currentMode === 'leaderboard') {
        renderIntervalLeaderboard();
    }

    updateIntervalStatus('已切换到音程性质模式，请点击"随机播放"开始练习');
}

// 初始化音程性质按钮
function initIntervalQualityButtons() {
    const layer = document.getElementById('interval-layer');
    if (!layer) return;

    layer.innerHTML = '';

    // 根据当前级别生成对应的音程按钮
    const currentLevel = intervalAppState.currentLevel || 1;
    const levelConfig = intervalLevelConfig[currentLevel];
    if (!levelConfig) return;

    // 为每个允许的半音数创建按钮
    levelConfig.intervals.forEach(semitones => {
        const interval = intervalTypes.find(iv => iv.semitones === semitones);
        if (!interval) return;

        const btn = document.createElement('button');
        btn.className = 'chord-btn';
        btn.textContent = interval.name;
        btn.dataset.interval = interval.name;
        btn.addEventListener('click', () => selectIntervalQuality(interval.name));
        layer.appendChild(btn);
    });
}

// 选择音程性质
function selectIntervalQuality(qualityName) {
    // 移除其他按钮的激活状态
    document.querySelectorAll('#interval-layer .chord-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // 激活当前按钮
    const activeBtn = document.querySelector(`#interval-layer .chord-btn[data-interval="${qualityName}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    intervalAppState.selectedIntervalQuality = qualityName;
    updateIntervalStatus(`已选择：${qualityName}，点击“提交答案”确认`);
}

// 随机播放功能 - 音程听辨
function handleIntervalRandomPlay() {
    ensureAudioReady();

    if (intervalAppState.scaleNotes.length === 0) {
        updateIntervalStatus('请先选择调式调性');
        return;
    }

    // 获取当前级别的音程范围
    const currentLevel = intervalAppState.currentLevel || 1;
    const levelConfig = intervalLevelConfig[currentLevel];
    if (!levelConfig) {
        updateIntervalStatus('未找到级别配置');
        return;
    }

    const allowedIntervals = levelConfig.intervals; // 允许的半音数列表
    const availableNotes = intervalAppState.scaleNotes;

    let questionNotes = [];
    let isDuplicate = true;
    let attempts = 0;
    const maxAttempts = 100;

    // 生成符合要求的音程题目
    while (isDuplicate && attempts < maxAttempts) {
        questionNotes = [];

        // 随机选择第一个音符
        const firstIndex = Math.floor(Math.random() * availableNotes.length);
        const firstNote = availableNotes[firstIndex];

        // 从允许的音程中随机选择一个半音数
        const intervalIndex = Math.floor(Math.random() * allowedIntervals.length);
        const semitones = allowedIntervals[intervalIndex];

        // 计算第二个音符的频率
        const firstFreq = getFrequency(firstNote);
        const secondFreq = firstFreq * Math.pow(2, semitones / 12);

        // 在可用音符中找到最接近的音符
        let closestNote = null;
        let minDiff = Infinity;

        for (const note of availableNotes) {
            const freq = getFrequency(note);
            const diff = Math.abs(freq - secondFreq);
            if (diff < minDiff) {
                minDiff = diff;
                closestNote = note;
            }
        }

        // 如果找到了合适的第二个音符
        if (closestNote && closestNote !== firstNote) {
            questionNotes = [firstNote, closestNote];

            // 计算音程对键（无序），检查是否本次已出过
            const intervalKey = [...questionNotes].sort().join('+');
            if ((intervalAppState.intervalOccurrences[intervalKey] || 0) > 0) {
                isDuplicate = true; // 本次已出过，重试
            } else if (intervalAppState.lastQuestion && intervalAppState.lastQuestion.length === 2) {
                const isSame = (
                    (intervalAppState.lastQuestion[0] === questionNotes[0] &&
                        intervalAppState.lastQuestion[1] === questionNotes[1]) ||
                    (intervalAppState.lastQuestion[0] === questionNotes[1] &&
                        intervalAppState.lastQuestion[1] === questionNotes[0])
                );
                isDuplicate = isSame;
            } else {
                isDuplicate = false;
            }
        } else {
            attempts++;
            continue;
        }

        attempts++;
    }

    if (isDuplicate && attempts >= maxAttempts) {
        console.warn('无法生成不重复的音程题目，使用当前生成');
    }

    // 保存上一题
    intervalAppState.previousQuestion = intervalAppState.lastQuestion ? [...intervalAppState.lastQuestion] : null;

    // 保存题目
    intervalAppState.lastQuestion = questionNotes;
    const intervalKey = [...questionNotes].sort().join('+');
    intervalAppState.intervalOccurrences[intervalKey] = (intervalAppState.intervalOccurrences[intervalKey] || 0) + 1;
    intervalAppState.pianoSelection = [];
    intervalAppState.selectedIntervalQuality = null;

    // 移除之前的高亮
    document.querySelectorAll('#piano-interval .white-key.active, #piano-interval .black-key.active').forEach(key => {
        key.classList.remove('active');
    });

    // 如果是音程性质模式，清除按钮高亮
    if (intervalAppState.currentFunction === 'quality') {
        document.querySelectorAll('#interval-layer .chord-btn.active').forEach(btn => {
            btn.classList.remove('active');
        });
    }

    // 同时播放两个音符（音程）；时长按模块 BPM 换算（默认 65，2.5 拍）
    const intervalDur = practiceBeatSeconds('interval') * 2.5;
    questionNotes.forEach(note => {
        playNoteWithWebAudio(note, intervalDur);
    });

    // 显示状态信息
    // 在测试模式和练习模式下都不显示答案，只显示提示
    updateIntervalStatus('请听题后在琴键上选择两个音');
}

// 重复播放功能 - 音程听辨
function handleIntervalRepeatPlay() {
    if (!intervalAppState.lastQuestion || intervalAppState.lastQuestion.length === 0) {
        updateIntervalStatus('请先点击"随机播放"出题');
        return;
    }

    ensureAudioReady();
    const intervalDur = practiceBeatSeconds('interval') * 2.5;
    intervalAppState.lastQuestion.forEach(note => {
        playNoteWithWebAudio(note, intervalDur);
    });
}

// 旋律播放功能 - 音程听辨
function handleIntervalMelodicPlay() {
    if (!intervalAppState.lastQuestion || intervalAppState.lastQuestion.length === 0) {
        updateIntervalStatus('请先点击"随机播放"出题');
        return;
    }

    ensureAudioReady();

    // 从低到高排序
    const sortedNotes = [...intervalAppState.lastQuestion].sort((a, b) => {
        return getFrequency(a) - getFrequency(b);
    });

    // 逐个播放，间隔 1 拍（只出声，不高亮），按模块 BPM（默认 65）
    const intervalBeat = practiceBeatSeconds('interval');
    sortedNotes.forEach((note, index) => {
        setTimeout(() => {
            playNoteWithWebAudio(note, intervalBeat * 0.95);
        }, index * intervalBeat * 1000);
    });
}

// 提交答案功能 - 音程听辨
function handleIntervalSubmitAnswer() {
    // 根据当前功能模式处理
    if (intervalAppState.currentFunction === 'pitch') {
        submitIntervalPitchAnswer();
    } else if (intervalAppState.currentFunction === 'quality') {
        submitIntervalQualityAnswer();
    }
}

// 提交音程音高答案
function submitIntervalPitchAnswer() {
    if (!intervalAppState.pianoSelection || intervalAppState.pianoSelection.length !== 2) {
        updateIntervalStatus('请在琴键上选择两个音');
        return;
    }

    if (!intervalAppState.lastQuestion || intervalAppState.lastQuestion.length === 0) {
        updateIntervalStatus('请先点击"随机播放"出题');
        return;
    }

    // 对用户选择的音符进行排序（从低到高）
    const userNotes = [...intervalAppState.pianoSelection].sort((a, b) => {
        return getFrequency(a) - getFrequency(b);
    });

    // 对正确答案进行排序
    const correctNotes = [...intervalAppState.lastQuestion].sort((a, b) => {
        return getFrequency(a) - getFrequency(b);
    });

    // 比较两个音符是否相同（考虑等音）
    const isCorrect = (
        (userNotes[0] === correctNotes[0] || areEnharmonic(userNotes[0], correctNotes[0])) &&
        (userNotes[1] === correctNotes[1] || areEnharmonic(userNotes[1], correctNotes[1]))
    );

    // 提交答案后仅高亮，不播放答案声音
    highlightKey(userNotes[0]);
    highlightKey(userNotes[1]);

    // 2秒后移除高亮
    setTimeout(() => {
        removeHighlightKey(userNotes[0]);
        removeHighlightKey(userNotes[1]);
    }, 2000);

    // 记录学习数据（练习模式和测试模式都记录）
    learningManager.recordResult('interval', {
        question: `${correctNotes[0]} + ${correctNotes[1]}`,
        correct: isCorrect,
        userAnswer: userNotes.join(' + '),
        correctAnswer: correctNotes.join(' + '),
        mode: 'pitch',
        difficulty: intervalAppState.currentLevel || 1,
        learningMode: intervalAppState.currentMode || 'practice'
    });

    // 测试模式下记录成绩并自动出下一题
    if (intervalAppState.currentMode === 'test') {
        intervalAppState.totalQuestions++;

        if (isCorrect) {
            intervalAppState.correct++;
            intervalAppState.score += 5; // 每题5分，满分100分（20题）
            updateIntervalStatus(`✅ 答对了！+5分`);
        } else {
            intervalAppState.wrong++;
            // 记录错题
            intervalAppState.errorQuestions.push({
                question: intervalAppState.lastQuestion,
                correctAnswer: correctNotes,
                userAnswer: userNotes
            });
            const correctInterval = getIntervalName(getIntervalSemitones(correctNotes[0], correctNotes[1]));
            updateIntervalStatus(` 答错了！正确答案：${correctNotes[0]} + ${correctNotes[1]}（${correctInterval}）`);
        }

        updateIntervalStats();

        // 检查是否达到20题
        if (intervalAppState.totalQuestions >= 20) {
            // 20题结束，自动结束测试
            setTimeout(() => {
                endIntervalTestMode();
            }, 2000);
        } else {
            // 测试模式下自动出下一题（2秒后）
            setTimeout(() => {
                handleIntervalRandomPlay();
            }, 2000);
        }
    } else {
        // 练习模式下显示反馈
        if (isCorrect) {
            updateIntervalStatus('✅ 回答正确！');
        } else {
            const correctInterval = getIntervalName(getIntervalSemitones(correctNotes[0], correctNotes[1]));
            updateIntervalStatus(`❌ 回答错误。正确答案是：${correctNotes[0]} + ${correctNotes[1]}（${correctInterval}）`);
        }
    }
}

// 提交音程性质答案
function submitIntervalQualityAnswer() {
    if (!intervalAppState.selectedIntervalQuality) {
        updateIntervalStatus('请选择一个音程性质');
        return;
    }

    if (!intervalAppState.lastQuestion || intervalAppState.lastQuestion.length === 0) {
        updateIntervalStatus('请先点击"随机播放"出题');
        return;
    }

    // 计算正确答案的音程名称
    const correctSemitones = getIntervalSemitones(intervalAppState.lastQuestion[0], intervalAppState.lastQuestion[1]);
    const correctQuality = getIntervalName(correctSemitones);

    // 比较用户选择的答案
    const isCorrect = intervalAppState.selectedIntervalQuality === correctQuality;

    // 提交性质答案时不播放答案声音，保持所选性质按钮高亮即可

    // 记录学习数据（练习模式和测试模式都记录）
    learningManager.recordResult('interval', {
        question: `${intervalAppState.lastQuestion[0]} + ${intervalAppState.lastQuestion[1]}`,
        correct: isCorrect,
        userAnswer: intervalAppState.selectedIntervalQuality,
        correctAnswer: correctQuality,
        mode: 'quality',
        difficulty: intervalAppState.currentLevel || 1,
        learningMode: intervalAppState.currentMode || 'practice'
    });

    // 测试模式下记录成绩并自动出下一题
    if (intervalAppState.currentMode === 'test') {
        intervalAppState.totalQuestions++;

        if (isCorrect) {
            intervalAppState.correct++;
            intervalAppState.score += 5; // 每题5分，满分100分（20题）
            updateIntervalStatus(`✅ 答对了！+5分`);
        } else {
            intervalAppState.wrong++;
            // 记录错题
            intervalAppState.errorQuestions.push({
                question: intervalAppState.lastQuestion,
                correctAnswer: correctQuality,
                userAnswer: intervalAppState.selectedIntervalQuality
            });
            updateIntervalStatus(`❌ 答错了！正确答案：${correctQuality}`);
        }

        updateIntervalStats();

        // 检查是否达到20题
        if (intervalAppState.totalQuestions >= 20) {
            // 20题结束，自动结束测试
            setTimeout(() => {
                endIntervalTestMode();
            }, 2000);
        } else {
            // 测试模式下自动出下一题（2秒后）
            setTimeout(() => {
                // 清除当前选择
                intervalAppState.selectedIntervalQuality = null;
                document.querySelectorAll('#interval-layer .chord-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                handleIntervalRandomPlay();
            }, 2000);
        }
    } else {
        // 练习模式下显示反馈
        if (isCorrect) {
            updateIntervalStatus('✅ 回答正确！');
        } else {
            updateIntervalStatus(`❌ 回答错误。正确答案是：${correctQuality}`);
        }
    }
}

// 显示答案功能 - 音程听辨
function handleIntervalShowAnswer() {
    if (!intervalAppState.lastQuestion || intervalAppState.lastQuestion.length === 0) {
        updateIntervalStatus('请先点击"随机播放"出题');
        return;
    }

    ensureAudioReady();

    const answerNotes = intervalAppState.lastQuestion;
    const intervalName = getIntervalName(getIntervalSemitones(answerNotes[0], answerNotes[1]));
    const answerText = `${answerNotes[0]} + ${answerNotes[1]}（${intervalName}）`;

    // 根据当前功能模式显示答案
    if (intervalAppState.currentFunction === 'pitch') {
        // 音程音高模式：高亮琴键
        document.querySelectorAll('#piano-interval .white-key.active, #piano-interval .black-key.active').forEach(key => {
            key.classList.remove('active');
        });

        // 播放答案声音 3 秒
        answerNotes.forEach(note => {
            playNoteWithWebAudio(note, 3.0);
            highlightKey(note);
        });

        // 3 秒后移除高亮
        setTimeout(() => {
            answerNotes.forEach(note => removeHighlightKey(note));
        }, 3000);

        updateIntervalStatus(`正确答案：${answerText}`);
    } else if (intervalAppState.currentFunction === 'quality') {
        // 音程性质模式：高亮对应的按钮
        document.querySelectorAll('#interval-layer .chord-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        const correctBtn = document.querySelector(`#interval-layer .chord-btn[data-interval="${intervalName}"]`);
        if (correctBtn) {
            correctBtn.classList.add('active');
        }

        // 播放答案声音
        answerNotes.forEach(note => {
            playNoteWithWebAudio(note, 2.0);
        });

        updateIntervalStatus(`正确答案：${intervalName}`);
    }
}


// 显示答案功能
function handleSingleShowAnswer() {
    if (!singleAppState.lastQuestion) {
        updateSingleStatus('请先点击"随机播放"出题');
        return;
    }

    ensureAudioReady();

    const answerNotes = singleAppState.lastQuestion;
    const answerText = answerNotes.join(' + ');

    // 移除之前的高亮
    document.querySelectorAll('.white-key.active, .black-key.active').forEach(key => {
        key.classList.remove('active');
    });

    // 播放答案声音 3 秒
    answerNotes.forEach(note => {
        playNoteWithWebAudio(note, 3.0);
        highlightKey(note);
    });

    // 3 秒后移除高亮
    setTimeout(() => {
        answerNotes.forEach(note => removeHighlightKey(note));
    }, 3000);

    updateSingleStatus(`正确答案：${answerText}`);
}

// ==================== 单音听辨测试模式功能 ====================

// 开始测试模式
function startSingleTestMode() {
    // 同步用户信息从 chordAppState 到 singleAppState
    if (chordAppState.userInfo && chordAppState.userInfo.saved) {
        singleAppState.userInfo = {
            school: chordAppState.userInfo.school || '',
            majorClass: chordAppState.userInfo.majorClass || '',
            name: chordAppState.userInfo.name || '',
            teacher: chordAppState.userInfo.teacher || '',
            saved: true
        };
    }

    if (!singleAppState.userInfo.saved) {
        userManager.showSaveStatus('未保存学生信息（可跳过）', 'error');
        setTimeout(() => userManager.hideSaveStatus(), 1800);
    }

    singleAppState.currentMode = 'test';
    singleAppState.testInProgress = true;
    singleAppState.score = 0;
    singleAppState.correct = 0;
    singleAppState.wrong = 0;
    singleAppState.totalQuestions = 0;
    singleAppState.noteOccurrences = {}; // 重置重复计数
    singleAppState.errorQuestions = [];
    singleAppState.testStartTime = new Date();
    singleAppState.elapsedTime = 0; // 重置用时

    // 启动计时器
    startTimeUpdateSingle();
    startElapsedTimeTimer(); // 启动用时计时器

    // 更新 UI
    updateSingleStats();
    updateSingleButtonStates();

    // 隐藏练习说明（单音和音程），显示计分板
    document.querySelectorAll('#practice-test-content-single .practice-instructions, #practice-test-content-interval .practice-instructions').forEach(el => {
        el.style.display = 'none';
    });

    const statsPanel = document.getElementById('stats-panel-single');
    if (statsPanel) statsPanel.style.display = 'flex';

    const timePanel = document.getElementById('time-panel-single');
    if (timePanel) timePanel.style.display = 'flex';

    // 隐藏风云榜单
    const leaderboardContent = document.getElementById('leaderboard-content-single');
    if (leaderboardContent) leaderboardContent.style.display = 'none';

    // 显示钢琴和按钮，隐藏测试结束区域
    const pianoContainer = document.getElementById('piano-container-single');
    const playControls = document.getElementById('play-controls-single');
    const testEndContent = document.getElementById('single-test-end-content');

    if (pianoContainer) pianoContainer.style.display = 'block';
    if (playControls) playControls.style.display = 'flex';
    if (testEndContent) testEndContent.style.display = 'none';

    // 锁定其他声部按钮（只保留当前测试的声部按钮激活）
    lockVoiceButtons();

    // 自动出第一题
    handleSingleRandomPlay();

    updateSingleStatus('测试已开始，请认真听题并点击琴键作答');
}

// 结束测试模式
function endSingleTestMode() {
    singleAppState.currentMode = 'practice';
    singleAppState.testInProgress = false;
    singleAppState.testEndTime = new Date(); // 记录测试结束时间

    const endBtn = document.getElementById('end-test-btn-single');
    if (endBtn) endBtn.style.display = 'none';

    updateSingleStatus('测试已结束');

    // 隐藏计分板和计时器
    const statsPanel = document.getElementById('stats-panel-single');
    if (statsPanel) statsPanel.style.display = 'none';

    const timePanel = document.getElementById('time-panel-single');
    if (timePanel) timePanel.style.display = 'none';

    // 停止计时器
    stopTimeUpdateSingle();
    stopElapsedTimeTimer(); // 停止用时计时器

    // 更新风云榜单
    updateLeaderboard();
    recordModuleTestAssessment('single', singleAppState, 100, {
        voices: singleAppState.currentVoices,
        scale: singleAppState.currentScale
    });

    // 测试模式按得分率分层奖励经验
    awardTestXp(singleAppState.totalQuestions > 0 ? Math.round(singleAppState.correct / singleAppState.totalQuestions * 100) : 0);

    // 隐藏钢琴和按钮，显示测试结果
    const pianoContainer = document.getElementById('piano-container-single');
    const playControls = document.getElementById('play-controls-single');
    const testEndContent = document.getElementById('single-test-end-content');

    if (pianoContainer) pianoContainer.style.display = 'none';
    if (playControls) playControls.style.display = 'none';
    if (testEndContent) testEndContent.style.display = 'block';

    // 隐藏风云榜单
    const leaderboardContent = document.getElementById('leaderboard-content-single');
    if (leaderboardContent) leaderboardContent.style.display = 'none';

    // 隐藏练习说明（确保测试结束页不显示）
    document.querySelectorAll('#practice-test-content-single .practice-instructions, #practice-test-content-interval .practice-instructions').forEach(el => {
        el.style.display = 'none';
    });

    // 显示测试结果分析
    showSingleTestAnalysis();

    // 填充测试结束数据
    showSingleTestEndPage();

    // 锁死其他声部选择按钮
    lockVoiceButtons();
}

// 显示测试结束页面
function showSingleTestEndPage() {
    console.log('=== 显示测试结束页面 ===');
    console.log('singleAppState:', singleAppState);

    // 学生信息 - 确保从 chordAppState 同步
    const userInfo = singleAppState.userInfo && singleAppState.userInfo.saved ? singleAppState.userInfo : chordAppState.userInfo;

    const schoolEl = document.getElementById('end-school-single');
    const majorEl = document.getElementById('end-major-class-single');
    const nameEl = document.getElementById('end-name-single');
    const teacherEl = document.getElementById('end-teacher-single');

    if (schoolEl) schoolEl.textContent = (userInfo && userInfo.school) || '未填写';
    if (majorEl) majorEl.textContent = (userInfo && userInfo.majorClass) || '未填写';
    if (nameEl) nameEl.textContent = (userInfo && userInfo.name) || '未填写';
    if (teacherEl) teacherEl.textContent = (userInfo && userInfo.teacher) || '未填写';

    console.log('学生信息已设置');

    // 测试结束时间
    const endTimeEl = document.getElementById('end-time-single');
    if (endTimeEl && singleAppState.testEndTime) {
        const endTime = singleAppState.testEndTime;
        const year = endTime.getFullYear();
        const month = String(endTime.getMonth() + 1).padStart(2, '0');
        const day = String(endTime.getDate()).padStart(2, '0');
        const hours = String(endTime.getHours()).padStart(2, '0');
        const minutes = String(endTime.getMinutes()).padStart(2, '0');
        const seconds = String(endTime.getSeconds()).padStart(2, '0');
        endTimeEl.textContent = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
        console.log('测试结束时间:', endTimeEl.textContent);
    }

    // 测试结果（总分）
    const scoreEl = document.getElementById('end-total-score-single');
    if (scoreEl) scoreEl.textContent = singleAppState.score;

    console.log('测试结果已设置:', { score: singleAppState.score, correct: singleAppState.correct, wrong: singleAppState.wrong, total: singleAppState.totalQuestions });

    generateSingleAnalysisContent();
    console.log('=== 测试结束页面显示完成 ===');
}

// 生成测试评语
function generateSingleTestComment() {
    const total = singleAppState.totalQuestions;
    const correct = singleAppState.correct;
    const accuracy = total > 0 ? (correct / total * 100) : 0;

    // 未答题情况
    if (total === 0) {
        return '测试尚未开始。请点击上面“测试模式”开始重新答题';
    }

    if (accuracy >= 90) {
        return '优秀！音准听辨能力出色，继续保持！';
    } else if (accuracy >= 70) {
        return '良好！基础扎实，建议加强难点音程的练习。';
    } else if (accuracy >= 60) {
        return '及格！需要加强音高听辨训练，建议从单声部开始逐步提升。';
    } else {
        return '需要努力！建议从基础音阶听辨开始，每天坚持练习，逐步提高音准感。';
    }
}

// 生成单音测试分析内容
function generateSingleAnalysisContent() {
    const analysisContent = document.getElementById('analysis-content-single');
    if (!analysisContent) return;

    let analysisHTML = '';

    // 成绩统计
    analysisHTML += `<div class="analysis-section">`;
    analysisHTML += `<h4>成绩统计</h4>`;

    // 第一行：总题数 + 正确题数 + 错误题数
    analysisHTML += `<div class="stats-row">`;
    analysisHTML += `<span><strong>总题数：</strong>${singleAppState.totalQuestions} 题</span>`;
    analysisHTML += `<span><strong>正确题数：</strong>${singleAppState.correct} 题</span>`;
    analysisHTML += `<span><strong>错误题数：</strong>${singleAppState.wrong} 题</span>`;
    analysisHTML += `</div>`;

    // 第二行：正确率 + 用时
    const accuracy = singleAppState.totalQuestions > 0
        ? ((singleAppState.correct / singleAppState.totalQuestions) * 100).toFixed(1)
        : 0;
    const elapsedSeconds = singleAppState.elapsedTime;
    const minutes = Math.floor(elapsedSeconds / 60);
    const seconds = (elapsedSeconds % 60).toFixed(2);
    const timeStr = `${minutes.toString().padStart(2, '0')}:${seconds.padStart(5, '0')}`;

    analysisHTML += `<div class="stats-row">`;
    analysisHTML += `<span><strong>正确率：</strong>${accuracy}%</span>`;
    analysisHTML += `<span><strong>用时：</strong>${timeStr}</span>`;
    analysisHTML += `</div>`;

    analysisHTML += `</div>`;

    // 错题列表
    if (singleAppState.totalQuestions === 0) {
        // 未答题情况
        analysisHTML += `<div class="analysis-section">`;
        analysisHTML += `<h4>提示</h4>`;
        analysisHTML += `<p>您尚未答题。请点击上面“测试模式”重新开始测试。</p>`;
        analysisHTML += `</div>`;
    } else if (singleAppState.errorQuestions.length > 0) {
        // 有错题情况
        analysisHTML += `<div class="analysis-section">`;
        analysisHTML += `<h4>错题回顾（共${singleAppState.errorQuestions.length}题）</h4>`;
        analysisHTML += `<ul>`;
        singleAppState.errorQuestions.forEach((q, index) => {
            // 检查是否为等音情况
            const isEnharmonicCase = q.correctAnswer.length === 1 && areEnharmonic(q.correctAnswer[0], q.userAnswer);

            if (isEnharmonicCase) {
                // 等音情况，显示两个名称
                const noteInfo = allNotes.find(n => n.note === q.correctAnswer[0]);
                const displayName = noteInfo ? noteInfo.display.replace(/<br>/g, '/') : q.correctAnswer[0];
                analysisHTML += `<li>第${index + 1}题：正确答案 <strong>${displayName}</strong>（等音），你的答案 ${q.userAnswer} ✓</li>`;
            } else {
                analysisHTML += `<li>第${index + 1}题：正确答案 <strong>${q.correctAnswer.join(' + ')}</strong>，你的答案 ${q.userAnswer}</li>`;
            }
        });
        analysisHTML += `</ul>`;
        analysisHTML += `</div>`;
    } else {
        // 全部答对情况
        analysisHTML += `<div class="analysis-section">`;
        analysisHTML += `<h4> 恭喜！全部答对，没有错题！</h4>`;
        analysisHTML += `<p>您在本次测试中表现优异，所有题目都回答正确！</p>`;
        analysisHTML += `</div>`;
    }

    // 评语（整合到分析中）
    const comment = generateSingleTestComment();
    analysisHTML += `<div class="analysis-section">`;
    analysisHTML += `<h4>评语</h4>`;
    analysisHTML += `<p>${comment}</p>`;
    analysisHTML += `</div>`;

    analysisContent.innerHTML = analysisHTML;
}

// 返回练习模式
function startSinglePracticeMode() {
    singleAppState.currentMode = 'practice';
    singleAppState.testInProgress = false;
    singleAppState.lastQuestion = null;
    singleAppState.pianoSelection = null;

    // 清除高亮
    document.querySelectorAll('.white-key.active, .black-key.active').forEach(key => {
        key.classList.remove('active');
    });

    // 恢复钢琴和按钮显示，隐藏测试结束区域
    const pianoContainer = document.getElementById('piano-container-single');
    const playControls = document.getElementById('play-controls-single');
    const testEndContent = document.getElementById('single-test-end-content');

    if (pianoContainer) pianoContainer.style.display = 'block';
    if (playControls) playControls.style.display = 'flex';
    if (testEndContent) testEndContent.style.display = 'none';

    // 解锁声部选择按钮
    unlockVoiceButtons();

    // 隐藏计分板和计时器
    const statsPanel = document.getElementById('stats-panel-single');
    if (statsPanel) statsPanel.style.display = 'none';

    const timePanel = document.getElementById('time-panel-single');
    if (timePanel) timePanel.style.display = 'none';

    // 隐藏风云榜单
    const leaderboardContent = document.getElementById('leaderboard-content-single');
    if (leaderboardContent) leaderboardContent.style.display = 'none';

    // 显示练习说明（单音和音程）
    document.querySelectorAll('#practice-test-content-single .practice-instructions, #practice-test-content-interval .practice-instructions').forEach(el => {
        el.style.display = 'block';
    });

    // 停止计时器
    stopTimeUpdateSingle();

    updateSingleButtonStates();
    updateSingleStatus('已切换到练习模式');
}

// 开始音程测试模式
function startIntervalTestMode() {
    // 检查学生信息是否保存
    if (!intervalAppState.userInfo.saved) {
        userManager.showSaveStatus('未保存学生信息（可跳过）', 'error');
        setTimeout(() => userManager.hideSaveStatus(), 1800);
    }

    intervalAppState.currentMode = 'test';
    intervalAppState.testInProgress = true;
    intervalAppState.score = 0;
    intervalAppState.correct = 0;
    intervalAppState.wrong = 0;
    intervalAppState.totalQuestions = 0;
    intervalAppState.errorQuestions = [];
    intervalAppState.intervalOccurrences = {}; // 重置重复计数
    intervalAppState.testStartTime = new Date();
    intervalAppState.elapsedTime = 0; // 重置用时

    // 启动计时器
    startTimeUpdateInterval();
    startIntervalElapsedTimeTimer(); // 启动用时计时器

    // 更新 UI
    updateIntervalStats();
    updateIntervalButtonStates();

    // 隐藏练习说明（单音和音程），显示计分板
    document.querySelectorAll('#practice-test-content-single .practice-instructions, #practice-test-content-interval .practice-instructions').forEach(el => {
        el.style.display = 'none';
    });

    const statsPanel = document.getElementById('stats-panel-interval');
    if (statsPanel) statsPanel.style.display = 'flex';

    const timePanel = document.getElementById('time-panel-interval');
    if (timePanel) timePanel.style.display = 'flex';

    // 隐藏风云榜单
    const leaderboardContent = document.getElementById('leaderboard-content-interval');
    if (leaderboardContent) leaderboardContent.style.display = 'none';

    // 显示钢琴和按钮，隐藏测试结束区域
    const pianoContainer = document.getElementById('piano-container-interval');
    const playControls = document.getElementById('play-controls-interval');
    const testEndContent = document.getElementById('interval-test-end-content');

    // 音程性质测试模式不显示钢琴键盘
    if (intervalAppState.currentFunction === 'quality') {
        if (pianoContainer) pianoContainer.style.display = 'none';
    } else {
        // 音程音高测试模式显示钢琴键盘
        if (pianoContainer) pianoContainer.style.display = 'block';
    }

    if (playControls) playControls.style.display = 'flex';
    if (testEndContent) testEndContent.style.display = 'none';

    // 自动出第一题
    handleIntervalRandomPlay();

    updateIntervalStatus('测试已开始，请认真听题并点击琴键作答');
}

// 结束音程测试模式
function endIntervalTestMode() {
    intervalAppState.currentMode = 'practice';
    intervalAppState.testInProgress = false;
    intervalAppState.testEndTime = new Date(); // 记录测试结束时间

    const endBtn = document.getElementById('end-test-btn-interval');
    if (endBtn) endBtn.style.display = 'none';

    updateIntervalStatus('测试已结束');

    // 隐藏计分板和计时器
    const statsPanel = document.getElementById('stats-panel-interval');
    if (statsPanel) statsPanel.style.display = 'none';

    const timePanel = document.getElementById('time-panel-interval');
    if (timePanel) timePanel.style.display = 'none';

    // 停止计时器
    stopTimeUpdateInterval();
    stopIntervalElapsedTimeTimer(); // 停止用时计时器

    // 更新风云榜单
    updateIntervalLeaderboard();
    recordModuleTestAssessment('interval', intervalAppState, 100, {
        function: intervalAppState.currentFunction,
        scale: intervalAppState.currentScale
    });

    // 测试模式按得分率分层奖励经验
    awardTestXp(intervalAppState.totalQuestions > 0 ? Math.round(intervalAppState.correct / intervalAppState.totalQuestions * 100) : 0);

    // 隐藏钢琴和按钮，显示测试结果
    const pianoContainer = document.getElementById('piano-container-interval');
    const playControls = document.getElementById('play-controls-interval');
    const testEndContent = document.getElementById('interval-test-end-content');
    const buttonsContainer = document.getElementById('interval-buttons-container');

    if (pianoContainer) pianoContainer.style.display = 'none';
    if (playControls) playControls.style.display = 'none';
    if (buttonsContainer) buttonsContainer.style.display = 'none'; // 隐藏性质选择按钮
    if (testEndContent) testEndContent.style.display = 'block';

    // 隐藏风云榜单
    const leaderboardContent = document.getElementById('leaderboard-content-interval');
    if (leaderboardContent) leaderboardContent.style.display = 'none';

    // 隐藏练习说明（确保测试结束页不显示）
    document.querySelectorAll('#practice-test-content-single .practice-instructions, #practice-test-content-interval .practice-instructions').forEach(el => {
        el.style.display = 'none';
    });

    // 锁死非当前功能模式的按钮
    lockIntervalFunctionButtons();

    // 填充测试结束数据（包含分析内容生成）
    showIntervalTestEndPage();
}

// 开始音程练习模式
function startIntervalPracticeMode() {
    intervalAppState.currentMode = 'practice';
    intervalAppState.testInProgress = false;

    const endBtn = document.getElementById('end-test-btn-interval');
    if (endBtn) endBtn.style.display = 'none';

    // 隐藏计分板和计时器
    const statsPanel = document.getElementById('stats-panel-interval');
    if (statsPanel) statsPanel.style.display = 'none';

    const timePanel = document.getElementById('time-panel-interval');
    if (timePanel) timePanel.style.display = 'none';

    // 隐藏风云榜单
    const leaderboardContent = document.getElementById('leaderboard-content-interval');
    if (leaderboardContent) leaderboardContent.style.display = 'none';

    // 隐藏测试结束页，恢复钢琴和按钮显示
    const testEndContent = document.getElementById('interval-test-end-content');
    const pianoContainer = document.getElementById('piano-container-interval');
    const playControls = document.getElementById('play-controls-interval');
    const buttonsContainer = document.getElementById('interval-buttons-container');

    if (testEndContent) testEndContent.style.display = 'none';
    if (playControls) playControls.style.display = 'flex';

    // 根据当前功能模式显示/隐藏钢琴和按钮容器
    if (intervalAppState.currentFunction === 'quality') {
        // 音程性质模式：显示按钮容器，根据模式决定是否显示钢琴
        if (buttonsContainer) buttonsContainer.style.display = 'block';
        if (pianoContainer) pianoContainer.style.display = 'block'; // 练习模式显示钢琴
    } else {
        // 音程音高模式：隐藏按钮容器，显示钢琴
        if (buttonsContainer) buttonsContainer.style.display = 'none';
        if (pianoContainer) pianoContainer.style.display = 'block';
    }

    // 显示练习说明（单音和音程）
    document.querySelectorAll('#practice-test-content-single .practice-instructions, #practice-test-content-interval .practice-instructions').forEach(el => {
        el.style.display = 'block';
    });

    // 停止计时器
    stopTimeUpdateInterval();
    stopIntervalElapsedTimeTimer();

    // 解锁音程功能按钮
    unlockIntervalFunctionButtons();

    // 更新按钮状态
    updateIntervalButtonStates();

    // 根据当前功能模式更新状态信息
    if (intervalAppState.currentFunction === 'quality') {
        updateIntervalStatus('已切换到音程性质练习模式');
    } else {
        updateIntervalStatus('已切换到音程音高练习模式');
    }
}

// 更新按钮状态
function updateSingleButtonStates() {
    const practiceBtn = document.getElementById('practice-btn-single');
    const testBtn = document.getElementById('test-btn-single');
    const leaderboardBtn = document.getElementById('leaderboard-btn-single');
    const endTestBtn = document.getElementById('end-test-btn-single');
    const randomPlayBtn = document.getElementById('random-play-btn-single');
    const melodicPlayBtn = document.getElementById('play-melodic-btn-single');
    const showAnswerBtn = document.getElementById('show-answer-btn-single');

    if (singleAppState.currentMode === 'test') {
        if (practiceBtn) practiceBtn.classList.remove('active');
        if (testBtn) testBtn.classList.add('active');
        if (leaderboardBtn) leaderboardBtn.classList.remove('active');
        if (endTestBtn) endTestBtn.style.display = 'inline-block';
        // 测试模式下锁死随机播放、旋律播放和显示答案按钮
        if (randomPlayBtn) randomPlayBtn.disabled = true;
        if (melodicPlayBtn) melodicPlayBtn.disabled = true;
        if (showAnswerBtn) showAnswerBtn.disabled = true;
    } else if (singleAppState.currentMode === 'leaderboard') {
        if (practiceBtn) practiceBtn.classList.remove('active');
        if (testBtn) testBtn.classList.remove('active');
        if (leaderboardBtn) leaderboardBtn.classList.add('active');
        if (endTestBtn) endTestBtn.style.display = 'none';
        // 榜单模式下锁死所有播放按钮
        if (randomPlayBtn) randomPlayBtn.disabled = true;
        if (melodicPlayBtn) melodicPlayBtn.disabled = true;
        if (showAnswerBtn) showAnswerBtn.disabled = true;
    } else {
        // 练习模式
        if (practiceBtn) practiceBtn.classList.add('active');
        if (testBtn) testBtn.classList.remove('active');
        if (leaderboardBtn) leaderboardBtn.classList.remove('active');
        if (endTestBtn) endTestBtn.style.display = 'none';
        // 练习模式下启用所有按钮
        if (randomPlayBtn) randomPlayBtn.disabled = false;
        if (melodicPlayBtn) melodicPlayBtn.disabled = false;
        if (showAnswerBtn) showAnswerBtn.disabled = false;
    }
}

// 更新音程按钮状态
function updateIntervalButtonStates() {
    const practiceBtn = document.getElementById('practice-btn-interval');
    const testBtn = document.getElementById('test-btn-interval');
    const leaderboardBtn = document.getElementById('leaderboard-btn-interval');
    const endTestBtn = document.getElementById('end-test-btn-interval');
    const randomPlayBtn = document.getElementById('random-play-btn-interval');
    const melodicPlayBtn = document.getElementById('play-melodic-btn-interval');
    const showAnswerBtn = document.getElementById('show-answer-btn-interval');

    if (intervalAppState.currentMode === 'test') {
        if (practiceBtn) practiceBtn.classList.remove('active');
        if (testBtn) testBtn.classList.add('active');
        if (leaderboardBtn) leaderboardBtn.classList.remove('active');
        if (endTestBtn) endTestBtn.style.display = 'inline-block';
        // 测试模式下锁死随机播放、旋律播放和显示答案按钮
        if (randomPlayBtn) randomPlayBtn.disabled = true;
        if (melodicPlayBtn) melodicPlayBtn.disabled = true;
        if (showAnswerBtn) showAnswerBtn.disabled = true;

        // 测试模式下锁死非当前功能模式的按钮
        const pitchBtn = document.getElementById('pitch-identification-btn-interval');
        const qualityBtn = document.getElementById('quality-identification-btn-interval');
        if (intervalAppState.currentFunction === 'pitch') {
            // 音程音高测试模式：音程音高按钮激活，音程性质按钮锁死
            if (pitchBtn) {
                pitchBtn.disabled = false;
                pitchBtn.style.opacity = '';
                pitchBtn.style.cursor = '';
                pitchBtn.style.pointerEvents = '';
            }
            if (qualityBtn) {
                qualityBtn.disabled = true;
                qualityBtn.style.opacity = '0.4';
                qualityBtn.style.cursor = 'not-allowed';
                qualityBtn.style.pointerEvents = 'none';
            }
        } else if (intervalAppState.currentFunction === 'quality') {
            // 音程性质测试模式：音程性质按钮激活，音程音高按钮锁死
            if (pitchBtn) {
                pitchBtn.disabled = true;
                pitchBtn.style.opacity = '0.4';
                pitchBtn.style.cursor = 'not-allowed';
                pitchBtn.style.pointerEvents = 'none';
            }
            if (qualityBtn) {
                qualityBtn.disabled = false;
                qualityBtn.style.opacity = '';
                qualityBtn.style.cursor = '';
                qualityBtn.style.pointerEvents = '';
            }
        }
    } else if (intervalAppState.currentMode === 'leaderboard') {
        // 榜单模式
        if (practiceBtn) practiceBtn.classList.remove('active');
        if (testBtn) testBtn.classList.remove('active');
        if (leaderboardBtn) leaderboardBtn.classList.add('active');
        if (endTestBtn) endTestBtn.style.display = 'none';
        // 榜单模式下锁死所有播放按钮
        if (randomPlayBtn) randomPlayBtn.disabled = true;
        if (melodicPlayBtn) melodicPlayBtn.disabled = true;
        if (showAnswerBtn) showAnswerBtn.disabled = true;

        // 注意：功能按钮的锁定状态由 lockIntervalFunctionButtons() 控制，此处不重复处理
    } else {
        // 练习模式
        if (practiceBtn) practiceBtn.classList.add('active');
        if (testBtn) testBtn.classList.remove('active');
        if (leaderboardBtn) leaderboardBtn.classList.remove('active');
        if (endTestBtn) endTestBtn.style.display = 'none';
        // 练习模式下启用所有按钮
        if (randomPlayBtn) randomPlayBtn.disabled = false;
        if (melodicPlayBtn) melodicPlayBtn.disabled = false;
        if (showAnswerBtn) showAnswerBtn.disabled = false;

        // 练习模式下解锁功能切换按钮
        const pitchBtn = document.getElementById('pitch-identification-btn-interval');
        const qualityBtn = document.getElementById('quality-identification-btn-interval');
        if (pitchBtn) {
            pitchBtn.disabled = false;
            pitchBtn.style.opacity = '';
            pitchBtn.style.cursor = '';
            pitchBtn.style.pointerEvents = '';
        }
        if (qualityBtn) {
            qualityBtn.disabled = false;
            qualityBtn.style.opacity = '';
            qualityBtn.style.cursor = '';
            qualityBtn.style.pointerEvents = '';
        }
    }
}

// 更新音程风云榜单
function updateIntervalLeaderboard() {
    const userInfo = intervalAppState.userInfo;

    // 如果没有学生信息，不记录
    if (!userInfo || !userInfo.name) {
        return;
    }

    // 获取当前设置
    const currentFunction = intervalAppState.currentFunction || 'pitch';
    const currentScale = intervalAppState.currentScale || '未选择';
    const difficultySelect = document.getElementById('difficulty-interval');
    const currentLevel = difficultySelect ? difficultySelect.value || '未选择' : '未选择';

    // 使用组合键存储不同配置的榜单
    const storageKey = `intervalLeaderboard_${currentFunction}_${currentScale}_${currentLevel}`;

    // 从 localStorage 加载榜单
    const savedLeaderboard = localStorage.getItem(storageKey);
    intervalAppState.leaderboard = savedLeaderboard ? JSON.parse(savedLeaderboard) : [];

    // 添加新记录
    const newRecord = {
        name: userInfo.name,
        school: userInfo.school || '未填写',
        majorClass: userInfo.majorClass || '未填写',
        score: intervalAppState.score,
        time: intervalAppState.elapsedTime,
        function: currentFunction,
        scale: currentScale,
        level: currentLevel,
        date: intervalAppState.testEndTime ? intervalAppState.testEndTime.toLocaleString('zh-CN') : new Date().toLocaleString('zh-CN')
    };

    intervalAppState.leaderboard.push(newRecord);

    // 排序：先按分数降序，再按用时升序
    intervalAppState.leaderboard.sort((a, b) => {
        if (b.score !== a.score) {
            return b.score - a.score; // 分数高的排前面
        }
        return a.time - b.time; // 用时短的排前面
    });

    // 只保留前 10 名
    intervalAppState.leaderboard = intervalAppState.leaderboard.slice(0, 10);

    // 保存到 localStorage
    localStorage.setItem(storageKey, JSON.stringify(intervalAppState.leaderboard));
}

// 显示音程风云榜单
function showIntervalLeaderboard() {
    intervalAppState.currentMode = 'leaderboard';

    const leaderboardContent = document.getElementById('leaderboard-content-interval');
    const pianoContainer = document.getElementById('piano-container-interval');
    const playControls = document.getElementById('play-controls-interval');
    const testEndContent = document.getElementById('interval-test-end-content');
    const buttonsContainer = document.getElementById('interval-buttons-container');
    const instructions = document.querySelectorAll('#practice-test-content-single .practice-instructions, #practice-test-content-interval .practice-instructions');
    const statsPanel = document.getElementById('stats-panel-interval');
    const timePanel = document.getElementById('time-panel-interval');
    const statusMessage = document.getElementById('status-interval');

    // 隐藏其他内容（包括钢琴琴键）
    if (pianoContainer) pianoContainer.style.display = 'none';
    if (playControls) playControls.style.display = 'none';
    if (testEndContent) testEndContent.style.display = 'none';
    if (buttonsContainer) buttonsContainer.style.display = 'none';
    instructions.forEach(el => { el.style.display = 'none'; });
    if (statsPanel) statsPanel.style.display = 'none';
    if (timePanel) timePanel.style.display = 'none';
    if (statusMessage) statusMessage.style.display = 'none';

    // 显示榜单
    if (leaderboardContent) leaderboardContent.style.display = 'block';

    // 解锁功能按钮，允许自由切换查看不同榜单
    unlockIntervalFunctionButtons();

    // 更新按钮状态
    updateIntervalButtonStates();

    // 渲染榜单数据
    renderIntervalLeaderboard();
}

// 渲染音程榜单数据
function renderIntervalLeaderboard() {
    const leaderboardList = document.getElementById('leaderboard-list-interval');
    if (!leaderboardList) return;

    // 获取当前设置
    const currentFunction = intervalAppState.currentFunction || 'pitch';
    const currentScale = intervalAppState.currentScale || '未选择';
    const difficultySelect = document.getElementById('difficulty-interval');
    const currentLevel = difficultySelect ? difficultySelect.value || '未选择' : '未选择';

    // 使用组合键加载对应配置的榜单
    const storageKey = `intervalLeaderboard_${currentFunction}_${currentScale}_${currentLevel}`;

    const savedLeaderboard = localStorage.getItem(storageKey);
    const leaderboard = savedLeaderboard ? JSON.parse(savedLeaderboard) : [];

    if (leaderboard.length === 0) {
        leaderboardList.innerHTML = '<div style="text-align: center; padding: 40px; color: rgba(255, 255, 255, 0.5);">暂无榜单数据</div>';
        return;
    }

    let html = '';
    leaderboard.forEach((record, index) => {
        const rank = index + 1;
        const rankClass = rank <= 3 ? `lb-rank-${rank}` : '';
        const timeStr = formatElapsedTime(record.time);

        html += `
            <div class="leaderboard-row ${rankClass}">
                <div class="lb-rank-value">${rank}</div>
                <div class="lb-name-value">${record.name}</div>
                <div class="lb-score-value">${record.score}</div>
                <div class="lb-time-value">${timeStr}</div>
            </div>
        `;
    });

    leaderboardList.innerHTML = html;
}

// 清空音程榜单
function clearIntervalLeaderboard() {
    if (confirm('确定要清空风云榜单吗？此操作不可恢复！')) {
        // 获取当前设置
        const currentFunction = intervalAppState.currentFunction || 'pitch';
        const currentScale = intervalAppState.currentScale || '未选择';
        const difficultySelect = document.getElementById('difficulty-interval');
        const currentLevel = difficultySelect ? difficultySelect.value || '未选择' : '未选择';

        // 使用组合键删除对应配置的榜单
        const storageKey = `intervalLeaderboard_${currentFunction}_${currentScale}_${currentLevel}`;
        localStorage.removeItem(storageKey);
        intervalAppState.leaderboard = [];
        renderIntervalLeaderboard();
        alert('榜单已清空');
    }
}

// 更新统计数据
function updateSingleStats() {
    const scoreEl = document.getElementById('score-single');
    const correctEl = document.getElementById('correct-single');
    const wrongEl = document.getElementById('wrong-single');
    const progressEl = document.getElementById('progress-single');

    if (scoreEl) scoreEl.textContent = singleAppState.score;
    if (correctEl) correctEl.textContent = singleAppState.correct;
    if (wrongEl) wrongEl.textContent = singleAppState.wrong;
    if (progressEl) progressEl.textContent = `${singleAppState.totalQuestions}题`;
}

// 更新音程统计数据
function updateIntervalStats() {
    const scoreEl = document.getElementById('score-interval');
    const correctEl = document.getElementById('correct-interval');
    const wrongEl = document.getElementById('wrong-interval');
    const progressEl = document.getElementById('progress-interval');

    if (scoreEl) scoreEl.textContent = intervalAppState.score;
    if (correctEl) correctEl.textContent = intervalAppState.correct;
    if (wrongEl) wrongEl.textContent = intervalAppState.wrong;
    if (progressEl) progressEl.textContent = `${intervalAppState.totalQuestions}题`;
}

// 时间管理
function startTimeUpdateSingle() {
    if (singleAppState.testTimer) clearInterval(singleAppState.testTimer);
    singleAppState.testTimer = setInterval(() => {
        updateCurrentTimeSingle();
    }, 1000);
    updateCurrentTimeSingle();
}

function stopTimeUpdateSingle() {
    if (singleAppState.testTimer) {
        clearInterval(singleAppState.testTimer);
        singleAppState.testTimer = null;
    }
}

// 启动用时计时器
function startElapsedTimeTimer() {
    // 先停止之前的计时器（防止重复启动）
    stopElapsedTimeTimer();

    singleAppState.elapsedTime = 0;
    updateElapsedTimeDisplay();

    singleAppState.elapsedTimeTimer = setInterval(() => {
        singleAppState.elapsedTime += 0.01; // 每 10 毫秒增加

        // 保护机制：如果用时超过 60 分钟（3600秒），自动停止
        if (singleAppState.elapsedTime > 3600) {
            console.warn('⚠️ 测试用时超过60分钟，自动停止计时器');
            stopElapsedTimeTimer();
            updateSingleStatus('测试时间过长，已自动结束。请重新开始测试。');
            setTimeout(() => endSingleTestMode(), 2000);
            return;
        }

        updateElapsedTimeDisplay();
    }, 10);
}

// 停止用时计时器
function stopElapsedTimeTimer() {
    if (singleAppState.elapsedTimeTimer) {
        clearInterval(singleAppState.elapsedTimeTimer);
        singleAppState.elapsedTimeTimer = null;
    }
}

// 更新用时显示
function updateElapsedTimeDisplay() {
    const elapsedTimeDisplay = document.getElementById('elapsed-time-single');
    if (elapsedTimeDisplay) {
        const totalSeconds = singleAppState.elapsedTime;
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        const display = `${String(minutes).padStart(2, '0')}:${seconds.toFixed(2).padStart(5, '0')}`;
        elapsedTimeDisplay.textContent = display;
    }
}

// 音程计时器函数
function startTimeUpdateInterval() {
    if (intervalAppState.testTimer) clearInterval(intervalAppState.testTimer);
    intervalAppState.testTimer = setInterval(() => {
        updateCurrentTimeInterval();
    }, 1000);
    updateCurrentTimeInterval();
}

function stopTimeUpdateInterval() {
    if (intervalAppState.testTimer) {
        clearInterval(intervalAppState.testTimer);
        intervalAppState.testTimer = null;
    }
}

// 启动音程用时计时器
function startIntervalElapsedTimeTimer() {
    // 先停止之前的计时器（防止重复启动）
    stopIntervalElapsedTimeTimer();

    intervalAppState.elapsedTime = 0;
    updateIntervalElapsedTimeDisplay();

    intervalAppState.elapsedTimeTimer = setInterval(() => {
        intervalAppState.elapsedTime += 0.01; // 每 10 毫秒增加

        // 保护机制：如果用时超过 60 分钟（3600秒），自动停止
        if (intervalAppState.elapsedTime > 3600) {
            console.warn('⚠️ 测试用时超过60分钟，自动停止计时器');
            stopIntervalElapsedTimeTimer();
            updateIntervalStatus('测试时间过长，已自动结束。请重新开始测试。');
            setTimeout(() => endIntervalTestMode(), 2000);
            return;
        }

        updateIntervalElapsedTimeDisplay();
    }, 10);
}

// 停止音程用时计时器
function stopIntervalElapsedTimeTimer() {
    if (intervalAppState.elapsedTimeTimer) {
        clearInterval(intervalAppState.elapsedTimeTimer);
        intervalAppState.elapsedTimeTimer = null;
    }
}

// 更新音程用时显示
function updateIntervalElapsedTimeDisplay() {
    const elapsedTimeDisplay = document.getElementById('elapsed-time-interval');
    if (elapsedTimeDisplay) {
        const totalSeconds = intervalAppState.elapsedTime;
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        const display = `${String(minutes).padStart(2, '0')}:${seconds.toFixed(2).padStart(5, '0')}`;
        elapsedTimeDisplay.textContent = display;
    }
}

// 更新风云榜单
function updateLeaderboard() {
    const userInfo = singleAppState.userInfo;

    // 如果没有学生信息，不记录
    if (!userInfo || !userInfo.name) {
        console.log('无学生信息，跳过榜单更新');
        return;
    }

    // 获取当前设置
    const currentVoices = singleAppState.currentVoices || 1;
    const currentScale = singleAppState.currentScale || '未选择';
    const difficultySelect = document.getElementById('difficulty-single');
    const currentLevel = difficultySelect ? difficultySelect.value || '未选择' : '未选择';

    // 使用组合键存储不同配置的榜单
    const storageKey = `singlePitchLeaderboard_v${currentVoices}_${currentScale}_${currentLevel}`;

    // 从 localStorage 加载榜单
    const savedLeaderboard = localStorage.getItem(storageKey);
    singleAppState.leaderboard = savedLeaderboard ? JSON.parse(savedLeaderboard) : [];

    // 添加新记录
    const newRecord = {
        name: userInfo.name,
        school: userInfo.school || '未填写',
        majorClass: userInfo.majorClass || '未填写',
        score: singleAppState.score,
        time: singleAppState.elapsedTime,
        voices: currentVoices,
        scale: currentScale,
        level: currentLevel,
        date: singleAppState.testEndTime ? singleAppState.testEndTime.toLocaleString('zh-CN') : new Date().toLocaleString('zh-CN')
    };

    singleAppState.leaderboard.push(newRecord);

    // 排序：先按分数降序，再按用时升序
    singleAppState.leaderboard.sort((a, b) => {
        if (b.score !== a.score) {
            return b.score - a.score; // 分数高的排前面
        }
        return a.time - b.time; // 用时短的排前面
    });

    // 只保留前 10 名
    singleAppState.leaderboard = singleAppState.leaderboard.slice(0, 10);

    // 保存到 localStorage
    localStorage.setItem(storageKey, JSON.stringify(singleAppState.leaderboard));

    console.log('风云榜单已更新', singleAppState.leaderboard);
}

// 显示风云榜单
function showLeaderboard() {
    singleAppState.currentMode = 'leaderboard';

    const leaderboardContent = document.getElementById('leaderboard-content-single');
    const pianoContainer = document.getElementById('piano-container-single');
    const playControls = document.getElementById('play-controls-single');
    const testEndContent = document.getElementById('single-test-end-content');
    const instructions = document.querySelectorAll('#practice-test-content-single .practice-instructions, #practice-test-content-interval .practice-instructions');
    const statsPanel = document.getElementById('stats-panel-single');
    const timePanel = document.getElementById('time-panel-single');
    const statusMessage = document.getElementById('status-single');

    // 隐藏其他内容
    if (pianoContainer) pianoContainer.style.display = 'none';
    if (playControls) playControls.style.display = 'none';
    if (testEndContent) testEndContent.style.display = 'none';
    instructions.forEach(el => { el.style.display = 'none'; });
    if (statsPanel) statsPanel.style.display = 'none';
    if (timePanel) timePanel.style.display = 'none';
    if (statusMessage) statusMessage.style.display = 'none';

    // 显示榜单
    if (leaderboardContent) leaderboardContent.style.display = 'block';

    // 解锁所有声部按钮（榜单模式下所有声部按钮都可用）
    unlockVoiceButtons();

    // 更新按钮状态
    updateSingleButtonStates();

    // 渲染榜单数据
    renderLeaderboard();
}

// 渲染榜单数据
function renderLeaderboard() {
    const leaderboardList = document.getElementById('leaderboard-list-single');
    if (!leaderboardList) return;

    // 获取当前设置
    const currentVoices = singleAppState.currentVoices || 1;
    const currentScale = singleAppState.currentScale || '未选择';
    const difficultySelect = document.getElementById('difficulty-single');
    const currentLevel = difficultySelect ? difficultySelect.value || '未选择' : '未选择';

    // 使用组合键加载对应配置的榜单
    const storageKey = `singlePitchLeaderboard_v${currentVoices}_${currentScale}_${currentLevel}`;
    const savedLeaderboard = localStorage.getItem(storageKey);
    const leaderboard = savedLeaderboard ? JSON.parse(savedLeaderboard) : [];

    if (leaderboard.length === 0) {
        leaderboardList.innerHTML = '<div style="text-align: center; padding: 40px; color: rgba(255, 255, 255, 0.5);">暂无榜单数据</div>';
        return;
    }

    let html = '';
    leaderboard.forEach((record, index) => {
        const rank = index + 1;
        const rankClass = rank <= 3 ? `lb-rank-${rank}` : '';
        const timeStr = formatElapsedTime(record.time);

        html += `
            <div class="leaderboard-row ${rankClass}">
                <div class="lb-rank-value">${rank}</div>
                <div class="lb-name-value">${record.name}</div>
                <div class="lb-score-value">${record.score}</div>
                <div class="lb-time-value">${timeStr}</div>
            </div>
        `;
    });

    leaderboardList.innerHTML = html;
}

// 格式化用时显示
function formatElapsedTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${secs.toFixed(2).padStart(5, '0')}`;
}

// 清空榜单
function clearLeaderboard() {
    if (confirm('确定要清空风云榜单吗？此操作不可恢复！')) {
        // 获取当前设置
        const currentVoices = singleAppState.currentVoices || 1;
        const currentScale = singleAppState.currentScale || '未选择';
        const difficultySelect = document.getElementById('difficulty-single');
        const currentLevel = difficultySelect ? difficultySelect.value || '未选择' : '未选择';

        // 使用组合键删除对应配置的榜单
        const storageKey = `singlePitchLeaderboard_v${currentVoices}_${currentScale}_${currentLevel}`;
        localStorage.removeItem(storageKey);
        singleAppState.leaderboard = [];
        renderLeaderboard();
        alert('榜单已清空');
    }
}

function updateCurrentTimeSingle() {
    const timeDisplay = document.getElementById('current-time-single');
    if (timeDisplay) {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        timeDisplay.textContent = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    }
}

function updateCurrentTimeInterval() {
    const timeDisplay = document.getElementById('current-time-interval');
    if (timeDisplay) {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        timeDisplay.textContent = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    }
}

// 显示测试分析
function showSingleTestAnalysis() {
    const analysisContent = document.getElementById('analysis-content-single');
    if (!analysisContent) return;

    let analysisHTML = '';
    const modeName = '单音听辨';

    // 基本信息
    analysisHTML += `<div class="analysis-section">`;
    analysisHTML += `<h3>${modeName} - 测试分析</h3>`;
    analysisHTML += `<p><strong>学校：</strong>${singleAppState.userInfo.school || '未填写'}</p>`;
    analysisHTML += `<p><strong>专业班级：</strong>${singleAppState.userInfo.majorClass || '未填写'}</p>`;
    analysisHTML += `<p><strong>姓名：</strong>${singleAppState.userInfo.name || '未填写'}</p>`;
    analysisHTML += `<p><strong>教师：</strong>${singleAppState.userInfo.teacher || '未填写'}</p>`;
    analysisHTML += `</div>`;

    // 成绩统计
    analysisHTML += `<div class="analysis-section">`;
    analysisHTML += `<h4>成绩统计</h4>`;

    // 第一行：总题数 + 正确题数 + 错误题数
    analysisHTML += `<div class="stats-row">`;
    analysisHTML += `<p><strong>总题数：</strong>${singleAppState.totalQuestions}</p>`;
    analysisHTML += `<p><strong>正确题数：</strong>${singleAppState.correct}</p>`;
    analysisHTML += `<p><strong>错误题数：</strong>${singleAppState.wrong}</p>`;
    analysisHTML += `</div>`;

    // 第二行：正确率 + 用时
    const accuracy = singleAppState.totalQuestions > 0
        ? ((singleAppState.correct / singleAppState.totalQuestions) * 100).toFixed(1)
        : 0;
    const elapsedSeconds = singleAppState.elapsedTime;
    const minutes = Math.floor(elapsedSeconds / 60);
    const seconds = (elapsedSeconds % 60).toFixed(2);
    const timeStr = `${minutes.toString().padStart(2, '0')}:${seconds.padStart(5, '0')}`;

    analysisHTML += `<div class="stats-row">`;
    analysisHTML += `<p><strong>正确率：</strong>${accuracy}%</p>`;
    analysisHTML += `<p><strong>用时：</strong>${timeStr}</p>`;
    analysisHTML += `</div>`;

    analysisHTML += `</div>`;

    // 错题列表
    if (singleAppState.errorQuestions.length > 0) {
        analysisHTML += `<div class="analysis-section">`;
        analysisHTML += `<h4>错题回顾</h4>`;
        analysisHTML += `<ul>`;
        singleAppState.errorQuestions.forEach((q, index) => {
            analysisHTML += `<li>第${index + 1}题：正确答案 ${q.correctAnswer.join(' + ')}，你的答案 ${q.userAnswer}</li>`;
        });
        analysisHTML += `</ul>`;
        analysisHTML += `</div>`;
    }

    analysisContent.innerHTML = analysisHTML;
}

// 显示音程测试分析
function showIntervalTestAnalysis() {
    const analysisContent = document.getElementById('analysis-content-interval');
    if (!analysisContent) return;

    let analysisHTML = '';
    const modeName = '音程听辨';

    // 基本信息
    analysisHTML += `<div class="analysis-section">`;
    analysisHTML += `<h3>${modeName} - 测试分析</h3>`;
    analysisHTML += `<p><strong>学校：</strong>${intervalAppState.userInfo.school || '未填写'}</p>`;
    analysisHTML += `<p><strong>专业班级：</strong>${intervalAppState.userInfo.majorClass || '未填写'}</p>`;
    analysisHTML += `<p><strong>姓名：</strong>${intervalAppState.userInfo.name || '未填写'}</p>`;
    analysisHTML += `<p><strong>教师：</strong>${intervalAppState.userInfo.teacher || '未填写'}</p>`;
    analysisHTML += `</div>`;

    // 成绩统计
    analysisHTML += `<div class="analysis-section">`;
    analysisHTML += `<h4>成绩统计</h4>`;

    // 第一行：总题数 + 正确题数 + 错误题数
    analysisHTML += `<div class="stats-row">`;
    analysisHTML += `<p><strong>总题数：</strong>${intervalAppState.totalQuestions}</p>`;
    analysisHTML += `<p><strong>正确题数：</strong>${intervalAppState.correct}</p>`;
    analysisHTML += `<p><strong>错误题数：</strong>${intervalAppState.wrong}</p>`;
    analysisHTML += `</div>`;

    // 第二行：正确率 + 用时
    const accuracy = intervalAppState.totalQuestions > 0
        ? ((intervalAppState.correct / intervalAppState.totalQuestions) * 100).toFixed(1)
        : 0;
    const elapsedSeconds = intervalAppState.elapsedTime;
    const minutes = Math.floor(elapsedSeconds / 60);
    const seconds = (elapsedSeconds % 60).toFixed(2);
    const timeStr = `${minutes.toString().padStart(2, '0')}:${seconds.padStart(5, '0')}`;

    analysisHTML += `<div class="stats-row">`;
    analysisHTML += `<p><strong>正确率：</strong>${accuracy}%</p>`;
    analysisHTML += `<p><strong>用时：</strong>${timeStr}</p>`;
    analysisHTML += `</div>`;

    analysisHTML += `</div>`;

    // 错题列表
    if (intervalAppState.errorQuestions.length > 0) {
        analysisHTML += `<div class="analysis-section">`;
        analysisHTML += `<h4>错题回顾</h4>`;
        analysisHTML += `<ul>`;
        intervalAppState.errorQuestions.forEach((q, index) => {
            analysisHTML += `<li>第${index + 1}题：正确答案 ${q.correctAnswer.join(' + ')}，你的答案 ${q.userAnswer}</li>`;
        });
        analysisHTML += `</ul>`;
        analysisHTML += `</div>`;
    }

    analysisContent.innerHTML = analysisHTML;
}

// 显示音程测试结束页面
function showIntervalTestEndPage() {
    console.log('=== 显示音程测试结束页面 ===');
    console.log('intervalAppState:', intervalAppState);

    // 学生信息 - 确保从 chordAppState 同步
    const userInfo = intervalAppState.userInfo && intervalAppState.userInfo.saved ? intervalAppState.userInfo : chordAppState.userInfo;

    const schoolEl = document.getElementById('end-school-interval');
    const majorEl = document.getElementById('end-major-class-interval');
    const nameEl = document.getElementById('end-name-interval');
    const teacherEl = document.getElementById('end-teacher-interval');

    if (schoolEl) schoolEl.textContent = (userInfo && userInfo.school) || '未填写';
    if (majorEl) majorEl.textContent = (userInfo && userInfo.majorClass) || '未填写';
    if (nameEl) nameEl.textContent = (userInfo && userInfo.name) || '未填写';
    if (teacherEl) teacherEl.textContent = (userInfo && userInfo.teacher) || '未填写';

    console.log('学生信息已设置');

    // 测试结束时间
    const endTimeEl = document.getElementById('end-time-interval');
    if (endTimeEl && intervalAppState.testEndTime) {
        const endTime = intervalAppState.testEndTime;
        const year = endTime.getFullYear();
        const month = String(endTime.getMonth() + 1).padStart(2, '0');
        const day = String(endTime.getDate()).padStart(2, '0');
        const hours = String(endTime.getHours()).padStart(2, '0');
        const minutes = String(endTime.getMinutes()).padStart(2, '0');
        const seconds = String(endTime.getSeconds()).padStart(2, '0');
        endTimeEl.textContent = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
        console.log('测试结束时间:', endTimeEl.textContent);
    }

    // 调式和级别
    const scaleEl = document.getElementById('end-scale-interval');
    const difficultyEl = document.getElementById('end-difficulty-interval');

    if (scaleEl) scaleEl.textContent = intervalAppState.currentScale || 'C大调';
    if (difficultyEl) difficultyEl.textContent = `L${intervalAppState.currentLevel}`;

    // 测试结果（总分）
    const scoreEl = document.getElementById('end-total-score-interval');
    if (scoreEl) scoreEl.textContent = intervalAppState.score;

    // 统计数据
    const correctEl = document.getElementById('end-correct-interval');
    const wrongEl = document.getElementById('end-wrong-interval');
    const totalEl = document.getElementById('end-total-interval');

    if (correctEl) correctEl.textContent = intervalAppState.correct;
    if (wrongEl) wrongEl.textContent = intervalAppState.wrong;
    if (totalEl) totalEl.textContent = intervalAppState.totalQuestions;

    // 评语
    generateIntervalTestComment();

    console.log('测试结果已设置:', { score: intervalAppState.score, correct: intervalAppState.correct, wrong: intervalAppState.wrong, total: intervalAppState.totalQuestions });

    generateIntervalAnalysisContent();
    console.log('=== 音程测试结束页面显示完成 ===');
}

// 生成音程测试评语
function generateIntervalTestComment() {
    const total = intervalAppState.totalQuestions;
    const correct = intervalAppState.correct;
    const accuracy = total > 0 ? (correct / total * 100) : 0;

    const commentEl = document.getElementById('end-comment-interval');
    if (!commentEl) return;

    // 未答题情况
    if (total === 0) {
        commentEl.textContent = '测试尚未开始。请点击上面"测试模式"开始重新答题';
        return;
    }

    if (accuracy >= 90) {
        commentEl.textContent = '优秀！音程听辨能力出色，继续保持！';
    } else if (accuracy >= 70) {
        commentEl.textContent = '良好！基础扎实，建议加强难点音程的练习。';
    } else if (accuracy >= 60) {
        commentEl.textContent = '及格！需要加强音程听辨训练，建议从简单音程开始逐步提升。';
    } else {
        commentEl.textContent = '需要努力！建议从基础音程听辨开始，每天坚持练习，逐步提高听辨能力。';
    }
}

// 生成音程测试分析内容
function generateIntervalAnalysisContent() {
    const analysisContent = document.getElementById('analysis-content-interval');
    if (!analysisContent) return;

    let analysisHTML = '';

    // 成绩统计
    analysisHTML += `<div class="analysis-section">`;
    analysisHTML += `<h4>成绩统计</h4>`;

    // 第一行：总题数 + 正确题数 + 错误题数
    analysisHTML += `<div class="stats-row">`;
    analysisHTML += `<span><strong>总题数：</strong>${intervalAppState.totalQuestions} 题</span>`;
    analysisHTML += `<span><strong>正确题数：</strong>${intervalAppState.correct} 题</span>`;
    analysisHTML += `<span><strong>错误题数：</strong>${intervalAppState.wrong} 题</span>`;
    analysisHTML += `</div>`;

    // 第二行：正确率 + 用时
    const accuracy = intervalAppState.totalQuestions > 0
        ? ((intervalAppState.correct / intervalAppState.totalQuestions) * 100).toFixed(1)
        : 0;
    const elapsedSeconds = intervalAppState.elapsedTime;
    const minutes = Math.floor(elapsedSeconds / 60);
    const seconds = (elapsedSeconds % 60).toFixed(2);
    const timeStr = `${minutes.toString().padStart(2, '0')}:${seconds.padStart(5, '0')}`;

    analysisHTML += `<div class="stats-row">`;
    analysisHTML += `<span><strong>正确率：</strong>${accuracy}%</span>`;
    analysisHTML += `<span><strong>用时：</strong>${timeStr}</span>`;
    analysisHTML += `</div>`;

    analysisHTML += `</div>`;

    // 错题列表
    if (intervalAppState.totalQuestions === 0) {
        analysisHTML += `<div class="analysis-section">`;
        analysisHTML += `<h4>练习建议</h4>`;
        analysisHTML += `<p>尚未答题。请进入测试模式开始练习。</p>`;
        analysisHTML += `</div>`;
    } else if (intervalAppState.errorQuestions.length > 0) {
        analysisHTML += `<div class="analysis-section">`;
        analysisHTML += `<h4>错题回顾</h4>`;
        analysisHTML += `<ul>`;
        intervalAppState.errorQuestions.forEach((q, index) => {
            analysisHTML += `<li>第${index + 1}题：正确答案 ${q.correctAnswer.join(' + ')}，你的答案 ${q.userAnswer}</li>`;
        });
        analysisHTML += `</ul>`;
        analysisHTML += `</div>`;
    } else {
        analysisHTML += `<div class="analysis-section">`;
        analysisHTML += `<h4>表现优秀</h4>`;
        analysisHTML += `<p>恭喜！所有题目回答正确！🎉</p>`;
        analysisHTML += `</div>`;
    }

    analysisContent.innerHTML = analysisHTML;
}

// 修改提交答案函数以支持测试模式
function handleSingleSubmitAnswer() {
    if (!singleAppState.pianoSelection) {
        updateSingleStatus('请先在琴键上选择一个音');
        return;
    }

    if (!singleAppState.lastQuestion) {
        updateSingleStatus('请先点击“随机播放”出题');
        return;
    }

    singleAppState.lastSubmittedAnswer = singleAppState.pianoSelection;

    // 判断答案是否正确 - 支持单声部和多声部，支持等音
    let isCorrect = false;

    if (singleAppState.currentVoices === 1) {
        // 单声部：直接比较（包括等音）
        const correctAnswer = singleAppState.lastQuestion[0];
        const userAnswer = singleAppState.pianoSelection;
        isCorrect = areEnharmonic(correctAnswer, userAnswer);

        console.log('=== 答案对比（单声部）===');
        console.log('正确答案:', correctAnswer);
        console.log('用户答案:', userAnswer);
        console.log('是否匹配:', isCorrect);
    } else {
        // 多声部：检查用户选择是否在正确答案数组中（包括等音）
        isCorrect = singleAppState.lastQuestion.some(correctNote => areEnharmonic(correctNote, singleAppState.pianoSelection));

        console.log('=== 答案对比（多声部）===');
        console.log('正确答案数组:', singleAppState.lastQuestion);
        console.log('用户答案:', singleAppState.pianoSelection);
        console.log('是否匹配:', isCorrect);
    }

    // 提交答案后仅高亮琴键，不播放用户答案声音
    highlightKey(singleAppState.pianoSelection);

    // 记录学习数据（练习模式和测试模式都记录）
    learningManager.recordResult('single', {
        question: singleAppState.lastQuestion.join(' + '),
        correct: isCorrect,
        userAnswer: singleAppState.pianoSelection,
        correctAnswer: singleAppState.lastQuestion.join(' + '),
        mode: 'pitch',
        difficulty: singleAppState.currentLevel || 1,
        learningMode: singleAppState.currentMode || 'practice'
    });

    // 测试模式下记录成绩
    if (singleAppState.currentMode === 'test') {
        singleAppState.totalQuestions++;

        if (isCorrect) {
            singleAppState.correct++;
            singleAppState.score += 5; // 每题 5 分，满分 100 分（20题）
            updateSingleStatus(` 答对了！+5分`);
        } else {
            singleAppState.wrong++;
            // 记录错题
            singleAppState.errorQuestions.push({
                question: singleAppState.lastQuestion,
                correctAnswer: singleAppState.lastQuestion,
                userAnswer: singleAppState.pianoSelection
            });
            const correctAnswer = singleAppState.lastQuestion.join(' + ');
            updateSingleStatus(` 答错了！正确答案：${correctAnswer}`);
        }

        updateSingleStats();

        // 检查是否达到20题
        if (singleAppState.totalQuestions >= 20) {
            // 20题结束，自动结束测试
            setTimeout(() => {
                endSingleTestMode();
            }, 2000);
        } else {
            // 测试模式下自动出下一题
            setTimeout(() => {
                handleSingleRandomPlay();
            }, 2000);
        }
    } else {
        // 练习模式下显示详细反馈，并提示本次获得 XP
        if (isCorrect) {
            updateSingleStatus(`🎉 恭喜你答对了！正确答案：${singleAppState.pianoSelection}（练习 +${XP_RULES.practiceCorrect} XP）`);
        } else {
            const correctAnswer = singleAppState.lastQuestion.join(' + ');
            updateSingleStatus(`❌ 答错了！你的答案：${singleAppState.pianoSelection}，正确答案：${correctAnswer}（参与练习 +${XP_RULES.wrong} XP）`);
        }
    }
}

// 初始化调式调性选择器
function initSingleScaleSelector() {
    const scaleSelect = document.getElementById('scale-difficulty-single');
    if (!scaleSelect) return;

    scaleSelect.innerHTML = '';

    // 级别作为可选项，具体调式作为灰色说明
    Object.entries(scaleDifficultyConfig).forEach(([level, config]) => {
        // 级别作为可点击的选项
        const levelOption = document.createElement('option');
        levelOption.value = `level-${level}`;
        levelOption.textContent = config.name;
        levelOption.style.fontWeight = 'bold';
        scaleSelect.appendChild(levelOption);

        // 具体调式作为灰色不可选的说明
        Object.keys(config.scales).forEach(scaleName => {
            const scaleOption = document.createElement('option');
            scaleOption.value = scaleName;
            scaleOption.textContent = `  └ ${scaleName}`; // 缩进显示
            scaleOption.disabled = true; // 灰色不可选
            scaleOption.style.color = '#888';
            scaleSelect.appendChild(scaleOption);
        });
    });

    // 默认选择第一个级别
    scaleSelect.value = 'level-1';
    updateSingleScaleNotesByLevel(1);

    // 监听调式变化
    scaleSelect.addEventListener('change', (e) => {
        const value = e.target.value;
        if (value.startsWith('level-')) {
            // 选择了级别
            const level = parseInt(value.replace('level-', ''));
            updateSingleScaleNotesByLevel(level);

            // 如果在榜单模式，重新渲染榜单
            if (singleAppState.currentMode === 'leaderboard') {
                renderLeaderboard();
            }
        }
    });
}

// 根据级别更新音符
function updateSingleScaleNotesByLevel(level) {
    const config = scaleDifficultyConfig[level];
    if (!config) {
        updateSingleStatus('未找到该级别配置');
        return;
    }

    singleAppState.currentScale = config.name;
    singleAppState.scaleNotes = buildScaleNotesForLevel(level);
    singleAppState.noteOccurrences = {}; // 切换调式后重置重复计数
    updateSingleStatus(`已选择：${config.name}，可用音符 ${singleAppState.scaleNotes.length} 个`);

    // 应用调式限制到钢琴琴键
    applySingleScaleRestrictions();
}

// 应用调式限制到单音练习的钢琴琴键
function applySingleScaleRestrictions() {
    const allowed = enrichAllowedNotes(singleAppState.scaleNotes);
    const piano = document.getElementById('piano-single');
    if (!piano) return;

    piano.querySelectorAll('.white-key, .black-key').forEach(key => {
        const note = key.dataset.note;
        if (!allowed.has(note)) {
            key.classList.add('disabled');
            key.dataset.disabled = 'true';
        } else {
            key.classList.remove('disabled');
            delete key.dataset.disabled;
        }
    });
}

// 更新单音练习的调式音符
function updateSingleScaleNotes(scaleName) {
    singleAppState.currentScale = scaleName;

    // 从配置中查找对应的音符
    for (const [levelNum, level] of Object.entries(scaleDifficultyConfig)) {
        if (level.scales[scaleName]) {
            singleAppState.scaleNotes = buildScaleNotesForLevel(parseInt(levelNum, 10));
            updateSingleStatus(`已选择：${scaleName}，可用音符 ${singleAppState.scaleNotes.length} 个`);
            return;
        }
    }

    updateSingleStatus(`未找到调式：${scaleName}`);
}

// 初始化单音练习播放控制按钮
function initSinglePlayControls() {
    const randomPlayBtn = document.getElementById('random-play-btn-single');
    const repeatPlayBtn = document.getElementById('play-btn-single');
    const melodicPlayBtn = document.getElementById('play-melodic-btn-single');
    const submitBtn = document.getElementById('submit-btn-single');
    const showAnswerBtn = document.getElementById('show-answer-btn-single');

    if (randomPlayBtn) randomPlayBtn.addEventListener('click', handleSingleRandomPlay);
    if (repeatPlayBtn) repeatPlayBtn.addEventListener('click', handleSingleRepeatPlay);
    if (melodicPlayBtn) melodicPlayBtn.addEventListener('click', handleSingleMelodicPlay);
    if (submitBtn) submitBtn.addEventListener('click', handleSingleSubmitAnswer);
    if (showAnswerBtn) showAnswerBtn.addEventListener('click', handleSingleShowAnswer);
}

// 其他页面的初始化函数（简化版）
function initSinglePage() {
    const back = document.getElementById('back-home-single');
    if (back) back.addEventListener('click', () => pageManager.switchToPage('home-page'));

    // 绑定模式切换按钮
    const practiceBtn = document.getElementById('practice-btn-single');
    const testBtn = document.getElementById('test-btn-single');
    const leaderboardBtn = document.getElementById('leaderboard-btn-single');
    const endTestBtn = document.getElementById('end-test-btn-single');

    if (practiceBtn) practiceBtn.addEventListener('click', startSinglePracticeMode);
    if (testBtn) testBtn.addEventListener('click', startSingleTestMode);
    if (leaderboardBtn) leaderboardBtn.addEventListener('click', showLeaderboard);
    if (endTestBtn) endTestBtn.addEventListener('click', endSingleTestMode);

    // 绑定截屏按钮
    const screenshotBtn = document.getElementById('screenshot-btn-single');
    if (screenshotBtn) screenshotBtn.addEventListener('click', captureSinglePageScreenshot);

    // 初始化调式选择器
    initSingleScaleSelector();

    // 绑定级别选择器变化事件
    const difficultySelect = document.getElementById('difficulty-single');
    if (difficultySelect) {
        difficultySelect.addEventListener('change', () => {
            // 如果在榜单模式，重新渲染榜单
            if (singleAppState.currentMode === 'leaderboard') {
                renderLeaderboard();
            }
        });
    }

    // 初始化级别选项
    updateSingleLevelOptions();

    // 绑定声部切换按钮
    initSingleVoiceTabs();

    // 绑定播放控制按钮
    initSinglePlayControls();

    // 初始化状态信息
    updateSingleStatus('请选择调式调性开始练习');

    // 初始化钢琴键盘
    if (!window.singlePianoInitialized) {
        initSinglePiano();
        window.singlePianoInitialized = true;
    }

    // 绑定风云榜单按钮
    const clearLeaderboardBtn = document.getElementById('clear-leaderboard-btn-single');
    const backFromLeaderboardBtn = document.getElementById('back-from-leaderboard-btn-single');

    if (clearLeaderboardBtn) clearLeaderboardBtn.addEventListener('click', clearLeaderboard);
    if (backFromLeaderboardBtn) backFromLeaderboardBtn.addEventListener('click', () => {
        // 返回练习模式
        startSinglePracticeMode();
    });
}

function initIntervalPage() {
    const back = document.getElementById('back-home-interval');
    if (back) back.addEventListener('click', () => pageManager.switchToPage('home-page'));

    // 绑定截屏按钮
    const screenshotBtn = document.getElementById('screenshot-btn-interval');
    if (screenshotBtn) screenshotBtn.addEventListener('click', captureIntervalPageScreenshot);

    // 绑定功能标签切换
    const pitchBtn = document.getElementById('pitch-identification-btn-interval');
    const qualityBtn = document.getElementById('quality-identification-btn-interval');

    if (pitchBtn) {
        pitchBtn.addEventListener('click', () => switchToPitchIdentificationInterval());
    }
    if (qualityBtn) {
        qualityBtn.addEventListener('click', () => switchToQualityIdentificationInterval());
    }

    // 绑定模式切换按钮
    const practiceBtn = document.getElementById('practice-btn-interval');
    const testBtn = document.getElementById('test-btn-interval');
    const leaderboardBtn = document.getElementById('leaderboard-btn-interval');
    const endTestBtn = document.getElementById('end-test-btn-interval');

    if (practiceBtn) practiceBtn.addEventListener('click', startIntervalPracticeMode);
    if (testBtn) testBtn.addEventListener('click', startIntervalTestMode);
    if (leaderboardBtn) leaderboardBtn.addEventListener('click', showIntervalLeaderboard);
    if (endTestBtn) endTestBtn.addEventListener('click', endIntervalTestMode);

    // 初始化调式选择器
    initIntervalScaleSelector();

    // 初始化级别选项
    updateIntervalLevelOptions();

    // 绑定级别选择器变化事件
    const difficultySelect = document.getElementById('difficulty-interval');
    if (difficultySelect) {
        difficultySelect.addEventListener('change', (e) => {
            intervalAppState.currentLevel = parseInt(e.target.value);
            const config = intervalLevelConfig[intervalAppState.currentLevel];
            if (config) {
                updateIntervalStatus(`已选择：${config.description}`);
            }

            // 如果在性质听辨模式，重新初始化性质按钮
            if (intervalAppState.currentFunction === 'quality') {
                initIntervalQualityButtons();
            }

            // 如果在风云榜单模式，重新渲染榜单
            if (intervalAppState.currentMode === 'leaderboard') {
                renderIntervalLeaderboard();
            }
        });
    }

    // 绑定播放控制按钮
    const randomPlayBtn = document.getElementById('random-play-btn-interval');
    const repeatPlayBtn = document.getElementById('play-btn-interval');
    const melodicPlayBtn = document.getElementById('play-melodic-btn-interval');
    const submitBtn = document.getElementById('submit-btn-interval');
    const showAnswerBtn = document.getElementById('show-answer-btn-interval');

    if (randomPlayBtn) randomPlayBtn.addEventListener('click', handleIntervalRandomPlay);
    if (repeatPlayBtn) repeatPlayBtn.addEventListener('click', handleIntervalRepeatPlay);
    if (melodicPlayBtn) melodicPlayBtn.addEventListener('click', handleIntervalMelodicPlay);
    if (submitBtn) submitBtn.addEventListener('click', handleIntervalSubmitAnswer);
    if (showAnswerBtn) showAnswerBtn.addEventListener('click', handleIntervalShowAnswer);

    // 初始化钢琴键盘
    if (!window.intervalPianoInitialized) {
        initIntervalPiano();
        window.intervalPianoInitialized = true;
    }

    // 绑定风云榜单按钮
    const clearLeaderboardBtn = document.getElementById('clear-leaderboard-btn-interval');
    const backFromLeaderboardBtn = document.getElementById('back-from-leaderboard-btn-interval');

    if (clearLeaderboardBtn) clearLeaderboardBtn.addEventListener('click', clearIntervalLeaderboard);
    if (backFromLeaderboardBtn) backFromLeaderboardBtn.addEventListener('click', () => {
        // 返回练习模式
        startIntervalPracticeMode();
    });

    // Deleted:// 绑定测试结束页按钮
    // Deleted:const viewDetailsBtn = document.getElementById('view-details-btn-interval');
    // Deleted:const restartBtn = document.getElementById('restart-test-btn-interval');
    // Deleted:const backHomeBtn = document.getElementById('back-to-home-btn-interval');
    // Deleted:
    // Deleted:if (viewDetailsBtn) viewDetailsBtn.addEventListener('click', function () { exportTestReport('interval'); });
    // Deleted:if (restartBtn) restartBtn.addEventListener('click', function () { startIntervalTestMode(); });
    // Deleted:if (backHomeBtn) backHomeBtn.addEventListener('click', function () { 
    // Deleted:    // 恢复钢琴和按钮显示
    // Deleted:    const pianoContainer = document.getElementById('piano-container-interval');
    // Deleted:    const playControls = document.getElementById('play-controls-interval');
    // Deleted:    const testEndContent = document.getElementById('interval-test-end-content');
    // Deleted:    
    // Deleted:    if (pianoContainer) pianoContainer.style.display = 'block';
    // Deleted:    if (playControls) playControls.style.display = 'flex';
    // Deleted:    if (testEndContent) testEndContent.style.display = 'none';
    // Deleted:    
    // Deleted:    // 切换回练习模式
    // Deleted:    startIntervalPracticeMode();
    // Deleted:    
    // Deleted:    pageManager.switchToPage('home-page'); 
    // Deleted:});

    // 默认切换到音程音高模式
    switchToPitchIdentificationInterval();
}

// ==================== 旋律听辨模块 ====================

// 内置示例旋律数据（notes: {pitch, duration, dots}，duration: w/h/q/8/16）
const MELODY_SAMPLES = [
    {
        title: 'C大调练习曲',
        key: 'C',
        keyName: 'C大调',
        timeSignature: '4/4',
        notes: [
            { pitch: 'C4', duration: 'q', dots: 0 }, { pitch: 'E4', duration: 'q', dots: 0 },
            { pitch: 'G4', duration: 'q', dots: 0 }, { pitch: 'E4', duration: 'q', dots: 0 },
            { pitch: 'F4', duration: 'q', dots: 0 }, { pitch: 'A4', duration: 'q', dots: 0 },
            { pitch: 'C5', duration: 'q', dots: 0 }, { pitch: 'A4', duration: 'q', dots: 0 },
            { pitch: 'G4', duration: 'q', dots: 0 }, { pitch: 'B4', duration: 'q', dots: 0 },
            { pitch: 'D5', duration: 'q', dots: 0 }, { pitch: 'B4', duration: 'q', dots: 0 },
            { pitch: 'C5', duration: 'h', dots: 0 }, { pitch: 'G4', duration: 'h', dots: 0 },
            { pitch: 'E4', duration: 'q', dots: 0 }, { pitch: 'G4', duration: 'q', dots: 0 },
            { pitch: 'C5', duration: 'q', dots: 0 }, { pitch: 'G4', duration: 'q', dots: 0 },
            { pitch: 'F4', duration: 'q', dots: 0 }, { pitch: 'D4', duration: 'q', dots: 0 },
            { pitch: 'B3', duration: 'q', dots: 0 }, { pitch: 'D4', duration: 'q', dots: 0 },
            { pitch: 'C4', duration: 'q', dots: 0 }, { pitch: 'E4', duration: 'q', dots: 0 },
            { pitch: 'G4', duration: 'q', dots: 0 }, { pitch: 'E4', duration: 'q', dots: 0 },
            { pitch: 'C4', duration: 'w', dots: 0 }
        ]
    },
    {
        title: 'G大调民谣',
        key: 'G',
        keyName: 'G大调',
        timeSignature: '4/4',
        notes: [
            { pitch: 'G4', duration: 'q', dots: 0 }, { pitch: 'B4', duration: 'q', dots: 0 },
            { pitch: 'D5', duration: 'q', dots: 0 }, { pitch: 'B4', duration: 'q', dots: 0 },
            { pitch: 'A4', duration: 'q', dots: 0 }, { pitch: 'C5', duration: 'q', dots: 0 },
            { pitch: 'E5', duration: 'q', dots: 0 }, { pitch: 'C5', duration: 'q', dots: 0 },
            { pitch: 'D5', duration: 'q', dots: 0 }, { pitch: 'B4', duration: 'q', dots: 0 },
            { pitch: 'G4', duration: 'q', dots: 0 }, { pitch: 'B4', duration: 'q', dots: 0 },
            { pitch: 'A4', duration: 'q', dots: 0 }, { pitch: 'F#4', duration: 'q', dots: 0 },
            { pitch: 'G4', duration: 'h', dots: 0 }, { pitch: 'G4', duration: 'q', dots: 0 },
            { pitch: 'B4', duration: 'q', dots: 0 }, { pitch: 'D5', duration: 'q', dots: 0 },
            { pitch: 'G5', duration: 'q', dots: 0 }, { pitch: 'D5', duration: 'q', dots: 0 },
            { pitch: 'C5', duration: 'q', dots: 0 }, { pitch: 'A4', duration: 'q', dots: 0 },
            { pitch: 'F#4', duration: 'q', dots: 0 }, { pitch: 'A4', duration: 'q', dots: 0 },
            { pitch: 'G4', duration: 'q', dots: 0 }, { pitch: 'B4', duration: 'q', dots: 0 },
            { pitch: 'D5', duration: 'q', dots: 0 }, { pitch: 'B4', duration: 'q', dots: 0 },
            { pitch: 'G4', duration: 'w', dots: 0 }
        ]
    },
    {
        title: 'a小调旋律',
        key: 'a',
        keyName: 'a小调',
        timeSignature: '3/4',
        notes: [
            { pitch: 'A4', duration: 'q', dots: 0 }, { pitch: 'C5', duration: 'q', dots: 0 },
            { pitch: 'E5', duration: 'q', dots: 0 }, { pitch: 'D5', duration: 'h', dots: 0 },
            { pitch: 'B4', duration: 'q', dots: 0 }, { pitch: 'C5', duration: 'q', dots: 0 },
            { pitch: 'E5', duration: 'q', dots: 0 }, { pitch: 'A5', duration: 'q', dots: 0 },
            { pitch: 'G5', duration: 'h', dots: 0 }, { pitch: 'F5', duration: 'q', dots: 0 },
            { pitch: 'E5', duration: 'q', dots: 0 }, { pitch: 'D5', duration: 'q', dots: 0 },
            { pitch: 'C5', duration: 'q', dots: 0 }, { pitch: 'B4', duration: 'h', dots: 0 },
            { pitch: 'A4', duration: 'q', dots: 0 }, { pitch: 'G4', duration: 'q', dots: 0 },
            { pitch: 'A4', duration: 'q', dots: 0 }, { pitch: 'B4', duration: 'q', dots: 0 },
            { pitch: 'A4', duration: 'h', dots: 0 }, { pitch: 'G4', duration: 'q', dots: 0 },
            { pitch: 'A4', duration: 'h', dots: 0 }, { pitch: 'E4', duration: 'q', dots: 0 },
            { pitch: 'A4', duration: 'h', dots: 0 }, { pitch: 'A4', duration: 'q', dots: 0 }
        ]
    },
    {
        title: 'F大调旋律',
        key: 'F',
        keyName: 'F大调',
        timeSignature: '4/4',
        notes: [
            { pitch: 'F4', duration: 'q', dots: 0 }, { pitch: 'A4', duration: 'q', dots: 0 },
            { pitch: 'C5', duration: 'q', dots: 0 }, { pitch: 'A4', duration: 'q', dots: 0 },
            { pitch: 'F4', duration: 'q', dots: 0 }, { pitch: 'G4', duration: 'q', dots: 0 },
            { pitch: 'A4', duration: 'q', dots: 0 }, { pitch: 'Bb4', duration: 'q', dots: 0 },
            { pitch: 'C5', duration: 'q', dots: 0 }, { pitch: 'A4', duration: 'q', dots: 0 },
            { pitch: 'F4', duration: 'q', dots: 0 }, { pitch: 'A4', duration: 'q', dots: 0 },
            { pitch: 'G4', duration: 'q', dots: 0 }, { pitch: 'Bb4', duration: 'q', dots: 0 },
            { pitch: 'C5', duration: 'q', dots: 0 }, { pitch: 'D5', duration: 'q', dots: 0 },
            { pitch: 'C5', duration: 'q', dots: 0 }, { pitch: 'A4', duration: 'q', dots: 0 },
            { pitch: 'F4', duration: 'q', dots: 0 }, { pitch: 'A4', duration: 'q', dots: 0 },
            { pitch: 'F4', duration: 'q', dots: 0 }, { pitch: 'G4', duration: 'q', dots: 0 },
            { pitch: 'A4', duration: 'q', dots: 0 }, { pitch: 'Bb4', duration: 'q', dots: 0 },
            { pitch: 'C5', duration: 'q', dots: 0 }, { pitch: 'Bb4', duration: 'q', dots: 0 },
            { pitch: 'A4', duration: 'q', dots: 0 }, { pitch: 'G4', duration: 'q', dots: 0 },
            { pitch: 'F4', duration: 'w', dots: 0 }
        ]
    },
    {
        title: 'D大调旋律',
        key: 'D',
        keyName: 'D大调',
        timeSignature: '4/4',
        notes: [
            { pitch: 'D4', duration: 'q', dots: 0 }, { pitch: 'F#4', duration: 'q', dots: 0 },
            { pitch: 'A4', duration: 'q', dots: 0 }, { pitch: 'F#4', duration: 'q', dots: 0 },
            { pitch: 'G4', duration: 'q', dots: 0 }, { pitch: 'B4', duration: 'q', dots: 0 },
            { pitch: 'D5', duration: 'q', dots: 0 }, { pitch: 'B4', duration: 'q', dots: 0 },
            { pitch: 'A4', duration: 'q', dots: 0 }, { pitch: 'C#5', duration: 'q', dots: 0 },
            { pitch: 'E5', duration: 'q', dots: 0 }, { pitch: 'C#5', duration: 'q', dots: 0 },
            { pitch: 'D5', duration: 'q', dots: 0 }, { pitch: 'A4', duration: 'q', dots: 0 },
            { pitch: 'F#4', duration: 'q', dots: 0 }, { pitch: 'A4', duration: 'q', dots: 0 },
            { pitch: 'B4', duration: 'q', dots: 0 }, { pitch: 'D5', duration: 'q', dots: 0 },
            { pitch: 'F#5', duration: 'q', dots: 0 }, { pitch: 'D5', duration: 'q', dots: 0 },
            { pitch: 'A4', duration: 'q', dots: 0 }, { pitch: 'C#5', duration: 'q', dots: 0 },
            { pitch: 'E5', duration: 'q', dots: 0 }, { pitch: 'C#5', duration: 'q', dots: 0 },
            { pitch: 'G4', duration: 'q', dots: 0 }, { pitch: 'B4', duration: 'q', dots: 0 },
            { pitch: 'D5', duration: 'q', dots: 0 }, { pitch: 'B4', duration: 'q', dots: 0 },
            { pitch: 'D4', duration: 'w', dots: 0 }
        ]
    },
    {
        title: 'e小调旋律',
        key: 'e',
        keyName: 'e小调',
        timeSignature: '3/4',
        notes: [
            { pitch: 'E4', duration: 'q', dots: 0 }, { pitch: 'G4', duration: 'q', dots: 0 },
            { pitch: 'B4', duration: 'q', dots: 0 },
            { pitch: 'A4', duration: 'q', dots: 0 }, { pitch: 'G4', duration: 'q', dots: 0 },
            { pitch: 'F#4', duration: 'q', dots: 0 },
            { pitch: 'E4', duration: 'q', dots: 0 }, { pitch: 'G4', duration: 'q', dots: 0 },
            { pitch: 'B4', duration: 'q', dots: 0 },
            { pitch: 'D5', duration: 'q', dots: 0 }, { pitch: 'C5', duration: 'q', dots: 0 },
            { pitch: 'B4', duration: 'q', dots: 0 },
            { pitch: 'A4', duration: 'q', dots: 0 }, { pitch: 'G4', duration: 'q', dots: 0 },
            { pitch: 'F#4', duration: 'q', dots: 0 },
            { pitch: 'E4', duration: 'q', dots: 0 }, { pitch: 'F#4', duration: 'q', dots: 0 },
            { pitch: 'G4', duration: 'q', dots: 0 },
            { pitch: 'A4', duration: 'q', dots: 0 }, { pitch: 'B4', duration: 'q', dots: 0 },
            { pitch: 'C5', duration: 'q', dots: 0 },
            { pitch: 'E4', duration: 'h', dots: 1 }
        ]
    },
    {
        title: 'C大调八分音符练习',
        key: 'C',
        keyName: 'C大调',
        timeSignature: '4/4',
        notes: [
            { pitch: 'C4', duration: '8', dots: 0 }, { pitch: 'D4', duration: '8', dots: 0 },
            { pitch: 'E4', duration: '8', dots: 0 }, { pitch: 'F4', duration: '8', dots: 0 },
            { pitch: 'G4', duration: '8', dots: 0 }, { pitch: 'F4', duration: '8', dots: 0 },
            { pitch: 'E4', duration: '8', dots: 0 }, { pitch: 'D4', duration: '8', dots: 0 },
            { pitch: 'E4', duration: '8', dots: 0 }, { pitch: 'F4', duration: '8', dots: 0 },
            { pitch: 'G4', duration: '8', dots: 0 }, { pitch: 'A4', duration: '8', dots: 0 },
            { pitch: 'B4', duration: '8', dots: 0 }, { pitch: 'A4', duration: '8', dots: 0 },
            { pitch: 'G4', duration: '8', dots: 0 }, { pitch: 'F4', duration: '8', dots: 0 },
            { pitch: 'G4', duration: '8', dots: 0 }, { pitch: 'A4', duration: '8', dots: 0 },
            { pitch: 'B4', duration: '8', dots: 0 }, { pitch: 'C5', duration: '8', dots: 0 },
            { pitch: 'D5', duration: '8', dots: 0 }, { pitch: 'C5', duration: '8', dots: 0 },
            { pitch: 'B4', duration: '8', dots: 0 }, { pitch: 'A4', duration: '8', dots: 0 },
            { pitch: 'C4', duration: 'w', dots: 0 }
        ]
    },
    {
        title: 'G大调附点节奏',
        key: 'G',
        keyName: 'G大调',
        timeSignature: '4/4',
        notes: [
            { pitch: 'G4', duration: 'q.', dots: 0 }, { pitch: 'B4', duration: '8', dots: 0 },
            { pitch: 'D5', duration: 'q.', dots: 0 }, { pitch: 'B4', duration: '8', dots: 0 },
            { pitch: 'A4', duration: 'q.', dots: 0 }, { pitch: 'C5', duration: '8', dots: 0 },
            { pitch: 'E5', duration: 'q.', dots: 0 }, { pitch: 'C5', duration: '8', dots: 0 },
            { pitch: 'D5', duration: 'q.', dots: 0 }, { pitch: 'B4', duration: '8', dots: 0 },
            { pitch: 'G4', duration: 'q.', dots: 0 }, { pitch: 'B4', duration: '8', dots: 0 },
            { pitch: 'G4', duration: 'w', dots: 0 }
        ]
    },
    {
        title: 'a小调三连音练习',
        key: 'a',
        keyName: 'a小调',
        timeSignature: '3/4',
        notes: [
            { pitch: 'A4', duration: 'triplet', dots: 0 }, { pitch: 'C5', duration: 'triplet', dots: 0 },
            { pitch: 'E5', duration: 'triplet', dots: 0 },
            { pitch: 'A4', duration: 'triplet', dots: 0 }, { pitch: 'C5', duration: 'triplet', dots: 0 },
            { pitch: 'E5', duration: 'triplet', dots: 0 },
            { pitch: 'A4', duration: 'triplet', dots: 0 }, { pitch: 'C5', duration: 'triplet', dots: 0 },
            { pitch: 'E5', duration: 'triplet', dots: 0 },
            { pitch: 'D5', duration: 'triplet', dots: 0 }, { pitch: 'C5', duration: 'triplet', dots: 0 },
            { pitch: 'B4', duration: 'triplet', dots: 0 },
            { pitch: 'D5', duration: 'triplet', dots: 0 }, { pitch: 'C5', duration: 'triplet', dots: 0 },
            { pitch: 'B4', duration: 'triplet', dots: 0 },
            { pitch: 'D5', duration: 'triplet', dots: 0 }, { pitch: 'C5', duration: 'triplet', dots: 0 },
            { pitch: 'B4', duration: 'triplet', dots: 0 },
            { pitch: 'A4', duration: 'h', dots: 1 }
        ]
    }
];

// 时值描述映射
const MELODY_DURATION_DESC = {
    'w': '全音', 'h': '二分', 'q': '四分', '8': '八分', '16': '十六分',
    'q.': '附点四分', '8.': '附点八分', 'h.': '附点二分', 'triplet': '三连音'
};

// 时值对应的拍数（以四分音符为1拍）
const MELODY_DURATION_BEATS = {
    'w': 4, 'h': 2, 'q': 1, '8': 0.5, '16': 0.25, 'triplet': 1 / 3
};

// 调性对应的fifths（MusicXML用）
const KEY_FIFTHS = {
    'C': 0, 'G': 1, 'D': 2, 'A': 3, 'F': -1, 'Bb': -2, 'Eb': -3,
    'a': 0, 'e': 1, 'd': -1, 'b': 2, 'g': -1
};

// 将音高字符串解析为 {step, alter, octave}
function parsePitch(pitchStr) {
    const match = pitchStr.match(/^([A-G])(#|b)?(\d)$/);
    if (!match) return null;
    const [, step, accidental, octave] = match;
    let alter = 0;
    if (accidental === '#') alter = 1;
    else if (accidental === 'b') alter = -1;
    return { step, alter, octave: parseInt(octave) };
}

// 将音高转为VexFlow键格式（如 C4 -> c/4, F#4 -> f#/4）
function pitchToVexFlowKey(pitchStr) {
    const p = parsePitch(pitchStr);
    if (!p) return 'c/4';
    return p.step.toLowerCase() + (p.alter === 1 ? '#' : p.alter === -1 ? 'b' : '') + '/' + p.octave;
}

// 将duration转为MusicXML type
function durationToXmlType(duration) {
    const map = { 'w': 'whole', 'h': 'half', 'q': 'quarter', '8': 'eighth', '16': '16th' };
    return map[duration.replace('.', '')] || 'quarter';
}

// 获取时值的拍数（含附点）
function getNoteBeats(duration, dots) {
    const base = duration.replace('.', '');
    const beats = MELODY_DURATION_BEATS[base] || 1;
    return beats * (dots ? 1.5 : 1);
}

// 生成MusicXML字符串
function generateMusicXML(melody) {
    const fifths = KEY_FIFTHS[melody.key] !== undefined ? KEY_FIFTHS[melody.key] : 0;
    const [beats, beatType] = melody.timeSignature.split('/');
    const divisions = 4; // 每四分音符4个division

    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">\n';
    xml += '<score-partwise version="3.1">\n';
    xml += '  <part-list>\n    <score-part id="P1">\n      <part-name>旋律</part-name>\n    </score-part>\n  </part-list>\n';
    xml += '  <part id="P1">\n';

    // 按小节切分音符
    const beatsPerMeasure = parseInt(beats);
    let measureNum = 1;
    let currentMeasureBeats = 0;
    let measureNotes = [];

    function writeMeasure(isLast) {
        xml += `    <measure number="${measureNum}">\n`;
        if (measureNum === 1) {
            xml += '      <attributes>\n';
            xml += `        <divisions>${divisions}</divisions>\n`;
            xml += `        <key><fifths>${fifths}</fifths></key>\n`;
            xml += `        <time><beats>${beats}</beats><beat-type>${beatType}</beat-type></time>\n`;
            xml += '        <clef><sign>G</sign><line>2</line></clef>\n';
            xml += '      </attributes>\n';
        }
        measureNotes.forEach(n => {
            xml += '      <note>';
            if (n.pitch === 'rest') {
                xml += '<rest/>';
            } else {
                const p = parsePitch(n.pitch);
                xml += `<pitch><step>${p.step}</step>`;
                if (p.alter !== 0) xml += `<alter>${p.alter}</alter>`;
                xml += `<octave>${p.octave}</octave></pitch>`;
            }
            const dur = Math.round(getNoteBeats(n.duration, n.dots) * divisions);
            xml += `<duration>${dur}</duration>`;
            xml += `<type>${durationToXmlType(n.duration)}</type>`;
            if (n.dots) xml += '<dot/>';
            xml += '</note>\n';
        });
        if (isLast) {
            xml += '      <barline location="right"><bar-style>light-heavy</bar-style></barline>\n';
        }
        xml += '    </measure>\n';
        measureNum++;
    }

    melody.notes.forEach(note => {
        measureNotes.push(note);
        currentMeasureBeats += getNoteBeats(note.duration, note.dots);
        if (currentMeasureBeats >= beatsPerMeasure - 0.01) {
            writeMeasure(false);
            measureNotes = [];
            currentMeasureBeats = 0;
        }
    });
    if (measureNotes.length > 0) writeMeasure(true);

    xml += '  </part>\n</score-partwise>';
    return xml;
}

// 解析MusicXML文件为旋律数据
function parseMusicXML(xmlText) {
    try {
        // 去除DOCTYPE声明（某些浏览器会因DTD验证失败）
        const cleanXml = xmlText.replace(/<!DOCTYPE[^>]*>/, '').replace(/<\?xml[^?]*\?>/, '');
        const parser = new DOMParser();
        const doc = parser.parseFromString(cleanXml, 'text/xml');
        // 检查解析错误
        const parseError = doc.querySelector('parsererror');
        if (parseError) {
            console.error('MusicXML解析错误:', parseError.textContent);
            return null;
        }
        const part = doc.querySelector('part');
        if (!part) {
            console.error('MusicXML: part元素未找到');
            return null;
        }

        // 获取调性和拍号
        let key = 'C', timeSignature = '4/4';
        const fifthsEl = doc.querySelector('fifths');
        if (fifthsEl) {
            const fifths = parseInt(fifthsEl.textContent);
            const majorKeys = { 0: 'C', 1: 'G', 2: 'D', 3: 'A', '-1': 'F', '-2': 'Bb', '-3': 'Eb' };
            const minorKeys = { 0: 'a', 1: 'e', 2: 'b', '-1': 'd', '-2': 'g' };
            key = majorKeys[fifths] || minorKeys[fifths] || 'C';
        }
        const beatsEl = doc.querySelector('beats');
        const beatTypeEl = doc.querySelector('beat-type');
        if (beatsEl && beatTypeEl) {
            timeSignature = beatsEl.textContent + '/' + beatTypeEl.textContent;
        }

        // 解析音符
        const notes = [];
        const noteEls = part.querySelectorAll('note');
        noteEls.forEach(noteEl => {
            const pitchEl = noteEl.querySelector('pitch');
            const typeEl = noteEl.querySelector('type');
            const dotEl = noteEl.querySelector('dot');
            let pitch = 'rest';
            if (pitchEl) {
                const stepEl = pitchEl.querySelector('step');
                const octaveEl = pitchEl.querySelector('octave');
                if (!stepEl || !octaveEl) return;
                const step = stepEl.textContent;
                const alterEl = pitchEl.querySelector('alter');
                const octave = octaveEl.textContent;
                const alter = alterEl ? parseInt(alterEl.textContent) : 0;
                pitch = step + (alter === 1 ? '#' : alter === -1 ? 'b' : '') + octave;
            }
            let duration = 'q';
            if (typeEl) {
                const typeMap = { 'whole': 'w', 'half': 'h', 'quarter': 'q', 'eighth': '8', '16th': '16' };
                duration = typeMap[typeEl.textContent] || 'q';
            }
            const dots = dotEl ? 1 : 0;
            // 保留休止符（pitch 为 'rest'），用于评分与五线谱上屏
            notes.push({ pitch, duration, dots, rest: pitch === 'rest' });
        });

        return {
            title: '上传曲目',
            key: key,
            keyName: key + (['a', 'e', 'd', 'b', 'g'].includes(key) ? '小调' : '大调'),
            timeSignature: timeSignature,
            notes: notes
        };
    } catch (e) {
        console.error('解析MusicXML失败:', e);
        return null;
    }
}

function initMelodyPage() {
    console.log('initMelodyPage 被调用');
    if (initMelodyPage.initialized) {
        // 已初始化，确保是练习模式
        startMelodyPracticeMode();
        return;
    }
    initMelodyPage.initialized = true;

    const back = document.getElementById('back-home-melody');
    if (back) back.addEventListener('click', () => pageManager.switchToPage('home-page'));

    // 模式切换按钮
    const practiceBtn = document.getElementById('practice-btn-melody');
    const testBtn = document.getElementById('test-btn-melody');
    const leaderboardBtn = document.getElementById('leaderboard-btn-melody');
    const endTestBtn = document.getElementById('end-test-btn-melody');

    if (practiceBtn) practiceBtn.addEventListener('click', startMelodyPracticeMode);
    if (testBtn) testBtn.addEventListener('click', startMelodyTestMode);
    if (leaderboardBtn) leaderboardBtn.addEventListener('click', showMelodyLeaderboard);
    if (endTestBtn) endTestBtn.addEventListener('click', endMelodyTestMode);

    // 全屏和关闭按钮
    const fullscreenBtn = document.getElementById('fullscreen-btn-melody');
    if (fullscreenBtn) fullscreenBtn.addEventListener('click', () => {
        const elem = document.getElementById('melody-page');
        if (elem) {
            if (!document.fullscreenElement) elem.requestFullscreen?.();
            else document.exitFullscreen?.();
        }
    });
    const closeBtn = document.getElementById('close-btn-melody');
    if (closeBtn) closeBtn.addEventListener('click', () => pageManager.switchToPage('home-page'));

    // 初始化钢琴键盘
    initMelodyPiano();

    // 初始化时值按钮
    initMelodyDurationButtons();
    updateMelodyQuickBar();

    // 控制按钮
    const randomPlayBtn = document.getElementById('random-play-btn-melody');
    const specifiedPlayBtn = document.getElementById('specified-play-btn-melody');
    const playBtn = document.getElementById('play-btn-melody');
    const submitBtn = document.getElementById('submit-btn-melody');
    const showAnswerBtn = document.getElementById('show-answer-btn-melody');
    if (randomPlayBtn) randomPlayBtn.addEventListener('click', playRandomMelody);
    if (specifiedPlayBtn) specifiedPlayBtn.addEventListener('click', playSpecifiedMelody);
    if (playBtn) playBtn.addEventListener('click', repeatMelody);
    if (submitBtn) submitBtn.addEventListener('click', submitMelodyAnswer);
    if (showAnswerBtn) showAnswerBtn.addEventListener('click', showAnswerMelody);

    // 音符操作按钮
    const deleteNoteBtn = document.getElementById('delete-note-btn-melody');
    const clearNotesBtn = document.getElementById('clear-notes-btn-melody');
    if (deleteNoteBtn) deleteNoteBtn.addEventListener('click', deleteLastMelodyNote);
    if (clearNotesBtn) clearNotesBtn.addEventListener('click', clearMelodyNotes);

    // 休止开关
    const restToggleBtn = document.getElementById('rest-toggle-btn-melody');
    if (restToggleBtn) restToggleBtn.addEventListener('click', toggleMelodyRestMode);

    // 上传 MusicXML 曲目
    const uploadBtn = document.getElementById('upload-melody-btn');
    const fileInput = document.getElementById('melody-file-input');
    if (uploadBtn && fileInput) {
        uploadBtn.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', (e) => handleMelodyFileUpload(e.target.files[0]));
    }

    // BPM滑块
    const bpmSlider = document.getElementById('melody-bpm');
    const bpmDisplay = document.getElementById('bpm-display-melody');
    const bpmLabel = document.querySelector('label[for="melody-bpm"]');
    if (bpmSlider) bpmSlider.addEventListener('input', (e) => {
        melodyAppState.bpm = parseInt(e.target.value);
        if (bpmDisplay) bpmDisplay.textContent = melodyAppState.bpm;
        if (bpmLabel) bpmLabel.textContent = `节拍器 (${melodyAppState.bpm})`;
        // 同步到节拍器
        rhythmAppState.bpm = melodyAppState.bpm;
        syncPracticeToolsBpm('melody', melodyAppState.bpm);
    });

    // 节拍器开关（复用节奏听辨的节拍器逻辑）
    const metronomeBtn = document.getElementById('toggle-metronome-melody');
    if (metronomeBtn) metronomeBtn.addEventListener('click', () => {
        rhythmAppState.metronomeOn = !rhythmAppState.metronomeOn;
        if (rhythmAppState.metronomeOn) {
            // 同步BPM到节奏听辨的节拍器
            rhythmAppState.bpm = melodyAppState.bpm || 72;
            metronomeBtn.textContent = '关';
            metronomeBtn.classList.add('active');
            startMetronome();
        } else {
            metronomeBtn.textContent = '开';
            metronomeBtn.classList.remove('active');
            stopMetronome();
        }
    });

    // 截屏按钮（导出旋律听辨页面为图片）
    const resetBtn = document.getElementById('reset-test-btn-melody');
    if (resetBtn) resetBtn.addEventListener('click', captureMelodyPageScreenshot);

    // 曲目选择
    const melodySelector = document.getElementById('melody-selector');
    if (melodySelector) melodySelector.addEventListener('change', () => {
        melodyAppState.currentMelody = null;
        melodyAppState.inputNotes = [];
        melodyAppState.editBeat = null;
        renderMelodyInput();
        updateMelodyStatus('已切换曲目，请点击"随机播放"');
    });

    // 题源选择（题库 / 系统编写）
    const sourceSelect = document.getElementById('melody-source-select');
    if (sourceSelect) sourceSelect.addEventListener('change', () => {
        melodyAppState.melodySource = sourceSelect.value;
        melodyAppState.currentMelody = null;
        melodyAppState.inputNotes = [];
        melodyAppState.editBeat = null;
        renderMelodyInput();
        updateMelodyStatus(melodyAppState.melodySource === 'generated'
            ? '已切换为系统编写旋律，点击"随机播放"生成新题'
            : '已切换为题库曲目，点击"随机播放"抽取曲目');
    });

    // 预置曲目加载：从melodies/文件夹加载MusicXML文件
    loadPresetMelodies();

    // 调性/拍号选择
    const keySelector = document.getElementById('key-selector-melody');
    const timesigSelector = document.getElementById('timesig-selector-melody');
    if (keySelector) keySelector.addEventListener('change', (e) => {
        melodyAppState.selectedKey = e.target.value || null;
        renderMelodyInput(); // 选择调式后马上更新调号
        applyMelodyScaleRestrictions(); // 按调式激活琴键
    });
    if (timesigSelector) timesigSelector.addEventListener('change', (e) => {
        melodyAppState.selectedTimeSignature = e.target.value || null;
        renderMelodyInput(); // 选择拍号后马上更新拍号
    });

    // 风云榜单按钮
    const clearLbBtn = document.getElementById('clear-leaderboard-btn-melody');
    const backLbBtn = document.getElementById('back-from-leaderboard-btn-melody');
    if (clearLbBtn) clearLbBtn.addEventListener('click', () => {
        melodyAppState.leaderboard = [];
        saveMelodyLeaderboard();
        showMelodyLeaderboard();
    });
    if (backLbBtn) backLbBtn.addEventListener('click', startMelodyPracticeMode);

    // 测试结束页按钮
    const restartBtn = document.getElementById('restart-test-btn-melody');
    const backHomeBtn = document.getElementById('back-to-home-btn-melody');
    const viewDetailsBtn = document.getElementById('view-details-btn-melody');
    if (restartBtn) restartBtn.addEventListener('click', () => {
        pageManager.switchToPage('melody-page');
        startMelodyTestMode();
    });
    if (backHomeBtn) backHomeBtn.addEventListener('click', () => pageManager.switchToPage('home-page'));
    if (viewDetailsBtn) viewDetailsBtn.addEventListener('click', () => {
        // 滚动到分析区域
        const analysisPanel = document.querySelector('#melody-test-end-page .test-analysis-panel');
        if (analysisPanel) analysisPanel.scrollIntoView({ behavior: 'smooth' });
    });

    // 加载风云榜单
    loadMelodyLeaderboard();

    // 初始化VexFlow
    initVexFlowMelody();

    // 确保进入练习模式
    startMelodyPracticeMode();

    updateMelodyStatus('请点击"随机播放"开始旋律听辨');
}

// 初始化旋律钢琴键盘
function initMelodyPiano() {
    const piano = document.getElementById('piano-melody');
    if (!piano) return;
    piano.innerHTML = '';
    const whiteNotes = allNotes.filter(n => n.type === 'white');
    whiteNotes.forEach((note, index) => {
        const key = document.createElement('div');
        key.className = 'white-key';
        key.innerHTML = `<span class="note-name">${note.display}</span>`;
        key.dataset.note = note.note;
        key.dataset.index = index;
        const octaveLabel = document.createElement('div');
        octaveLabel.className = `octave-label ${note.group}`;
        if (note.group === 'group1') octaveLabel.textContent = '小字组';
        else if (note.group === 'group2') octaveLabel.textContent = '小字一组';
        else if (note.group === 'group3') octaveLabel.textContent = '小字二组'; else if (note.group === 'group4') octaveLabel.textContent = '小字三组';
        key.appendChild(octaveLabel);
        key.addEventListener('mousedown', (e) => {
            if (Date.now() - lastPianoTouchTime < PIANO_TOUCH_LOCK_MS) return;
            e.preventDefault();
            handlePianoNoteOnMelody(note);
        });
        key.addEventListener('mouseup', () => handlePianoNoteOffMelody(note));
        key.addEventListener('mouseleave', () => handlePianoNoteOffMelody(note));
        let touchStartX = 0, touchStartY = 0, isScrolling = false, hasPlayed = false;
        key.addEventListener('touchstart', (e) => {
            lastPianoTouchTime = Date.now();
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            isScrolling = false;
            hasPlayed = false;
            handlePianoNoteOnMelody(note);
            hasPlayed = true;
        }, { passive: false });
        key.addEventListener('touchmove', (e) => {
            const diffX = Math.abs(e.touches[0].clientX - touchStartX);
            const diffY = Math.abs(e.touches[0].clientY - touchStartY);
            if (diffX > diffY && diffX > 10) {
                isScrolling = true;
                if (hasPlayed) { handlePianoNoteOffMelody(note); hasPlayed = false; }
            }
        }, { passive: false });
        key.addEventListener('touchend', () => {
            if (!isScrolling && hasPlayed) handlePianoNoteOffMelody(note);
        }, { passive: true });
        piano.appendChild(key);
    });
    invalidatePianoMetrics();
    updatePianoMetrics('piano-melody');
    const blackNotes = allNotes.filter(n => n.type === 'black');
    blackNotes.forEach(note => {
        const key = document.createElement('div');
        key.className = 'black-key';
        key.innerHTML = note.display;
        key.dataset.note = note.note;
        key.style.left = calculateBlackKeyLeft(note.position);
        key.addEventListener('mousedown', (e) => {
            if (Date.now() - lastPianoTouchTime < PIANO_TOUCH_LOCK_MS) return;
            e.preventDefault();
            handlePianoNoteOnMelody(note);
        });
        key.addEventListener('mouseup', () => handlePianoNoteOffMelody(note));
        key.addEventListener('mouseleave', () => handlePianoNoteOffMelody(note));
        let touchStartX = 0, touchStartY = 0, isScrolling = false, hasPlayed = false;
        key.addEventListener('touchstart', (e) => {
            lastPianoTouchTime = Date.now();
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            isScrolling = false;
            hasPlayed = false;
            handlePianoNoteOnMelody(note);
            hasPlayed = true;
        }, { passive: false });
        key.addEventListener('touchmove', (e) => {
            const diffX = Math.abs(e.touches[0].clientX - touchStartX);
            const diffY = Math.abs(e.touches[0].clientY - touchStartY);
            if (diffX > diffY && diffX > 10) {
                isScrolling = true;
                if (hasPlayed) { handlePianoNoteOffMelody(note); hasPlayed = false; }
            }
        }, { passive: false });
        key.addEventListener('touchend', () => {
            if (!isScrolling && hasPlayed) handlePianoNoteOffMelody(note);
        }, { passive: true });
        piano.appendChild(key);
    });

    // 应用调式限制（激活调式内琴键）
    applyMelodyScaleRestrictions();
}

// 旋律钢琴按键处理
function handlePianoNoteOnMelody(note) {
    // 测试模式下点击琴键不出声，但高亮（防漏题）
    if (melodyAppState.currentMode === 'test') {
        highlightKey(note.note);
        melodyAppState.currentPitch = note.note;
        addMelodyNote(); // 点琴键直接上屏
        return;
    }
    // 练习模式下正常发声
    ensureAudioReady();
    startNoteWithWebAudio(note.note);
    highlightKey(note.note);
    melodyAppState.currentPitch = note.note;
    addMelodyNote(); // 点琴键直接上屏
}

function handlePianoNoteOffMelody(note) {
    stopNoteWithWebAudio(note.note);
    // 测试模式下保持高亮，直到提交答案或下一题
    if (melodyAppState.currentMode !== 'test') {
        removeHighlightKey(note.note);
    }
}

// 初始化时值按钮
function initMelodyDurationButtons() {
    const buttons = document.querySelectorAll('.melody-duration-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            melodyAppState.currentDuration = btn.dataset.duration;
            melodyAppState.currentDots = parseInt(btn.dataset.dots || '0');
        });
    });
}

// ==================== Canvas五线谱渲染（替代VexFlow，借鉴APP_WebPiano） ====================

// 将音高转为五线谱位置（基于E4=position0，每行半音=position+1）
function noteToStaffPosition(pitch) {
    let noteName, octaveStr;
    if (pitch.includes('#') || pitch.includes('b')) {
        noteName = pitch.charAt(0);
        octaveStr = pitch.slice(-1);
    } else {
        noteName = pitch.slice(0, -1);
        octaveStr = pitch.slice(-1);
    }
    const octave = parseInt(octaveStr);
    const pitchIndex = { 'C': 0, 'D': 1, 'E': 2, 'F': 3, 'G': 4, 'A': 5, 'B': 6 }[noteName];
    if (pitchIndex === undefined) return 0;
    // E4 = position 0
    return (octave - 4) * 7 + (pitchIndex - 2);
}

// 时值对应的拍数（以四分音符为1拍）
function getNoteBeatsForDuration(duration, dots) {
    const baseMap = { 'w': 4, 'h': 2, 'q': 1, '8': 0.5, '16': 0.25, 'triplet': 1 / 3 };
    const base = baseMap[duration.replace('.', '')] || 1;
    return dots ? base * 1.5 : base;
}

// 不可见占位：让不满一小节的音符仍按真实拍位排布，避免光标与音符错位
function ghostDescriptorsForBeats(beats) {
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

// 时值信息
const DURATION_INFO = {
    'w': { label: '全音', dur: 4, headW: 8, headH: 6, fill: 'hollow', stem: false, flag: 0 },
    'h': { label: '二分', dur: 2, headW: 8, headH: 6, fill: 'hollow', stem: true, flag: 0 },
    'q': { label: '四分', dur: 1, headW: 8, headH: 6, fill: 'solid', stem: true, flag: 0 },
    '8': { label: '八分', dur: 0.5, headW: 8, headH: 6, fill: 'solid', stem: true, flag: 1 },
    '16': { label: '十六分', dur: 0.25, headW: 8, headH: 6, fill: 'solid', stem: true, flag: 2 },
    'triplet': { label: '三连音', dur: 1 / 3, headW: 8, headH: 6, fill: 'solid', stem: true, flag: 1 }
};

// 初始化Canvas渲染器
function initVexFlowMelody() {
    const container = document.getElementById('vexflow-container-melody');
    if (!container) return;
    // 延迟渲染确保容器可见（VexFlow 渲染）
    setTimeout(() => { renderMelodyInput(); }, 100);
}

// 确保Canvas元素存在
function ensureMelodyCanvas() {
    const container = document.getElementById('vexflow-container-melody');
    if (!container) return;
    if (container.querySelector('canvas.melody-canvas')) return;

    // 清空并创建Canvas
    container.innerHTML = '';
    const canvas = document.createElement('canvas');
    canvas.className = 'melody-canvas';
    canvas.style.width = '100%';
    canvas.style.height = 'auto';
    canvas.style.display = 'block';
    canvas.style.background = '#fffef7';
    canvas.style.borderRadius = '6px';
    canvas.style.minHeight = '120px';
    container.appendChild(canvas);
    melodyAppState.vexflowCanvas = canvas;
}

// ===== VexFlow 旋律五线谱渲染（替换 Canvas 自制渲染器）=====

// 音高 'C4' / 'G#3' / 'Bb3' → VexFlow key 'c/4' / 'g#/3' / 'bb/3'
function pitchToVexKey(pitch) {
    if (!pitch) return 'c/4';
    const m = String(pitch).match(/^([A-G])([#b]?)(\d)$/);
    if (!m) return 'c/4';
    // key 只写音名+八度；升降号由 addAccidental 单独绘制，避免 Bb 被画成 Bbb
    return m[1].toLowerCase() + '/' + m[3];
}

// 当前调号的升降号表（letter -> 1 升 / -1 降）
function keySignatureAccidentalMap(key) {
    const vk = keyToVexKeySignature(key);
    const sharpsOrder = ['F', 'C', 'G', 'D', 'A', 'E', 'B'];
    const flatsOrder = ['B', 'E', 'A', 'D', 'G', 'C', 'F'];
    const sharpCount = { G: 1, D: 2, A: 3, E: 4, B: 5, 'F#': 6, 'C#': 7 }[vk] || 0;
    const flatCount = { F: 1, Bb: 2, Eb: 3, Ab: 4, Db: 5, Gb: 6, Cb: 7 }[vk] || 0;
    const map = {};
    for (let i = 0; i < sharpCount; i++) map[sharpsOrder[i]] = 1;
    for (let i = 0; i < flatCount; i++) map[flatsOrder[i]] = -1;
    return map;
}

// 相对当前调号需要额外画出的变音记号：'#' / 'b' / 'n'（还原）/ ''（不需要）
function pitchAccidentalForKey(pitch, keyAccMap) {
    const m = String(pitch || '').match(/^([A-G])([#b]?)(\d)$/);
    if (!m) return '';
    const letter = m[1];
    const alter = m[2] === '#' ? 1 : (m[2] === 'b' ? -1 : 0);
    const keyAlter = (keyAccMap && keyAccMap[letter]) || 0;
    if (alter === keyAlter) return '';
    if (alter === 0) return 'n';
    return alter > 0 ? '#' : 'b';
}

// 调性 key（'C'/'G'/'Bb'/'a' 等）→ VexFlow 调号字符串
function keyToVexKeySignature(key) {
    const map = {
        'C': 'C', 'a': 'C',
        'G': 'G', 'e': 'G',
        'D': 'D', 'b': 'D',
        'A': 'A', 'E': 'E',
        'F': 'F', 'd': 'F', 'g': 'F',
        'Bb': 'Bb', 'Eb': 'Eb',
        'F#': 'F#', 'C#': 'C#',
        'Cb': 'Cb', 'Gb': 'Gb', 'Db': 'Db', 'Ab': 'Ab'
    };
    return map[key] || 'C';
}

// 旋律音符 [{pitch, duration, dots}] → VexFlow 音符 / 符杠 / 三连音
function buildMelodyVexNotes(notes, key) {
    const VF = Vex.Flow;
    const vfNotes = [];
    const beams = [];
    const beamGroups = [];
    const tuplets = [];
    let totalBeats = 0;
    const keyAccMap = keySignatureAccidentalMap(key || 'C');

    const created = notes.map(n => {
        const isRest = n.rest || n.pitch === 'rest';
        const isTriplet = n.duration === 'triplet';
        const isGhost = !!n.ghost;
        const baseDur = isTriplet ? '8' : String(n.duration).replace('.', '');
        const dots = n.dots || (String(n.duration).includes('.') ? 1 : 0);
        const noteBeats = getNoteBeatsForDuration(n.duration, dots);
        const startBeat = totalBeats;
        const beatNum = Math.floor(startBeat + 0.001);
        let dur = baseDur;
        if (dots && !isTriplet) dur += 'd';
        if (isRest) dur += 'r';
        if (isGhost) {
            const ghost = new VF.GhostNote({ duration: dur });
            totalBeats += noteBeats;
            return { vfNote: ghost, baseDur, isTriplet: false, isRest: true, isGhost: true, startBeat, beatNum };
        }
        const vfNote = new VF.StaveNote({ keys: isRest ? ['b/4'] : [pitchToVexKey(n.pitch)], duration: dur });
        if (!isRest) {
            const acc = pitchAccidentalForKey(n.pitch, keyAccMap);
            if (acc) vfNote.addAccidental(0, new VF.Accidental(acc));
        }
        if (dots && !isTriplet) vfNote.addDot(0);
        totalBeats += noteBeats;
        return { vfNote, baseDur, isTriplet, isRest, startBeat, beatNum };
    });

    // 三连音分组（每 3 个连续三连音一个 Tuplet）
    let tripRun = [];
    const flushTriplet = () => {
        if (tripRun.length === 3) {
            tuplets.push(new VF.Tuplet(tripRun, { num_notes: 3, notes_occupied: 2, ratioed: false }));
            beams.push(...VF.Beam.generateBeams(tripRun, { stem_direction: VF.Stem.UP }));
            beamGroups.push(tripRun.slice());
        }
        tripRun = [];
    };
    created.forEach(it => { if (it.isTriplet) tripRun.push(it.vfNote); else flushTriplet(); });
    flushTriplet();

    // 符杠：连续八分/十六分音符（三连音独立成组，不参与）
    let beamRun = [];
    let beamRunBeatNum = null;
    const flushBeam = () => {
        if (beamRun.length > 1) {
            beams.push(...VF.Beam.generateBeams(beamRun, { stem_direction: VF.Stem.UP }));
            beamGroups.push(beamRun.slice());
        }
        beamRun = [];
        beamRunBeatNum = null;
    };
    created.forEach(it => {
        const beamable = !it.isRest && !it.isGhost && !it.isTriplet && (it.baseDur === '8' || it.baseDur === '16');
        if (!beamable) { flushBeam(); return; }
        if (beamRun.length > 0 && beamRunBeatNum !== it.beatNum) flushBeam();
        if (beamRun.length === 0) beamRunBeatNum = it.beatNum;
        beamRun.push(it.vfNote);
    });
    flushBeam();

    created.forEach(it => vfNotes.push(it.vfNote));
    return { notes: vfNotes, beams, beamGroups, tuplets, totalBeats: Math.round(totalBeats * 1000) / 1000 };
}

// 用 VexFlow 渲染旋律五线谱（谱号 + 拍号 + 调号 + 按小节分段 + 小节线）
function renderMelodyStaffVexflow(container, notes, timeSig, key, showCursor) {
    if (!container) return;
    if (typeof Vex === 'undefined' || !Vex.Flow) {
        container.innerHTML = '<div style="color:#999;padding:12px;text-align:center;">五线谱组件未加载</div>';
        return;
    }
    const VF = Vex.Flow;
    container.innerHTML = '';

    const ts = timeSig || '4/4';
    const beatsPerMeasure = parseInt(ts.split('/')[0]) || 4;
    const beatValue = parseInt(ts.split('/')[1]) || 4;

    // 按小节分组
    const measures = [];
    let cur = [];
    let curBeats = 0;
    (notes || []).forEach(n => {
        const beats = getNoteBeatsForDuration(n.duration, n.dots || (String(n.duration).includes('.') ? 1 : 0));
        if (curBeats + beats > beatsPerMeasure + 0.001 && cur.length > 0) {
            measures.push(cur);
            cur = [];
            curBeats = 0;
        }
        cur.push(n);
        curBeats += beats;
    });
    if (cur.length) measures.push(cur);
    if (!measures.length) measures.push([]);

    const staveGap = 0; // 小节间无间距，紧贴
    // 每个小节基础宽度（按拍数，更贴合内容，避免末尾窄条空白）
    const baseWidths = measures.map(() => Math.max(80, 30 + beatsPerMeasure * 50));

    // 多行换行：手机每行 4 小节；宽屏按容器宽度自动增加到 6~8 小节
    const measuresPerLine = Math.max(4, Math.min(8, Math.round(((container.clientWidth || 400) - 40) / 150)));
    const lines = [];
    for (let i = 0; i < measures.length; i += measuresPerLine) {
        const row = [];
        for (let j = i; j < Math.min(i + measuresPerLine, measures.length); j++) row.push(j);
        lines.push(row);
    }

    const lineCount = lines.length;
    const lineHeight = 75; // 行间距（减半）
    const vexKey = keyToVexKeySignature(key);
    // 调号升降号数量（用于每行第一个小节的额外宽度）
    const keySigCount = (() => {
        const sharps = { 'G': 1, 'D': 2, 'A': 3, 'E': 4, 'B': 5, 'F#': 6 };
        const flats = { 'F': 1, 'Bb': 2, 'Eb': 3, 'Ab': 4, 'Db': 5, 'Gb': 6 };
        return sharps[vexKey] || flats[vexKey] || 0;
    })();
    const lineStartExtra = (lineIdx) => 40 + keySigCount * 10 + (lineIdx === 0 ? 40 : 0);
    // 每行宽度（每行第一个小节加谱号空间）
    const lineWidths = lines.map((line, lineIdx) => {
        let w = 0;
        line.forEach((mi, posInLine) => {
            const extra = posInLine === 0 ? lineStartExtra(lineIdx) : 0;
            w += baseWidths[mi] + extra + (posInLine > 0 ? staveGap : 0);
        });
        return w;
    });
    const width = Math.max(...lineWidths) + 20;
    const height = lineCount * lineHeight + 20;

    const renderer = new VF.Renderer(container, VF.Renderer.Backends.SVG);
    renderer.resize(width, height);
    const ctx = renderer.getContext();

    // 记录每小节的拍位起点与 VexFlow 几何，供虚线光标和按拍点击使用
    const measureStartBeats = [];
    let accBeats = 0;
    measures.forEach(m => {
        measureStartBeats.push(accBeats);
        accBeats += m.reduce((s, n) => s + getNoteBeatsForDuration(n.duration, n.dots || (String(n.duration).includes('.') ? 1 : 0)), 0);
    });
    const geoms = [];

    let lastNoteX = null;
    let lastLineY = 0;
    lines.forEach((lineMeasures, lineIdx) => {
        const lineY = lineIdx * lineHeight; // 本行 stave.y
        let x = 10;
        lineMeasures.forEach((mi, posInLine) => {
            const m = measures[mi];
            const isLineStart = posInLine === 0;
            const extra = isLineStart ? lineStartExtra(lineIdx) : 0;
            const stave = new VF.Stave(x, lineY - 10, baseWidths[mi] + extra);
            if (isLineStart) {
                stave.addClef('treble'); // 每行左首都加谱号
                if (vexKey !== 'C') stave.addKeySignature(vexKey); // 每行都有调号
                if (lineIdx === 0) stave.addTimeSignature(ts); // 拍号仅第一行
                stave.setBegBarType(VF.Barline.type.SINGLE);
            } else {
                stave.setBegBarType(VF.Barline.type.NONE);
            }
            const isLast = (lineIdx === lines.length - 1 && posInLine === lineMeasures.length - 1);
            stave.setEndBarType(isLast ? VF.Barline.type.END : VF.Barline.type.SINGLE);
            stave.setContext(ctx).draw();

            if (m.length) {
                const usedBeats = m.reduce((s, n) => s + getNoteBeatsForDuration(n.duration, n.dots || (String(n.duration).includes('.') ? 1 : 0)), 0);
                const padded = usedBeats < beatsPerMeasure - 0.001
                    ? m.concat(ghostDescriptorsForBeats(beatsPerMeasure - usedBeats))
                    : m;
                const built = buildMelodyVexNotes(padded, key);
                if (built.notes.length) {
                    const voice = new VF.Voice({ num_beats: built.totalBeats, beat_value: beatValue });
                    voice.addTickables(built.notes);
                    const noteArea = stave.getNoteEndX() - stave.getNoteStartX();
                    new VF.Formatter().joinVoices([voice]).format([voice], noteArea);
                    voice.draw(ctx, stave);
                    built.beams.forEach(b => b.setContext(ctx).draw());
                    built.tuplets.forEach(t => t.setContext(ctx).draw());
                    lastNoteX = built.notes[built.notes.length - 1].getAbsoluteX();
                    lastLineY = lineY;
                }
            }
            geoms.push({
                mi: mi,
                noteStart: stave.getNoteStartX(),
                noteEnd: stave.getNoteEndX(),
                x: stave.getX(),
                width: stave.getWidth(),
                y: lineY
            });
            x += baseWidths[mi] + extra + staveGap;
        });
    });

    // 虚线光标 + 按拍定位（点击五线谱选择可修改的拍位）
    if (showCursor) {
        const totalBeats = (notes || []).reduce((s, n) => s + getNoteBeatsForDuration(n.duration, n.dots || (String(n.duration).includes('.') ? 1 : 0)), 0);
        let cursorBeat = melodyAppState.editBeat;
        if (cursorBeat == null || !isFinite(cursorBeat)) cursorBeat = totalBeats;
        cursorBeat = Math.max(0, Math.min(totalBeats, cursorBeat));

        let ci = 0;
        for (let i = 0; i < measures.length; i++) {
            if (cursorBeat >= measureStartBeats[i] - 1e-6) ci = i;
        }
        const g = geoms.find(item => item.mi === ci) || geoms[0];
        const svg = container.querySelector('svg');
        if (svg && g) {
            const measureBeats = (measures[ci] || []).reduce((s, n) => s + getNoteBeatsForDuration(n.duration, n.dots || (String(n.duration).includes('.') ? 1 : 0)), 0);
            const usedBeats = Math.max(1, measureBeats || beatsPerMeasure);
            const noteStart = g.noteStart;
            const noteEnd = g.noteEnd != null ? g.noteEnd : g.x + g.width - 10;
            const beatW = (noteEnd - noteStart) / Math.max(beatsPerMeasure, usedBeats);
            const localBeat = Math.max(0, cursorBeat - measureStartBeats[ci]);
            const cursorX = noteStart + localBeat * beatW;

            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', cursorX);
            line.setAttribute('y1', g.y + 20);
            line.setAttribute('x2', cursorX);
            line.setAttribute('y2', g.y + 62);
            line.setAttribute('stroke', '#ff9800');
            line.setAttribute('stroke-width', '2');
            line.setAttribute('stroke-dasharray', '5,4');
            line.setAttribute('pointer-events', 'none');
            svg.appendChild(line);

            // 每小节按拍的热区：点击后光标定位到该拍，后续音不受影响
            geoms.forEach(geo => {
                const bpb = beatsPerMeasure;
                const w = (geo.noteEnd - geo.noteStart) / bpb;
                for (let b = 0; b < bpb; b++) {
                    const hit = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
                    hit.setAttribute('x', String(geo.noteStart + b * w));
                    hit.setAttribute('y', String(geo.y - 2));
                    hit.setAttribute('width', String(w));
                    hit.setAttribute('height', '56');
                    hit.setAttribute('fill', 'transparent');
                    hit.setAttribute('cursor', 'pointer');
                    hit.addEventListener('click', () => {
                        melodyAppState.editBeat = measureStartBeats[geo.mi] + b;
                        renderMelodyInput();
                    });
                    svg.appendChild(hit);
                }
            });

            if (container.scrollWidth > container.clientWidth) {
                container.scrollLeft = Math.max(0, cursorX - container.clientWidth / 2);
            }
            if (container.scrollHeight > container.clientHeight) {
                container.scrollTop = Math.max(0, g.y + lineHeight / 2 - container.clientHeight / 2);
            }
        }
    }
}

// 渲染用户输入的音符（VexFlow 版）
function renderMelodyInput() {
    const container = document.getElementById('vexflow-container-melody');
    if (!container) return;
    const notes = melodyAppState.inputNotes || [];
    const timeSig = melodyAppState.selectedTimeSignature || (melodyAppState.currentMelody && melodyAppState.currentMelody.timeSignature) || '4/4';
    // key：selectedKey 是级别（1-8），转成 drawKey 调性名用于调号
    let key = 'C';
    if (melodyAppState.selectedKey && KEY_LEVEL_MAP[melodyAppState.selectedKey]) {
        key = KEY_LEVEL_MAP[melodyAppState.selectedKey].drawKey || 'C';
    } else if (melodyAppState.currentMelody && melodyAppState.currentMelody.key) {
        key = melodyAppState.currentMelody.key;
    }
    // 始终渲染五线谱（notes 为空时渲染 1 小节空白谱表，带谱号/调号/拍号）
    renderMelodyStaffVexflow(container, notes, timeSig, key, true);
}

// 渲染用户输入的音符（旧 Canvas 版，已废弃，保留备用）
function renderMelodyInputCanvas() {
    const container = document.getElementById('vexflow-container-melody');
    if (!container) return;
    ensureMelodyCanvas();
    const canvas = melodyAppState.vexflowCanvas;
    if (!canvas) return;

    const notes = melodyAppState.inputNotes;
    const dpr = window.devicePixelRatio || 1;
    const containerWidth = container.clientWidth || 780;

    // 单行横向滚动布局
    const leftMargin = 150;
    const rightMargin = 40;
    const noteSpacing = 50; // 每个音符占用的水平间距
    const staffTopY = 50;
    const lineSpacing = 12;
    const paddingTop = 20;
    const paddingBottom = 20;
    const cssHeight = paddingTop + staffTopY + 4 * lineSpacing + 60 + paddingBottom; // 谱表+符干/符尾空间

    // 画布宽度：至少撑满容器，音符多时自动加宽
    const notesWidth = notes.length > 0 ? notes.length * noteSpacing : 0;
    const cssWidth = Math.max(containerWidth, leftMargin + notesWidth + rightMargin);

    canvas.width = cssWidth * dpr;
    canvas.height = cssHeight * dpr;
    canvas.style.width = cssWidth + 'px';
    canvas.style.height = cssHeight + 'px';

    const ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, cssWidth, cssHeight);

    // 背景
    ctx.fillStyle = '#fffef7';
    ctx.fillRect(0, 0, cssWidth, cssHeight);

    // 绘制五线谱（单行）
    drawStaffLines(ctx, 60, paddingTop + staffTopY, cssWidth - 80, lineSpacing);
    drawClef(ctx, 60, paddingTop + staffTopY, paddingTop + staffTopY, 'treble', lineSpacing);
    if (melodyAppState.selectedTimeSignature) {
        drawTimeSignature(ctx, melodyAppState.selectedTimeSignature, 110, paddingTop + staffTopY, lineSpacing);
    }
    if (melodyAppState.selectedKey) {
        drawKeySignature(ctx, melodyAppState.selectedKey, 140, paddingTop + staffTopY);
    }

    // 绘制音符
    if (notes.length === 0) {
        ctx.fillStyle = '#999';
        ctx.font = '14px sans-serif';
        ctx.fillText('请选择音高和时值后点击"添加音符"', 160, paddingTop + staffTopY + 40);
        return;
    }

    const startX = leftMargin;
    const actualStaffTopY = paddingTop + staffTopY;

    // 计算连音组及符干方向
    const timeSig = melodyAppState.selectedTimeSignature;
    const beamGroups = calculateBeamGroups(notes, timeSig);
    const beamedNoteSet = new Set();
    const beamGroupDirs = {}; // noteIdx -> 'up'/'down'
    const beamYMap = {}; // noteIdx -> beamY (横梁Y坐标，用于符干弹性延长)
    beamGroups.forEach(g => {
        g.forEach(idx => beamedNoteSet.add(idx));
        const avgPos = g.reduce((s, idx) => s + noteToStaffPosition(notes[idx].pitch), 0) / g.length;
        const dir = avgPos <= 4 ? 'up' : 'down';
        g.forEach(idx => beamGroupDirs[idx] = dir);

        // 计算每个音符的beamY（与drawBeams一致，支持斜向横梁）
        const stemUp = dir === 'up';
        const beamOffset = stemUp ? -3.5 * lineSpacing : 3.5 * lineSpacing;
        const stemTops = g.map(idx => {
            const note = notes[idx];
            const durKey = note.duration.replace('.', '');
            const durInfo = DURATION_INFO[durKey] || DURATION_INFO['q'];
            const pos = noteToStaffPosition(note.pitch);
            const noteY = actualStaffTopY + (8 - pos) * (lineSpacing / 2);
            return {
                x: startX + idx * noteSpacing + (stemUp ? durInfo.headW : -durInfo.headW),
                y: noteY + beamOffset
            };
        });

        // 找极值音符索引
        const extremeIdx = stemUp
            ? stemTops.reduce((best, p, i) => p.y < stemTops[best].y ? i : best, 0)
            : stemTops.reduce((best, p, i) => p.y > stemTops[best].y ? i : best, 0);
        const isSlanted = extremeIdx === 0 || extremeIdx === stemTops.length - 1;

        if (!isSlanted) {
            const flatBeamY = stemTops[extremeIdx].y;
            g.forEach(idx => { beamYMap[idx] = flatBeamY; });
        } else {
            const startNote = stemTops[extremeIdx];
            const endNote = stemTops[extremeIdx === 0 ? stemTops.length - 1 : 0];
            g.forEach((idx, i) => {
                const t = (stemTops[i].x - startNote.x) / (endNote.x - startNote.x);
                beamYMap[idx] = startNote.y + (endNote.y - startNote.y) * t;
            });
        }
    });

    // 绘制音符（连音的音符跳过单独旗绘制，使用组方向）
    notes.forEach((note, noteIdx) => {
        const noteX = startX + noteIdx * noteSpacing;
        drawMelodyNote(ctx, noteX, note, actualStaffTopY, lineSpacing, beamedNoteSet.has(noteIdx), beamGroupDirs[noteIdx] || null, beamYMap[noteIdx] || null);
    });

    // 绘制连音横梁
    drawBeams(ctx, notes, beamGroups, startX, noteSpacing, actualStaffTopY, lineSpacing);

    // 绘制小节线
    drawBarLines(ctx, notes, startX, noteSpacing, actualStaffTopY, lineSpacing, timeSig);
}

// 绘制五线谱线
function drawStaffLines(ctx, x, topY, width, lineSpacing) {
    ctx.strokeStyle = '#555';
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
        const y = topY + i * lineSpacing;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + width, y);
        ctx.stroke();
    }
    // 左边竖线
    ctx.beginPath();
    ctx.moveTo(x, topY);
    ctx.lineTo(x, topY + 4 * lineSpacing);
    ctx.stroke();
    // 右边竖线
    ctx.beginPath();
    ctx.moveTo(x + width, topY);
    ctx.lineTo(x + width, topY + 4 * lineSpacing);
    ctx.stroke();
}

// 绘制谱号
function drawClef(ctx, x, y, staffTopY, type, lineSpacing) {
    ctx.save();
    ctx.font = "128px 'Times New Roman', serif";
    ctx.fillStyle = '#222';
    ctx.textBaseline = 'middle';
    if (type === 'treble') {
        // 高音谱号 𝄞
        const clefY = staffTopY + (lineSpacing || 12) + 14; // 第二线
        ctx.fillText('\u{1D11E}', x + 5, clefY);
    }
    ctx.restore();
}

// 绘制拍号（拍号中心位于三线）
function drawTimeSignature(ctx, timeSig, x, staffTopY, lineSpacing) {
    const [beats, beatType] = timeSig.split('/');
    const thirdLineY = staffTopY + 2 * lineSpacing;
    ctx.save();
    ctx.font = 'bold 32px serif';
    ctx.fillStyle = '#222';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const fontSize = 32;
    const gap = 2;
    ctx.fillText(beats, x, thirdLineY - fontSize / 2 - gap / 2);
    ctx.fillText(beatType, x, thirdLineY + fontSize / 2 + gap / 2);
    ctx.restore();
}

// 调性级别映射表
// 级别 → { keys: 该级别包含的调, drawKey: 用于绘制调号的代表调, name: 级别名称 }
const KEY_LEVEL_MAP = {
    '1': { keys: ['C', 'a'], drawKey: 'C', name: '无升降号调' },
    '2': { keys: ['G', 'e'], drawKey: 'G', name: '一升调' },
    '3': { keys: ['F', 'd'], drawKey: 'F', name: '一降调' },
    '4': { keys: ['D'], drawKey: 'D', name: '两升调' },
    '5': { keys: ['Bb'], drawKey: 'Bb', name: '两降调' },
    '6': { keys: ['A'], drawKey: 'A', name: '三升调' },
    '7': { keys: ['Eb'], drawKey: 'Eb', name: '三降调' },
    '8': { keys: ['C', 'G', 'D', 'A', 'F', 'Bb', 'Eb', 'a', 'e', 'd'], drawKey: null, name: '随机调（综合）' }
};

// 调性 → 级别 反查表
const KEY_TO_LEVEL = {
    'C': '1', 'a': '1',
    'G': '2', 'e': '2',
    'F': '3', 'd': '3',
    'D': '4',
    'Bb': '5',
    'A': '6',
    'Eb': '7'
};

// 绘制调性记号（简化版：C大调不显示）
// 支持传入级别编号（1-8）或传统调名（C, G, a等）
function drawKeySignature(ctx, key, x, staffTopY) {
    // 级别编号转换为代表调
    if (KEY_LEVEL_MAP[key]) {
        key = KEY_LEVEL_MAP[key].drawKey;
        if (!key) return; // 8级随机调不绘制调号
    }
    // C大调 / a小调 无升降号
    if (key === 'C' || key === 'a') return;
    const sharpKeys = { 'G': 1, 'D': 2, 'A': 3, 'E': 4 };
    const flatKeys = { 'F': 1, 'Bb': 2, 'Eb': 3 };
    const sharps = sharpKeys[key] || 0;
    const flats = flatKeys[key] || 0;

    if (sharps > 0) {
        ctx.save();
        ctx.font = "16px 'Times New Roman', serif";
        ctx.fillStyle = '#222';
        ctx.textAlign = 'center';
        const sharpPositions = [4, 1, 3, 0, 2]; // 升号在五线谱上的位置
        for (let i = 0; i < sharps; i++) {
            const pos = sharpPositions[i];
            const y = staffTopY + pos * 6;
            ctx.fillText('♯', x + i * 14, y);
        }
        ctx.restore();
    } else if (flats > 0) {
        ctx.save();
        ctx.font = "16px 'Times New Roman', serif";
        ctx.fillStyle = '#222';
        ctx.textAlign = 'center';
        const flatPositions = [1, 3];
        for (let i = 0; i < flats; i++) {
            const pos = flatPositions[i] || 4;
            const y = staffTopY + pos * 6;
            ctx.fillText('♭', x + i * 14, y);
        }
        ctx.restore();
    }
}

// 绘制单个音符（带时值处理）
// stemDir: null=自动, 'up'=强制向上, 'down'=强制向下（用于连音组统一方向）
// beamY: 连音组横梁的Y坐标（null=不延伸），用于让组内所有符干紧贴横梁
function drawMelodyNote(ctx, x, note, staffTopY, lineSpacing, isBeamed = false, stemDir = null, beamY = null) {
    const position = noteToStaffPosition(note.pitch);
    // 计算音符Y坐标（高音谱表）
    // 五条线从上到下：F5 D5 B4 G4 E4（position 8 6 4 2 0）
    // position 0 = E4 (最底下线), Y = staffTopY + 4*lineSpacing
    // position 8 = F5 (最顶上线), Y = staffTopY
    // position 2 = G4 (第二线), Y = staffTopY + 3*lineSpacing
    const noteY = staffTopY + (8 - position) * (lineSpacing / 2);
    const isOnLine = position % 2 === 0;

    // 绘制加线
    drawLedgerLines(ctx, x, noteY, position, staffTopY, lineSpacing);

    // 获取时值信息
    const durInfo = DURATION_INFO[note.duration.replace('.', '')] || DURATION_INFO['q'];

    // 绘制符头
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, noteY, durInfo.headW, durInfo.headH, -0.3, 0, 2 * Math.PI);
    if (durInfo.fill === 'solid') {
        ctx.fillStyle = '#222';
        ctx.fill();
    } else {
        ctx.fillStyle = 'transparent';
        ctx.fill();
    }
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();

    // 绘制附点：
    //  - 间上的音符：附点保留在本间中心 noteY
    //  - 线上的音符：附点放入该线视觉上方一间（屏幕Y更小的方向），避免压到谱线
    //      例外：第五线 (position == 8 谱表最顶线 F5) 放入下方一间，保持在五谱线范围内不外飘
    if (note.dots) {
        ctx.fillStyle = '#222';
        for (let d = 0; d < note.dots; d++) {
            let dotY;
            if (!isOnLine) {
                dotY = noteY;
            } else if (position === 8) {
                dotY = noteY + lineSpacing / 4;
            } else {
                dotY = noteY - lineSpacing / 4;
            }
            ctx.beginPath();
            ctx.arc(x + durInfo.headW + 4 + d * 8, dotY, 2, 0, 2 * Math.PI);
            ctx.fill();
        }
    }

    // 绘制符干
    if (durInfo.stem) {
        // 符干方向：符头低于三线(position<4)向上→符干在右侧；高于三线(position>4)向下→符干在左侧；三线默认向上
        const stemUp = stemDir === 'up' ? true : stemDir === 'down' ? false : position <= 4;
        const stemX = stemUp ? x + durInfo.headW : x - durInfo.headW;
        // 连音组内的音符：符干延伸至横梁高度（弹性延长，紧贴横梁）
        // 非连音或无beamY：使用默认长度
        const stemEnd = (isBeamed && beamY !== null)
            ? beamY
            : (stemUp ? noteY - 3.5 * lineSpacing : noteY + 3.5 * lineSpacing);
        ctx.strokeStyle = '#222';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(stemX, noteY);
        ctx.lineTo(stemX, stemEnd);
        ctx.stroke();
    }

    // 绘制旗（连音时不绘制单独的旗，由 drawBeams 统一绘制横梁）
    if (durInfo.flag > 0 && !isBeamed) {
        const stemUp = stemDir === 'up' ? true : stemDir === 'down' ? false : position <= 4;
        const stemEndX = stemUp ? x + durInfo.headW : x - durInfo.headW;
        const flagY = stemUp ? noteY - 3.5 * lineSpacing : noteY + 3.5 * lineSpacing;
        ctx.fillStyle = '#222';
        ctx.beginPath();
        if (stemUp) {
            // 旗向上：从符干顶部向右下弯曲
            ctx.moveTo(stemEndX, flagY);
            ctx.quadraticCurveTo(stemEndX + 15, flagY + 8, stemEndX + 12, flagY + 20);
            if (durInfo.flag === 2) {
                ctx.moveTo(stemEndX, flagY + 12);
                ctx.quadraticCurveTo(stemEndX + 18, flagY + 20, stemEndX + 15, flagY + 32);
            }
        } else {
            // 旗向下：从符干底部向右上弯曲
            ctx.moveTo(stemEndX, flagY);
            ctx.quadraticCurveTo(stemEndX + 15, flagY - 8, stemEndX + 12, flagY - 20);
            if (durInfo.flag === 2) {
                ctx.moveTo(stemEndX, flagY - 12);
                ctx.quadraticCurveTo(stemEndX + 18, flagY - 20, stemEndX + 15, flagY - 32);
            }
        }
        ctx.fill();
    }

    // 绘制变音记号
    if (note.pitch.includes('#')) {
        ctx.save();
        ctx.font = "bold 14px 'Times New Roman', serif";
        ctx.fillStyle = '#222';
        ctx.textBaseline = 'middle';
        ctx.fillText('♯', x - 18, noteY);
        ctx.restore();
    } else if (note.pitch.includes('b')) {
        ctx.save();
        ctx.font = "bold 14px 'Times New Roman', serif";
        ctx.fillStyle = '#222';
        ctx.textBaseline = 'middle';
        ctx.fillText('♭', x - 18, noteY);
        ctx.restore();
    }
}

// 绘制加线
function drawLedgerLines(ctx, x, noteY, position, staffTopY, lineSpacing) {
    ctx.strokeStyle = '#555';
    ctx.lineWidth = 1;

    // 上方加线（position > 8：谱表上方，音更高，屏幕Y更小）
    // 例如 position=10 (A5) 需要 上加一线
    if (position > 8) {
        for (let p = 10; p <= position; p += 2) {
            const ly = staffTopY + (8 - p) * (lineSpacing / 2);
            ctx.beginPath();
            ctx.moveTo(x - 14, ly);
            ctx.lineTo(x + 14, ly);
            ctx.stroke();
        }
    }
    // 下方加线（position < 0：谱表下方，音更低，屏幕Y更大）
    // 例如 position=-2 (C4) 需要 下加一线
    if (position < 0) {
        for (let p = -2; p >= position; p -= 2) {
            const ly = staffTopY + (8 - p) * (lineSpacing / 2);
            ctx.beginPath();
            ctx.moveTo(x - 14, ly);
            ctx.lineTo(x + 14, ly);
            ctx.stroke();
        }
    }
}

// ==================== 连音横梁与小节线 ====================

// 计算连音组：将同一拍内的八分/十六分/三连音音符分组（支持混合时值：切分、附点、三连音等）
function calculateBeamGroups(notes, timeSignature) {
    let beatUnit = 1.0; // 默认每拍 = 1个四分音符
    if (timeSignature) {
        const beatType = parseInt(timeSignature.split('/')[1]);
        if (beatType === 8) beatUnit = 1.5; // 拍子单位为附点四分（如6/8）
    }

    // 预计算每个音符的拍位和时值
    let cumulativeBeats = 0;
    const noteBeatInfo = notes.map(note => {
        const dur = note.duration.replace('.', '');
        const isBeamable = dur === '8' || dur === '16' || dur === 'triplet';
        const noteBeats = getNoteBeatsForDuration(note.duration, note.dots);
        const beatNum = Math.floor(cumulativeBeats / beatUnit + 0.001);
        cumulativeBeats += noteBeats;
        return { isBeamable, beatNum, dur };
    });

    const groups = [];
    let currentGroup = [];

    for (let i = 0; i < noteBeatInfo.length; i++) {
        const info = noteBeatInfo[i];
        if (info.isBeamable) {
            if (currentGroup.length === 0) {
                currentGroup.push(i);
            } else {
                const prev = noteBeatInfo[currentGroup[currentGroup.length - 1]];
                // 同一拍内的可连音音符都连音（不再要求时值相同）
                if (info.beatNum === prev.beatNum) {
                    currentGroup.push(i);
                } else {
                    if (currentGroup.length >= 2) groups.push([...currentGroup]);
                    currentGroup = [i];
                }
            }
        } else {
            if (currentGroup.length >= 2) groups.push([...currentGroup]);
            currentGroup = [];
        }
    }
    if (currentGroup.length >= 2) groups.push([...currentGroup]);
    return groups;
}

// 绘制连音横梁
// 规则：
// - 主横梁：水平（最高音在中间）或斜向（最高音在两侧）
// - 第二横梁：与主横梁平行
// - 连续16分音符的第二横梁贯穿不断开；单个16分音符的第二横梁为短横
// - 横梁边缘对齐符干末端，无缝紧贴
function drawBeams(ctx, notes, beamGroups, startX, noteSpacing, staffTopY, lineSpacing) {
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 6;
    ctx.lineCap = 'butt';
    const beamHalfW = ctx.lineWidth / 2;

    beamGroups.forEach(group => {
        const avgPos = group.reduce((s, idx) => s + noteToStaffPosition(notes[idx].pitch), 0) / group.length;
        const stemUp = avgPos <= 4;
        const beamOffset = stemUp ? -3.5 * lineSpacing : 3.5 * lineSpacing;
        const secondBeamGap = stemUp ? 10 : -10;

        // 获取每个音符的符干顶部坐标
        const stemTops = group.map(idx => {
            const note = notes[idx];
            const durKey = note.duration.replace('.', '');
            const durInfo = DURATION_INFO[durKey] || DURATION_INFO['q'];
            const pos = noteToStaffPosition(note.pitch);
            const noteY = staffTopY + (8 - pos) * (lineSpacing / 2);
            return {
                x: startX + idx * noteSpacing + (stemUp ? durInfo.headW : -durInfo.headW),
                y: noteY + beamOffset,
                level: durKey === '16' ? 2 : (durKey === '8' || durKey === 'triplet' ? 1 : 0)
            };
        });

        // 找组内极值音符索引（最高/最低音）
        const extremeIdx = stemUp
            ? stemTops.reduce((best, p, i) => p.y < stemTops[best].y ? i : best, 0)
            : stemTops.reduce((best, p, i) => p.y > stemTops[best].y ? i : best, 0);

        // 判断主横梁是否斜向：极值音符在组的两端
        const isSlanted = extremeIdx === 0 || extremeIdx === stemTops.length - 1;

        // 计算每个音符的beamY（符干末端Y）
        // 水平：所有音符共用极值Y；斜向：按X线性插值
        let beamYPerNote;
        if (!isSlanted) {
            const flatBeamY = stemTops[extremeIdx].y;
            beamYPerNote = stemTops.map(() => flatBeamY);
        } else {
            const startNote = stemTops[extremeIdx];
            const endNote = stemTops[extremeIdx === 0 ? stemTops.length - 1 : 0];
            beamYPerNote = stemTops.map(p => {
                const t = (p.x - startNote.x) / (endNote.x - startNote.x);
                return startNote.y + (endNote.y - startNote.y) * t;
            });
        }

        // 主横梁绘制路径
        const first = stemTops[0];
        const last = stemTops[stemTops.length - 1];

        if (!isSlanted) {
            // 水平横梁
            const beamY = beamYPerNote[0];
            const mainStrokeY = stemUp ? beamY + beamHalfW : beamY - beamHalfW;
            ctx.beginPath();
            ctx.moveTo(first.x, mainStrokeY);
            ctx.lineTo(last.x, mainStrokeY);
            ctx.stroke();
        } else {
            // 斜向横梁：从极值音符符干顶端连到对端音符符干顶端
            const startNote = stemTops[extremeIdx];
            const endNote = stemTops[extremeIdx === 0 ? stemTops.length - 1 : 0];
            const startStrokeY = stemUp ? startNote.y + beamHalfW : startNote.y - beamHalfW;
            const endStrokeY = stemUp ? endNote.y + beamHalfW : endNote.y - beamHalfW;
            ctx.beginPath();
            ctx.moveTo(startNote.x, startStrokeY);
            ctx.lineTo(endNote.x, endStrokeY);
            ctx.stroke();
        }

        // 计算每个音符的beamLevel
        const levels = stemTops.map(p => p.level);

        // 第二横梁（level 2）：与主横梁平行
        // 找出连续level>=2子分组，每组绘制一条连续横梁
        const subGroups = [];
        let subStart = -1;
        for (let i = 0; i < stemTops.length; i++) {
            if (levels[i] >= 2) {
                if (subStart === -1) subStart = i;
            } else {
                if (subStart !== -1) {
                    subGroups.push({ start: subStart, end: i - 1 });
                    subStart = -1;
                }
            }
        }
        if (subStart !== -1) {
            subGroups.push({ start: subStart, end: stemTops.length - 1 });
        }

        subGroups.forEach(sub => {
            if (sub.start === sub.end) {
                // 单个16分音符：绘制短横梁
                const cur = stemTops[sub.start];
                const leftX = sub.start > 0 ? (stemTops[sub.start - 1].x + cur.x) / 2 : cur.x;
                const rightX = sub.start < stemTops.length - 1 ? (cur.x + stemTops[sub.start + 1].x) / 2 : cur.x;

                // 在该X位置处的主横梁Y + 偏移
                const midX = (leftX + rightX) / 2;
                const subBeamY = getBeamYAtX(midX, beamYPerNote, stemTops);
                const secondStrokeY = stemUp ? subBeamY + secondBeamGap + beamHalfW
                    : subBeamY + secondBeamGap - beamHalfW;
                ctx.beginPath();
                ctx.moveTo(leftX, secondStrokeY);
                ctx.lineTo(rightX, secondStrokeY);
                ctx.stroke();
            } else {
                // 多个连续16分音符：绘制贯穿的横梁
                const subFirst = stemTops[sub.start];
                const subLast = stemTops[sub.end];

                // 在首尾X处分别计算主横梁Y + secondBeamGap
                const firstBeamY = getBeamYAtX(subFirst.x, beamYPerNote, stemTops) + secondBeamGap;
                const lastBeamY = getBeamYAtX(subLast.x, beamYPerNote, stemTops) + secondBeamGap;
                const firstStrokeY = stemUp ? firstBeamY + beamHalfW : firstBeamY - beamHalfW;
                const lastStrokeY = stemUp ? lastBeamY + beamHalfW : lastBeamY - beamHalfW;
                ctx.beginPath();
                ctx.moveTo(subFirst.x, firstStrokeY);
                ctx.lineTo(subLast.x, lastStrokeY);
                ctx.stroke();
            }
        });

        // 三连音数字
        const hasTriplet = group.some(idx => notes[idx].duration.replace('.', '') === 'triplet');
        if (hasTriplet) {
            const midIdx = group[Math.floor(group.length / 2)];
            const mid = stemTops[group.indexOf(midIdx)] || stemTops[0];
            const midBeamY = getBeamYAtX(mid.x, beamYPerNote, stemTops);
            const numY = stemUp ? midBeamY - 12 : midBeamY + 18;
            ctx.save();
            ctx.font = 'bold 14px serif';
            ctx.fillStyle = '#222';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('3', mid.x, numY);
            ctx.restore();
        }
    });
}

// 辅助函数：根据X位置获取横梁Y坐标（线性插值）
function getBeamYAtX(x, beamYPerNote, stemTops) {
    if (stemTops.length === 1) return beamYPerNote[0];
    // 找到x所在的区间
    for (let i = 0; i < stemTops.length - 1; i++) {
        if (x >= stemTops[i].x && x <= stemTops[i + 1].x) {
            const t = (x - stemTops[i].x) / (stemTops[i + 1].x - stemTops[i].x);
            return beamYPerNote[i] + (beamYPerNote[i + 1] - beamYPerNote[i]) * t;
        }
    }
    // 超出范围，返回最近的
    if (x < stemTops[0].x) return beamYPerNote[0];
    return beamYPerNote[beamYPerNote.length - 1];
}

// 绘制小节线
function drawBarLines(ctx, notes, startX, noteSpacing, staffTopY, lineSpacing, timeSignature) {
    if (!timeSignature) return;
    const [beats, beatType] = timeSignature.split('/').map(Number);
    // 每小节的拍数（以四分音符为1拍）
    const measureBeats = beatType === 8 ? beats * 0.5 : beats;

    let cumulativeBeats = 0;
    for (let i = 0; i < notes.length - 1; i++) {
        const noteBeats = getNoteBeatsForDuration(notes[i].duration, notes[i].dots);
        cumulativeBeats += noteBeats;

        const remainder = cumulativeBeats % measureBeats;
        if (remainder < 0.01 || remainder > measureBeats - 0.01) {
            const barX = startX + (i + 0.5) * noteSpacing;
            ctx.strokeStyle = '#777';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(barX, staffTopY);
            ctx.lineTo(barX, staffTopY + 4 * lineSpacing);
            ctx.stroke();
        }
    }
}

// 渲染正确答案（Canvas版，当OSMD不可用时使用）
function renderMelodyAnswerCanvas(melody, container) {
    if (!container) return;
    container.innerHTML = '';

    const canvas = document.createElement('canvas');
    canvas.style.display = 'block';
    canvas.style.background = '#fffef7';
    canvas.style.borderRadius = '6px';
    canvas.style.minHeight = '120px';
    container.appendChild(canvas);

    const notes = melody.notes;
    const dpr = window.devicePixelRatio || 1;
    const containerWidth = container.clientWidth - 20 || 760;

    // 单行横向滚动布局
    const leftMargin = 150;
    const rightMargin = 40;
    const noteSpacing = 50;
    const staffTopY = 50;
    const lineSpacing = 12;
    const paddingTop = 20;
    const paddingBottom = 20;
    const cssHeight = paddingTop + staffTopY + 4 * lineSpacing + 60 + paddingBottom;

    const notesWidth = notes.length > 0 ? notes.length * noteSpacing : 0;
    const cssWidth = Math.max(containerWidth, leftMargin + notesWidth + rightMargin);

    canvas.width = cssWidth * dpr;
    canvas.height = cssHeight * dpr;
    canvas.style.width = cssWidth + 'px';
    canvas.style.height = cssHeight + 'px';

    const ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, cssWidth, cssHeight);

    ctx.fillStyle = '#fffef7';
    ctx.fillRect(0, 0, cssWidth, cssHeight);

    const actualStaffTopY = paddingTop + staffTopY;
    drawStaffLines(ctx, 60, actualStaffTopY, cssWidth - 80, lineSpacing);
    drawClef(ctx, 60, actualStaffTopY, actualStaffTopY, 'treble', lineSpacing);

    if (melody.timeSignature) {
        drawTimeSignature(ctx, melody.timeSignature, 110, actualStaffTopY, lineSpacing);
    }
    if (melody.key) {
        drawKeySignature(ctx, melody.key, 140, actualStaffTopY);
    }

    const startX = leftMargin;

    // 计算连音组及符干方向
    const beamGroups = calculateBeamGroups(notes, melody.timeSignature);
    const beamedNoteSet = new Set();
    const beamGroupDirs = {};
    const beamYMap = {};
    beamGroups.forEach(g => {
        g.forEach(idx => beamedNoteSet.add(idx));
        const avgPos = g.reduce((s, idx) => s + noteToStaffPosition(notes[idx].pitch), 0) / g.length;
        const dir = avgPos <= 4 ? 'up' : 'down';
        g.forEach(idx => beamGroupDirs[idx] = dir);

        // 计算每个音符的beamY（支持斜向横梁）
        const stemUp = dir === 'up';
        const beamOffset = stemUp ? -3.5 * lineSpacing : 3.5 * lineSpacing;
        const stemTops = g.map(idx => {
            const note = notes[idx];
            const durKey = note.duration.replace('.', '');
            const durInfo = DURATION_INFO[durKey] || DURATION_INFO['q'];
            const pos = noteToStaffPosition(note.pitch);
            const noteY = actualStaffTopY + (8 - pos) * (lineSpacing / 2);
            return {
                x: startX + idx * noteSpacing + (stemUp ? durInfo.headW : -durInfo.headW),
                y: noteY + beamOffset
            };
        });

        const extremeIdx = stemUp
            ? stemTops.reduce((best, p, i) => p.y < stemTops[best].y ? i : best, 0)
            : stemTops.reduce((best, p, i) => p.y > stemTops[best].y ? i : best, 0);
        const isSlanted = extremeIdx === 0 || extremeIdx === stemTops.length - 1;

        if (!isSlanted) {
            const flatBeamY = stemTops[extremeIdx].y;
            g.forEach(idx => { beamYMap[idx] = flatBeamY; });
        } else {
            const startNote = stemTops[extremeIdx];
            const endNote = stemTops[extremeIdx === 0 ? stemTops.length - 1 : 0];
            g.forEach((idx, i) => {
                const t = (stemTops[i].x - startNote.x) / (endNote.x - startNote.x);
                beamYMap[idx] = startNote.y + (endNote.y - startNote.y) * t;
            });
        }
    });

    // 绘制音符
    notes.forEach((note, noteIdx) => {
        const noteX = startX + noteIdx * noteSpacing;
        drawMelodyNote(ctx, noteX, note, actualStaffTopY, lineSpacing, beamedNoteSet.has(noteIdx), beamGroupDirs[noteIdx] || null, beamYMap[noteIdx] || null);
    });

    // 绘制连音横梁
    drawBeams(ctx, notes, beamGroups, startX, noteSpacing, actualStaffTopY, lineSpacing);

    // 绘制小节线
    drawBarLines(ctx, notes, startX, noteSpacing, actualStaffTopY, lineSpacing, melody.timeSignature);
}

// 添加音符
// 设置旋律休止开关
function setMelodyRestMode(on) {
    melodyAppState.restModeOn = on;
    const btn = document.getElementById('rest-toggle-btn-melody');
    if (btn) btn.classList.toggle('active', on);
}

// 点击「休止」按钮切换开关
function toggleMelodyRestMode() {
    setMelodyRestMode(!melodyAppState.restModeOn);
    updateMelodyStatus(melodyAppState.restModeOn ? '休止模式已开启：点「添加音符」输入休止符' : '休止模式已关闭：点「添加音符」输入音符');
}

// 在定位拍写入/替换音符：后面的音只位移，不清空
function writeMelodyNoteAtCursor(note) {
    const notes = melodyAppState.inputNotes || [];
    const total = notes.reduce((s, n) => s + getNoteBeatsForDuration(n.duration, n.dots || (String(n.duration).includes('.') ? 1 : 0)), 0);
    let cursor = melodyAppState.editBeat;
    if (cursor == null || !isFinite(cursor)) cursor = total;
    cursor = Math.max(0, Math.min(total, cursor));
    let idx = -1;
    let start = 0;
    for (let i = 0; i < notes.length; i++) {
        const end = start + getNoteBeatsForDuration(notes[i].duration, notes[i].dots || (String(notes[i].duration).includes('.') ? 1 : 0));
        if (cursor < end - 0.001) { idx = i; break; }
        start = end;
    }
    if (idx >= 0) notes.splice(idx, 1, note);
    else notes.push(note);
    const afterIdx = idx >= 0 ? idx : notes.length - 1;
    let after = 0;
    for (let i = 0; i <= afterIdx && i < notes.length; i++) {
        after += getNoteBeatsForDuration(notes[i].duration, notes[i].dots || (String(notes[i].duration).includes('.') ? 1 : 0));
    }
    melodyAppState.editBeat = Math.round(after * 1000) / 1000;
}

function addMelodyNote() {
    const isRest = melodyAppState.restModeOn;
    if (!isRest && !melodyAppState.currentPitch) {
        updateMelodyStatus('请先在钢琴键盘上选择音高');
        return;
    }
    const note = {
        pitch: isRest ? 'rest' : melodyAppState.currentPitch,
        duration: melodyAppState.currentDuration,
        dots: melodyAppState.currentDots,
        rest: isRest
    };
    writeMelodyNoteAtCursor(note);
    // 输入休止符后自动关闭休止开关，避免连续误输
    if (isRest) setMelodyRestMode(false);
    renderMelodyInput();
    const label = isRest ? '休止符' : (MELODY_DURATION_DESC[note.duration] || note.duration);
    updateMelodyStatus(`已添加${label}，共${melodyAppState.inputNotes.length}个音符`);
}

/* ---------------- 旋律快速记写条（音名 + 升降号 + 八度 + 2/4/8/16 时值） ---------------- */
const QE_DUR_MAP = { 2: 'h', 1: 'q', 0.5: '8', 0.25: '16' };

function qeClampOctave(v) {
    return Math.max(3, Math.min(5, Math.round(Number(v) || 4)));
}

function qePitchName(letter, acc, octave) {
    const a = Number(acc) || 0;
    return letter + (a > 0 ? '#' : a < 0 ? 'b' : '') + qeClampOctave(octave);
}

function melodyQuickBaseBeats() {
    // 基础时值（不含附点）；三连音单列
    return getNoteBeatsForDuration((melodyAppState.currentDuration || 'q').replace('.', ''), 0);
}

function melodyQuickBeats() {
    return getNoteBeatsForDuration(melodyAppState.currentDuration, melodyAppState.currentDots || 0);
}

function syncMelodyDurationButtons(duration, dots) {
    const wantDur = dots ? (duration + '.') : duration;
    document.querySelectorAll('#melody-page .melody-duration-btn').forEach(b => {
        const bd = parseFloat(b.dataset.dots || '0') || 0;
        b.classList.toggle('active', b.dataset.duration === wantDur && bd === dots);
    });
}

function updateMelodyQuickBar() {
    const octEl = document.getElementById('melody-qe-octave');
    if (octEl) octEl.textContent = String(melodyAppState.quickOctave || 4);
    document.querySelectorAll('#melody-quick-entry .qe-acc').forEach(b => {
        b.classList.toggle('active', Number(b.dataset.qeAcc) === (melodyAppState.quickAcc || 0));
    });
    const baseBeats = melodyQuickBaseBeats();
    document.querySelectorAll('#melody-quick-entry .qe-dur').forEach(b => {
        b.classList.toggle('active', Math.abs(Number(b.dataset.qeDur) - baseBeats) < 0.001);
    });
    const dotBtn = document.querySelector('#melody-quick-entry .qe-dot');
    if (dotBtn) dotBtn.classList.toggle('active', !!(melodyAppState.currentDots) && melodyAppState.currentDuration !== 'triplet');
    const tripletBtn = document.querySelector('#melody-quick-entry .qe-triplet');
    if (tripletBtn) tripletBtn.classList.toggle('active', melodyAppState.currentDuration === 'triplet');
    const restBtn = document.querySelector('#melody-quick-entry .qe-rest');
    if (restBtn) restBtn.classList.toggle('active', !!melodyAppState.restModeOn);
}

// 点音名：按当前 八度 + 升降号 + 时值 直接加音（手机端不用找琴键）
function melodyQuickNote(letter) {
    if (melodyAppState.restModeOn) {
        addMelodyNote(); // 休止模式：按当前时值/附点写休止符
        updateMelodyQuickBar();
        return;
    }
    const pitch = qePitchName(letter, melodyAppState.quickAcc || 0, melodyAppState.quickOctave || 4);
    melodyAppState.currentPitch = pitch;
    addMelodyNote();
    melodyAppState.quickAcc = 0; // 升降号只作用于下一次输入
    updateMelodyQuickBar();
}

function melodyQuickAcc(acc) {
    melodyAppState.quickAcc = (melodyAppState.quickAcc === acc) ? 0 : acc;
    updateMelodyQuickBar();
}

function melodyQuickOctave(delta) {
    melodyAppState.quickOctave = qeClampOctave((melodyAppState.quickOctave || 4) + delta);
    updateMelodyQuickBar();
}

function melodyQuickDur(beats) {
    melodyAppState.currentDuration = QE_DUR_MAP[beats] || 'q';
    syncMelodyDurationButtons(melodyAppState.currentDuration, melodyAppState.currentDots || 0);
    if (melodyAppState.restModeOn) {
        addMelodyNote(); // 休止模式：按时值插入休止符
    }
    updateMelodyQuickBar();
    updateMelodyStatus('当前时值：' + (MELODY_DURATION_DESC[melodyAppState.currentDuration] || melodyAppState.currentDuration));
}

function melodyQuickDot() {
    if (melodyAppState.currentDuration === 'triplet') melodyAppState.currentDuration = 'q';
    melodyAppState.currentDots = (melodyAppState.currentDots ? 0 : 1);
    syncMelodyDurationButtons(melodyAppState.currentDuration, melodyAppState.currentDots);
    updateMelodyQuickBar();
}

function melodyQuickTriplet() {
    if (melodyAppState.currentDuration === 'triplet') {
        melodyAppState.currentDuration = 'q';
    } else {
        melodyAppState.currentDuration = 'triplet';
    }
    melodyAppState.currentDots = 0;
    syncMelodyDurationButtons(melodyAppState.currentDuration, 0);
    updateMelodyQuickBar();
}

function melodyQuickRest() {
    setMelodyRestMode(!melodyAppState.restModeOn);
    updateMelodyQuickBar();
}


/* 电脑键盘：A S D F G H J = C D E F G A B；1/2/3/4 = 2/4/8/16；← → 换八度；Backspace 删除 */
function qeIsTypingTarget(el) {
    if (!el) return false;
    const tag = String(el.tagName || '').toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || !!el.isContentEditable;
}

function qeActiveContext() {
    const examBar = document.getElementById('exam-quick-entry');
    if (examBar && examBar.offsetParent !== null) {
        return {
            add: examQuickNote, acc: examQuickAcc, octave: examQuickOctave,
            dur: examQuickDur, undo: examQuickUndo,
            dot: examQuickDot, triplet: examQuickTriplet
        };
    }
    const melodyBar = document.getElementById('melody-quick-entry');
    const melodyPage = document.getElementById('melody-page');
    if (melodyBar && melodyBar.offsetParent !== null && melodyPage && melodyPage.classList.contains('active')) {
        return {
            add: melodyQuickNote, acc: melodyQuickAcc, octave: melodyQuickOctave,
            dur: melodyQuickDur, undo: deleteLastMelodyNote,
            dot: melodyQuickDot, triplet: melodyQuickTriplet, rest: melodyQuickRest
        };
    }
    return null;
}

const QE_KEY_MAP = { a: 'C', s: 'D', d: 'E', f: 'F', g: 'G', h: 'A', j: 'B' };
const QE_CODE_MAP = { KeyA: 'C', KeyS: 'D', KeyD: 'E', KeyF: 'F', KeyG: 'G', KeyH: 'A', KeyJ: 'B' };
const QE_KEY_DUR = { 1: 2, 2: 1, 3: 0.5, 4: 0.25 };
const QE_CODE_DUR = { Digit1: 2, Digit2: 1, Digit3: 0.5, Digit4: 0.25 };

document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (qeIsTypingTarget(e.target)) return;
    const ctx = qeActiveContext();
    if (!ctx) return;
    const key = String(e.key || '');
    const code = String(e.code || '');
    const lower = key.toLowerCase();
    // 变音记号：#（Shift+3）升号，B 降号
    if (key === '#' || (code === 'Digit3' && e.shiftKey)) { e.preventDefault(); if (ctx.acc) ctx.acc(1); return; }
    if (code === 'KeyB' || (!e.shiftKey && lower === 'b')) { e.preventDefault(); if (ctx.acc) ctx.acc(-1); return; }
    // 附点 / 三连音 / 休止
    if (key === '.' || code === 'Period') { e.preventDefault(); if (ctx.dot) ctx.dot(); return; }
    if (code === 'KeyT' || lower === 't') { e.preventDefault(); if (ctx.triplet) ctx.triplet(); return; }
    if (code === 'KeyR' || lower === 'r') { e.preventDefault(); if (ctx.rest) ctx.rest(); return; }
    // 优先用 e.code，避免中文输入法把字母键转成 Process
    const noteLetter = QE_CODE_MAP[code] || QE_KEY_MAP[lower];
    if (noteLetter) { e.preventDefault(); ctx.add(noteLetter); return; }
    let durBeats;
    if (Object.prototype.hasOwnProperty.call(QE_CODE_DUR, code)) durBeats = QE_CODE_DUR[code];
    else if (Object.prototype.hasOwnProperty.call(QE_KEY_DUR, key)) durBeats = QE_KEY_DUR[key];
    if (durBeats !== undefined) { e.preventDefault(); ctx.dur(durBeats); return; }
    if (key === 'ArrowLeft' || code === 'ArrowLeft') { e.preventDefault(); ctx.octave(-1); return; }
    if (key === 'ArrowRight' || code === 'ArrowRight') { e.preventDefault(); ctx.octave(1); return; }
    if (key === 'Backspace' || code === 'Backspace') { e.preventDefault(); ctx.undo(); return; }
});


// 删除末音
function deleteLastMelodyNote() {
    if (melodyAppState.inputNotes.length === 0) {
        updateMelodyStatus('没有可删除的音符');
        return;
    }
    melodyAppState.inputNotes.pop();
    melodyAppState.editBeat = melodyAppState.inputNotes.reduce((s, n) => s + getNoteBeatsForDuration(n.duration, n.dots || (String(n.duration).includes('.') ? 1 : 0)), 0);
    renderMelodyInput();
    updateMelodyStatus(`已删除末音，剩余${melodyAppState.inputNotes.length}个音符`);
}

// 清空音符
function clearMelodyNotes() {
    melodyAppState.inputNotes = [];
    melodyAppState.editBeat = null;
    renderMelodyInput();
    updateMelodyStatus('已清空所有音符');
}

// 上传 MusicXML 文件添加曲目（Sibelius 等制谱软件导出）
function handleMelodyFileUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const xmlText = e.target.result;
            const melody = parseMusicXML(xmlText, file.name);
            if (!melody || !melody.notes || melody.notes.length === 0) {
                updateMelodyStatus('MusicXML 解析失败，请检查文件格式');
                return;
            }
            melody.filePath = 'upload_' + file.name;
            melody.title = file.name.replace(/\.[^.]+$/, '');
            melodyAppState.loadedMelodies.push(melody);
            // 添加到曲目下拉并选中
            const selector = document.getElementById('melody-selector');
            if (selector) {
                const opt = document.createElement('option');
                opt.value = 'file_' + melody.filePath;
                opt.textContent = melody.title;
                selector.appendChild(opt);
                selector.value = opt.value;
            }
            // 更新已加载信息
            const fileInfo = document.getElementById('melody-file-info');
            const fileInfoText = document.getElementById('melody-file-info-text');
            if (fileInfo && fileInfoText) {
                fileInfo.style.display = 'block';
                fileInfoText.textContent = `${melodyAppState.loadedMelodies.length}首曲目`;
            }
            updateMelodyStatus(`已添加曲目：${melody.title}（${melody.timeSignature}，${melody.notes.length}个音符）`);
        } catch (err) {
            console.error('上传曲目解析失败:', err);
            updateMelodyStatus('上传曲目解析失败，请检查文件');
        }
    };
    reader.readAsText(file);
}

// 预置曲目文件列表（放在melodies/文件夹下，同时嵌入XML数据作为file://协议的兜底）
const PRESET_MELODY_FILES = [
    {
        file: 'melodies/c_major_etude.xml', title: 'C大调练习曲', key: 'C', keyName: 'C大调',
        xmlContent: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">
<score-partwise version="3.1">
  <part-list><score-part id="P1"><part-name>C大调练习曲</part-name></score-part></part-list>
  <part id="P1">
    <measure number="1"><attributes><divisions>4</divisions><key><fifths>0</fifths></key><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>
      <note><pitch><step>C</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>E</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>G</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>E</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="2"><note><pitch><step>F</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>A</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>C</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>A</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="3"><note><pitch><step>G</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>B</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>D</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>B</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="4"><note><pitch><step>C</step><octave>5</octave></pitch><duration>8</duration><type>half</type></note>
      <note><pitch><step>G</step><octave>4</octave></pitch><duration>8</duration><type>half</type></note></measure>
    <measure number="5"><note><pitch><step>E</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>G</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>C</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>G</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="6"><note><pitch><step>F</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>D</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>B</step><octave>3</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>D</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="7"><note><pitch><step>C</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>E</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>G</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>E</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="8"><note><pitch><step>C</step><octave>4</octave></pitch><duration>16</duration><type>whole</type></note>
      <barline location="right"><bar-style>light-heavy</bar-style></barline></measure>
  </part>
</score-partwise>`
    },
    {
        file: 'melodies/g_major_folk.xml', title: 'G大调民谣', key: 'G', keyName: 'G大调',
        xmlContent: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">
<score-partwise version="3.1">
  <part-list><score-part id="P1"><part-name>G大调民谣</part-name></score-part></part-list>
  <part id="P1">
    <measure number="1"><attributes><divisions>4</divisions><key><fifths>1</fifths></key><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>
      <note><pitch><step>G</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>B</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>D</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>B</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="2"><note><pitch><step>A</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>C</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>E</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>C</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="3"><note><pitch><step>D</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>B</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>G</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>B</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="4"><note><pitch><step>A</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>F</step><alter>1</alter><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>G</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>G</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="5"><note><pitch><step>B</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>D</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>G</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>D</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="6"><note><pitch><step>C</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>A</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>F</step><alter>1</alter><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>A</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="7"><note><pitch><step>G</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>B</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>D</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>B</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="8"><note><pitch><step>G</step><octave>4</octave></pitch><duration>16</duration><type>whole</type></note>
      <barline location="right"><bar-style>light-heavy</bar-style></barline></measure>
  </part>
</score-partwise>`
    },
    {
        file: 'melodies/a_minor_melody.xml', title: 'a小调旋律', key: 'a', keyName: 'a小调',
        xmlContent: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">
<score-partwise version="3.1">
  <part-list><score-part id="P1"><part-name>a小调旋律</part-name></score-part></part-list>
  <part id="P1">
    <measure number="1"><attributes><divisions>4</divisions><key><fifths>0</fifths></key><time><beats>3</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>
      <note><pitch><step>A</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>C</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>E</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="2"><note><pitch><step>D</step><octave>5</octave></pitch><duration>8</duration><type>half</type></note>
      <note><pitch><step>B</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="3"><note><pitch><step>C</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>E</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>A</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="4"><note><pitch><step>G</step><octave>5</octave></pitch><duration>8</duration><type>half</type></note>
      <note><pitch><step>F</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="5"><note><pitch><step>E</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>D</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>C</step><octave>5</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="6"><note><pitch><step>B</step><octave>4</octave></pitch><duration>8</duration><type>half</type></note>
      <note><pitch><step>A</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="7"><note><pitch><step>G</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>A</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>B</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="8"><note><pitch><step>A</step><octave>4</octave></pitch><duration>8</duration><type>half</type></note>
      <note><pitch><step>G</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="9"><note><pitch><step>A</step><octave>4</octave></pitch><duration>8</duration><type>half</type></note>
      <note><pitch><step>E</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="10"><note><pitch><step>A</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <barline location="right"><bar-style>light-heavy</bar-style></barline></measure>
  </part>
</score-partwise>`
    },
    {
        file: 'melodies/test01.musicxml', title: 'test01', key: 'C', keyName: 'C大调',
        xmlContent: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">
<score-partwise version="3.1">
  <part-list><score-part id="P1"><part-name>test01</part-name></score-part></part-list>
  <part id="P1">
    <measure number="1"><attributes><divisions>4</divisions><key><fifths>0</fifths></key><time><beats>2</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>
      <note><pitch><step>C</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>C</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="2"><note><pitch><step>G</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>G</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="3"><note><pitch><step>A</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>A</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="4"><note><pitch><step>G</step><octave>4</octave></pitch><duration>8</duration><type>half</type></note></measure>
    <measure number="5"><note><pitch><step>F</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>F</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="6"><note><pitch><step>E</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>E</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="7"><note><pitch><step>D</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>G</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="8"><note><pitch><step>F</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>D</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="9"><note><pitch><step>E</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note>
      <note><pitch><step>D</step><octave>4</octave></pitch><duration>4</duration><type>quarter</type></note></measure>
    <measure number="10"><note><pitch><step>C</step><octave>4</octave></pitch><duration>8</duration><type>half</type></note>
      <barline location="right"><bar-style>light-heavy</bar-style></barline></measure>
  </part>
</score-partwise>`
    }
];

// 从melodies/文件夹加载预置曲目（尝试fetch，失败则用嵌入数据兜底）
// 曲目显示名称使用文件名（去扩展名），与文件夹内文件名保持一致
async function loadPresetMelodies() {
    melodyAppState.loadedMelodies = [];
    const selector = document.getElementById('melody-selector');
    if (!selector) return;

    selector.innerHTML = '';

    // 先添加内置样例（MELODY_SAMPLES，9 首）
    MELODY_SAMPLES.forEach((sample, idx) => {
        const opt = document.createElement('option');
        opt.value = 'sample_' + idx;
        opt.textContent = sample.title;
        selector.appendChild(opt);
    });

    for (const preset of PRESET_MELODY_FILES) {
        let xmlText = null;
        try {
            const response = await fetch(preset.file + '?t=' + Date.now());
            if (response.ok) xmlText = await response.text();
        } catch (e) {
            // fetch失败（如file://协议），使用嵌入数据
        }
        // 兜底：使用嵌入的xmlContent
        if (!xmlText && preset.xmlContent) {
            xmlText = preset.xmlContent;
        }
        if (xmlText) {
            const melody = parseMusicXML(xmlText, preset.file);
            if (melody && melody.notes.length > 0) {
                melody.filePath = preset.file;
                melody.key = preset.key;
                melody.keyName = preset.keyName;
                melodyAppState.loadedMelodies.push(melody);
                const opt = document.createElement('option');
                opt.value = 'file_' + melody.filePath;
                // 从文件路径提取文件名（去扩展名）作为显示名
                const fileName = preset.file.split('/').pop().replace(/\.[^.]+$/, '');
                opt.textContent = fileName;
                selector.appendChild(opt);
            }
        }
    }

    // 更新信息显示
    if (melodyAppState.loadedMelodies.length > 0) {
        const fileInfo = document.getElementById('melody-file-info');
        const fileInfoText = document.getElementById('melody-file-info-text');
        if (fileInfo && fileInfoText) {
            fileInfo.style.display = 'block';
            fileInfoText.textContent = `${melodyAppState.loadedMelodies.length}首预置曲目`;
        }
    }
}

// 获取当前旋律
// 测试模式：从曲目库随机抽取；练习模式：按用户选择的曲目
// 系统编写旋律（参考综合考试旋律出题原则，增加偶然性）
function generateSystemMelody() {
    const gen = _genMelody(8, 1);  // 8 小节，1 级难度
    return {
        title: `${gen.keyName}（系统编写）`,
        key: gen.key,
        keyName: gen.keyName,
        timeSignature: gen.timeSignature,
        notes: gen.notes.map(n => ({ pitch: n.pitch, duration: n.duration, dots: n.dots }))
    };
}

// 随机获取旋律（从所有曲目随机抽取，避免连续重复）
function getRandomMelody() {
    // 系统编写模式：每次生成新旋律，增加偶然性
    if (melodyAppState.melodySource === 'generated') {
        return generateSystemMelody();
    }
    const pool = melodyAppState.loadedMelodies.length > 0
        ? melodyAppState.loadedMelodies
        : MELODY_SAMPLES;
    let candidates = pool;
    if (melodyAppState.currentMelody && pool.length > 1) {
        candidates = pool.filter(m => m !== melodyAppState.currentMelody);
    }
    return candidates[Math.floor(Math.random() * candidates.length)];
}

// 指定获取旋律（按曲目下拉选择）
function getSpecifiedMelody() {
    const selector = document.getElementById('melody-selector');
    const value = selector ? selector.value : '0';
    if (value.startsWith('file_')) {
        const filePath = value.substring(5);
        return melodyAppState.loadedMelodies.find(m => m.filePath === filePath) || MELODY_SAMPLES[0];
    }
    if (value.startsWith('sample_')) {
        const idx = parseInt(value.substring(7));
        return MELODY_SAMPLES[idx] || MELODY_SAMPLES[0];
    }
    const idx = parseInt(value);
    return MELODY_SAMPLES[idx] || MELODY_SAMPLES[0];
}

// 随机播放旋律
async function playRandomMelody() {
    if (melodyAppState.isPlaying) return;
    try {
        await Tone.start();
        melodyAppState.isPlaying = true;
        const melody = getRandomMelody();
        melodyAppState.currentMelody = melody;
        // 清空输入
        melodyAppState.inputNotes = [];
        melodyAppState.editBeat = null;
        melodyAppState.selectedKey = null;
        melodyAppState.selectedTimeSignature = null;
        const keySel = document.getElementById('key-selector-melody');
        const tsSel = document.getElementById('timesig-selector-melody');
        if (keySel) keySel.value = '';
        if (tsSel) tsSel.value = '';
        renderMelodyInput();
        // 隐藏答案区和评分详情
        const answerDisplay = document.getElementById('melody-answer-display');
        if (answerDisplay) answerDisplay.style.display = 'none';
        const analysisEl = document.getElementById('test-analysis-melody');
        if (analysisEl) analysisEl.style.display = 'none';

        await playMelodySequence(melody);
        updateMelodyStatus(`已随机播放: ${melody.title}，请逐音输入您的答案`);
    } catch (error) {
        console.error('播放旋律失败:', error);
        updateMelodyStatus('播放失败，请重试');
    } finally {
        melodyAppState.isPlaying = false;
    }
}

// 指定播放旋律（播放曲目下拉选择的曲目）
async function playSpecifiedMelody() {
    if (melodyAppState.isPlaying) return;
    try {
        await Tone.start();
        melodyAppState.isPlaying = true;
        const melody = getSpecifiedMelody();
        melodyAppState.currentMelody = melody;
        melodyAppState.inputNotes = [];
        melodyAppState.editBeat = null;
        melodyAppState.selectedKey = null;
        melodyAppState.selectedTimeSignature = null;
        const keySel = document.getElementById('key-selector-melody');
        const tsSel = document.getElementById('timesig-selector-melody');
        if (keySel) keySel.value = '';
        if (tsSel) tsSel.value = '';
        renderMelodyInput();
        const answerDisplay = document.getElementById('melody-answer-display');
        if (answerDisplay) answerDisplay.style.display = 'none';
        const analysisEl = document.getElementById('test-analysis-melody');
        if (analysisEl) analysisEl.style.display = 'none';
        await playMelodySequence(melody);
        updateMelodyStatus(`已播放指定曲目: ${melody.title}，请逐音输入您的答案`);
    } catch (error) {
        console.error('播放旋律失败:', error);
        updateMelodyStatus('播放失败，请重试');
    } finally {
        melodyAppState.isPlaying = false;
    }
}

// 播放旋律序列
async function playMelodySequence(melody) {
    const bpm = getModuleBpm('melody');
    const beatDuration = 60 / bpm;
    const beatsPerMeasure = parseInt((melody.timeSignature || '4/4').split('/')[0]) || 4;
    let currentBeat = 0; // 当前累计拍
    melodyAppState.stopRequested = false;
    for (const note of melody.notes) {
        if (melodyAppState.stopRequested) return;
        const noteBeats = getNoteBeats(note.duration, note.dots);
        const noteDuration = beatDuration * noteBeats;
        const volume = getRhythmAccentVolume(currentBeat, beatsPerMeasure, noteBeats);
        playNoteWithWebAudio(note.pitch, noteDuration, volume);
        currentBeat += noteBeats;
        await new Promise(resolve => setTimeout(resolve, noteDuration * 1000));
    }
    if (melodyAppState.stopRequested) return;
    await new Promise(resolve => setTimeout(resolve, 200));
}

// 重复播放
async function repeatMelody() {
    if (!melodyAppState.currentMelody) {
        updateMelodyStatus('请先点击"随机播放"生成题目');
        return;
    }
    if (melodyAppState.isPlaying) return;
    try {
        await Tone.start();
        melodyAppState.isPlaying = true;
        await playMelodySequence(melodyAppState.currentMelody);
        updateMelodyStatus('旋律已重复播放');
    } catch (e) {
        console.error('重复播放失败:', e);
    } finally {
        melodyAppState.isPlaying = false;
    }
}

// 提交旋律答案
function submitMelodyAnswer() {
    if (!melodyAppState.currentMelody) {
        updateMelodyStatus('请先点击"随机播放"听题');
        return;
    }
    const correctMelody = melodyAppState.currentMelody;
    const userKey = melodyAppState.selectedKey;
    const userTimeSig = melodyAppState.selectedTimeSignature;
    const userNotes = melodyAppState.inputNotes;

    if (!userKey) {
        updateMelodyStatus('请选择调');
        return;
    }
    if (!userTimeSig) {
        updateMelodyStatus('请选择拍号');
        return;
    }
    if (userNotes.length === 0) {
        updateMelodyStatus('请输入旋律音符');
        return;
    }

    // 评分
    const result = scoreMelody(userNotes, correctMelody, userKey, userTimeSig);

    // 记录学习数据
    const userLevelName = KEY_LEVEL_MAP[userKey] ? KEY_LEVEL_MAP[userKey].name : userKey;
    learningManager.recordResult('melody', {
        question: `${correctMelody.title} - ${correctMelody.keyName} ${correctMelody.timeSignature}`,
        correct: result.totalScore >= 15,
        userAnswer: `${userLevelName} ${userTimeSig} ${userNotes.map(n => n.pitch + n.duration).join(' ')}`,
        correctAnswer: `${correctMelody.keyName || correctMelody.key} ${correctMelody.timeSignature} ${correctMelody.notes.map(n => n.pitch + n.duration).join(' ')}`,
        mode: 'melody',
        difficulty: 1,
        learningMode: melodyAppState.currentMode || 'practice',
        score: result.totalScore
    });

    // 显示评分结果
    const analysisEl = document.getElementById('test-analysis-melody');
    if (analysisEl) {
        analysisEl.innerHTML = result.detailHtml;
        analysisEl.style.display = 'block';
    }

    // 渲染正确答案五线谱（在用户答案下方）
    showAnswerMelody();

    if (melodyAppState.currentMode === 'test') {
        melodyAppState.totalQuestions++;
        melodyAppState.score += result.totalScore;
        // 满分题数（20分为满分）
        if (result.totalScore >= 20) {
            melodyAppState.correct++;
        }
        // ≥70%题数（14分及以上，70% of 20 = 14）
        if (result.totalScore >= 14) {
            melodyAppState.wrong++;
        } else {
            melodyAppState.errorQuestions.push({
                correct: correctMelody,
                user: { key: userKey, timeSig: userTimeSig, notes: [...userNotes] },
                score: result.totalScore
            });
        }
        // 每题正确率 = 得分 / 20 * 100
        const questionAccuracy = (result.totalScore / 20 * 100).toFixed(1);
        melodyAppState.testAnalysis.push({
            title: correctMelody.title,
            score: result.totalScore,
            accuracy: parseFloat(questionAccuracy),
            keyCorrect: result.keyCorrect,
            timeSigCorrect: result.timeSigCorrect,
            melodyScore: result.melodyScore
        });
        updateMelodyStats();

        if (melodyAppState.totalQuestions >= 5) {
            updateMelodyStatus(`本题得分: ${result.totalScore}/20（正确率${questionAccuracy}%），测试完成！`);
            setTimeout(() => endMelodyTestMode(), 3000);
        } else {
            updateMelodyStatus(`本题得分: ${result.totalScore}/20（正确率${questionAccuracy}%），即将播放下一题...`);
            setTimeout(() => playRandomMelody(), 3000);
        }
    } else {
        updateMelodyStatus(`本题得分: ${result.totalScore}/20 (调性${result.keyScore}+拍号${result.timeSigScore}+旋律${result.melodyScore})`);
    }
}

// 旋律评分：调性1分 + 拍号1分 + 旋律18分（按小节平均）
function scoreMelody(userNotes, correctMelody, userKey, userTimeSig) {
    let keyScore = 0, timeSigScore = 0, melodyScore = 0;
    // 调性按级别判定：用户选择的级别包含正确曲目的调性即为正确
    const correctKeyLevel = KEY_TO_LEVEL[correctMelody.key] || '1';
    const keyCorrect = userKey === correctKeyLevel ||
        (userKey === '8') || // 8级随机调（综合）始终算正确
        (KEY_LEVEL_MAP[userKey] && KEY_LEVEL_MAP[userKey].keys.includes(correctMelody.key));
    const timeSigCorrect = userTimeSig === correctMelody.timeSignature;
    if (keyCorrect) keyScore = 1;
    if (timeSigCorrect) timeSigScore = 1;

    // 旋律评分：按小节平均
    const beatsPerMeasure = parseInt(correctMelody.timeSignature.split('/')[0]);
    // 将正确音符按小节分组
    const correctMeasures = groupNotesByMeasure(correctMelody.notes, beatsPerMeasure);
    const userMeasures = groupNotesByMeasure(userNotes, beatsPerMeasure);
    const measureCount = correctMeasures.length;
    const scorePerMeasure = measureCount > 0 ? 18 / measureCount : 0;
    let totalMelodyScore = 0;
    let measureDetails = [];

    for (let i = 0; i < measureCount; i++) {
        const correctMeasure = correctMeasures[i] || [];
        const userMeasure = userMeasures[i] || [];
        // 比较音高
        const correctPitches = correctMeasure.map(n => n.pitch);
        const userPitches = userMeasure.map(n => n.pitch);
        const pitchCorrect = arraysEqual(correctPitches, userPitches);
        // 比较节奏（时值序列）
        const correctRhythms = correctMeasure.map(n => n.duration + (n.dots ? '.' : ''));
        const userRhythms = userMeasure.map(n => n.duration + (n.dots ? '.' : ''));
        const rhythmCorrect = arraysEqual(correctRhythms, userRhythms);

        let measureScore = 0;
        if (pitchCorrect && rhythmCorrect) measureScore = scorePerMeasure;
        else if (pitchCorrect || rhythmCorrect) measureScore = scorePerMeasure / 2;
        else measureScore = 0;

        totalMelodyScore += measureScore;
        measureDetails.push({
            index: i + 1,
            pitchCorrect,
            rhythmCorrect,
            score: measureScore,
            correctPitches: correctPitches.join(' '),
            userPitches: userPitches.join(' ')
        });
    }
    melodyScore = Math.round(totalMelodyScore * 10) / 10;
    const totalScore = keyScore + timeSigScore + melodyScore;

    // 生成详情HTML
    const userLevelName = KEY_LEVEL_MAP[userKey] ? KEY_LEVEL_MAP[userKey].name : userKey;
    const correctLevelName = KEY_LEVEL_MAP[correctKeyLevel] ? KEY_LEVEL_MAP[correctKeyLevel].name : correctMelody.keyName || correctMelody.key;
    let detailHtml = '<div style="color:#333;font-size:14px;">';
    detailHtml += `<h4 style="color:#FFB74D;">评分详情 (总分: ${totalScore}/20)</h4>`;
    detailHtml += `<p>调: ${userLevelName} ${keyCorrect ? '✅' : '❌ (正确: ' + correctLevelName + ')'} → ${keyScore}分</p>`;
    detailHtml += `<p>拍号: ${userTimeSig} ${timeSigCorrect ? '✅' : '❌ (正确: ' + correctMelody.timeSignature + ')'} → ${timeSigScore}分</p>`;
    detailHtml += `<p>旋律: ${melodyScore}/18分</p>`;
    detailHtml += '<table style="width:100%;border-collapse:collapse;margin-top:8px;font-size:12px;">';
    detailHtml += '<tr style="background:#f0f0f0;"><th style="padding:4px;border:1px solid #ddd;">小节</th><th style="padding:4px;border:1px solid #ddd;">音高</th><th style="padding:4px;border:1px solid #ddd;">节奏</th><th style="padding:4px;border:1px solid #ddd;">得分</th></tr>';
    measureDetails.forEach(m => {
        detailHtml += `<tr><td style="padding:4px;border:1px solid #ddd;text-align:center;">${m.index}</td>`;
        detailHtml += `<td style="padding:4px;border:1px solid #ddd;text-align:center;">${m.pitchCorrect ? '✅' : '❌'}</td>`;
        detailHtml += `<td style="padding:4px;border:1px solid #ddd;text-align:center;">${m.rhythmCorrect ? '✅' : '❌'}</td>`;
        detailHtml += `<td style="padding:4px;border:1px solid #ddd;text-align:center;">${m.score.toFixed(1)}</td></tr>`;
    });
    detailHtml += '</table>';
    detailHtml += '</div>';

    return { totalScore, keyScore, timeSigScore, melodyScore, keyCorrect, timeSigCorrect, detailHtml };
}

// 将音符按小节分组
function groupNotesByMeasure(notes, beatsPerMeasure) {
    const measures = [];
    let currentMeasure = [];
    let currentBeats = 0;
    notes.forEach(note => {
        currentMeasure.push(note);
        currentBeats += getNoteBeats(note.duration, note.dots);
        if (currentBeats >= beatsPerMeasure - 0.01) {
            measures.push(currentMeasure);
            currentMeasure = [];
            currentBeats = 0;
        }
    });
    if (currentMeasure.length > 0) measures.push(currentMeasure);
    return measures;
}

// 数组相等比较
function arraysEqual(a, b) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}

// 显示答案（VexFlow 渲染）
function showAnswerMelody() {
    if (!melodyAppState.currentMelody) {
        updateMelodyStatus('请先点击"随机播放"听题');
        return;
    }
    const answerDisplay = document.getElementById('melody-answer-display');
    const osmdContainer = document.getElementById('osmd-container-melody');
    if (!answerDisplay || !osmdContainer) return;
    answerDisplay.style.display = 'block';

    const melody = melodyAppState.currentMelody;
    // 用 VexFlow 渲染正确答案（与用户输入五线谱一致）
    renderMelodyStaffVexflow(osmdContainer, melody.notes, melody.timeSignature, melody.key);
    updateMelodyStatus('已显示正确答案');
}

// 练习模式
function startMelodyPracticeMode() {
    melodyAppState.currentMode = 'practice';
    melodyAppState.testInProgress = false;
    const practiceInstructions = document.getElementById('practice-instructions-melody');
    if (practiceInstructions) practiceInstructions.style.display = 'block';
    const statsPanel = document.getElementById('stats-panel-melody');
    if (statsPanel) statsPanel.style.display = 'none';
    const timePanel = document.getElementById('time-panel-melody');
    if (timePanel) timePanel.style.display = 'none';
    const endTestBtn = document.getElementById('end-test-btn-melody');
    if (endTestBtn) endTestBtn.style.display = 'none';
    const testEndContent = document.getElementById('melody-test-end-content');
    if (testEndContent) testEndContent.style.display = 'none';
    const leaderboardContent = document.getElementById('leaderboard-content-melody');
    if (leaderboardContent) leaderboardContent.style.display = 'none';
    const practiceContent = document.getElementById('practice-test-content-melody');
    if (practiceContent) practiceContent.style.display = 'block';
    // 练习模式：启用曲目选择
    const melodySelector = document.getElementById('melody-selector');
    if (melodySelector) melodySelector.disabled = false;
    // 恢复钢琴等控件显示
    const pianoContainer = document.getElementById('piano-container-melody');
    if (pianoContainer) pianoContainer.style.display = 'block';
    const playControls = document.getElementById('play-controls-melody');
    if (playControls) playControls.style.display = 'flex';
    updateMelodyButtonStates();
    updateMelodyStatus('练习模式：可自选曲目，可重复播放，点击琴键有声音，可显示答案');
}

// 测试模式
function startMelodyTestMode() {
    if (!melodyAppState.userInfo.saved) {
        userManager.showSaveStatus('未保存学生信息（可跳过）', 'error');
        setTimeout(() => userManager.hideSaveStatus(), 1800);
    }
    melodyAppState.currentMode = 'test';
    melodyAppState.testInProgress = true;
    melodyAppState.score = 0;
    melodyAppState.correct = 0;
    melodyAppState.wrong = 0;
    melodyAppState.totalQuestions = 0;
    melodyAppState.errorQuestions = [];
    melodyAppState.testAnalysis = [];
    melodyAppState.testStartTime = new Date();

    const practiceInstructions = document.getElementById('practice-instructions-melody');
    if (practiceInstructions) practiceInstructions.style.display = 'none';
    const statsPanel = document.getElementById('stats-panel-melody');
    if (statsPanel) statsPanel.style.display = 'flex';
    const timePanel = document.getElementById('time-panel-melody');
    if (timePanel) timePanel.style.display = 'block';
    const testEndContent = document.getElementById('melody-test-end-content');
    if (testEndContent) testEndContent.style.display = 'none';
    const leaderboardContent = document.getElementById('leaderboard-content-melody');
    if (leaderboardContent) leaderboardContent.style.display = 'none';
    const endTestBtn = document.getElementById('end-test-btn-melody');
    if (endTestBtn) endTestBtn.style.display = 'block';

    startMelodyElapsedTimeTimer();
    startTimeUpdateMelody();
    updateMelodyStats();
    updateMelodyButtonStates();
    // 测试模式：禁用曲目选择（由系统随机抽取）
    const melodySelector = document.getElementById('melody-selector');
    if (melodySelector) melodySelector.disabled = true;
    playRandomMelody();
    updateMelodyStatus('测试已开始，系统随机抽题，请认真听题并作答');
}

// 结束测试模式
function endMelodyTestMode() {
    // 立即停止所有音频播放
    stopMelodyAudio();

    melodyAppState.currentMode = 'practice';
    melodyAppState.testInProgress = false;
    melodyAppState.testEndTime = new Date();
    const endBtn = document.getElementById('end-test-btn-melody');
    if (endBtn) endBtn.style.display = 'none';
    const statsPanel = document.getElementById('stats-panel-melody');
    if (statsPanel) statsPanel.style.display = 'none';
    const timePanel = document.getElementById('time-panel-melody');
    if (timePanel) timePanel.style.display = 'none';
    // 恢复曲目选择
    const melodySelector = document.getElementById('melody-selector');
    if (melodySelector) melodySelector.disabled = false;
    stopMelodyElapsedTimeTimer();
    stopTimeUpdateMelody();
    updateMelodyStatus('测试已结束');
    updateMelodyLeaderboard();
    recordModuleTestAssessment('melody', melodyAppState, Math.max(1, melodyAppState.totalQuestions * 20), {
        key: melodyAppState.selectedKey,
        timeSignature: melodyAppState.selectedTimeSignature
    });

    // 测试模式按得分率分层奖励经验
    awardTestXp(melodyAppState.totalQuestions > 0 ? Math.round(melodyAppState.correct / melodyAppState.totalQuestions * 100) : 0);

    // 隐藏练习内容，显示结束页（内嵌式，与其他模块一致）
    const practiceContent = document.getElementById('practice-test-content-melody');
    const testEndContent = document.getElementById('melody-test-end-content');
    if (practiceContent) practiceContent.style.display = 'none';
    if (testEndContent) testEndContent.style.display = 'block';

    showMelodyTestEndPage();
}

// 显示测试结束页（内嵌式，与其他模块一致）
function showMelodyTestEndPage() {
    const userInfo = melodyAppState.userInfo;
    const schoolEl = document.getElementById('end-school-melody');
    const majorEl = document.getElementById('end-major-class-melody');
    const nameEl = document.getElementById('end-name-melody');
    const teacherEl = document.getElementById('end-teacher-melody');
    if (schoolEl) schoolEl.textContent = (userInfo && userInfo.school) || '未填写';
    if (majorEl) majorEl.textContent = (userInfo && userInfo.majorClass) || '未填写';
    if (nameEl) nameEl.textContent = (userInfo && userInfo.name) || '未填写';
    if (teacherEl) teacherEl.textContent = (userInfo && userInfo.teacher) || '未填写';

    // 测试结束时间
    const endTimeEl = document.getElementById('end-time-melody');
    if (endTimeEl && melodyAppState.testEndTime) {
        const endTime = melodyAppState.testEndTime;
        const year = endTime.getFullYear();
        const month = String(endTime.getMonth() + 1).padStart(2, '0');
        const day = String(endTime.getDate()).padStart(2, '0');
        const hours = String(endTime.getHours()).padStart(2, '0');
        const minutes = String(endTime.getMinutes()).padStart(2, '0');
        const seconds = String(endTime.getSeconds()).padStart(2, '0');
        endTimeEl.textContent = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    }

    // 总分
    const scoreEl = document.getElementById('end-total-score-melody');
    if (scoreEl) scoreEl.textContent = melodyAppState.score;

    // 测试结果分析
    generateMelodyAnalysisContent();
}

// 生成旋律测试评语
function generateMelodyTestComment() {
    const total = melodyAppState.totalQuestions;
    if (total === 0) {
        return '测试尚未开始。请点击"测试模式"开始重新答题';
    }
    // 正确率 = 总分 / 满分(100) * 100
    const accuracy = total > 0 ? (melodyAppState.score / (total * 20) * 100) : 0;

    if (accuracy >= 90) {
        return '优秀！旋律听辨能力出色，音准和节奏感都很强，继续保持！';
    } else if (accuracy >= 70) {
        return '良好！基础扎实，建议加强对复杂旋律和调性变化的练习。';
    } else if (accuracy >= 60) {
        return '及格！需要加强旋律记忆和音高听辨训练，建议从短旋律开始逐步提升。';
    } else {
        return '需要努力！建议从简单旋律听辨开始，每天坚持练习，逐步提高旋律记忆力和音准感。';
    }
}

// 生成旋律测试分析内容
function generateMelodyAnalysisContent() {
    const analysisContent = document.getElementById('analysis-content-melody');
    if (!analysisContent) return;

    let html = '';

    // 成绩统计
    html += `<div class="analysis-section">`;
    html += `<h4>成绩统计</h4>`;
    html += `<div class="stats-row">`;
    html += `<span><strong>总题数：</strong>${melodyAppState.totalQuestions} 题</span>`;
    html += `<span><strong>满分题数：</strong>${melodyAppState.correct} 题</span>`;
    html += `<span><strong>≥70分题数：</strong>${melodyAppState.wrong} 题</span>`;
    html += `</div>`;

    // 正确率 = 5道题正确率的平均值 = 总分 / 100 * 100
    const totalAccuracy = melodyAppState.totalQuestions > 0
        ? (melodyAppState.score / (melodyAppState.totalQuestions * 20) * 100).toFixed(1)
        : 0;
    const elapsedSeconds = melodyAppState.elapsedTime || 0;
    const minutes = Math.floor(elapsedSeconds / 60);
    const seconds = (elapsedSeconds % 60).toFixed(2);
    const timeStr = `${minutes.toString().padStart(2, '0')}:${seconds.padStart(5, '0')}`;

    html += `<div class="stats-row">`;
    html += `<span><strong>正确率：</strong>${totalAccuracy}%</span>`;
    html += `<span><strong>用时：</strong>${timeStr}</span>`;
    html += `</div>`;
    html += `</div>`;

    // 逐题分析（列出全部题目，含正确率列）
    if (melodyAppState.testAnalysis.length > 0) {
        html += `<div class="analysis-section">`;
        html += `<h4>逐题分析</h4>`;
        html += `<table style="width:100%;border-collapse:collapse;margin-top:8px;font-size:12px;color:#333;">`;
        html += `<tr style="background:#f0f0f0;"><th style="padding:4px;border:1px solid #ddd;">题号</th><th style="padding:4px;border:1px solid #ddd;">曲目</th><th style="padding:4px;border:1px solid #ddd;">得分</th><th style="padding:4px;border:1px solid #ddd;">调性</th><th style="padding:4px;border:1px solid #ddd;">拍号</th><th style="padding:4px;border:1px solid #ddd;">旋律</th><th style="padding:4px;border:1px solid #ddd;">正确率</th></tr>`;
        melodyAppState.testAnalysis.forEach((a, i) => {
            html += `<tr><td style="padding:4px;border:1px solid #ddd;text-align:center;">${i + 1}</td><td style="padding:4px;border:1px solid #ddd;">${a.title}</td><td style="padding:4px;border:1px solid #ddd;text-align:center;">${a.score}/20</td><td style="padding:4px;border:1px solid #ddd;text-align:center;">${a.keyCorrect ? '✓' : '✗'}</td><td style="padding:4px;border:1px solid #ddd;text-align:center;">${a.timeSigCorrect ? '✓' : '✗'}</td><td style="padding:4px;border:1px solid #ddd;text-align:center;">${a.melodyScore}</td><td style="padding:4px;border:1px solid #ddd;text-align:center;font-weight:bold;">${a.accuracy}%</td></tr>`;
        });
        html += `</table>`;
        html += `</div>`;
    }

    // 评语
    html += `<div class="analysis-section">`;
    html += `<h4>评语</h4>`;
    html += `<p>${generateMelodyTestComment()}</p>`;
    html += `</div>`;

    analysisContent.innerHTML = html;
}

// 按钮状态管理
function updateMelodyButtonStates() {
    const practiceBtn = document.getElementById('practice-btn-melody');
    const testBtn = document.getElementById('test-btn-melody');
    const randomPlayBtn = document.getElementById('random-play-btn-melody');
    const playBtn = document.getElementById('play-btn-melody');
    const showAnswerBtn = document.getElementById('show-answer-btn-melody');
    if (melodyAppState.currentMode === 'test') {
        if (practiceBtn) practiceBtn.classList.remove('active');
        if (testBtn) testBtn.classList.add('active');
        // 测试模式：随机播放禁用、重复播放可用、显示答案禁用
        if (randomPlayBtn) randomPlayBtn.disabled = true;
        if (playBtn) playBtn.disabled = false;
        if (showAnswerBtn) showAnswerBtn.disabled = true;
    } else {
        if (practiceBtn) practiceBtn.classList.add('active');
        if (testBtn) testBtn.classList.remove('active');
        if (randomPlayBtn) randomPlayBtn.disabled = false;
        if (playBtn) playBtn.disabled = false;
        if (showAnswerBtn) showAnswerBtn.disabled = false;
    }
}

// 状态更新
function updateMelodyStatus(msg) {
    const el = document.getElementById('status-melody');
    if (el) el.textContent = msg;
}

// 统计更新
function updateMelodyStats() {
    document.getElementById('score-melody').textContent = melodyAppState.score;
    document.getElementById('correct-melody').textContent = melodyAppState.correct;
    document.getElementById('wrong-melody').textContent = melodyAppState.wrong;
    document.getElementById('progress-melody').textContent = melodyAppState.totalQuestions + '题';
}

// 计时器
function startMelodyElapsedTimeTimer() {
    stopMelodyElapsedTimeTimer();
    melodyAppState.elapsedTimeTimer = setInterval(() => {
        if (melodyAppState.testStartTime) {
            melodyAppState.elapsedTime = Math.floor((new Date() - melodyAppState.testStartTime) / 1000);
            const min = Math.floor(melodyAppState.elapsedTime / 60);
            const sec = melodyAppState.elapsedTime % 60;
            const el = document.getElementById('elapsed-time-melody');
            if (el) el.textContent = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
        }
    }, 1000);
}

function stopMelodyElapsedTimeTimer() {
    if (melodyAppState.elapsedTimeTimer) {
        clearInterval(melodyAppState.elapsedTimeTimer);
        melodyAppState.elapsedTimeTimer = null;
    }
}

function startTimeUpdateMelody() {
    stopTimeUpdateMelody();
    melodyAppState.testTimer = setInterval(() => {
        const el = document.getElementById('current-time-melody');
        if (el) el.textContent = new Date().toLocaleTimeString('zh-CN');
    }, 1000);
}

function stopTimeUpdateMelody() {
    if (melodyAppState.testTimer) {
        clearInterval(melodyAppState.testTimer);
        melodyAppState.testTimer = null;
    }
}

// 风云榜单
function loadMelodyLeaderboard() {
    try {
        const data = localStorage.getItem('melodyLeaderboard');
        if (data) melodyAppState.leaderboard = JSON.parse(data);
    } catch (e) { melodyAppState.leaderboard = []; }
}

function saveMelodyLeaderboard() {
    try {
        localStorage.setItem('melodyLeaderboard', JSON.stringify(melodyAppState.leaderboard));
    } catch (e) { console.error('保存榜单失败:', e); }
}

function updateMelodyLeaderboard() {
    if (melodyAppState.totalQuestions === 0) return;
    const userInfo = melodyAppState.userInfo;
    const elapsed = melodyAppState.elapsedTime || 0;
    const min = Math.floor(elapsed / 60);
    const sec = elapsed % 60;
    // 正确率 = 总分 / 满分(100) * 100
    const accuracy = (melodyAppState.score / (melodyAppState.totalQuestions * 20) * 100).toFixed(1);
    melodyAppState.leaderboard.push({
        name: userInfo.name || '匿名',
        school: userInfo.school || '—',
        score: melodyAppState.score,
        correct: melodyAppState.correct,        // 满分题数
        passCount: melodyAppState.wrong,         // ≥70分题数
        accuracy: parseFloat(accuracy),          // 正确率
        total: melodyAppState.totalQuestions,
        time: `${min}分${sec}秒`,
        timeSeconds: elapsed,
        date: new Date().toLocaleDateString('zh-CN')
    });
    melodyAppState.leaderboard.sort((a, b) => b.score - a.score || a.timeSeconds - b.timeSeconds);
    melodyAppState.leaderboard = melodyAppState.leaderboard.slice(0, 50);
    saveMelodyLeaderboard();
}

function showMelodyLeaderboard() {
    const practiceContent = document.getElementById('practice-test-content-melody');
    const testEndContent = document.getElementById('melody-test-end-content');
    const leaderboardContent = document.getElementById('leaderboard-content-melody');
    if (practiceContent) practiceContent.style.display = 'none';
    if (testEndContent) testEndContent.style.display = 'none';
    if (leaderboardContent) leaderboardContent.style.display = 'block';
    const list = document.getElementById('leaderboard-list-melody');
    if (list) {
        if (melodyAppState.leaderboard.length === 0) {
            list.innerHTML = '<div style="text-align:center;padding:40px;color:rgba(255,255,255,0.5);">暂无榜单数据</div>';
        } else {
            let html = '';
            melodyAppState.leaderboard.forEach((item, i) => {
                const rank = i + 1;
                const rankClass = rank <= 3 ? `lb-rank-${rank}` : '';
                const timeStr = item.time || formatElapsedTime(item.timeSeconds || 0);
                html += `<div class="leaderboard-row ${rankClass}"><div class="lb-rank-value">${rank}</div><div class="lb-name-value">${item.name}</div><div class="lb-score-value">${item.score}</div><div class="lb-time-value">${timeStr}</div></div>`;
            });
            list.innerHTML = html;
        }
    }
}

function initRhythmPage() {
    console.log(' initRhythmPage 被调用, initialized:', initRhythmPage.initialized);
    // 防止重复初始化
    if (initRhythmPage.initialized) {
        console.log('⚠️ initRhythmPage 已经初始化过，跳过');
        return;
    }
    initRhythmPage.initialized = true;
    console.log('✅ initRhythmPage 初始化开始');

    const back = document.getElementById('back-home-rhythm');
    if (back) back.addEventListener('click', () => pageManager.switchToPage('home-page'));

    // 绑定模式切换按钮
    const practiceBtn = document.getElementById('practice-btn-rhythm');
    const testBtn = document.getElementById('test-btn-rhythm');
    const leaderboardBtn = document.getElementById('leaderboard-btn-rhythm');
    const endTestBtn = document.getElementById('end-test-btn-rhythm');

    if (practiceBtn) practiceBtn.addEventListener('click', startRhythmPracticeMode);
    if (testBtn) testBtn.addEventListener('click', startRhythmTestMode);
    if (leaderboardBtn) leaderboardBtn.addEventListener('click', showRhythmLeaderboard);
    if (endTestBtn) endTestBtn.addEventListener('click', endRhythmTestMode);

    // 绑定功能切换按钮
    const rhythmBtn = document.getElementById('rhythm-identify-btn');
    const meterBtn = document.getElementById('rhythm-meter-btn');

    if (rhythmBtn) rhythmBtn.addEventListener('click', () => switchToRhythmFunction('rhythm'));
    if (meterBtn) meterBtn.addEventListener('click', () => switchToRhythmFunction('meter'));

    // 绑定控制按钮
    const randomPlayBtn = document.getElementById('random-play-btn-rhythm');
    const playBtn = document.getElementById('play-btn-rhythm');
    const playMelodicBtn = document.getElementById('play-melodic-btn-rhythm');
    const submitBtn = document.getElementById('submit-btn-rhythm');
    const showAnswerBtn = document.getElementById('show-answer-btn-rhythm');

    if (randomPlayBtn) randomPlayBtn.addEventListener('click', playRandomRhythm);
    if (playBtn) playBtn.addEventListener('click', repeatRhythm);
    if (playMelodicBtn) playMelodicBtn.addEventListener('click', playSelectedRhythm);
    if (submitBtn) submitBtn.addEventListener('click', submitRhythmAnswer);
    if (showAnswerBtn) showAnswerBtn.addEventListener('click', showRhythmAnswer);

    // 绑定节拍器控制
    const metronomeBtn = document.getElementById('toggle-metronome-rhythm');
    const bpmSlider = document.getElementById('rhythm-bpm');
    const resetBtn = document.getElementById('reset-test-btn-rhythm');

    if (metronomeBtn) metronomeBtn.addEventListener('click', toggleMetronome);
    if (bpmSlider) {
        bpmSlider.addEventListener('input', (e) => {
            rhythmAppState.bpm = parseInt(e.target.value);
            const bpmDisplay = document.getElementById('bpm-display-rhythm');
            if (bpmDisplay) bpmDisplay.textContent = rhythmAppState.bpm;
            syncPracticeToolsBpm('rhythm', rhythmAppState.bpm);
        });
    }
    if (resetBtn) resetBtn.addEventListener('click', captureRhythmPageScreenshot);

    // 绑定节奏类型选项卡
    const rhythmTabs = document.querySelectorAll('.rhythm-tab-btn');
    console.log('🔍 找到节奏类型选项卡数量:', rhythmTabs.length);
    rhythmTabs.forEach((tab, index) => {
        console.log(`  绑定选项卡 ${index}:`, tab.getAttribute('data-type'), tab.textContent);
        tab.addEventListener('click', () => {
            console.log('👆 选项卡被点击');
            const type = tab.getAttribute('data-type');
            switchRhythmType(type);
        });
    });

    // 绑定节奏按钮
    const rhythmButtons = document.querySelectorAll('.rhythm-btn');
    rhythmButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const rhythm = btn.getAttribute('data-rhythm');
            selectRhythm(rhythm, btn);
        });
    });

    // 绑定节拍听辨的音符时值按钮 + 休止开关
    document.querySelectorAll('.rhythm-note-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            selectMeterUnit(btn.dataset.duration);
        });
    });
    const restToggleBtn = document.getElementById('rest-toggle-btn');
    if (restToggleBtn) restToggleBtn.addEventListener('click', toggleRestMode);

    // 绑定拍型选择器变化事件
    const beatTypeSelectInit = document.getElementById('beat-type-rhythm');
    if (beatTypeSelectInit) {
        beatTypeSelectInit.addEventListener('change', () => {
            initRhythmAnswerArea(); // 拍型变化时重新初始化答案槽位
            // 如果在风云榜单模式，重新渲染榜单
            if (rhythmAppState.currentMode === 'leaderboard') {
                loadRhythmLeaderboard();
            }
        });
    }

    // 绑定数量选择器变化事件
    const quantitySelect = document.getElementById('quantity-rhythm');
    if (quantitySelect) {
        quantitySelect.addEventListener('change', () => {
            initRhythmAnswerArea(); // 数量变化时重新初始化答案槽位
            // 如果在风云榜单模式，重新渲染榜单
            if (rhythmAppState.currentMode === 'leaderboard') {
                loadRhythmLeaderboard();
            }
        });
    }

    // 绑定风云榜单返回按钮
    const backFromLeaderboardBtn = document.getElementById('back-from-leaderboard-btn-rhythm');
    if (backFromLeaderboardBtn) {
        backFromLeaderboardBtn.addEventListener('click', () => {
            startRhythmPracticeMode();
        });
    }

    // 绑定清空榜单按钮
    const clearLeaderboardBtn = document.getElementById('clear-leaderboard-btn-rhythm');
    if (clearLeaderboardBtn) {
        clearLeaderboardBtn.addEventListener('click', clearRhythmLeaderboard);
    }

    // 设置初始状态
    updateRhythmButtonStates();

    // 渲染空白五线谱
    renderRhythmStaff();

    // 初始化答案区（参考项目方案：在播放题目时创建槽位）
    // 注意：这里不直接创建槽位，而是等待用户点击“随机播放”或“播放题目”时再创建
}



// 切换到节奏或节拍功能
function switchToRhythmFunction(func) {
    rhythmAppState.currentFunction = func;

    const rhythmBtn = document.getElementById('rhythm-identify-btn');
    const meterBtn = document.getElementById('rhythm-meter-btn');

    // 获取参数选择区域的DOM元素
    const paramsSection = document.querySelector('.rhythm-params-section');
    const beatTypeLabel = paramsSection ? paramsSection.querySelector('label[for="beat-type-rhythm"]') : null;
    const beatTypeSelect = document.getElementById('beat-type-rhythm');
    const quantityLabel = paramsSection ? paramsSection.querySelector('label[for="quantity-rhythm"]') : null;
    const quantitySelect = document.getElementById('quantity-rhythm');

    // 获取练习说明列表
    const instructionsList = document.getElementById('rhythm-instructions-list');

    if (func === 'rhythm') {
        // 节奏型听辨模式
        if (rhythmBtn) rhythmBtn.classList.add('active');
        if (meterBtn) meterBtn.classList.remove('active');

        // 恢复节奏型听辨的参数设置
        if (beatTypeLabel) beatTypeLabel.textContent = '拍型';
        if (beatTypeSelect) {
            beatTypeSelect.innerHTML = `
                <option value="1">一拍（四分）</option>
                <option value="2">二拍（二分）</option>
            `;
        }
        if (quantityLabel) quantityLabel.textContent = '数量';
        if (quantitySelect) {
            quantitySelect.innerHTML = `
                <option value="4">4</option>
                <option value="8">8</option>
                <option value="12">12</option>
            `;
        }

        // 更新练习说明
        if (instructionsList) {
            instructionsList.innerHTML = `
                <li><strong>随机播放：</strong>根据所选拍型和数量随机出题，播放节奏音响（含强弱拍与切分音重音）</li>
                <li><strong>选择答案：</strong>点击下方「1拍 / 2拍节奏型」按钮，节奏会自动填入答案槽位并显示在五线谱上</li>
                <li><strong>自动跳格：</strong>随机播放后自动点亮第 1 格，选完自动跳到下一格</li>
                <li><strong>修改答案：</strong>点击已填写的答案槽位可重置，重新选择</li>
                <li><strong>提交验证：</strong>填写完所有答案后，点击「提交答案」验证正确性</li>
                <li><strong>重播题目：</strong>如需再次听题，点击「重复播放」按钮</li>
            `;
        }

        updateRhythmStatus('已切换到节奏型听辨模式');

        // 显示节奏型按钮，隐藏音符时值按钮
        const rhythmTabsSection = document.querySelector('.rhythm-tabs-section');
        const meterInputSection = document.getElementById('rhythm-meter-input-section');
        if (rhythmTabsSection) rhythmTabsSection.style.display = '';
        if (meterInputSection) meterInputSection.style.display = 'none';

        // 重新初始化答案区
        initRhythmAnswerArea();
    } else {
        // 节拍听辨模式
        if (rhythmBtn) rhythmBtn.classList.remove('active');
        if (meterBtn) meterBtn.classList.add('active');

        // 切换为节拍听辨的参数设置
        if (beatTypeLabel) beatTypeLabel.textContent = '节拍';
        if (beatTypeSelect) {
            beatTypeSelect.innerHTML = `
                <option value="2">2/4拍</option>
                <option value="3">3/4拍</option>
            `;
        }
        if (quantityLabel) quantityLabel.textContent = '小节数';
        if (quantitySelect) {
            quantitySelect.innerHTML = `
                <option value="2">2</option>
                <option value="4">4</option>
            `;
        }

        // 更新练习说明
        if (instructionsList) {
            instructionsList.innerHTML = `
                <li><strong>随机播放：</strong>根据所选节拍和小节数随机出题，播放含休止符的节奏（含强弱拍重音）</li>
                <li><strong>输入音符：</strong>点击「二分 / 四分 / 八分 / 十六分 / 附点 / 三连音」输入对应时值的音符</li>
                <li><strong>输入休止符：</strong>点亮「休止」后再点时值按钮，输入对应时值的休止符</li>
                <li><strong>出题规则：</strong>每小节第 1 拍不出休止符，每题最多 2 个休止符</li>
                <li><strong>小节填满：</strong>当小节总拍数达到节拍要求时自动跳到下一小节</li>
                <li><strong>提交验证：</strong>填写完所有小节后点击「提交答案」验证正确性</li>
                <li><strong>修改答案：</strong>点击已填写的小节可重置，重新输入</li>
                <li><strong>重播题目：</strong>点击「重复播放」再次听题</li>
            `;
        }

        updateRhythmStatus('已切换到节拍听辨模式');

        // 隐藏节奏型按钮，显示音符时值按钮
        const rhythmTabsSection = document.querySelector('.rhythm-tabs-section');
        const meterInputSection = document.getElementById('rhythm-meter-input-section');
        if (rhythmTabsSection) rhythmTabsSection.style.display = 'none';
        if (meterInputSection) meterInputSection.style.display = '';

        // 重新初始化答案区
        initRhythmAnswerArea();
    }

    // 如果在风云榜单模式，重新渲染榜单
    if (rhythmAppState.currentMode === 'leaderboard') {
        loadRhythmLeaderboard();
    }
}

// 切换节奏类型选项卡
function switchRhythmType(type) {
    console.log(' switchRhythmType 被调用, type:', type);
    // 更新选项卡状态
    const tabs = document.querySelectorAll('.rhythm-tab-btn');
    tabs.forEach(tab => {
        if (tab.getAttribute('data-type') === type) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });

    // 更新内容显示
    const contents = document.querySelectorAll('.rhythm-type-content');
    contents.forEach(content => {
        if (content.id === `rhythm-type-${type}`) {
            content.classList.add('active');
        } else {
            content.classList.remove('active');
        }
    });

    // 注意：不清空答案区，保持槽位激活状态
    // 用户可以自由切换选项卡而不丢失已选择的答案
    // clearRhythmAnswer(); // 已移除

    updateRhythmStatus(`已切换到${type}拍节奏型`);
}

// 获取节奏型的总时值（拍数）
function getRhythmBeats(rhythmName) {
    const pattern = RHYTHM_DURATION_MAP[rhythmName];
    if (!pattern) return 0;
    return pattern.reduce((sum, note) => sum + note.beats, 0);
}

// 获取当前节拍参数（每小节拍数）
function getMeterBeatsPerMeasure() {
    const beatTypeSelect = document.getElementById('beat-type-rhythm');
    return beatTypeSelect ? parseInt(beatTypeSelect.value) : 2;
}

// ==================== 节拍听辨：音符时值单元（含休止符） ====================

// 可选时值（以四分音符为1拍）
const METER_DURATION_UNITS = {
    'h': { base: 'h', beats: 2, dots: 0, label: '二分' },
    'q': { base: 'q', beats: 1, dots: 0, label: '四分' },
    '8': { base: '8', beats: 0.5, dots: 0, label: '八分' },
    '16': { base: '16', beats: 0.25, dots: 0, label: '十六分' },
    'h.': { base: 'h', beats: 3, dots: 1, label: '附点二分' },
    'q.': { base: 'q', beats: 1.5, dots: 1, label: '附点四分' },
    '8.': { base: '8', beats: 0.75, dots: 1, label: '附点八分' },
    'triplet': { base: 'triplet', beats: 1 / 3, dots: 0, label: '三连音' }
};

// 生成节拍单元对象（音符或休止符）
function makeMeterUnit(duration, rest) {
    const info = METER_DURATION_UNITS[duration] || METER_DURATION_UNITS['q'];
    return { duration: info.base, dots: info.dots || 0, rest: !!rest, beats: info.beats, label: info.label + (rest ? '休止' : '') };
}

// 取节拍单元显示名
function meterUnitLabel(unit) {
    return unit && unit.label ? unit.label : '';
}

// 比较两个节拍单元是否相等（比时值、附点与是否休止）
function meterUnitsEqual(a, b) {
    return !!a && !!b && a.duration === b.duration && (a.dots || 0) === (b.dots || 0) && !!a.rest === !!b.rest;
}

// 设置休止模式开关（仅更新状态与按钮样式，不弹提示）
function setRestMode(on) {
    rhythmAppState.restModeOn = !!on;
    const btn = document.getElementById('rest-toggle-btn');
    if (btn) btn.classList.toggle('active', rhythmAppState.restModeOn);
}

// 点击「休止」按钮切换开关
function toggleRestMode() {
    setRestMode(!rhythmAppState.restModeOn);
    updateRhythmStatus(rhythmAppState.restModeOn ? '休止模式已开启：点时值输入休止符' : '休止模式已关闭：点时值输入音符');
}

// 节拍听辨：点击音符时值按钮（结合休止开关决定输入音符或休止符）
async function selectMeterUnit(duration) {
    const btn = document.querySelector(`.rhythm-note-btn[data-duration="${duration}"]`);
    if (btn) {
        btn.classList.add('active-highlight');
        setTimeout(() => btn.classList.remove('active-highlight'), 300);
    }

    const rest = rhythmAppState.restModeOn;
    const unit = makeMeterUnit(duration, rest);

    // 练习模式：播放该单元音响（题目播放中不叠加播放，避免混响）
    if (rhythmAppState.currentMode === 'practice' && !rhythmAppState.isPlaying) {
        try {
            await Tone.start();
            await playRhythmSequence({ notes: [{ duration: unit.duration, beats: unit.beats, dots: unit.dots, rest: unit.rest }] });
        } catch (e) {
            console.error('播放失败:', e);
        }
    }

    // 输入休止符后自动关闭休止开关，避免连续误输休止
    if (rest) setRestMode(false);

    if (rhythmAppState.activeSlotIndex >= 0) {
        const slots = document.querySelectorAll('.rhythm-answer-slot');
        const targetIndex = rhythmAppState.activeSlotIndex;

        if (targetIndex >= slots.length) {
            updateRhythmStatus('槽位索引无效，请重新点击槽位');
            return;
        }

        const currentBeats = rhythmAppState.measureBeatsFilled[targetIndex];
        const maxBeats = rhythmAppState.meterBeatsPerMeasure;

        // 检查是否超出小节容量
        if (currentBeats + unit.beats > maxBeats + 0.001) {
            updateRhythmStatus(`超出小节容量！当前小节已${currentBeats}拍，再加${unit.label}(${unit.beats}拍)超过${maxBeats}拍`);
            return;
        }

        // 添加到当前小节
        rhythmAppState.measureRhythms[targetIndex].push(unit);
        rhythmAppState.measureBeatsFilled[targetIndex] += unit.beats;

        const targetSlot = slots[targetIndex];
        const display = rhythmAppState.measureRhythms[targetIndex].map(u => u.label).join(' + ');
        targetSlot.textContent = `您：${display}`;
        targetSlot.classList.add('filled');

        const filledBeats = rhythmAppState.measureBeatsFilled[targetIndex];
        if (Math.abs(filledBeats - maxBeats) < 0.001) {
            updateRhythmStatus(`✅ 第 ${targetIndex + 1} 小节已完成（${filledBeats}拍）`);
            if (targetIndex + 1 < slots.length) {
                setTimeout(() => activateSlot(targetIndex + 1), 300);
            } else {
                rhythmAppState.activeSlotIndex = -1;
                slots.forEach(s => s.classList.remove('slot-active'));
                updateRhythmStatus('🎉 所有小节已完成，请提交答案！');
            }
        } else {
            updateRhythmStatus(`已选择：${unit.label}（当前小节${filledBeats}/${maxBeats}拍）`);
        }

        rhythmAppState.selectedRhythms[targetIndex] = rhythmAppState.measureRhythms[targetIndex];
    } else {
        updateRhythmStatus('请先点击一个答案槽位以激活上屏记录');
    }

    renderRhythmStaff();
    scrollRhythmStaffIntoView();
}

// 初始化答案区
function initRhythmAnswerArea() {
    console.log('🎵 initRhythmAnswerArea 被调用');
    const answerArea = document.getElementById('rhythm-answer-area');
    if (!answerArea) return;

    answerArea.innerHTML = '';

    const quantity = document.getElementById('quantity-rhythm');
    const count = quantity ? parseInt(quantity.value) : 4;

    // 根据当前功能模式确定标签文字
    const isMeterMode = rhythmAppState.currentFunction === 'meter';
    const labelPrefix = isMeterMode ? '小节' : '节奏';

    // 如果是节拍听辨模式，初始化小节数据结构
    if (isMeterMode) {
        rhythmAppState.meterBeatsPerMeasure = getMeterBeatsPerMeasure();
        rhythmAppState.measureRhythms = new Array(count).fill(null).map(() => []);
        rhythmAppState.measureBeatsFilled = new Array(count).fill(0);
    }

    for (let i = 0; i < count; i++) {
        const slot = document.createElement('div');
        slot.className = 'rhythm-answer-slot';
        slot.textContent = `点击选择第 ${i + 1} 个${labelPrefix}`;
        slot.dataset.index = i;

        // 为每个槽位添加点击事件
        slot.addEventListener('click', () => {
            activateSlot(i);
        });

        answerArea.appendChild(slot);
    }

    rhythmAppState.selectedRhythms = new Array(count).fill(null);
    rhythmAppState.activeSlotIndex = -1; // 重置激活状态

    // 同步渲染五线谱
    renderRhythmStaff();
}

// ==================== 节奏五线谱（VexFlow）渲染 ====================

// 收集当前已选的节奏，返回统一描述符（duration/beats/dots/rest/breakBeam）
function getCurrentRhythmSelections() {
    const isMeter = rhythmAppState.currentFunction === 'meter';
    const descriptors = [];
    if (isMeter) {
        (rhythmAppState.measureRhythms || []).forEach(measure => {
            const before = descriptors.length;
            (measure || []).forEach(unit => {
                if (unit) descriptors.push({ duration: unit.duration, beats: unit.beats, dots: unit.dots || 0, rest: !!unit.rest });
            });
            // 小节末尾断开符杠
            if (descriptors.length > before) descriptors[descriptors.length - 1].breakBeam = true;
        });
    } else {
        (rhythmAppState.selectedRhythms || []).forEach(name => {
            if (!name) return;
            const p = RHYTHM_DURATION_MAP[name];
            if (!p) return;
            const before = descriptors.length;
            p.forEach(n => descriptors.push({ duration: n.duration, beats: n.beats, dots: n.dots || 0, rest: false }));
            // 每个节奏型末尾断开符杠
            if (descriptors.length > before) descriptors[descriptors.length - 1].breakBeam = true;
        });
    }
    return descriptors;
}

// 把节奏描述符（duration/beats/dots/rest/breakBeam）转成 VexFlow 音符 / 休止符
function buildVexRhythmNotes(descriptors, pitch = 'b/4') {
    const VF = Vex.Flow;
    const notes = [];
    const beams = [];
    const tuplets = [];
    let totalBeats = 0;

    // 1) 创建 VexFlow 音符 / 休止符（同时记录起始拍位，用于按拍分组符杠）
    const created = descriptors.map(d => {
        const isTriplet = d.duration === 'triplet';
        const isRest = !!d.rest;
        const isGhost = !!d.ghost;
        const noteBeats = d.beats || 0;
        const startBeat = totalBeats;
        const beatNum = Math.floor(startBeat + 0.001);
        let dur;
        if (isRest) {
            // 休止符：时值 + (附点)d + r 后缀（qr/8r/16r/hr/qdr/8dr；三连音用 8r）
            dur = (isTriplet ? '8' : d.duration) + (d.dots ? 'd' : '') + 'r';
        } else {
            dur = isTriplet ? '8' : d.duration;
            if (d.dots && !isTriplet) dur = dur + 'd';
        }
        if (isGhost) {
            // 不可见的占位音符：用于把后面的音符推到正确的拍位，不画休止符
            const ghost = new VF.GhostNote({ duration: dur });
            totalBeats += noteBeats;
            return { note: ghost, baseDur: isTriplet ? '8' : d.duration, isTriplet: false, isRest: true, isGhost: true, breakBeam: false, startBeat, beatNum };
        }
        const note = new VF.StaveNote({ keys: [pitch], duration: dur });
        // 附点（音符与休止符都需手动 addDot 渲染出圆点）
        if (d.dots && !isTriplet) note.addDot(0);
        if (!isRest) note.setStemDirection(VF.Stem.UP);
        totalBeats += noteBeats;
        return { note, baseDur: isTriplet ? '8' : d.duration, isTriplet, isRest, breakBeam: !!d.breakBeam, startBeat, beatNum };
    });

    // 2) 三连音分组
    let tripRun = [];
    const flushTriplet = () => {
        if (tripRun.length === 3) tuplets.push(new VF.Tuplet(tripRun, { num_notes: 3, notes_occupied: 2, ratioed: false }));
        tripRun = [];
    };
    created.forEach(it => { if (it.isTriplet && !it.isGhost) tripRun.push(it.note); else flushTriplet(); });
    flushTriplet();

    // 3) 符杠：连续八分/十六分音符（跳过休止符）
    //    断开条件：休止符 / 长音符 / Ghost 占位、显式 breakBeam、跨四分拍边界；
    //    三连音独立成组且组内不按拍位拆散（与旋律 calculateBeamGroups 的按拍规则一致）
    let beamRun = [];
    let beamRunBeatNum = null;
    let beamRunTriplet = false;
    const beamGroups = [];
    const flushBeam = () => {
        if (beamRun.length > 1) {
            beams.push(...VF.Beam.generateBeams(beamRun, { stem_direction: VF.Stem.UP }));
            beamGroups.push(beamRun.slice());
        }
        beamRun = [];
        beamRunBeatNum = null;
        beamRunTriplet = false;
    };
    created.forEach(it => {
        const beamable = !it.isRest && (it.baseDur === '8' || it.baseDur === '16');
        if (!beamable) {
            flushBeam();
            return;
        }
        if (beamRun.length > 0) {
            if (beamRunTriplet !== !!it.isTriplet) {
                flushBeam();
            } else if (!it.isTriplet && beamRunBeatNum !== it.beatNum) {
                // 自由单音符只在同一拍内相连，避免跨拍错误连符杠
                flushBeam();
            }
        }
        if (beamRun.length === 0) {
            beamRunBeatNum = it.beatNum;
            beamRunTriplet = !!it.isTriplet;
        }
        beamRun.push(it.note);
        if (it.breakBeam) flushBeam();
    });
    flushBeam();

    created.forEach(it => notes.push(it.note));
    return { notes, beams, tuplets, beamGroups, totalBeats: Math.round(totalBeats * 1000) / 1000 };
}

// 渲染节奏五线谱（按小节分段，显示小节线）
function renderRhythmStaff() {
    const container = document.getElementById('rhythm-staff-container');
    if (!container) return;
    if (typeof Vex === 'undefined' || !Vex.Flow) {
        container.innerHTML = '<div style="color:#999;padding:12px;text-align:center;">五线谱组件未加载</div>';
        return;
    }

    container.innerHTML = '';
    const VF = Vex.Flow;

    // 计算每小节拍数、拍号与小节数
    const isMeter = rhythmAppState.currentFunction === 'meter';
    const beatTypeSelect = document.getElementById('beat-type-rhythm');
    const quantitySelect = document.getElementById('quantity-rhythm');
    const quantity = quantitySelect ? parseInt(quantitySelect.value) || 4 : 4;

    let beatsPerMeasure, timeSig, measureCount;
    if (isMeter) {
        beatsPerMeasure = rhythmAppState.meterBeatsPerMeasure || getMeterBeatsPerMeasure();
        timeSig = `${beatsPerMeasure}/4`;
        measureCount = quantity;
    } else {
        const beatType = beatTypeSelect ? beatTypeSelect.value : '1';
        const beatsPerRhythm = beatType === '2' ? 2 : 1;
        timeSig = beatType === '2' ? '2/4' : '4/4';
        beatsPerMeasure = parseInt(timeSig.split('/')[0]);
        const totalBeats = beatsPerRhythm * quantity;
        measureCount = Math.max(1, Math.ceil(totalBeats / beatsPerMeasure));
    }

    // 已选音符描述符按小节分组
    const selections = getCurrentRhythmSelections();
    const measures = [];
    let cur = [];
    let curBeats = 0;
    selections.forEach(d => {
        cur.push(d);
        curBeats += (d.beats || 0);
        if (curBeats >= beatsPerMeasure - 0.001) {
            measures.push(cur);
            cur = [];
            curBeats = 0;
        }
    });
    if (cur.length) measures.push(cur);

    const renderCount = Math.max(measureCount, measures.length);

    // 每小节宽度按「拍数」计算（小节线随内容灵活移动），空小节按每小节拍数给基础宽度
    const staveGap = 0;
    const widths = [];
    for (let i = 0; i < renderCount; i++) {
        const beats = beatsPerMeasure;
        const extraFirst = i === 0 ? 80 : 0; // 第一小节额外留谱号/拍号空间
        widths.push(Math.max(90, 40 + extraFirst + beats * 55));
    }
    const totalWidth = widths.reduce((s, w) => s + w, 0) + staveGap * (renderCount - 1) + 40;
    const baseWidth = container.clientWidth > 0 ? container.clientWidth : 700;
    const width = Math.max(baseWidth - 24, totalWidth);
    const height = 100;

    const renderer = new VF.Renderer(container, VF.Renderer.Backends.SVG);
    renderer.resize(width, height);
    const ctx = renderer.getContext();

    // 逐小节绘制（第一个小节显示谱号/拍号与左竖线，末小节用终止线）
    let x = 10;
    const geoms = [];
    for (let i = 0; i < renderCount; i++) {
        const stave = new VF.Stave(x, -10, widths[i]);
        if (i === 0) {
            stave.addClef('treble').addTimeSignature(timeSig);
            stave.setBegBarType(VF.Barline.type.SINGLE);
        } else {
            stave.setBegBarType(VF.Barline.type.NONE);
        }
        stave.setEndBarType(i === renderCount - 1 ? VF.Barline.type.END : VF.Barline.type.SINGLE);
        stave.setContext(ctx).draw();

        const measureNotes = measures[i] || [];
        if (measureNotes.length) {
            const usedBeats = measureNotes.reduce((s, d) => s + (d.beats || 0), 0);
            const padded = usedBeats < beatsPerMeasure - 0.001
                ? measureNotes.concat(ghostDescriptorsForBeats(beatsPerMeasure - usedBeats))
                : measureNotes;
            const built = buildVexRhythmNotes(padded);
            if (built.notes.length) {
                const voice = new VF.Voice({ num_beats: built.totalBeats, beat_value: 4 });
                voice.addTickables(built.notes);
                const noteArea = stave.getNoteEndX() - stave.getNoteStartX();
                new VF.Formatter().joinVoices([voice]).format([voice], noteArea);
                voice.draw(ctx, stave);
                built.beams.forEach(b => b.setContext(ctx).draw());
                built.tuplets.forEach(t => t.setContext(ctx).draw());
            }
        }

        geoms.push({
            mi: i,
            noteStart: stave.getNoteStartX(),
            noteEnd: stave.getNoteEndX(),
            top: 5,
            height: 52
        });
        x += widths[i] + staveGap;
    }

    // 虚线光标 + 按拍点击（定位到可修改的槽位）
    const active = rhythmAppState.activeSlotIndex >= 0 ? rhythmAppState.activeSlotIndex : 0;
    const slotBeats = isMeter ? beatsPerMeasure : ((beatTypeSelect && beatTypeSelect.value === '2') ? 2 : 1);
    let cursorGlobal = null;
    if (active >= 0) {
        cursorGlobal = isMeter
            ? active * beatsPerMeasure + (rhythmAppState.measureBeatsFilled[active] || 0)
            : active * slotBeats;
    }
    const svg = container.querySelector('svg');
    if (svg && cursorGlobal != null) {
        const cm = Math.max(0, Math.min(renderCount - 1, Math.floor(cursorGlobal / beatsPerMeasure)));
        const cb = Math.max(0, Math.min(beatsPerMeasure, cursorGlobal - cm * beatsPerMeasure));
        const g = geoms.find(item => item.mi === cm);
        if (g) {
            const beatW = (g.noteEnd - g.noteStart) / beatsPerMeasure;
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            const xCursor = g.noteStart + cb * beatW;
            line.setAttribute('x1', xCursor);
            line.setAttribute('y1', g.top + 3);
            line.setAttribute('x2', xCursor);
            line.setAttribute('y2', g.top + g.height - 3);
            line.setAttribute('stroke', '#ff9800');
            line.setAttribute('stroke-width', '2');
            line.setAttribute('stroke-dasharray', '5,4');
            line.setAttribute('pointer-events', 'none');
            svg.appendChild(line);
        }
        const slotCount = document.querySelectorAll('.rhythm-answer-slot').length;
        geoms.forEach(geo => {
            const w = (geo.noteEnd - geo.noteStart) / beatsPerMeasure;
            for (let b = 0; b < beatsPerMeasure; b++) {
                const hit = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
                hit.setAttribute('x', String(geo.noteStart + b * w));
                hit.setAttribute('y', String(geo.top));
                hit.setAttribute('width', String(w));
                hit.setAttribute('height', String(geo.height));
                hit.setAttribute('fill', 'transparent');
                hit.setAttribute('cursor', 'pointer');
                hit.addEventListener('click', () => {
                    const slot = isMeter ? geo.mi : Math.floor((geo.mi * beatsPerMeasure + b) / slotBeats);
                    if (slot >= 0 && slot < slotCount) activateSlot(slot);
                });
                svg.appendChild(hit);
            }
        });
    }
}

// 滚动五线谱进入视野（点选节奏型后让用户看到上屏结果）
function scrollRhythmStaffIntoView() {
    const staffContainer = document.getElementById('rhythm-staff-container');
    if (staffContainer && typeof staffContainer.scrollIntoView === 'function') {
        try {
            staffContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } catch (e) {
            staffContainer.scrollIntoView();
        }
    }
}

// 激活槽位
function activateSlot(index) {
    const slots = document.querySelectorAll('.rhythm-answer-slot');
    const isMeterMode = rhythmAppState.currentFunction === 'meter';
    const labelPrefix = isMeterMode ? '小节' : '节奏';

    // 移除所有槽位的激活样式
    slots.forEach(slot => slot.classList.remove('slot-active'));

    // 激活当前槽位
    if (index >= 0 && index < slots.length) {
        // 判断该槽位是否已填写
        const isFilled = isMeterMode
            ? rhythmAppState.measureRhythms[index] && rhythmAppState.measureRhythms[index].length > 0
            : rhythmAppState.selectedRhythms[index] !== null;

        if (isFilled) {
            // 槽位已填写，重置为未答题状态
            resetSlot(index);

            // 重置后激活该槽位
            rhythmAppState.activeSlotIndex = index;
            slots[index].classList.add('slot-active');
            updateRhythmStatus(`✅ 第 ${index + 1} 个${labelPrefix}已重置，请重新选择`);
        } else {
            // 槽位未填写，直接激活
            rhythmAppState.activeSlotIndex = index;
            slots[index].classList.add('slot-active');
            updateRhythmStatus(`已激活第 ${index + 1} 个${labelPrefix}，请点击下方节奏型按钮`);
        }
    }
}

// 重置单个槽位
function resetSlot(index) {
    const slots = document.querySelectorAll('.rhythm-answer-slot');
    const isMeterMode = rhythmAppState.currentFunction === 'meter';
    const labelPrefix = isMeterMode ? '小节' : '节奏';

    if (index < 0 || index >= slots.length) return;

    const slot = slots[index];

    // 重置槽位显示
    slot.textContent = `点击选择第 ${index + 1} 个${labelPrefix}`;
    slot.classList.remove('filled');

    // 清除样式（如果之前提交过答案会有背景色）
    slot.style.background = '';
    slot.style.borderColor = '';

    // 重置数据
    if (isMeterMode) {
        rhythmAppState.measureRhythms[index] = [];
        rhythmAppState.measureBeatsFilled[index] = 0;
        rhythmAppState.selectedRhythms[index] = null;
    } else {
        rhythmAppState.selectedRhythms[index] = null;
    }

    renderRhythmStaff();
}

// 清空答案区
function clearRhythmAnswer() {
    const slots = document.querySelectorAll('.rhythm-answer-slot');
    const isMeterMode = rhythmAppState.currentFunction === 'meter';
    const labelPrefix = isMeterMode ? '小节' : '节奏';

    slots.forEach((slot, index) => {
        slot.textContent = `点击选择第 ${index + 1} 个${labelPrefix}`;
        slot.classList.remove('filled');
        slot.classList.remove('slot-active'); // 移除激活状态
    });

    // 清除按钮状态
    document.querySelectorAll('.rhythm-btn.selected').forEach(b => b.classList.remove('selected'));

    const quantity = document.getElementById('quantity-rhythm');
    const count = quantity ? parseInt(quantity.value) : 4;
    rhythmAppState.selectedRhythms = new Array(count).fill(null);
    rhythmAppState.activeSlotIndex = -1; // 重置激活状态

    // 清空节拍听辨数据
    if (isMeterMode) {
        rhythmAppState.measureRhythms = new Array(count).fill(null).map(() => []);
        rhythmAppState.measureBeatsFilled = new Array(count).fill(0);
    }

    renderRhythmStaff();
}


// 开始练习模式
function startRhythmPracticeMode() {
    console.log('🎵 startRhythmPracticeMode 被调用');
    rhythmAppState.currentMode = 'practice';
    rhythmAppState.testInProgress = false;

    // 练习模式隐藏测试相关的元素
    const statsPanel = document.getElementById('stats-panel-rhythm');
    const timePanel = document.getElementById('time-panel-rhythm');
    const leaderboardContent = document.getElementById('leaderboard-content-rhythm');
    const testEndContent = document.getElementById('rhythm-test-end-content');

    if (statsPanel) statsPanel.style.display = 'none';
    if (timePanel) timePanel.style.display = 'none';
    if (leaderboardContent) leaderboardContent.style.display = 'none';
    // 隐藏测试结束内容（从测试结束页返回练习模式时）
    if (testEndContent) testEndContent.style.display = 'none';

    // 显示练习控制元素
    const practiceContent = document.getElementById('practice-test-content-rhythm');
    if (practiceContent) practiceContent.style.display = 'block';

    // 恢复五线谱与音符时值输入显示
    const staffContainer = document.getElementById('rhythm-staff-container');
    if (staffContainer) staffContainer.style.display = '';
    const meterInput = document.getElementById('rhythm-meter-input-section');
    if (meterInput) meterInput.style.display = rhythmAppState.currentFunction === 'meter' ? '' : 'none';

    // 显示练习说明
    const practiceInstructions = document.getElementById('practice-instructions-rhythm');
    if (practiceInstructions) practiceInstructions.style.display = 'block';

    // 显示节奏型选项卡区域
    const rhythmTabsSection = document.querySelector('.rhythm-tabs-section');
    if (rhythmTabsSection) rhythmTabsSection.style.display = 'block';

    // 显示答案槽位区域（由initRhythmAnswerArea创建后会自动显示）
    const answerArea = document.getElementById('rhythm-answer-area');
    if (answerArea) answerArea.style.display = 'grid';

    // 显示控制按钮区域
    const playControls = document.getElementById('play-controls-rhythm');
    if (playControls) playControls.style.display = 'flex';

    // 显示状态消息
    const statusMessage = document.getElementById('status-rhythm');
    if (statusMessage) statusMessage.style.display = 'block';

    // 隐藏结束测试按钮
    const endTestBtn = document.getElementById('end-test-btn-rhythm');
    if (endTestBtn) endTestBtn.style.display = 'none';

    // 初始化答案区（创建答题槽位）
    initRhythmAnswerArea();

    // 更新模式按钮状态
    const practiceBtn = document.getElementById('practice-btn-rhythm');
    const testBtn = document.getElementById('test-btn-rhythm');
    const leaderboardBtn = document.getElementById('leaderboard-btn-rhythm');

    if (practiceBtn) practiceBtn.classList.add('active');
    if (testBtn) testBtn.classList.remove('active');
    if (leaderboardBtn) leaderboardBtn.classList.remove('active');

    // 练习模式下启用所有按钮
    const randomPlayBtn = document.getElementById('random-play-btn-rhythm');
    const playBtn = document.getElementById('play-btn-rhythm');
    const playMelodicBtn = document.getElementById('play-melodic-btn-rhythm');
    const showAnswerBtn = document.getElementById('show-answer-btn-rhythm');

    if (randomPlayBtn) randomPlayBtn.disabled = false;
    if (playBtn) playBtn.disabled = false;
    if (playMelodicBtn) playMelodicBtn.disabled = false;
    if (showAnswerBtn) showAnswerBtn.disabled = false;

    updateRhythmStatus('练习模式已开始，请点击“随机播放”开始练习');
}

// 显示节奏听辨风云榜单
function showRhythmLeaderboard() {
    rhythmAppState.currentMode = 'leaderboard';

    const leaderboardContent = document.getElementById('leaderboard-content-rhythm');
    const practiceContent = document.getElementById('practice-test-content-rhythm');
    const practiceInstructions = document.getElementById('practice-instructions-rhythm');
    const endTestBtn = document.getElementById('end-test-btn-rhythm');

    const rhythmTestEndContent = document.getElementById('rhythm-test-end-content');

    // 隐藏练习内容、练习说明、测试结束内容和结束测试按钮
    if (practiceContent) practiceContent.style.display = 'none';
    if (practiceInstructions) practiceInstructions.style.display = 'none';
    if (rhythmTestEndContent) rhythmTestEndContent.style.display = 'none';
    if (endTestBtn) endTestBtn.style.display = 'none';

    // 显示风云榜单
    if (leaderboardContent) leaderboardContent.style.display = 'block';

    // 更新模式按钮状态
    const practiceBtn = document.getElementById('practice-btn-rhythm');
    const testBtn = document.getElementById('test-btn-rhythm');
    const leaderboardBtn = document.getElementById('leaderboard-btn-rhythm');

    if (practiceBtn) practiceBtn.classList.remove('active');
    if (testBtn) testBtn.classList.remove('active');
    if (leaderboardBtn) leaderboardBtn.classList.add('active');

    // 加载榜单数据
    loadRhythmLeaderboard();

    updateRhythmStatus('风云榜单');
}

// 加载节奏听辨榜单数据
function loadRhythmLeaderboard() {
    const configInfo = document.getElementById('leaderboard-config-rhythm');
    const leaderboardList = document.getElementById('leaderboard-list-rhythm');

    if (!configInfo || !leaderboardList) return;

    // 判断当前模式
    const isMeterMode = rhythmAppState.currentFunction === 'meter';

    // 获取当前配置
    const beatType = document.getElementById('beat-type-rhythm');
    const quantity = document.getElementById('quantity-rhythm');

    const beatTypeText = beatType ? beatType.options[beatType.selectedIndex].text : '—';
    const quantityText = quantity ? quantity.value : '—';

    // 根据模式显示不同的配置信息
    if (isMeterMode) {
        // 节拍听辨模式
        configInfo.innerHTML = `
            <div style="text-align: center; color: rgba(255, 255, 255, 0.7); font-size: 14px;">
                <div><strong>节拍：</strong>${beatTypeText} | <strong>小节数：</strong>${quantityText}</div>
            </div>
        `;
    } else {
        // 节奏型听辨模式
        configInfo.innerHTML = `
            <div style="text-align: center; color: rgba(255, 255, 255, 0.7); font-size: 14px;">
                <div><strong>拍型：</strong>${beatTypeText} | <strong>数量：</strong>${quantityText}</div>
            </div>
        `;
    }

    // 从localStorage获取数据
    const key = `rhythm_leaderboard_${isMeterMode ? 'meter' : 'rhythm'}_${beatTypeText}_${quantityText}`;
    const data = JSON.parse(localStorage.getItem(key) || '[]');

    if (data.length === 0) {
        leaderboardList.innerHTML = '<div style="text-align:center;padding:40px;color:rgba(255,255,255,0.5);">暂无数据</div>';
        return;
    }

    // 按得分降序、用时升序排序
    data.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return a.time - b.time;
    });

    // 只显示前10名
    const top10 = data.slice(0, 10);

    leaderboardList.innerHTML = top10.map((item, index) => {
        const rank = index + 1;
        const rankClass = rank <= 3 ? `lb-rank-${rank}` : '';
        const timeStr = formatElapsedTime(item.time);

        return `
            <div class="leaderboard-row ${rankClass}">
                <div class="lb-rank-value">${rank}</div>
                <div class="lb-name-value">${item.name || '匿名'}</div>
                <div class="lb-score-value">${item.score}</div>
                <div class="lb-time-value">${timeStr}</div>
            </div>
        `;
    }).join('');
}

// 更新节奏听辨风云榜单
function updateRhythmLeaderboard() {
    const userInfo = rhythmAppState.userInfo;

    // 如果没有学生信息，不记录
    if (!userInfo || !userInfo.name) {
        console.log('无学生信息，跳过榜单更新');
        return;
    }

    // 判断当前模式
    const isMeterMode = rhythmAppState.currentFunction === 'meter';

    // 获取当前设置
    const beatTypeSelect = document.getElementById('beat-type-rhythm');
    const quantitySelect = document.getElementById('quantity-rhythm');
    const beatTypeText = beatTypeSelect ? beatTypeSelect.options[beatTypeSelect.selectedIndex].text : '未选择';
    const quantityText = quantitySelect ? quantitySelect.value : '未选择';

    // 使用组合键存储不同配置的榜单
    const storageKey = `rhythm_leaderboard_${isMeterMode ? 'meter' : 'rhythm'}_${beatTypeText}_${quantityText}`;

    // 从 localStorage 加载榜单
    const savedLeaderboard = localStorage.getItem(storageKey);
    const leaderboard = savedLeaderboard ? JSON.parse(savedLeaderboard) : [];

    // 添加新记录
    const newRecord = {
        name: userInfo.name,
        school: userInfo.school || '未填写',
        majorClass: userInfo.majorClass || '未填写',
        score: rhythmAppState.score,
        time: rhythmAppState.elapsedTime,
        function: isMeterMode ? 'meter' : 'rhythm',
        beatType: beatTypeText,
        quantity: quantityText,
        date: rhythmAppState.testEndTime ? rhythmAppState.testEndTime.toLocaleString('zh-CN') : new Date().toLocaleString('zh-CN')
    };

    leaderboard.push(newRecord);

    // 排序：先按分数降序，再按用时升序
    leaderboard.sort((a, b) => {
        if (b.score !== a.score) {
            return b.score - a.score; // 分数高的排前面
        }
        return a.time - b.time; // 用时短的排前面
    });

    // 只保留前 10 名
    const top10 = leaderboard.slice(0, 10);

    // 保存到 localStorage
    localStorage.setItem(storageKey, JSON.stringify(top10));

    console.log('风云榜单已更新', top10);
}

// 清空节奏听辨榜单
function clearRhythmLeaderboard() {
    if (confirm('确定要清空风云榜单吗？此操作不可恢复！')) {
        // 判断当前模式
        const isMeterMode = rhythmAppState.currentFunction === 'meter';

        // 获取当前设置
        const beatTypeSelect = document.getElementById('beat-type-rhythm');
        const quantitySelect = document.getElementById('quantity-rhythm');
        const beatTypeText = beatTypeSelect ? beatTypeSelect.options[beatTypeSelect.selectedIndex].text : '未选择';
        const quantityText = quantitySelect ? quantitySelect.value : '未选择';

        // 使用组合键删除对应配置的榜单
        const storageKey = `rhythm_leaderboard_${isMeterMode ? 'meter' : 'rhythm'}_${beatTypeText}_${quantityText}`;
        localStorage.removeItem(storageKey);

        // 重新加载榜单
        loadRhythmLeaderboard();
        alert('榜单已清空');
    }
}

// 开始测试模式
function startRhythmTestMode() {
    if (!rhythmAppState.userInfo.saved) {
        userManager.showSaveStatus('未保存学生信息（可跳过）', 'error');
        setTimeout(() => userManager.hideSaveStatus(), 1800);
    }

    rhythmAppState.currentMode = 'test';
    rhythmAppState.testInProgress = true;
    rhythmAppState.score = 0;
    rhythmAppState.correct = 0;
    rhythmAppState.wrong = 0;
    rhythmAppState.totalQuestions = 0;
    rhythmAppState.errorQuestions = [];
    rhythmAppState.rhythmOccurrences = {}; // 重置重复计数
    rhythmAppState.testStartTime = new Date();

    // 隐藏练习说明
    const practiceInstructions = document.getElementById('practice-instructions-rhythm');
    if (practiceInstructions) practiceInstructions.style.display = 'none';

    // 显示计分板和时间面板
    const statsPanel = document.getElementById('stats-panel-rhythm');
    if (statsPanel) statsPanel.style.display = 'flex';

    const timePanel = document.getElementById('time-panel-rhythm');
    if (timePanel) timePanel.style.display = 'block';

    // 隐藏测试结束内容
    const testEndContent = document.getElementById('rhythm-test-end-content');
    if (testEndContent) testEndContent.style.display = 'none';

    // 恢复五线谱与音符时值输入显示
    const staffContainer = document.getElementById('rhythm-staff-container');
    if (staffContainer) staffContainer.style.display = '';
    const meterInput = document.getElementById('rhythm-meter-input-section');
    if (meterInput) meterInput.style.display = rhythmAppState.currentFunction === 'meter' ? '' : 'none';

    // 显示结束测试按钮
    const endTestBtn = document.getElementById('end-test-btn-rhythm');
    if (endTestBtn) endTestBtn.style.display = 'block';

    // 初始化答案区（创建答题槽位）
    initRhythmAnswerArea();

    // 启动计时器
    startRhythmElapsedTimeTimer();
    startTimeUpdate();

    updateRhythmStats();
    updateRhythmButtonStates();

    // 自动出第一题
    playRandomRhythm();

    updateRhythmStatus('测试已开始，请认真听题并作答');
}

// 结束测试模式
function endRhythmTestMode() {
    rhythmAppState.currentMode = 'practice';
    rhythmAppState.testInProgress = false;
    rhythmAppState.testEndTime = new Date();

    const endBtn = document.getElementById('end-test-btn-rhythm');
    if (endBtn) endBtn.style.display = 'none';

    // 隐藏计分板和计时器
    const statsPanel = document.getElementById('stats-panel-rhythm');
    if (statsPanel) statsPanel.style.display = 'none';

    const timePanel = document.getElementById('time-panel-rhythm');
    if (timePanel) timePanel.style.display = 'none';

    // 停止计时器
    stopRhythmElapsedTimeTimer();
    stopTimeUpdate();

    updateRhythmStatus('测试已结束');

    // 更新风云榜单
    updateRhythmLeaderboard();
    recordModuleTestAssessment('rhythm', rhythmAppState, 100, {
        function: rhythmAppState.currentFunction,
        beatType: rhythmAppState.paramType
    });

    // 测试模式按得分率分层奖励经验
    awardTestXp(rhythmAppState.totalQuestions > 0 ? Math.round(rhythmAppState.correct / rhythmAppState.totalQuestions * 100) : 0);

    // 隐藏钢琴、按钮和练习说明，显示测试结果
    const playControls = document.getElementById('play-controls-rhythm');
    const testEndContent = document.getElementById('rhythm-test-end-content');
    const rhythmTabs = document.querySelector('.rhythm-tabs-section');

    if (playControls) playControls.style.display = 'none';
    if (rhythmTabs) rhythmTabs.style.display = 'none';
    if (testEndContent) testEndContent.style.display = 'block';

    // 显示测试结果分析
    showRhythmTestEndPage();
}

// 更新节奏听辨按钮状态
function updateRhythmButtonStates() {
    const practiceBtn = document.getElementById('practice-btn-rhythm');
    const testBtn = document.getElementById('test-btn-rhythm');
    const endTestBtn = document.getElementById('end-test-btn-rhythm');
    const randomPlayBtn = document.getElementById('random-play-btn-rhythm');
    const playBtn = document.getElementById('play-btn-rhythm');
    const playMelodicBtn = document.getElementById('play-melodic-btn-rhythm');
    const showAnswerBtn = document.getElementById('show-answer-btn-rhythm');

    if (rhythmAppState.currentMode === 'test') {
        if (practiceBtn) practiceBtn.classList.remove('active');
        if (testBtn) testBtn.classList.add('active');
        if (endTestBtn) endTestBtn.style.display = 'block';
        // 测试模式下锁死随机播放、播放上屏和显示答案按钮
        // 注意：重复播放按钮保持可用，允许用户重复听题
        if (randomPlayBtn) randomPlayBtn.disabled = true;
        if (playBtn) playBtn.disabled = false;  // 重复播放按钮保持可用
        if (playMelodicBtn) playMelodicBtn.disabled = true;
        if (showAnswerBtn) showAnswerBtn.disabled = true;
    } else {
        if (practiceBtn) practiceBtn.classList.add('active');
        if (testBtn) testBtn.classList.remove('active');
        if (endTestBtn) endTestBtn.style.display = 'none';
        // 练习模式下启用所有按钮
        if (randomPlayBtn) randomPlayBtn.disabled = false;
        if (playBtn) playBtn.disabled = false;
        if (playMelodicBtn) playMelodicBtn.disabled = false;
        if (showAnswerBtn) showAnswerBtn.disabled = false;
    }
}

// 更新节奏听辨状态消息
function updateRhythmStatus(msg) {
    const statusEl = document.getElementById('status-rhythm');
    if (statusEl) statusEl.textContent = msg;
}

// 显示节奏听辨测试结束页
function showRhythmTestEndPage() {
    console.log('=== 显示节奏听辨测试结束页面 ===');
    console.log('rhythmAppState:', rhythmAppState);

    // 根据当前功能模式更新标题
    const isMeterMode = rhythmAppState.currentFunction === 'meter';
    const testEndTitle = document.getElementById('rhythm-test-end-title');
    if (testEndTitle) {
        testEndTitle.textContent = isMeterMode ? '🎉 节拍听辨测试完成！' : '🎉 节奏型听辨测试完成！';
    }

    // 学生信息 - 从chordAppState同步
    const userInfo = rhythmAppState.userInfo && rhythmAppState.userInfo.saved ? rhythmAppState.userInfo : chordAppState.userInfo;

    const schoolEl = document.getElementById('end-school-rhythm');
    const majorEl = document.getElementById('end-major-class-rhythm');
    const nameEl = document.getElementById('end-name-rhythm');
    const teacherEl = document.getElementById('end-teacher-rhythm');

    if (schoolEl) schoolEl.textContent = (userInfo && userInfo.school) || '未填写';
    if (majorEl) majorEl.textContent = (userInfo && userInfo.majorClass) || '未填写';
    if (nameEl) nameEl.textContent = (userInfo && userInfo.name) || '未填写';
    if (teacherEl) teacherEl.textContent = (userInfo && userInfo.teacher) || '未填写';

    // 总分
    const scoreEl = document.getElementById('end-total-score-rhythm');
    if (scoreEl) scoreEl.textContent = rhythmAppState.score;

    // 填充测试结束时间
    const endTimeEl = document.getElementById('end-time-rhythm');
    if (endTimeEl && rhythmAppState.testEndTime) {
        const endTime = rhythmAppState.testEndTime;
        const year = endTime.getFullYear();
        const month = String(endTime.getMonth() + 1).padStart(2, '0');
        const day = String(endTime.getDate()).padStart(2, '0');
        const hours = String(endTime.getHours()).padStart(2, '0');
        const minutes = String(endTime.getMinutes()).padStart(2, '0');
        const seconds = String(endTime.getSeconds()).padStart(2, '0');
        endTimeEl.textContent = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    }

    // 生成分析内容
    generateRhythmAnalysisContent();

    // 隐藏按钮、练习说明和状态消息
    const playControls = document.getElementById('play-controls-rhythm');
    if (playControls) playControls.style.display = 'none';

    const instructions = document.querySelector('#practice-test-content-rhythm .practice-instructions');
    if (instructions) instructions.style.display = 'none';

    // 隐藏状态消息
    const statusMessage = document.getElementById('status-rhythm');
    if (statusMessage) statusMessage.style.display = 'none';

    // 隐藏记分板和时间面板
    const statsPanel = document.getElementById('stats-panel-rhythm');
    if (statsPanel) statsPanel.style.display = 'none';

    const timePanel = document.getElementById('time-panel-rhythm');
    if (timePanel) timePanel.style.display = 'none';

    // 隐藏节奏型选项卡区域
    const rhythmTabsSection = document.querySelector('.rhythm-tabs-section');
    if (rhythmTabsSection) rhythmTabsSection.style.display = 'none';

    // 隐藏答案槽位区域
    const answerArea = document.getElementById('rhythm-answer-area');
    if (answerArea) answerArea.style.display = 'none';

    // 隐藏五线谱（测试结束页不需要五线谱答案）
    const staffContainer = document.getElementById('rhythm-staff-container');
    if (staffContainer) staffContainer.style.display = 'none';

    // 隐藏音符时值输入区（节拍模式）
    const meterInput = document.getElementById('rhythm-meter-input-section');
    if (meterInput) meterInput.style.display = 'none';

    // 显示测试结束内容
    const testEndContent = document.getElementById('rhythm-test-end-content');
    if (testEndContent) testEndContent.style.display = 'block';

    console.log('测试结果已设置:', {
        score: rhythmAppState.score,
        correct: rhythmAppState.correct,
        wrong: rhythmAppState.wrong,
        total: rhythmAppState.totalQuestions
    });

    console.log('=== 节奏听辨测试结束页面显示完成 ===');
}

// 生成节奏听辨测试分析内容
function generateRhythmAnalysisContent() {
    const analysisContent = document.getElementById('analysis-content-rhythm');
    if (!analysisContent) return;

    let analysisHTML = '';

    // 根据当前功能模式确定名称
    const isMeterMode = rhythmAppState.currentFunction === 'meter';
    const featureName = isMeterMode ? '节拍听辨' : '节奏型听辨';

    // 成绩统计
    analysisHTML += `<div class="analysis-section">`;
    analysisHTML += `<h4>成绩统计</h4>`;

    // 第一行：总题数 + 正确题数 + 错误题数
    analysisHTML += `<div class="stats-row">`;
    analysisHTML += `<span><strong>总题数：</strong>${rhythmAppState.totalQuestions} 题</span>`;
    analysisHTML += `<span><strong>正确题数：</strong>${rhythmAppState.correct} 题</span>`;
    analysisHTML += `<span><strong>错误题数：</strong>${rhythmAppState.wrong} 题</span>`;
    analysisHTML += `</div>`;

    // 第二行：正确率 + 用时
    const accuracy = rhythmAppState.totalQuestions > 0
        ? ((rhythmAppState.correct / rhythmAppState.totalQuestions) * 100).toFixed(1)
        : 0;
    const elapsedSeconds = rhythmAppState.elapsedTime || 0;
    const minutes = Math.floor(elapsedSeconds / 60);
    const seconds = (elapsedSeconds % 60).toFixed(2);
    const timeStr = `${minutes.toString().padStart(2, '0')}:${seconds.padStart(5, '0')}`;

    analysisHTML += `<div class="stats-row">`;
    analysisHTML += `<span><strong>正确率：</strong>${accuracy}%</span>`;
    analysisHTML += `<span><strong>用时：</strong>${timeStr}</span>`;
    analysisHTML += `</div>`;

    analysisHTML += `</div>`;

    // 测试评语（根据得分生成）
    if (rhythmAppState.score === 100) {
        analysisHTML += `
            <div class="analysis-section">
                <h4>🎉 完美表现！</h4>
                <p>您在本次${featureName}测试中获得了满分！表现非常出色！</p>
                <p>建议您可以尝试更复杂的${isMeterMode ? '节拍组合' : '节奏型'}，继续挑战自己。</p>
            </div>
        `;
    } else if (rhythmAppState.score >= 80) {
        analysisHTML += `
            <div class="analysis-section">
                <h4>👍 优秀表现</h4>
                <p>您在本次${featureName}测试中表现优秀，得分 ${rhythmAppState.score} 分。</p>
                <p>建议继续练习，争取获得更高分数。</p>
            </div>
        `;
    } else if (rhythmAppState.score >= 60) {
        analysisHTML += `
            <div class="analysis-section">
                <h4>✅ 良好基础</h4>
                <p>您在本次${featureName}测试中表现良好，得分 ${rhythmAppState.score} 分。</p>
                <p>建议加强练习，特别是对容易混淆的${isMeterMode ? '节拍组合' : '节奏型'}进行专项训练。</p>
            </div>
        `;
    } else {
        analysisHTML += `
            <div class="analysis-section">
                <h4>💪 需要加强</h4>
                <p>您在本次${featureName}测试中得分 ${rhythmAppState.score} 分，需要加强练习。</p>
                <p>${isMeterMode ? '节拍听辨是音乐学习的重要基础，建议从简单的2/4拍开始练习，逐步过渡到3/4拍。' : '节奏听辨是音乐学习的基础，建议从简单的一拍节奏型开始练习。'}</p>
                <p>坚持每天练习，您的${isMeterMode ? '节拍' : '节奏'}听辨能力会逐步提高。</p>
            </div>
        `;
    }

    // 错误分析
    if (rhythmAppState.errorQuestions && rhythmAppState.errorQuestions.length > 0) {
        analysisHTML += `
            <div class="analysis-section">
                <h4>📝 错误分析</h4>
                <p>您在 ${rhythmAppState.errorQuestions.length} 道题目中出现了错误，以下是详细分析：</p>
            </div>
        `;

        rhythmAppState.errorQuestions.forEach((error, index) => {
            // 根据模式获取正确的数据结构
            let correctPattern, userAnswer;

            if (isMeterMode) {
                // 节拍听辨模式：error.correct是题目对象，error.selected是二维数组
                correctPattern = error.correct.pattern || error.correct;
                userAnswer = error.selected;
            } else {
                // 节奏型听辨模式：error.correct是题目对象，error.selected是一维数组
                correctPattern = error.correct.pattern || error.correct;
                userAnswer = error.selected;
            }

            // 根据模式格式化显示
            let correctText, userText;
            if (isMeterMode) {
                // 节拍听辨模式：二维数组
                correctText = correctPattern.map(m => m.join(' + ')).join(' | ');
                userText = userAnswer.map(m => m.join(' + ')).join(' | ');
            } else {
                // 节奏型听辨模式：一维数组
                correctText = correctPattern.join(' | ');
                userText = userAnswer.join(' | ');
            }

            analysisHTML += `
                <div class="wrong-answer-item" style="margin: 8px 0; padding: 8px; background: rgba(255,255,255,0.05); border-radius: 5px;">
                    <div style="color: #FFB74D; margin-bottom: 4px;"><strong>第${index + 1}题：</strong></div>
                    <div style="color: #ef5350; margin-bottom: 2px;">您的答案: ${userText}</div>
                    <div style="color: #66bb6a;">正确答案: ${correctText}</div>
                </div>
            `;
        });
    }

    // 鼓励语
    let encouragement = '';
    if (rhythmAppState.score === 100) {
        encouragement = '🎉 太棒了！您已接近完美，继续保持！';
    } else if (rhythmAppState.score >= 80) {
        encouragement = '👍 优秀表现，请继续巩固与提高！';
    } else if (rhythmAppState.score >= 60) {
        encouragement = '📈 良好基础，继续练习会更稳固成绩！';
    } else {
        encouragement = '💪 别气馁，多练习、分步骤攻克弱项！';
    }
    analysisHTML += `<div class="analysis-section"><h4>鼓励语</h4><p>${encouragement}</p></div>`;

    analysisContent.innerHTML = analysisHTML;
}

// 选择节奏
// 选择节奏型（点击节奏按钮时调用）
async function selectRhythm(rhythm, btn) {
    // 立即高亮按钮（无论练习还是测试模式）
    if (btn) {
        btn.classList.add('active-highlight');
        setTimeout(() => {
            btn.classList.remove('active-highlight');
        }, 300); // 300ms后移除高亮
    }

    // 练习模式：播放节奏声音（题目播放中不叠加播放，避免混响）
    if (rhythmAppState.currentMode === 'practice' && !rhythmAppState.isPlaying) {
        try {
            await Tone.start();

            // 获取节奏型的音符序列
            const rhythmNotes = getRhythmNotesByName(rhythm);
            if (rhythmNotes) {
                // 构建节奏对象
                const rhythmObj = {
                    notes: rhythmNotes,
                    pattern: rhythmNotes
                };

                // 播放节奏（异步播放，不阻塞UI）
                playRhythmSequence(rhythmObj);
            }
        } catch (error) {
            console.error('播放节奏失败:', error);
        }
    }

    // 只有在有激活槽位时才记录答案
    if (rhythmAppState.activeSlotIndex >= 0) {
        const slots = document.querySelectorAll('.rhythm-answer-slot');
        const targetIndex = rhythmAppState.activeSlotIndex;

        if (targetIndex >= slots.length) {
            updateRhythmStatus('槽位索引无效，请重新点击槽位');
            return;
        }

        // 判断是否为节拍听辨模式
        const isMeterMode = rhythmAppState.currentFunction === 'meter';

        if (isMeterMode) {
            // 节拍听辨模式：支持一个小节选择多个节奏型
            const targetSlot = slots[targetIndex];
            const currentBeats = rhythmAppState.measureBeatsFilled[targetIndex];
            const rhythmBeats = getRhythmBeats(rhythm);
            const maxBeats = rhythmAppState.meterBeatsPerMeasure;

            // 检查是否超出小节容量
            if (currentBeats + rhythmBeats > maxBeats) {
                updateRhythmStatus(`️ 超出小节容量！当前小节已${currentBeats}拍，选择的节奏型为${rhythmBeats}拍，总共${maxBeats}拍`);
                return;
            }

            // 添加节奏型到当前小节
            rhythmAppState.measureRhythms[targetIndex].push(rhythm);
            rhythmAppState.measureBeatsFilled[targetIndex] += rhythmBeats;

            // 更新槽位显示
            const rhythmsInMeasure = rhythmAppState.measureRhythms[targetIndex];
            const displayText = `您：${rhythmsInMeasure.join(' + ')}`;
            targetSlot.textContent = displayText;
            targetSlot.classList.add('filled');

            // 更新状态提示
            const filledBeats = rhythmAppState.measureBeatsFilled[targetIndex];
            if (filledBeats === maxBeats) {
                // 小节填满，自动跳到下一个槽位
                updateRhythmStatus(`✅ 第 ${targetIndex + 1} 小节已完成（${filledBeats}拍）`);

                // 尝试激活下一个槽位
                if (targetIndex + 1 < slots.length) {
                    setTimeout(() => {
                        activateSlot(targetIndex + 1);
                    }, 300);
                } else {
                    // 所有小节都填满了
                    rhythmAppState.activeSlotIndex = -1;
                    slots.forEach(slot => slot.classList.remove('slot-active'));
                    updateRhythmStatus('🎉 所有小节已完成，请提交答案！');
                }
            } else {
                // 小节未填满，保持激活状态
                updateRhythmStatus(`已选择：${rhythm}（当前小节${filledBeats}/${maxBeats}拍）`);
            }

            // 更新selectedRhythms用于提交验证
            rhythmAppState.selectedRhythms[targetIndex] = rhythmAppState.measureRhythms[targetIndex];
        } else {
            // 节奏型听辨模式：一个槽位一个节奏型
            const targetSlot = slots[targetIndex];
            targetSlot.textContent = `您：${rhythm}`;
            targetSlot.classList.add('filled');
            rhythmAppState.selectedRhythms[targetIndex] = rhythm;
            updateRhythmStatus(`已选择：${rhythm}`);

            // 自动点亮下一个节奏选择槽位
            if (targetIndex + 1 < slots.length) {
                setTimeout(() => activateSlot(targetIndex + 1), 200);
            } else {
                rhythmAppState.activeSlotIndex = -1;
                slots.forEach(slot => slot.classList.remove('slot-active'));
                updateRhythmStatus('🎉 所有节奏已选择完毕，请提交答案！');
            }
        }
    } else {
        updateRhythmStatus('请先点击一个答案槽位以激活上屏记录');
    }

    renderRhythmStaff();
    scrollRhythmStaffIntoView();
}

// 更新节奏听辨统计
function updateRhythmStats() {
    const scoreEl = document.getElementById('score-rhythm');
    const correctEl = document.getElementById('correct-rhythm');
    const wrongEl = document.getElementById('wrong-rhythm');
    const progressEl = document.getElementById('progress-rhythm');

    if (scoreEl) scoreEl.textContent = rhythmAppState.score;
    if (correctEl) correctEl.textContent = rhythmAppState.correct;
    if (wrongEl) wrongEl.textContent = rhythmAppState.wrong;
    if (progressEl) progressEl.textContent = `${rhythmAppState.totalQuestions}题`;
}

// 启动用时计时器
function startRhythmElapsedTimeTimer() {
    rhythmAppState.elapsedTime = 0;
    rhythmAppState.elapsedTimeTimer = setInterval(() => {
        rhythmAppState.elapsedTime += 0.01;
    }, 10);
}

// 停止用时计时器
function stopRhythmElapsedTimeTimer() {
    if (rhythmAppState.elapsedTimeTimer) {
        clearInterval(rhythmAppState.elapsedTimeTimer);
        rhythmAppState.elapsedTimeTimer = null;
    }
}

// 五线谱渲染已移除 — 使用文本上屏显示替代。
// （保留占位以便未来按需恢复复杂渲染）

// ==================== 节奏播放功能 ====================

// 播放用户已选择的节奏（上屏节奏）
async function playSelectedRhythm() {
    if (rhythmAppState.isPlaying) return;

    const descriptors = getCurrentRhythmSelections();
    if (!descriptors.length) {
        updateRhythmStatus('请先选择节奏！');
        return;
    }

    try {
        await Tone.start();
        rhythmAppState.isPlaying = true;
        await playRhythmSequence({ notes: descriptors });
        updateRhythmStatus('已播放上屏节奏');
    } catch (error) {
        console.error('播放上屏节奏失败:', error);
        updateRhythmStatus('播放失败，请重试');
    } finally {
        rhythmAppState.isPlaying = false;
    }
}

// 播放随机节奏
async function playRandomRhythm() {
    if (rhythmAppState.isPlaying) return;

    try {
        // 确保 AudioContext 已激活
        await Tone.start();

        rhythmAppState.isPlaying = true;

        // 生成随机节奏
        const rhythm = generateRandomRhythm();
        rhythmAppState.currentRhythm = rhythm;

        // 初始化答案区（清空之前的答案）
        initRhythmAnswerArea();

        // 自动点亮第1个答题槽位（节奏型/节拍听辨通用）
        activateSlot(0);

        // （已移除五线谱渲染，保持界面简洁）

        // 播放节奏
        await playRhythmSequence(rhythm);

        updateRhythmStatus('节奏已播放，请选择对应的节奏型');

    } catch (error) {
        console.error('播放节奏失败:', error);
        updateRhythmStatus('播放失败，请重试');
    } finally {
        rhythmAppState.isPlaying = false;
    }
}

// 生成随机节奏（根据拍型和数量）
function generateRandomRhythm() {
    // 获取用户选择的参数
    const beatType = document.getElementById('beat-type-rhythm')?.value || '1';
    const quantity = parseInt(document.getElementById('quantity-rhythm')?.value) || 4;

    // 判断是否为节拍听辨模式
    const isMeterMode = rhythmAppState.currentFunction === 'meter';

    let pattern; // 正确答案的节奏型序列

    if (isMeterMode) {
        // 节拍听辨模式：生成含休止符的时值单元组合
        const beatsPerMeasure = parseInt(beatType); // 2或3
        const measureCount = quantity; // 2或4

        // 加权候选（四分/八分更常见，二分/十六分/附点/三连音次之）
        const pool = ['q', 'q', '8', '8', '16', 'h', 'q.', '8.', 'h.', 'triplet'];

        const measures = [];
        const allNotes = [];
        let totalRests = 0; // 每题最多2个休止符
        for (let m = 0; m < measureCount; m++) {
            const measureUnits = [];
            let remaining = beatsPerMeasure;
            let safety = 0;
            while (remaining > 0.001 && safety++ < 20) {
                const candidates = pool.filter(d => {
                    const b = d === 'triplet' ? 1 : METER_DURATION_UNITS[d].beats;
                    return b <= remaining + 0.001;
                });
                const chosen = candidates.length ? candidates : ['q'];
                const dur = chosen[Math.floor(Math.random() * chosen.length)];

                if (dur === 'triplet') {
                    // 三连音：3个八分三连音 = 1拍（生成时不含休止，保持简单）
                    for (let k = 0; k < 3; k++) {
                        const unit = makeMeterUnit('triplet', false);
                        measureUnits.push(unit);
                        allNotes.push({ duration: 'triplet', beats: 1 / 3, dots: 0, rest: false });
                    }
                    remaining -= 1;
                } else {
                    const beats = METER_DURATION_UNITS[dur].beats;
                    // 每小节第1拍（强拍）不能出休止符
                    const isDownbeat = Math.abs(remaining - beatsPerMeasure) < 0.001;
                    const rest = !isDownbeat && totalRests < 2 && Math.random() < 0.35;
                    if (rest) totalRests++;
                    const unit = makeMeterUnit(dur, rest);
                    measureUnits.push(unit);
                    allNotes.push({ duration: unit.duration, beats: unit.beats, dots: unit.dots, rest: unit.rest });
                    remaining -= beats;
                }
            }
            measures.push(measureUnits);
        }

        return {
            beatType: beatType,
            quantity: measureCount,
            measures: measureCount,
            timeSignature: `${beatsPerMeasure}/4`,
            name: measures.map(m => m.map(u => u.label).join(' + ')).join(' | '),
            notes: allNotes,
            pattern: measures
        };
    } else {
        // 节奏型听辨模式：原有逻辑
        // 根据拍型选择对应的节奏型
        let rhythmNames;
        if (beatType === '1') {
            // 一拍节奏型（9种）
            rhythmNames = [
                '四分', '2个八分', '4个十六分', '前十六', '后十六',
                '小切分', '小附点', '小后附点', '三连音'
            ];
        } else if (beatType === '2') {
            // 二拍节奏型（9种）
            rhythmNames = [
                '二分', '八分大切分', '十六分大切分', '前十六大切分', '后十六大切分',
                '八分大附点', '八分大后附点', '十六分大附点', '十六分大后附点'
            ];
        } else {
            // 默认使用一拍节奏型
            rhythmNames = [
                '四分', '2个八分', '4个十六分', '前十六', '后十六',
                '小切分', '小附点', '小后附点', '三连音'
            ];
        }

        // 根据数量选择节奏型（优先选出现次数最少的，避免重复）
        const selectedRhythms = [];
        for (let i = 0; i < quantity; i++) {
            const minCount = Math.min(...rhythmNames.map(n => rhythmAppState.rhythmOccurrences[n] || 0));
            const leastUsed = rhythmNames.filter(n => (rhythmAppState.rhythmOccurrences[n] || 0) === minCount);
            const randomIndex = Math.floor(Math.random() * leastUsed.length);
            const chosen = leastUsed[randomIndex];
            selectedRhythms.push(chosen);
            rhythmAppState.rhythmOccurrences[chosen] = (rhythmAppState.rhythmOccurrences[chosen] || 0) + 1;
        }

        // 从映射表获取所有节奏型的音符序列
        const allNotes = [];
        selectedRhythms.forEach(rhythmName => {
            const notes = RHYTHM_DURATION_MAP[rhythmName];
            if (notes) {
                allNotes.push(...notes);
            }
        });

        return {
            beatType: beatType,
            quantity: quantity,
            measures: 1,
            timeSignature: '4/4',
            name: selectedRhythms.join(' + '), // 显示所有节奏型名称
            notes: allNotes, // 所有音符序列
            pattern: selectedRhythms // 节奏名称数组，用于答案比较
        };
    }
}

// ==================== 节奏型时值规则映射表 ====================
// 以四分音符为1拍基准
const RHYTHM_DURATION_MAP = {
    // ===== 一、1拍节奏型（每个节奏型总时值 = 1拍）=====

    // 1. 四分 = 1拍（单个四分音符）
    '四分': [
        { duration: 'q', beats: 1, description: '四分音符' }
    ],

    // 2. 2个八分 = 0.5拍 + 0.5拍 = 1拍（两个八分音符）
    '2个八分': [
        { duration: '8', beats: 0.5, description: '八分音符' },
        { duration: '8', beats: 0.5, description: '八分音符' }
    ],

    // 3. 4个十六分 = 0.25拍 × 4 = 1拍（四个十六分音符）
    '4个十六分': [
        { duration: '16', beats: 0.25, description: '十六分音符' },
        { duration: '16', beats: 0.25, description: '十六分音符' },
        { duration: '16', beats: 0.25, description: '十六分音符' },
        { duration: '16', beats: 0.25, description: '十六分音符' }
    ],

    // 4. 前十六 = 0.25拍 + 0.25拍 + 0.5拍 = 1拍（两个十六分音符 + 一个八分音符）
    '前十六': [
        { duration: '16', beats: 0.25, description: '十六分音符' },
        { duration: '16', beats: 0.25, description: '十六分音符' },
        { duration: '8', beats: 0.5, description: '八分音符' }
    ],

    // 5. 后十六 = 0.5拍 + 0.25拍 + 0.25拍 = 1拍（一个八分音符 + 两个十六分音符）
    '后十六': [
        { duration: '8', beats: 0.5, description: '八分音符' },
        { duration: '16', beats: 0.25, description: '十六分音符' },
        { duration: '16', beats: 0.25, description: '十六分音符' }
    ],

    // 6. 小切分 = 0.25拍 + 0.5拍 + 0.25拍 = 1拍（十六分 + 八分 + 十六分）
    '小切分': [
        { duration: '16', beats: 0.25, description: '十六分音符' },
        { duration: '8', beats: 0.5, description: '八分音符' },
        { duration: '16', beats: 0.25, description: '十六分音符' }
    ],

    // 7. 小附点 = 0.75拍 + 0.25拍 = 1拍（附点八分（0.5拍+ 0.25拍=0.75拍）+ 十六分（0.25拍））
    '小附点': [
        { duration: '8', beats: 0.75, dots: 1, description: '附点八分音符' },
        { duration: '16', beats: 0.25, description: '十六分音符' }
    ],

    // 8. 小后附点 = 0.25拍 + 0.75拍 = 1拍（十六分（0.25拍）+ 附点八分（0.5拍+ 0.25拍=0.75拍））
    '小后附点': [
        { duration: '16', beats: 0.25, description: '十六分音符' },
        { duration: '8', beats: 0.75, dots: 1, description: '附点八分音符' }
    ],

    // 9. 三连音 = 1/3拍 × 3 = 1拍（三个均等的音符，每个占1/3拍）
    '三连音': [
        { duration: 'triplet', beats: 1 / 3, description: '三连音音符' },
        { duration: 'triplet', beats: 1 / 3, description: '三连音音符' },
        { duration: 'triplet', beats: 1 / 3, description: '三连音音符' }
    ],

    // ===== 二、2拍节奏型（每个节奏型总时值 = 2拍）=====

    // 1. 二分 = 2拍（单个二分音符）
    '二分': [
        { duration: 'h', beats: 2, description: '二分音符' }
    ],

    // 2. 八分大切分 = 0.5拍 + 1拍 + 0.5拍 = 2拍（八分 + 四分 + 八分）
    '八分大切分': [
        { duration: '8', beats: 0.5, description: '八分音符' },
        { duration: 'q', beats: 1, description: '四分音符' },
        { duration: '8', beats: 0.5, description: '八分音符' }
    ],

    // 3. 十六分大切分 = 0.25拍 + 0.25拍 + 1拍 + 0.25拍 + 0.25拍 = 2拍（两个十六分 + 四分 + 两个十六分）
    '十六分大切分': [
        { duration: '16', beats: 0.25, description: '十六分音符' },
        { duration: '16', beats: 0.25, description: '十六分音符' },
        { duration: 'q', beats: 1, description: '四分音符' },
        { duration: '16', beats: 0.25, description: '十六分音符' },
        { duration: '16', beats: 0.25, description: '十六分音符' }
    ],

    // 4. 前十六大切分 = 0.25拍 + 0.25拍 + 1拍 + 0.5拍 = 2拍（两个十六分 + 四分 + 八分）
    '前十六大切分': [
        { duration: '16', beats: 0.25, description: '十六分音符' },
        { duration: '16', beats: 0.25, description: '十六分音符' },
        { duration: 'q', beats: 1, description: '四分音符' },
        { duration: '8', beats: 0.5, description: '八分音符' }
    ],

    // 5. 后十六大切分 = 0.5拍 + 1拍 + 0.25拍 + 0.25拍 = 2拍（八分 + 四分 + 两个十六分）
    '后十六大切分': [
        { duration: '8', beats: 0.5, description: '八分音符' },
        { duration: 'q', beats: 1, description: '四分音符' },
        { duration: '16', beats: 0.25, description: '十六分音符' },
        { duration: '16', beats: 0.25, description: '十六分音符' }
    ],

    // 6. 八分大附点 = 1.5拍 + 0.5拍 = 2拍（附点四分（1拍 + 0.5拍=1.5拍）+ 八分（0.5拍））
    '八分大附点': [
        { duration: 'q', beats: 1.5, dots: 1, description: '附点四分音符' },
        { duration: '8', beats: 0.5, description: '八分音符' }
    ],

    // 7. 八分大后附点 = 0.5拍 + 1.5拍 = 2拍（八分（0.5拍）+ 附点四分（1拍 + 0.5拍=1.5拍））
    '八分大后附点': [
        { duration: '8', beats: 0.5, description: '八分音符' },
        { duration: 'q', beats: 1.5, dots: 1, description: '附点四分音符' }
    ],

    // 8. 十六分大附点 = 1.5拍 + 0.25拍 + 0.25拍 = 2拍（附点四分（1拍 + 0.5拍=1.5拍）+ 两个十六分（0.25拍 + 0.25拍））
    '十六分大附点': [
        { duration: 'q', beats: 1.5, dots: 1, description: '附点四分音符' },
        { duration: '16', beats: 0.25, description: '十六分音符' },
        { duration: '16', beats: 0.25, description: '十六分音符' }
    ],

    // 9. 十六分大后附点 = 0.25拍 + 0.25拍 + 1.5拍 = 2拍（两个十六分（0.25拍 + 0.25拍）+ 附点四分（1拍 + 0.5拍=1.5拍））
    '十六分大后附点': [
        { duration: '16', beats: 0.25, description: '十六分音符' },
        { duration: '16', beats: 0.25, description: '十六分音符' },
        { duration: 'q', beats: 1.5, dots: 1, description: '附点四分音符' }
    ],

    // ===== 三、单个音符时值（用于旋律输入）=====

    // 全音 = 4拍
    '全音': [
        { duration: 'w', beats: 4, description: '全音音符' }
    ],

    // 八分 = 0.5拍
    '八分': [
        { duration: '8', beats: 0.5, description: '八分音符' }
    ],

    // 十六分 = 0.25拍
    '十六分': [
        { duration: '16', beats: 0.25, description: '十六分音符' }
    ],

    // 附点二分 = 3拍
    '附点二分': [
        { duration: 'h', beats: 3, dots: 1, description: '附点二分音符' }
    ],

    // 附点四分 = 1.5拍
    '附点四分': [
        { duration: 'q', beats: 1.5, dots: 1, description: '附点四分音符' }
    ],

    // 附点八分 = 0.75拍
    '附点八分': [
        { duration: '8', beats: 0.75, dots: 1, description: '附点八分音符' }
    ]
};

// 根据节奏型名称获取音符序列
function getRhythmNotesByName(rhythmName) {
    const pattern = RHYTHM_DURATION_MAP[rhythmName];
    if (!pattern) {
        console.warn(`未找到节奏型: ${rhythmName}`);
        return null;
    }

    // 转换为播放格式
    return pattern.map(note => ({
        duration: note.duration,
        beats: note.beats,
        dots: note.dots || 0,
        keys: ['b/4'], // 默认使用C4音高
        description: note.description
    }));
}

// 计算节奏重音音量：强拍最响、切分音次之、正拍中等、后半拍最轻
function getRhythmAccentVolume(beatPos, beatsPerMeasure, noteBeats) {
    const posInMeasure = ((beatPos % beatsPerMeasure) + beatsPerMeasure) % beatsPerMeasure;
    const onDownbeat = posInMeasure < 0.001;
    const onBeat = Math.abs(posInMeasure - Math.round(posInMeasure)) < 0.001;
    const isSyncopated = !onBeat && noteBeats >= 0.5; // 后半拍起且时值不短 → 切分音

    if (onDownbeat) return 0.92;   // 强拍（每小节第1拍）
    if (isSyncopated) return 0.82; // 切分音（强调）
    if (onBeat) return 0.66;       // 其他正拍
    return 0.5;                    // 后半拍（弱）
}

// 播放节奏序列
async function playRhythmSequence(rhythm) {
    const bpm = getModuleBpm('rhythm');
    const beatDuration = 60 / bpm; // 每拍的时长（秒）

    // 每小节拍数（用于强弱拍重音）
    let beatsPerMeasure = 4;
    if (rhythm.timeSignature) {
        beatsPerMeasure = parseInt(rhythm.timeSignature.split('/')[0]) || 4;
    } else if (rhythmAppState.currentFunction === 'meter') {
        beatsPerMeasure = rhythmAppState.meterBeatsPerMeasure || 4;
    }

    let currentBeat = 0; // 当前累计拍（四分音符=1拍）

    // 播放每个音符
    for (const note of rhythm.notes) {
        let noteBeats;

        // 优先使用 beats 属性（如果存在）
        if (note.beats !== undefined) {
            noteBeats = note.beats;
        } else {
            // 否则使用 duration 解析
            let durationMultiplier = 1;
            switch (note.duration) {
                case 'w': durationMultiplier = 4; break;
                case 'h': durationMultiplier = 2; break;
                case 'q': durationMultiplier = 1; break;
                case '8': durationMultiplier = 0.5; break;
                case '16': durationMultiplier = 0.25; break;
                case 'triplet': durationMultiplier = 1 / 3; break; // 三连音：每个音符占1/3拍
                default: durationMultiplier = 1;
            }

            // 如果有附点，增加50%
            if (note.dots) {
                durationMultiplier *= 1.5;
            }

            noteBeats = durationMultiplier;
        }

        const noteDuration = beatDuration * noteBeats;

        // 休止符不发声，只等待；其余按强弱拍重音播放
        if (!note.rest) {
            const volume = getRhythmAccentVolume(currentBeat, beatsPerMeasure, noteBeats);
            playNoteWithWebAudio('C4', noteDuration, volume);
        }

        // 更新当前拍
        currentBeat += noteBeats;

        // 等待音符播放完成
        await new Promise(resolve => setTimeout(resolve, noteDuration * 1000));
    }

    // 额外等待一点时间确保声音完全播放
    await new Promise(resolve => setTimeout(resolve, 100));
}

// 重复播放节奏
async function repeatRhythm() {
    if (!rhythmAppState.currentRhythm) {
        updateRhythmStatus('请先点击“随机播放”生成题目');
        return;
    }
    if (rhythmAppState.isPlaying) return;

    try {
        rhythmAppState.isPlaying = true;
        await playRhythmSequence(rhythmAppState.currentRhythm);
        updateRhythmStatus('节奏已重复播放');
    } catch (e) {
        console.error('重复播放失败:', e);
    } finally {
        rhythmAppState.isPlaying = false;
    }
}

// 提交节奏答案
function submitRhythmAnswer() {
    if (!rhythmAppState.currentRhythm) {
        updateRhythmStatus('请先播放一个节奏！');
        return;
    }

    // 清除所有槽位的样式（如果之前提交过答案）
    const allSlots = document.querySelectorAll('.rhythm-answer-slot');
    allSlots.forEach(slot => {
        slot.style.background = '';
        slot.style.borderColor = '';
    });

    // 判断是否为节拍听辨模式
    const isMeterMode = rhythmAppState.currentFunction === 'meter';

    if (isMeterMode) {
        // 节拍听辨模式：检查每个小节的节奏型数组是否匹配
        // 检查是否所有小节都已填写
        const allMeasuresFilled = rhythmAppState.measureRhythms.every(measure => measure.length > 0);
        if (!allMeasuresFilled) {
            updateRhythmStatus('请先填写所有小节！');
            return;
        }

        // 获取正确答案（当前题目的pattern）
        const correctPattern = rhythmAppState.currentRhythm.pattern;

        // 比较每个小节的节奏型
        let allCorrect = true;
        const slots = document.querySelectorAll('.rhythm-answer-slot');

        rhythmAppState.measureRhythms.forEach((userMeasure, index) => {
            const correctMeasure = correctPattern[index]; // 正确答案的时值单元数组

            // 比较两个数组是否相同（顺序和内容都要匹配）
            const isMeasureCorrect = userMeasure.length === correctMeasure.length &&
                userMeasure.every((u, i) => meterUnitsEqual(u, correctMeasure[i]));

            if (!isMeasureCorrect) {
                allCorrect = false;
            }

            // 显示对比结果
            const slot = slots[index];
            const userText = userMeasure.map(u => meterUnitLabel(u)).join(' + ');
            const correctText = correctMeasure.map(u => meterUnitLabel(u)).join(' + ');
            slot.textContent = `您：${userText} → 正确：${correctText}`;

            // 根据正确性设置样式
            if (isMeasureCorrect) {
                slot.style.background = 'rgba(76, 175, 80, 0.15)';
                slot.style.borderColor = '#4CAF50';
            } else {
                slot.style.background = 'rgba(244, 67, 54, 0.15)';
                slot.style.borderColor = '#F44336';
            }
        });

        // 记录学习数据（节拍听辨模式）
        learningManager.recordResult('rhythm', {
            question: `节拍模式 - ${rhythmAppState.currentRhythm.beatType || '未知'}`,
            correct: allCorrect,
            userAnswer: rhythmAppState.measureRhythms.map(m => m.map(u => meterUnitLabel(u)).join('+')).join(' | '),
            correctAnswer: correctPattern.map(m => m.map(u => meterUnitLabel(u)).join('+')).join(' | '),
            mode: 'meter',
            difficulty: rhythmAppState.difficulty || 1,
            learningMode: rhythmAppState.currentMode || 'practice'
        });

        // 更新状态和统计
        if (rhythmAppState.currentMode === 'test') {
            rhythmAppState.totalQuestions++;

            if (allCorrect) {
                rhythmAppState.correct++;
                rhythmAppState.score += 5;
                updateRhythmStatus(`✅ 回答正确！+5分`);
            } else {
                rhythmAppState.wrong++;
                rhythmAppState.errorQuestions.push({
                    correct: rhythmAppState.currentRhythm,
                    selected: rhythmAppState.measureRhythms
                });
                updateRhythmStatus(`❌ 回答错误`);
            }

            updateRhythmStats();

            // 检查是否达到20题
            if (rhythmAppState.totalQuestions >= 20) {
                setTimeout(() => {
                    endRhythmTestMode();
                }, 3000);
            } else {
                // 自动出下一题
                setTimeout(() => {
                    playRandomRhythm();
                }, 3000);
            }
        } else {
            // 练习模式
            if (allCorrect) {
                updateRhythmStatus('✅ 回答正确！');
            } else {
                updateRhythmStatus('❌ 回答错误，请再试一次');
            }
        }
    } else {
        // 节奏型听辨模式：原有逻辑
        // 检查是否已选择所有节奏
        if (!rhythmAppState.selectedRhythms || rhythmAppState.selectedRhythms.some(r => r === null)) {
            updateRhythmStatus('请先选择所有节奏！');
            return;
        }

        // 比较答案
        const correctPattern = rhythmAppState.currentRhythm.pattern;
        const isAllCorrect = rhythmAppState.selectedRhythms.every((selected, index) => selected === correctPattern[index]);

        // 记录学习数据（节奏型听辨模式）
        learningManager.recordResult('rhythm', {
            question: `节奏模式 - ${rhythmAppState.currentRhythm.type || '未知'}`,
            correct: isAllCorrect,
            userAnswer: rhythmAppState.selectedRhythms.join(', '),
            correctAnswer: correctPattern.join(', '),
            mode: 'rhythm',
            difficulty: rhythmAppState.difficulty || 1,
            learningMode: rhythmAppState.currentMode || 'practice'
        });

        if (rhythmAppState.currentMode === 'test') {
            rhythmAppState.totalQuestions++;

            if (isAllCorrect) {
                rhythmAppState.correct++;
                rhythmAppState.score += 5;
                updateRhythmStatus(`✅ 回答正确！+5分`);
            } else {
                rhythmAppState.wrong++;
                rhythmAppState.errorQuestions.push({
                    correct: rhythmAppState.currentRhythm,
                    selected: rhythmAppState.selectedRhythms
                });
                updateRhythmStatus(`❌ 回答错误`);
            }

            updateRhythmStats();

            // 显示每个槽位的对比结果
            const slots = document.querySelectorAll('.rhythm-answer-slot');
            slots.forEach((slot, index) => {
                const userAnswer = rhythmAppState.selectedRhythms[index];
                const correctAnswer = correctPattern[index];
                slot.textContent = `您：${userAnswer} → 正确：${correctAnswer}`;

                // 根据正确性设置样式（柔和的颜色，与桔色主题协调）
                if (userAnswer === correctAnswer) {
                    // 正确：柔和的绿色
                    slot.style.background = 'rgba(76, 175, 80, 0.15)';
                    slot.style.borderColor = '#4CAF50';
                } else {
                    // 错误：柔和的红色
                    slot.style.background = 'rgba(244, 67, 54, 0.15)';
                    slot.style.borderColor = '#F44336';
                }
            });

            // 检查是否达到20题
            if (rhythmAppState.totalQuestions >= 20) {
                setTimeout(() => {
                    endRhythmTestMode();
                }, 3000);
            } else {
                // 自动出下一题
                setTimeout(() => {
                    playRandomRhythm();
                }, 3000);
            }
        } else {
            // 练习模式
            if (isAllCorrect) {
                updateRhythmStatus('✅ 回答正确！');
            } else {
                updateRhythmStatus('❌ 回答错误，请再试一次');
            }

            // 显示每个槽位的对比结果
            const slots = document.querySelectorAll('.rhythm-answer-slot');
            slots.forEach((slot, index) => {
                const userAnswer = rhythmAppState.selectedRhythms[index];
                const correctAnswer = correctPattern[index];
                slot.textContent = `您：${userAnswer} → 正确：${correctAnswer}`;

                // 根据正确性设置样式（柔和的颜色，与桔色主题协调）
                if (userAnswer === correctAnswer) {
                    // 正确：柔和的绿色
                    slot.style.background = 'rgba(76, 175, 80, 0.15)';
                    slot.style.borderColor = '#4CAF50';
                } else {
                    // 错误：柔和的红色
                    slot.style.background = 'rgba(244, 67, 54, 0.15)';
                    slot.style.borderColor = '#F44336';
                }
            });
        }
    }
}

// 显示答案
function showRhythmAnswer() {
    if (!rhythmAppState.currentRhythm) {
        updateRhythmStatus('请先播放一个节奏！');
        return;
    }

    const correctPattern = rhythmAppState.currentRhythm.pattern;
    let answerText;
    if (rhythmAppState.currentFunction === 'meter') {
        answerText = correctPattern.map(measure => measure.map(u => meterUnitLabel(u)).join(' + ')).join(' | ');
    } else {
        answerText = correctPattern.join('；');
    }
    updateRhythmStatus(`正确答案：${answerText}`);
}

// 切换节拍器
function toggleMetronome() {
    rhythmAppState.metronomeOn = !rhythmAppState.metronomeOn;

    const metronomeBtn = document.getElementById('toggle-metronome-rhythm');
    if (metronomeBtn) {
        metronomeBtn.textContent = rhythmAppState.metronomeOn ? '节拍器 关' : '节拍器 开';

        // 切换按钮样式（桔色active状态）
        if (rhythmAppState.metronomeOn) {
            metronomeBtn.classList.add('active');
        } else {
            metronomeBtn.classList.remove('active');
        }
    }

    if (rhythmAppState.metronomeOn) {
        startMetronome();
    } else {
        stopMetronome();
    }
}

// 启动节拍器
let metronomeInterval = null;
function startMetronome() {
    const bpm = getModuleBpm('rhythm');
    const interval = 60000 / bpm; // 转换为毫秒

    console.log(`🥁 节拍器启动，BPM: ${bpm}, 间隔: ${interval}ms`);

    // 立即播放一次
    playWoodBlockSound();

    // 设置定时器
    metronomeInterval = setInterval(() => {
        playWoodBlockSound();
    }, interval);
}

// 木鱼声音（使用Web Audio API）
function playWoodBlockSound() {
    const ctx = window.audioContext;
    if (!ctx) return;

    const now = ctx.currentTime;

    // 创建振荡器（高频短促的声音）
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // 木鱼音色：高频正弦波
    osc.type = 'sine';
    osc.frequency.value = 1200; // 高频，类似木鱼

    // 快速衰减包络
    gain.gain.setValueAtTime(0.6, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05); // 50ms快速衰减

    osc.connect(gain);
    gain.connect(getAppAudioOutput(ctx));

    osc.start(now);
    osc.stop(now + 0.05);
}

// 停止节拍器
function stopMetronome() {
    if (metronomeInterval) {
        clearInterval(metronomeInterval);
        metronomeInterval = null;
    }
    console.log('⏹️ 节拍器已停止');
}

// 钢琴键盘点击处理函数 - Note On（按下时）
function handlePianoNoteOnSingle(note) {
    // 检查音符是否在调式范围内
    const allowed = enrichAllowedNotes(singleAppState.scaleNotes);
    if (!allowed.has(note.note)) {
        updateSingleStatus(`该音不在所选调式调性范围内，无法选择`);
        return;
    }

    // 测试模式下点击琴键不出声，仅高亮并记住最后点击的琴键
    if (singleAppState.currentMode === 'test') {
        clearAllHighlights();
        highlightKey(note.note);
        singleAppState.pianoSelection = note.note;
        return;
    }

    // 练习模式下正常发声和高亮
    ensureAudioReady();
    startNoteWithWebAudio(note.note);
    highlightKey(note.note);

    // 记录琴键选择
    singleAppState.pianoSelection = note.note;
}

function handlePianoNoteOnInterval(note) {
    // 检查音符是否在调式范围内
    const allowed = enrichAllowedNotes(intervalAppState.scaleNotes);
    if (!allowed.has(note.note)) {
        updateIntervalStatus(`该音不在所选调式调性范围内，无法选择`);
        return;
    }

    // 测试模式下点击琴键不出声，但高亮（让用户知道点上了）
    if (intervalAppState.currentMode === 'test') {
        highlightKey(note.note);

        // 记录琴键选择（最多2个音符）
        if (!intervalAppState.pianoSelection) {
            intervalAppState.pianoSelection = [];
        }

        // 如果已经选择了这个音符，取消选择
        const existingIndex = intervalAppState.pianoSelection.indexOf(note.note);
        if (existingIndex !== -1) {
            intervalAppState.pianoSelection.splice(existingIndex, 1);
            removeHighlightKey(note.note);
        } else {
            // 如果已经有2个音符，移除第一个
            if (intervalAppState.pianoSelection.length >= 2) {
                const removedNote = intervalAppState.pianoSelection.shift();
                removeHighlightKey(removedNote);
            }
            // 添加新选择的音符
            intervalAppState.pianoSelection.push(note.note);
        }

        // 显示当前选择状态
        if (intervalAppState.pianoSelection.length === 0) {
            updateIntervalStatus('请在琴键上选择两个音');
        } else if (intervalAppState.pianoSelection.length === 1) {
            updateIntervalStatus(`已选择：${intervalAppState.pianoSelection[0]}，请再选择一个音`);
        } else {
            const intervalName = getIntervalName(getIntervalSemitones(
                intervalAppState.pianoSelection[0],
                intervalAppState.pianoSelection[1]
            ));
            updateIntervalStatus(`已选择：${intervalAppState.pianoSelection.join(' + ')}（${intervalName}），点击"提交答案"确认`);
        }
        return;
    }

    // 练习模式下正常发声和高亮
    ensureAudioReady();
    startNoteWithWebAudio(note.note);
    highlightKey(note.note);

    // 记录琴键选择（最多2个音符）
    if (!intervalAppState.pianoSelection) {
        intervalAppState.pianoSelection = [];
    }

    // 如果已经选择了这个音符，取消选择
    const existingIndex = intervalAppState.pianoSelection.indexOf(note.note);
    if (existingIndex !== -1) {
        intervalAppState.pianoSelection.splice(existingIndex, 1);
        removeHighlightKey(note.note);
    } else {
        // 如果已经有2个音符，移除第一个
        if (intervalAppState.pianoSelection.length >= 2) {
            const removedNote = intervalAppState.pianoSelection.shift();
            removeHighlightKey(removedNote);
        }
        // 添加新选择的音符
        intervalAppState.pianoSelection.push(note.note);
    }

    // 显示当前选择状态
    if (intervalAppState.pianoSelection.length === 0) {
        updateIntervalStatus('请在琴键上选择两个音');
    } else if (intervalAppState.pianoSelection.length === 1) {
        updateIntervalStatus(`已选择：${intervalAppState.pianoSelection[0]}，请再选择一个音`);
    } else {
        const intervalName = getIntervalName(getIntervalSemitones(
            intervalAppState.pianoSelection[0],
            intervalAppState.pianoSelection[1]
        ));
        updateIntervalStatus(`已选择：${intervalAppState.pianoSelection.join(' + ')}（${intervalName}），点击“提交答案”确认`);
    }
}

function handlePianoNoteOnChord(noteObj) {
    // 检查音符是否在调式范围内
    const allowed = enrichAllowedNotes(chordAppState.scaleNotes);
    if (!allowed.has(noteObj.note)) {
        updateChordStatus(`该音不在所选调式调性范围内，无法选择`);
        return;
    }

    // 测试模式下点击琴键不出声，但高亮（让用户知道点上了）
    if (chordAppState.currentMode === 'test') {
        // 记录琴键选择（最多3个音符）
        if (!chordAppState.selectedNotes) {
            chordAppState.selectedNotes = [];
        }

        // 如果已经选择了这个音符，取消选择
        const existingIndex = chordAppState.selectedNotes.indexOf(noteObj.note);
        if (existingIndex !== -1) {
            chordAppState.selectedNotes.splice(existingIndex, 1);
        } else {
            // 如果已经有3个音符，移除第一个
            if (chordAppState.selectedNotes.length >= 3) {
                chordAppState.selectedNotes.shift();
            }
            // 添加新选择的音符
            chordAppState.selectedNotes.push(noteObj.note);
        }

        // 清除所有高亮，只高亮最后三个音
        clearAllHighlights();
        chordAppState.selectedNotes.forEach(note => {
            highlightKey(note);
        });

        // 显示当前选择状态
        if (chordAppState.selectedNotes.length === 0) {
            updateChordStatus('请在琴键上选择三个音');
        } else if (chordAppState.selectedNotes.length === 1) {
            updateChordStatus(`已选择：${chordAppState.selectedNotes[0]}，请再选择两个音`);
        } else if (chordAppState.selectedNotes.length === 2) {
            updateChordStatus(`已选择：${chordAppState.selectedNotes.join(' + ')}，请再选择一个音`);
        } else {
            updateChordStatus(`已选择：${chordAppState.selectedNotes.join(' + ')}，点击“提交答案”确认`);
        }
        return;
    }

    // 练习模式下正常发声和高亮
    ensureAudioReady();
    startNoteWithWebAudio(noteObj.note);

    // 记录琴键选择（最多3个音符）
    if (!chordAppState.selectedNotes) {
        chordAppState.selectedNotes = [];
    }

    // 如果已经选择了这个音符，取消选择
    const existingIndex = chordAppState.selectedNotes.indexOf(noteObj.note);
    if (existingIndex !== -1) {
        chordAppState.selectedNotes.splice(existingIndex, 1);
    } else {
        // 如果已经有3个音符，移除第一个
        if (chordAppState.selectedNotes.length >= 3) {
            chordAppState.selectedNotes.shift();
        }
        // 添加新选择的音符
        chordAppState.selectedNotes.push(noteObj.note);
    }

    // 清除所有高亮，只高亮最后三个音
    clearAllHighlights();
    chordAppState.selectedNotes.forEach(note => {
        highlightKey(note);
    });

    // 显示当前选择状态
    if (chordAppState.selectedNotes.length === 0) {
        updateChordStatus('请在琴键上选择三个音');
    } else if (chordAppState.selectedNotes.length === 1) {
        updateChordStatus(`已选择：${chordAppState.selectedNotes[0]}，请再选择两个音`);
    } else if (chordAppState.selectedNotes.length === 2) {
        updateChordStatus(`已选择：${chordAppState.selectedNotes.join(' + ')}，请再选择一个音`);
    } else {
        updateChordStatus(`已选择：${chordAppState.selectedNotes.join(' + ')}，点击“提交答案”确认`);
    }
}

// 钢琴键盘点击处理函数 - Note Off（释放时）
function handlePianoNoteOffSingle(note) {
    stopNoteWithWebAudio(note.note);
    // 测试模式下保持高亮，直到提交答案或下一音播放
    if (singleAppState.currentMode !== 'test') {
        removeHighlightKey(note.note);
    }
}

function handlePianoNoteOffInterval(note) {
    // 停止声音
    stopNoteWithWebAudio(note.note);
    // 注意：不移除高亮，保持选择状态直到提交答案或显示答案
}

function handlePianoNoteOffChord(noteObj) {
    // 停止声音
    stopNoteWithWebAudio(noteObj.note);
    // 注意：不移除高亮，保持选择状态直到提交答案或显示答案
}

// 保留旧的点击处理函数（用于兼容）
function handlePianoClickSingle(note) {
    ensureAudioReady();
    playNoteWithWebAudio(note.note);
    highlightKey(note.note);
}

function handlePianoClickInterval(note) {
    ensureAudioReady();
    playNoteWithWebAudio(note.note);
    highlightKey(note.note);
}

// 钢琴键盘初始化函数
function initSinglePiano() {
    const piano = document.getElementById('piano-single');
    if (!piano) return;
    piano.innerHTML = '';
    const whiteNotes = allNotes.filter(n => n.type === 'white');
    whiteNotes.forEach((note, index) => {
        const key = document.createElement('div');
        key.className = 'white-key';
        key.innerHTML = `<span class="note-name">${note.display}</span>`;
        key.dataset.note = note.note;
        key.dataset.index = index;
        const octaveLabel = document.createElement('div');
        octaveLabel.className = `octave-label ${note.group}`;
        if (note.group === 'group1') octaveLabel.textContent = '小字组';
        else if (note.group === 'group2') octaveLabel.textContent = '小字一组';
        else if (note.group === 'group3') octaveLabel.textContent = '小字二组'; else if (note.group === 'group4') octaveLabel.textContent = '小字三组';
        key.appendChild(octaveLabel);
        // 桌面端事件（添加触摸锁检查，防止移动端双响）
        key.addEventListener('mousedown', (e) => {
            // 如果是触摸事件触发的合成mousedown，跳过执行
            if (Date.now() - lastPianoTouchTime < PIANO_TOUCH_LOCK_MS) return;
            e.preventDefault();
            handlePianoNoteOnSingle(note);
        });
        key.addEventListener('mouseup', () => handlePianoNoteOffSingle(note));
        key.addEventListener('mouseleave', () => handlePianoNoteOffSingle(note));

        // 移动端触摸事件（按下立即发声，支持滚动）
        let touchStartX = 0;
        let touchStartY = 0;
        let isScrolling = false;
        let hasPlayed = false;

        key.addEventListener('touchstart', (e) => {
            // 记录触摸时间，用于防止合成mousedown双响
            lastPianoTouchTime = Date.now();
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            isScrolling = false;
            hasPlayed = false;

            // 按下时立即发声
            handlePianoNoteOnSingle(note);
            hasPlayed = true;
        }, { passive: false });

        key.addEventListener('touchmove', (e) => {
            const touchX = e.touches[0].clientX;
            const touchY = e.touches[0].clientY;
            const diffX = Math.abs(touchX - touchStartX);
            const diffY = Math.abs(touchY - touchStartY);

            // 如果水平移动距离大于垂直移动，认为是滚动
            if (diffX > diffY && diffX > 10) {
                isScrolling = true;
                // 滚动时停止发声
                if (hasPlayed) {
                    handlePianoNoteOffSingle(note);
                    hasPlayed = false;
                }
            }
        }, { passive: false });

        key.addEventListener('touchend', (e) => {
            if (!isScrolling && hasPlayed) {
                // 点击结束，停止发声
                handlePianoNoteOffSingle(note);
            }
        }, { passive: true });
        piano.appendChild(key);
    });
    invalidatePianoMetrics();
    updatePianoMetrics('piano-single');
    const blackNotes = allNotes.filter(n => n.type === 'black');
    blackNotes.forEach(note => {
        const key = document.createElement('div');
        key.className = 'black-key';
        key.innerHTML = note.display;
        key.dataset.note = note.note;
        key.style.left = calculateBlackKeyLeft(note.position);
        // 桌面端事件（添加触摸锁检查，防止移动端双响）
        key.addEventListener('mousedown', (e) => {
            // 如果是触摸事件触发的合成mousedown，跳过执行
            if (Date.now() - lastPianoTouchTime < PIANO_TOUCH_LOCK_MS) return;
            e.preventDefault();
            handlePianoNoteOnSingle(note);
        });
        key.addEventListener('mouseup', () => handlePianoNoteOffSingle(note));
        key.addEventListener('mouseleave', () => handlePianoNoteOffSingle(note));

        // 移动端触摸事件（按下立即发声，支持滚动）
        let touchStartX = 0;
        let touchStartY = 0;
        let isScrolling = false;
        let hasPlayed = false;

        key.addEventListener('touchstart', (e) => {
            // 记录触摸时间，用于防止合成mousedown双响
            lastPianoTouchTime = Date.now();
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            isScrolling = false;
            hasPlayed = false;

            // 按下时立即发声
            handlePianoNoteOnSingle(note);
            hasPlayed = true;
        }, { passive: false });

        key.addEventListener('touchmove', (e) => {
            const touchX = e.touches[0].clientX;
            const touchY = e.touches[0].clientY;
            const diffX = Math.abs(touchX - touchStartX);
            const diffY = Math.abs(touchY - touchStartY);

            // 如果水平移动距离大于垂直移动，认为是滚动
            if (diffX > diffY && diffX > 10) {
                isScrolling = true;
                // 滚动时停止发声
                if (hasPlayed) {
                    handlePianoNoteOffSingle(note);
                    hasPlayed = false;
                }
            }
        }, { passive: false });

        key.addEventListener('touchend', (e) => {
            if (!isScrolling && hasPlayed) {
                // 点击结束，停止发声
                handlePianoNoteOffSingle(note);
            }
        }, { passive: true });
        piano.appendChild(key);
    });
    applyScaleRestrictionsToPiano();
    positionBlackKeys('piano-single');
}

function initIntervalPiano() {
    const piano = document.getElementById('piano-interval');
    if (!piano) return;
    piano.innerHTML = '';
    const whiteNotes = allNotes.filter(n => n.type === 'white');
    whiteNotes.forEach((note, index) => {
        const key = document.createElement('div');
        key.className = 'white-key';
        key.innerHTML = `<span class="note-name">${note.display}</span>`;
        key.dataset.note = note.note;
        key.dataset.index = index;
        const octaveLabel = document.createElement('div');
        octaveLabel.className = `octave-label ${note.group}`;
        if (note.group === 'group1') octaveLabel.textContent = '小字组';
        else if (note.group === 'group2') octaveLabel.textContent = '小字一组';
        else if (note.group === 'group3') octaveLabel.textContent = '小字二组'; else if (note.group === 'group4') octaveLabel.textContent = '小字三组';
        key.appendChild(octaveLabel);
        // 桌面端事件（添加触摸锁检查，防止移动端双响）
        key.addEventListener('mousedown', (e) => {
            // 如果是触摸事件触发的合成mousedown，跳过执行
            if (Date.now() - lastPianoTouchTime < PIANO_TOUCH_LOCK_MS) return;
            e.preventDefault();
            handlePianoNoteOnInterval(note);
        });
        key.addEventListener('mouseup', () => handlePianoNoteOffInterval(note));
        key.addEventListener('mouseleave', () => handlePianoNoteOffInterval(note));

        // 移动端触摸事件（按下立即发声，支持滚动）
        let touchStartX = 0;
        let touchStartY = 0;
        let isScrolling = false;
        let hasPlayed = false;

        key.addEventListener('touchstart', (e) => {
            // 记录触摸时间，用于防止合成mousedown双响
            lastPianoTouchTime = Date.now();
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            isScrolling = false;
            hasPlayed = false;

            // 按下时立即发声和选择
            handlePianoNoteOnInterval(note);
            hasPlayed = true;
        }, { passive: false });

        key.addEventListener('touchmove', (e) => {
            const touchX = e.touches[0].clientX;
            const touchY = e.touches[0].clientY;
            const diffX = Math.abs(touchX - touchStartX);
            const diffY = Math.abs(touchY - touchStartY);

            // 如果水平移动距离大于垂直移动，认为是滚动
            if (diffX > diffY && diffX > 10) {
                isScrolling = true;
                // 滚动时停止发声
                if (hasPlayed) {
                    handlePianoNoteOffInterval(note);
                    hasPlayed = false;
                }
            }
        }, { passive: false });

        key.addEventListener('touchend', (e) => {
            if (!isScrolling && hasPlayed) {
                // 点击结束，停止发声
                handlePianoNoteOffInterval(note);
            }
        }, { passive: true });
        piano.appendChild(key);
    });
    invalidatePianoMetrics();
    updatePianoMetrics('piano-interval');
    const blackNotes = allNotes.filter(n => n.type === 'black');
    blackNotes.forEach(note => {
        const key = document.createElement('div');
        key.className = 'black-key';
        key.innerHTML = `<span class="note-name">${note.display}</span>`;
        key.dataset.note = note.note;
        key.style.left = calculateBlackKeyLeft(note.position);
        // 桌面端事件（添加触摸锁检查，防止移动端双响）
        key.addEventListener('mousedown', (e) => {
            // 如果是触摸事件触发的合成mousedown，跳过执行
            if (Date.now() - lastPianoTouchTime < PIANO_TOUCH_LOCK_MS) return;
            e.preventDefault();
            handlePianoNoteOnInterval(note);
        });
        key.addEventListener('mouseup', () => handlePianoNoteOffInterval(note));
        key.addEventListener('mouseleave', () => handlePianoNoteOffInterval(note));

        // 移动端触摸事件（按下立即发声，支持滚动）
        let touchStartX = 0;
        let touchStartY = 0;
        let isScrolling = false;
        let hasPlayed = false;

        key.addEventListener('touchstart', (e) => {
            // 记录触摸时间，用于防止合成mousedown双响
            lastPianoTouchTime = Date.now();
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            isScrolling = false;
            hasPlayed = false;

            // 按下时立即发声和选择
            handlePianoNoteOnInterval(note);
            hasPlayed = true;
        }, { passive: false });

        key.addEventListener('touchmove', (e) => {
            const touchX = e.touches[0].clientX;
            const touchY = e.touches[0].clientY;
            const diffX = Math.abs(touchX - touchStartX);
            const diffY = Math.abs(touchY - touchStartY);

            // 如果水平移动距离大于垂直移动，认为是滚动
            if (diffX > diffY && diffX > 10) {
                isScrolling = true;
                // 滚动时停止发声
                if (hasPlayed) {
                    handlePianoNoteOffInterval(note);
                    hasPlayed = false;
                }
            }
        }, { passive: false });

        key.addEventListener('touchend', (e) => {
            if (!isScrolling && hasPlayed) {
                // 点击结束，停止发声
                handlePianoNoteOffInterval(note);
            }
        }, { passive: true });
        piano.appendChild(key);
    });
    applyScaleRestrictionsToPiano();
    positionBlackKeys('piano-interval');
}

// ==================== 截屏 / 导出图片功能 ====================
// 优先使用本地打包的 html-to-image（浏览器原生渲染，flexbox/文字与屏幕一致），
// 失败时回退到 html2canvas。两者均从本地 lib/ 加载，不依赖外部 CDN。
let isScreenshotting = false; // 防止重复截屏

// 当前导出图片资源信息（Blob / File / 同源虚拟图片地址）
let currentScreenshotInfo = null;
// 与 sw.js 保持一致的临时截图缓存名
const SCREENSHOT_SW_CACHE = 'ear-training-screenshot-v1';

// dataURL（data:image/png;base64,....）转 Blob
function dataURLToBlob(dataUrl) {
    try {
        if (typeof dataUrl !== 'string') return null;
        const parts = dataUrl.split(',');
        if (parts.length < 2) return null;
        const mimeMatch = /^data:([^;,]+)/i.exec(parts[0]);
        const mime = mimeMatch ? mimeMatch[1] : 'image/png';
        const isBase64 = /;base64/i.test(parts[0]);
        const raw = isBase64 ? atob(parts[1]) : decodeURIComponent(parts[1]);
        const bytes = new Uint8Array(raw.length);
        for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
        return new Blob([bytes], { type: mime });
    } catch (e) {
        console.warn('dataURLToBlob 失败:', e);
        return null;
    }
}

// 准备导出图片资源：生成 Blob / File（不再使用 blob URL：华为/鸿蒙浏览器无法把 blob: 交给下载器或新窗口）
function createScreenshotResource(dataUrl, fileName) {
    const blob = dataURLToBlob(dataUrl);
    let file = null;
    try {
        if (blob && typeof File === 'function') file = new File([blob], fileName, { type: blob.type || 'image/png' });
    } catch (e) { file = null; }
    const info = { dataUrl, blob, file, fileName, virtualUrl: '' };
    currentScreenshotInfo = info;
    return info;
}

// 生成 Service Worker 虚拟截图地址（同源 https 图片路径），页面与 SW 通过 Cache Storage 共享图片内容
function buildScreenshotVirtualUrl(fileName) {
    try {
        const base = String(fileName || 'screenshot.png').replace(/[^\w.\-]+/g, '_').replace(/\.(png|jpe?g)$/i, '');
        const rand = Math.random().toString(36).slice(2, 8);
        return new URL('__screenshot/' + Date.now() + '-' + rand + '-' + base + '.png', location.href).href;
    } catch (e) {
        return '';
    }
}

function isScreenshotServiceWorkerControlled() {
    return typeof navigator !== 'undefined'
        && 'serviceWorker' in navigator
        && !!navigator.serviceWorker
        && !!navigator.serviceWorker.controller;
}

// 把截图 Blob 写入 Cache Storage 并返回虚拟地址；SW 未接管或不可用时返回 ''
function createServiceWorkerImageUrl(blob, fileName) {
    if (!blob || typeof caches === 'undefined' || typeof Response === 'undefined') return Promise.resolve('');
    if (!isScreenshotServiceWorkerControlled()) return Promise.resolve('');
    const href = buildScreenshotVirtualUrl(fileName);
    if (!href) return Promise.resolve('');
    return caches.open(SCREENSHOT_SW_CACHE).then(cache => {
        const clearOld = (typeof cache.keys === 'function')
            ? cache.keys().then(keys => Promise.all(keys.map(k => cache.delete(k)))).catch(() => { })
            : Promise.resolve();
        return clearOld
            .then(() => cache.put(href, new Response(blob, { headers: { 'Content-Type': blob.type || 'image/png' } })))
            .then(() => {
                // 校验 SW 确实能提供该地址（避免旧版 SW 尚未更新时误用导致图片 404）
                if (typeof fetch !== 'function') return '';
                return fetch(href).then(resp => {
                    if (!resp || !resp.ok) return '';
                    const ct = resp.headers ? (resp.headers.get('Content-Type') || '') : '';
                    return ct.indexOf('image/') === 0 ? href : '';
                }).catch(() => '');
            })
            .catch(() => '');
    }).catch(() => '');
}

// 华为 / 鸿蒙：准备同源虚拟图片地址（长按保存、下载、新窗口都使用普通 https 图片地址）
function prepareScreenshotVirtualUrl(info, options) {
    const opts = options || {};
    const device = opts.device || detectDeviceKind(typeof navigator !== 'undefined' ? navigator.userAgent : '');
    if (!info || device !== 'huawei') return Promise.resolve('');
    return createServiceWorkerImageUrl(info.blob, info.fileName).then(url => {
        info.virtualUrl = url || '';
        return info.virtualUrl;
    }).catch(() => '');
}

// 触发文件下载：优先同源虚拟图片地址，其次 data URL（不使用 blob:，华为/鸿蒙会弹“暂无可用打开方式”）
function triggerScreenshotDownload(info) {
    if (!info) return false;
    const href = info.virtualUrl || info.dataUrl;
    if (!href) return false;
    try {
        const link = document.createElement('a');
        link.download = info.fileName;
        link.href = href;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return true;
    } catch (e) {
        console.warn('下载图片失败:', e);
        return false;
    }
}

// 保存到相册（华为 / 鸿蒙优先）：系统分享面板 -> 全屏长按保存层 -> 下载 -> 新窗口打开后长按保存
// 返回 Promise，结果为 'share' | 'cancelled' | 'layer' | 'download' | 'open' | 'blocked' | 'failed' | 'none'
function saveScreenshotToAlbum(info, options) {
    const opts = options || {};
    const share = opts.share || (typeof navigator !== 'undefined' ? navigator.share : null);
    const canShare = opts.canShare || (typeof navigator !== 'undefined' ? navigator.canShare : null);
    const openWindow = opts.openWindow || ((url) => window.open(url, '_blank'));
    const download = opts.download || (() => triggerScreenshotDownload(info));
    if (!info) return Promise.resolve('none');

    function fallbackSave() {
        // 2) 页面内全屏长按保存层（华为/鸿蒙最稳：不依赖新窗口、下载器或 blob URL）
        if (typeof opts.openSaveLayer === 'function') {
            try {
                if (opts.openSaveLayer() !== false) return 'layer';
            } catch (e) { /* 继续走后续兜底 */ }
        }
        // 3) 同源虚拟图片地址 / data URL 下载
        if (download()) return 'download';
        // 4) 新窗口打开图片：独立资源页没有全局 user-select: none 影响，可长按保存到相册
        if (info.virtualUrl || info.dataUrl) {
            try {
                const win = openWindow(info.virtualUrl || info.dataUrl);
                return win === null ? 'blocked' : 'open';
            } catch (e) {
                return 'failed';
            }
        }
        return 'failed';
    }

    // 1) 系统分享面板（可选“保存到图库 / 保存到文件”），需要安全上下文且由用户点击触发
    if (info.file && typeof share === 'function') {
        let shareSupported = true;
        try {
            if (typeof canShare === 'function') shareSupported = !!canShare.call(navigator, { files: [info.file] });
        } catch (e) {
            shareSupported = false;
        }
        if (shareSupported) {
            try {
                const result = share.call(navigator, { files: [info.file], title: info.fileName });
                return Promise.resolve(result).then(() => 'share').catch((err) => {
                    if (err && err.name === 'AbortError') return 'cancelled';
                    return fallbackSave();
                });
            } catch (e) {
                return Promise.resolve(fallbackSave());
            }
        }
    }
    return Promise.resolve(fallbackSave());
}

// 打开全屏长按保存层：图片直接挂在 body 下的全屏层，不依赖弹窗、新窗口或下载器
function openScreenshotSaveLayer(url) {
    const layer = document.getElementById('screenshot-save-layer');
    const img = document.getElementById('screenshot-save-layer-img');
    if (!layer || !img || !url) return false;
    img.src = url;
    layer.style.display = 'flex';
    return true;
}

function closeScreenshotSaveLayer() {
    const layer = document.getElementById('screenshot-save-layer');
    const img = document.getElementById('screenshot-save-layer-img');
    if (layer) layer.style.display = 'none';
    if (img) img.removeAttribute('src');
}

// 渲染导出图片预览弹窗：按设备给出保存入口与提示
function renderScreenshotPreview(dataUrl, fileName, options) {
    const opts = options || {};
    const device = opts.device || detectDeviceKind(typeof navigator !== 'undefined' ? navigator.userAgent : '');
    const showSaveAlbum = device === 'huawei' || device === 'android' || device === 'ios';
    const useSaveLayer = device === 'huawei';
    const info = opts.info || createScreenshotResource(dataUrl, fileName);
    if (opts.virtualUrl) info.virtualUrl = opts.virtualUrl;
    const previewUrl = info.virtualUrl || dataUrl;
    const modal = document.getElementById('screenshot-modal');
    const img = document.getElementById('screenshot-preview-img');
    const downloadBtn = document.getElementById('screenshot-download-btn');
    const saveAlbumBtn = document.getElementById('screenshot-save-album-btn');
    const openBtn = document.getElementById('screenshot-open-btn');
    const hint = document.getElementById('screenshot-hint');

    if (modal && img) {
        // 华为优先使用同源虚拟图片地址（普通 https 图片，长按可保存）；其他情况使用 data URL
        img.src = previewUrl;
        modal.style.display = 'flex';
    }

    if (hint) {
        if (device === 'huawei') {
            hint.innerHTML = '📱 华为 / 鸿蒙：点击「保存到相册」→ 在系统面板选择「保存到图库 / 保存到文件」<br>也可直接长按图片，或点「长按保存大图」全屏长按保存';
        } else if (showSaveAlbum || device === 'wechat') {
            hint.innerHTML = '📱 手机：长按图片，选择「保存到相册」<br>💻 电脑：点击下方「下载图片」';
        } else {
            hint.innerHTML = '💻 电脑：点击下方「下载图片」';
        }
    }

    if (saveAlbumBtn) {
        if (showSaveAlbum) {
            saveAlbumBtn.style.display = '';
            saveAlbumBtn.onclick = () => {
                const saveOpts = Object.assign({}, opts, useSaveLayer
                    ? { openSaveLayer: () => openScreenshotSaveLayer(info.virtualUrl || dataUrl) }
                    : {});
                Promise.resolve(saveScreenshotToAlbum(info, saveOpts)).then(result => {
                    if (!hint) return;
                    if (result === 'share') {
                        hint.innerHTML = '已打开系统面板，请选择「保存到图库 / 保存到文件」';
                    } else if (result === 'layer') {
                        hint.innerHTML = '请在全屏图片上长按，选择「保存到相册 / 保存图片」';
                    } else if (result === 'open') {
                        hint.innerHTML = '已在新窗口打开图片，请长按图片选择「保存到相册」';
                    } else if (result === 'blocked') {
                        hint.innerHTML = '浏览器拦截了新窗口，请长按图片保存，或点击「下载图片」';
                    } else if (result === 'download') {
                        hint.innerHTML = '已开始下载，可在浏览器「下载管理」中查看；若未进入相册，请长按图片保存';
                    }
                });
            };
        } else {
            saveAlbumBtn.style.display = 'none';
            saveAlbumBtn.onclick = null;
        }
    }

    if (openBtn) {
        if (device === 'huawei') {
            // 华为/鸿蒙：blob: 新窗口无反应，改为页面内全屏长按保存大图
            openBtn.style.display = '';
            openBtn.textContent = '长按保存大图';
            openBtn.onclick = () => {
                if (openScreenshotSaveLayer(info.virtualUrl || dataUrl)) {
                    if (hint) hint.innerHTML = '请在全屏图片上长按，选择「保存到相册 / 保存图片」';
                }
            };
        } else {
            openBtn.style.display = 'none';
            openBtn.textContent = '新窗口打开';
            openBtn.onclick = null;
        }
    }

    if (downloadBtn) {
        downloadBtn.onclick = () => {
            if (!triggerScreenshotDownload(info)) {
                const link = document.createElement('a');
                link.download = fileName;
                link.href = dataUrl;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }
        };
    }

    return info;
}

// 通用导出：把指定 DOM 元素渲染为 PNG 图片，弹出预览供长按保存 / 下载
function captureElementAsImage(elementSelector, fileNamePrefix, onSuccess, onError) {
    if (isScreenshotting) {
        console.log('正在截屏中，请勿重复点击');
        return;
    }

    const element = typeof elementSelector === 'string'
        ? document.querySelector(elementSelector)
        : elementSelector;

    if (!element) {
        console.error('截屏失败：未找到目标元素', elementSelector);
        alert('截屏失败：未找到要导出的页面区域');
        return;
    }

    isScreenshotting = true;
    console.log('开始导出图片...');

    // 解除高度/滚动限制，导出完整长图（内容多时不截断）
    const prevHeight = element.style.height;
    const prevOverflow = element.style.overflow;
    const prevOverflowY = element.style.overflowY;
    element.style.height = 'auto';
    element.style.overflow = 'visible';
    element.style.overflowY = 'visible';
    let copyrightNode = null;
    const restoreStyles = () => {
        element.style.height = prevHeight;
        element.style.overflow = prevOverflow;
        element.style.overflowY = prevOverflowY;
        if (copyrightNode && copyrightNode.parentNode) copyrightNode.parentNode.removeChild(copyrightNode);
        copyrightNode = null;
    };

    // 成绩截图统一附加版权与学校标识；作业报告自身已有同款页脚时不重复添加
    if (!element.querySelector('.hw-copyright-footer')) {
        copyrightNode = document.createElement('div');
        copyrightNode.className = 'export-copyright-watermark';
        const line1 = document.createElement('div');
        line1.className = 'export-copyright-main';
        line1.textContent = '© ' + APP_COPYRIGHT_INFO.year + ' ' + APP_COPYRIGHT_INFO.owner + ' · ' + APP_COPYRIGHT_INFO.school;
        const line2 = document.createElement('div');
        line2.className = 'export-copyright-sub';
        line2.textContent = '当前学校：' + getCopyrightSchool() + ' · ' + APP_COPYRIGHT_INFO.notice;
        copyrightNode.appendChild(line1);
        copyrightNode.appendChild(line2);
        element.appendChild(copyrightNode);
    }

    // 文件名（含时间戳）
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const fileName = `${fileNamePrefix}_${timestamp}.png`;

    // 展示预览弹窗：手机可长按图片或点“保存到相册”，桌面可点“下载图片”
    const showPreview = (dataUrl) => {
        restoreStyles();
        const modal = document.getElementById('screenshot-modal');
        const info = createScreenshotResource(dataUrl, fileName);
        const finish = () => {
            console.log('图片生成成功！');
            if (typeof onSuccess === 'function') onSuccess();
            isScreenshotting = false;
        };
        if (!modal) {
            // 兜底：预览弹窗不存在时，直接触发下载
            triggerScreenshotDownload(info);
            finish();
            return;
        }
        prepareScreenshotVirtualUrl(info).then(virtualUrl => {
            renderScreenshotPreview(dataUrl, fileName, { info: info, virtualUrl: virtualUrl });
            finish();
        }).catch(() => {
            renderScreenshotPreview(dataUrl, fileName, { info: info });
            finish();
        });
    };

    const fail = (err) => {
        restoreStyles();
        console.error('图片导出失败:', err);
        if (typeof onError === 'function') onError(err);
        else alert('图片导出失败：' + (err && err.message ? err.message : err));
        isScreenshotting = false;
    };

    // 优先使用 html-to-image（浏览器原生 SVG 渲染，flexbox / 文字排版与屏幕完全一致，避免挤压）。
    // 若不可用或渲染失败，则回退到 html2canvas。
    if (typeof htmlToImage !== 'undefined' && typeof htmlToImage.toPng === 'function') {
        // 用完整内容高度导出长图，避免内容被截断
        const fullHeight = element.scrollHeight || element.clientHeight || element.offsetHeight;
        htmlToImage.toPng(element, {
            pixelRatio: 2,           // 提高清晰度
            backgroundColor: '#1a1a1a',
            cacheBust: true,
            height: fullHeight,
            canvasHeight: fullHeight
        }).then(showPreview).catch(err => {
            console.warn('html-to-image 导出失败，回退到 html2canvas:', err);
            captureWithHtml2canvas();
        });
    } else {
        captureWithHtml2canvas();
    }

    function captureWithHtml2canvas() {
        if (typeof html2canvas === 'undefined') {
            fail(new Error('图片导出组件未加载，请刷新页面后重试'));
            return;
        }
        html2canvas(element, {
            scale: 2,
            useCORS: true,
            backgroundColor: '#1a1a1a',
            logging: false
        }).then(canvas => showPreview(canvas.toDataURL('image/png'))).catch(fail);
    }
}

// 截屏功能 - 单音听辨页面
// 生成更精确的文件名：区分声部（单声部/双声部/三声部）与高低音，避免上传错误
function getSingleScreenshotPrefix() {
    const voices = singleAppState.currentVoices || 1;
    const voiceLabel = voices === 1 ? '单声部' : voices === 2 ? '双声部' : '三声部';
    let prefix = `单音听辨_${voiceLabel}`;
    if (voices >= 2) {
        const levelSelect = document.getElementById('difficulty-single');
        const level = levelSelect && levelSelect.value ? levelSelect.value : '';
        if (level) prefix += `_${level}`;
    }
    return prefix;
}

function captureSinglePageScreenshot() {
    captureElementAsImage('#single-page .exercise-page', getSingleScreenshotPrefix(),
        () => updateSingleStatus('图片已生成，请保存到相册'));
}

// 截屏功能 - 音程听辨页面
function captureIntervalPageScreenshot() {
    captureElementAsImage('#interval-page .exercise-page', '音程听辨测试',
        () => updateIntervalStatus('图片已生成，请保存到相册'));
}

// 截屏功能 - 节奏听辨页面
function captureRhythmPageScreenshot() {
    captureElementAsImage('#rhythm-page .exercise-page', '节奏听辨',
        () => updateRhythmStatus('图片已生成，请保存到相册'));
}

// 和弦听辨截屏功能
function captureChordPageScreenshot() {
    captureElementAsImage('#chord-page .exercise-page', '和弦听辨测试',
        () => updateChordStatus('图片已生成，请保存到相册'));
}

// 截屏功能 - 旋律听辨页面
function captureMelodyPageScreenshot() {
    captureElementAsImage('#melody-page .exercise-page', '旋律听辨测试',
        () => updateMelodyStatus('图片已生成，请保存到相册'));
}

// ==================== 智能学习数据管理系统 ====================

// 学习数据管理器 - 实现智能体的"环境感知"、"动态规划"、"决策执行"、"交互反馈"能力
const learningManager = {
    STORAGE_KEY: 'earTraining_learningData',

    // 学习数据按「学校 + 专业班级 + 姓名」精确隔离；姓名差一个字也不能共用 XP。
    identityKey() {
        let ui = {};
        try { ui = JSON.parse(localStorage.getItem('userInfo') || 'null') || {}; } catch (e) { }
        const name = String(ui.name || '').trim();
        const className = String(ui.majorClass || '').trim();
        if (!name && !className) return 'guest';
        return [String(ui.school || '').trim(), className, name].join('|');
    },

    storageKey() {
        const identity = this.identityKey();
        return identity === 'guest' ? this.STORAGE_KEY : this.STORAGE_KEY + '::' + encodeURIComponent(identity);
    },

    // 初始化学习数据结构
    init() {
        let data = this.loadData();
        if (!data) {
            data = this.createDefaultData();
            this.saveData(data);
        } else {
            // 迁移旧数据，确保所有类型都有对应的数据结构
            data = this.migrateData(data);
        }
        return data;
    },

    // 创建默认数据结构
    createDefaultData() {
        const types = ['single', 'interval', 'chord', 'rhythm', 'melody'];
        const weakPoints = {};
        const errorBook = {};
        const adaptiveLevel = {};

        types.forEach(type => {
            weakPoints[type] = {};
            errorBook[type] = [];
            adaptiveLevel[type] = { currentLevel: 1, accuracy: 0 };
        });

        return {
            userInfo: null,
            learningRecords: {
                single: [],      // 单音练习记录
                interval: [],    // 音程练习记录
                chord: [],       // 和弦练习记录
                rhythm: [],      // 节奏练习记录
                melody: []       // 旋律练习记录
            },
            weakPoints: weakPoints,
            errorBook: errorBook,
            stats: {
                totalStudyTime: 0,  // 总学习时间（秒）
                totalSessions: 0,   // 总学习次数
                lastStudyDate: null // 最后学习日期
            },
            adaptiveLevel: adaptiveLevel,
            assessmentHistory: [],  // 测试 / 综合考试 / 作业的结构化成绩
            dailyGoals: {},
            studyPlan: null,        // 可编辑学习计划（周计划 + 每日安排）
            xp: 0                   // 累计经验值（学习等级，只升不降）
        };
    },

    // 迁移旧数据
    migrateData(data) {
        const types = ['single', 'interval', 'chord', 'rhythm', 'melody'];

        // 确保learningRecords有所有类型
        if (!data.learningRecords) {
            data.learningRecords = {};
        }
        types.forEach(type => {
            if (!data.learningRecords[type]) {
                data.learningRecords[type] = [];
            }
        });

        // 确保weakPoints有所有类型
        if (!data.weakPoints) {
            data.weakPoints = {};
        }
        types.forEach(type => {
            if (!data.weakPoints[type]) {
                data.weakPoints[type] = {};
            }
        });

        // 确保errorBook有所有类型
        if (!data.errorBook) {
            data.errorBook = {};
        }
        types.forEach(type => {
            if (!data.errorBook[type]) {
                data.errorBook[type] = [];
            }
        });

        // 确保adaptiveLevel有所有类型
        if (!data.adaptiveLevel) {
            data.adaptiveLevel = {};
        }
        types.forEach(type => {
            if (!data.adaptiveLevel[type]) {
                data.adaptiveLevel[type] = { currentLevel: 1, accuracy: 0 };
            }
        });

        // 确保stats存在
        if (!data.stats) {
            data.stats = {
                totalStudyTime: 0,
                totalSessions: 0,
                lastStudyDate: null
            };
        }

        // 确保经验值字段存在
        if (data.xp === undefined || data.xp === null) {
            data.xp = 0;
        }

        // 确保结构化测评成绩存在
        if (!Array.isArray(data.assessmentHistory)) {
            data.assessmentHistory = [];
        }

        return data;
    },

    // 加载数据（必要时把旧版全局数据迁移给当前用户一次）
    loadData() {
        try {
            const key = this.storageKey();
            const raw = localStorage.getItem(key);
            if (raw) {
                // 当前用户已有独立数据时，旧全局键不应再留给下一个相似姓名继承。
                if (key !== this.STORAGE_KEY) {
                    try { localStorage.removeItem(this.STORAGE_KEY); } catch (e) { }
                }
                return JSON.parse(raw);
            }
            if (key !== this.STORAGE_KEY) {
                const legacy = localStorage.getItem(this.STORAGE_KEY);
                if (legacy) {
                    localStorage.setItem(key, legacy);
                    try { localStorage.removeItem(this.STORAGE_KEY); } catch (e) { }
                    return JSON.parse(legacy);
                }
            }
            return null;
        } catch (e) {
            console.error('加载学习数据失败:', e);
            return null;
        }
    },

    // 保存数据
    saveData(data) {
        try {
            localStorage.setItem(this.storageKey(), JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('保存学习数据失败:', e);
            return false;
        }
    },

    // 记录一次练习结果
    recordResult(type, record) {
        const data = this.init();

        // 确定学习模式：practice（练习）或 test（测试）
        const learningMode = record.learningMode || 'practice';

        // 真实计时：计算距离上次答题的间隔作为本题耗时
        const now = Date.now();
        const elapsedSec = this._sessionStart ? Math.floor((now - this._sessionStart) / 1000) : 0;
        this._sessionStart = now;
        const duration = Math.min(Math.max(elapsedSec, 1), 600);  // 1秒~10分钟之间，避免异常值

        const newRecord = {
            timestamp: now,
            date: new Date().toLocaleDateString('zh-CN'),
            learningMode: learningMode,  // 区分练习/测试模式
            source: type,  // 数据来源类型
            duration: duration,  // 本题真实耗时（秒）
            ...record
        };

        // 如果record中已有learningMode，则使用record中的值
        if (record.learningMode) {
            newRecord.learningMode = record.learningMode;
        }

        data.learningRecords[type].push(newRecord);

        // 保留最近500条记录
        if (data.learningRecords[type].length > 500) {
            data.learningRecords[type] = data.learningRecords[type].slice(-500);
        }

        // 更新薄弱点
        this.updateWeakPoints(data, type, record);

        // 更新错题本
        if (!record.correct) {
            this.addToErrorBook(data, type, record);
        } else {
            this.removeFromErrorBook(data, type, record);
        }

        // 更新统计（累计真实学习时长）
        data.stats.lastStudyDate = newRecord.date;
        data.stats.totalSessions++;
        data.stats.totalStudyTime = (data.stats.totalStudyTime || 0) + duration;

        // 更新自适应难度（仅基于测试模式数据进行难度调整）
        this.updateAdaptiveLevel(data, type, record);

        // 增加经验值（学习等级，只升不降）
        this.addXp(data, record);

        this.saveData(data);
        // 练习/测试答题后立即刷新首页荣誉卡，避免回到首页仍显示旧 XP。
        if (typeof updateLearningStatus === 'function') {
            try { updateLearningStatus(); } catch (e) { console.warn('刷新学习状态失败', e); }
        }
    },

    // 记录一次完整测评（模块测试 / 综合考试 / 作业）
    recordAssessment(kind, record) {
        const data = this.init();
        const now = Date.now();
        const ui = (record && record.userInfo && record.userInfo.name)
            ? record.userInfo
            : ((typeof getSavedUserInfo === 'function' ? getSavedUserInfo() : null)
                || (record && record.userInfo)
                || (typeof chordAppState !== 'undefined' ? chordAppState.userInfo : null)
                || {});
        const item = {
            timestamp: now,
            date: new Date(now).toLocaleDateString('zh-CN'),
            kind: kind || 'test',
            module: record && record.module ? record.module : '',
            title: record && record.title ? record.title : '',
            score: Number(record && record.score) || 0,
            full: Number(record && record.full) || 0,
            correct: Number(record && record.correct) || 0,
            total: Number(record && record.total) || 0,
            accuracy: record && record.accuracy !== undefined && record.accuracy !== null
                ? Number(record.accuracy)
                : null,
            elapsed: Number(record && record.elapsed) || 0,
            userName: String(ui.name || '').trim(),
            school: String(ui.school || '').trim(),
            majorClass: String(ui.majorClass || '').trim(),
            meta: record && record.meta ? record.meta : null
        };
        if (item.accuracy === null) {
            if (item.full > 0) item.accuracy = Math.round((item.score / item.full) * 1000) / 10;
            else if (item.total > 0) item.accuracy = Math.round((item.correct / item.total) * 1000) / 10;
            else item.accuracy = 0;
        }
        if (!Array.isArray(data.assessmentHistory)) data.assessmentHistory = [];
        data.assessmentHistory.push(item);
        if (data.assessmentHistory.length > 500) {
            data.assessmentHistory = data.assessmentHistory.slice(-500);
        }
        this.saveData(data);
        return item;
    },

    getAssessmentHistory() {
        const data = this.init();
        return Array.isArray(data.assessmentHistory) ? data.assessmentHistory.slice() : [];
    },

    // 增加经验值
    addXp(data, record) {
        if (data.xp === undefined || data.xp === null) data.xp = 0;
        // 测试模式不在逐题时结算经验，统一在测试结束按得分分层奖励
        if (record.learningMode === 'test') return;
        const beforeXp = data.xp;
        data.xp += record.correct ? XP_RULES.practiceCorrect : XP_RULES.wrong;
        checkLevelUp(beforeXp, data.xp);
    },

    // 更新薄弱点分析
    updateWeakPoints(data, type, record) {
        const weakPoints = data.weakPoints[type];
        if (!weakPoints) return;

        const key = record.question || record.chordType || record.note || 'unknown';
        if (!weakPoints[key]) {
            weakPoints[key] = { total: 0, wrong: 0, correct: 0, lastWrongDate: null };
        }
        weakPoints[key].total++;
        if (record.correct) {
            weakPoints[key].correct++;
        } else {
            weakPoints[key].wrong++;
            weakPoints[key].lastWrongDate = Date.now();
        }
    },

    // 添加到错题本
    addToErrorBook(data, type, record) {
        const errorBook = data.errorBook[type];
        const key = record.question || record.chordType || record.note;

        // 检查是否已存在
        const existing = errorBook.find(item => item.key === key);
        if (existing) {
            existing.errorCount = (existing.errorCount || 1) + 1;
            existing.lastErrorDate = Date.now();
        } else {
            errorBook.push({
                key: key,
                record: record,
                errorCount: 1,
                lastErrorDate: Date.now()
            });
        }

        // 按错误次数排序，保留前50个
        errorBook.sort((a, b) => b.errorCount - a.errorCount);
        if (errorBook.length > 50) {
            data.errorBook[type] = errorBook.slice(0, 50);
        }
    },

    // 从错题本移除（当用户答对后）
    removeFromErrorBook(data, type, record) {
        const errorBook = data.errorBook[type];
        const key = record.question || record.chordType || record.note;
        const index = errorBook.findIndex(item => item.key === key);
        if (index !== -1) {
            errorBook.splice(index, 1);
        }
    },

    // 更新自适应难度
    updateAdaptiveLevel(data, type, record) {
        const adaptive = data.adaptiveLevel[type];
        if (!adaptive) return;

        // 计算最近20题的正确率
        const records = data.learningRecords[type].slice(-20);
        if (records.length >= 5) {
            const correctCount = records.filter(r => r.correct).length;
            adaptive.accuracy = correctCount / records.length;

            // 自适应难度调整规则
            if (adaptive.accuracy >= 0.85 && adaptive.currentLevel < 8) {
                // 正确率≥85%，提升难度
                adaptive.currentLevel = Math.min(8, adaptive.currentLevel + 1);
            } else if (adaptive.accuracy < 0.5 && adaptive.currentLevel > 1) {
                // 正确率<50%，降低难度
                adaptive.currentLevel = Math.max(1, adaptive.currentLevel - 1);
            }
        }
    },

    // 获取推荐难度级别
    getRecommendedLevel(type) {
        const data = this.init();
        const adaptive = data.adaptiveLevel[type];
        return adaptive ? adaptive.currentLevel : 1;
    },

    // 获取薄弱环节列表
    getWeakAreas(type, limit = 5) {
        const data = this.init();
        const weakPoints = data.weakPoints[type];
        if (!weakPoints) return [];

        return Object.entries(weakPoints)
            .filter(([_, v]) => v.total >= 3 && (v.wrong / v.total) > 0.3)
            .sort((a, b) => (b[1].wrong / b[1].total) - (a[1].wrong / a[1].total))
            .slice(0, limit)
            .map(([key, stats]) => ({
                key: key,
                errorRate: Math.round((stats.wrong / stats.total) * 100),
                total: stats.total,
                wrong: stats.wrong
            }));
    },

    // 获取错题本
    getErrorBook(type, limit = 10) {
        const data = this.init();
        const errorBook = data.errorBook[type];
        return errorBook ? errorBook.slice(0, limit) : [];
    },

    // 获取学习统计
    getLearningStats() {
        const data = this.init();
        const stats = {
            totalRecords: 0,
            accuracyByType: {},
            weakAreasByType: {},
            totalStudyDays: 0,
            recentProgress: []
        };

        // 统计各类型数据（全部5种类型）
        const allTypes = ['single', 'interval', 'chord', 'rhythm', 'melody'];
        for (const type of allTypes) {
            const records = data.learningRecords[type];
            if (records.length > 0) {
                const correctCount = records.filter(r => r.correct).length;
                stats.accuracyByType[type] = {
                    total: records.length,
                    correct: correctCount,
                    rate: Math.round((correctCount / records.length) * 100)
                };
                stats.totalRecords += records.length;
                stats.weakAreasByType[type] = this.getWeakAreas(type, 3);
            } else {
                stats.accuracyByType[type] = { total: 0, correct: 0, rate: 0 };
                stats.weakAreasByType[type] = [];
            }
        }

        // 计算学习天数（遍历全部类型）
        const dates = new Set();
        for (const type of allTypes) {
            data.learningRecords[type].forEach(r => dates.add(r.date));
        }
        stats.totalStudyDays = dates.size;

        // 最近7天进度
        stats.recentProgress = this.getRecentProgress(data, 7);

        return stats;
    },

    // 获取最近N天的进步数据
    getRecentProgress(data, days) {
        const progress = [];
        const today = new Date();
        const allTypes = ['single', 'interval', 'chord', 'rhythm', 'melody'];

        for (let i = days - 1; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toLocaleDateString('zh-CN');

            let dayRecords = [];
            for (const type of allTypes) {
                dayRecords = dayRecords.concat(
                    data.learningRecords[type].filter(r => r.date === dateStr)
                );
            }

            const correct = dayRecords.filter(r => r.correct).length;
            progress.push({
                date: dateStr,
                total: dayRecords.length,
                correct: correct,
                accuracy: dayRecords.length > 0 ? Math.round((correct / dayRecords.length) * 100) : 0
            });
        }
        return progress;
    },

    // 生成学习报告
    generateReport() {
        const data = this.init();
        const stats = this.getLearningStats();

        // 获取学习建议
        const suggestions = this.generateSuggestions(stats);

        return {
            summary: {
                totalStudyDays: stats.totalStudyDays,
                totalQuestions: stats.totalRecords,
                overallAccuracy: this.calculateOverallAccuracy(data)
            },
            accuracyByType: stats.accuracyByType,
            weakAreas: stats.weakAreasByType,
            recentProgress: stats.recentProgress,
            suggestions: suggestions
        };
    },

    // 计算总体正确率
    calculateOverallAccuracy(data) {
        let total = 0;
        let correct = 0;
        const allTypes = ['single', 'interval', 'chord', 'rhythm', 'melody'];
        for (const type of allTypes) {
            const records = data.learningRecords[type];
            total += records.length;
            correct += records.filter(r => r.correct).length;
        }
        return total > 0 ? Math.round((correct / total) * 100) : 0;
    },

    // 生成学习建议
    generateSuggestions(stats) {
        const suggestions = [];

        // 分析各类型表现（全部5种类型）
        const typeNames = {
            single: '单音',
            interval: '音程',
            chord: '和弦',
            rhythm: '节奏',
            melody: '旋律'
        };
        for (const [type, name] of Object.entries(typeNames)) {
            const acc = stats.accuracyByType[type];
            if (acc.total >= 5) {
                if (acc.rate >= 85) {
                    suggestions.push({
                        type: 'success',
                        text: `${name}练习表现优秀（正确率${acc.rate}%），建议挑战更高难度`
                    });
                } else if (acc.rate >= 60) {
                    suggestions.push({
                        type: 'info',
                        text: `${name}练习基础扎实（正确率${acc.rate}%），继续保持并加强薄弱环节`
                    });
                } else {
                    suggestions.push({
                        type: 'warning',
                        text: `${name}练习需要加强（正确率${acc.rate}%），建议从基础级别开始复习`
                    });
                }
            }
        }

        // 薄弱环节建议
        for (const [type, weakAreas] of Object.entries(stats.weakAreasByType)) {
            if (weakAreas && weakAreas.length > 0) {
                const areaNames = weakAreas.map(w => w.key).join('、');
                const typeName = typeNames[type] || type;
                suggestions.push({
                    type: 'focus',
                    text: `重点加强${typeName}中的：${areaNames}（错误率较高）`
                });
            }
        }

        // 自适应难度建议
        const data = this.init();
        for (const [type, levelInfo] of Object.entries(data.adaptiveLevel)) {
            const typeName = typeNames[type];
            if (typeName) {
                suggestions.push({
                    type: 'adaptive',
                    text: `${typeName}推荐难度：${levelInfo.currentLevel}级（当前正确率：${Math.round(levelInfo.accuracy * 100)}%）`
                });
            }
        }

        return suggestions;
    },

    // 清除当前用户学习数据（同时清掉旧全局键，避免下次迁移回来）
    clearAllData() {
        try {
            localStorage.removeItem(this.storageKey());
            localStorage.removeItem(this.STORAGE_KEY);
        } catch (e) { }
    },

    // 导出学习数据
    exportData() {
        const data = this.init();
        return JSON.stringify(data, null, 2);
    },

    // 导入学习数据
    importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            this.saveData(data);
            return true;
        } catch (e) {
            console.error('导入数据失败:', e);
            return false;
        }
    }
};

// ==================== 学习报告页面功能 ====================

const ASSESSMENT_MODULE_NAMES = {
    single: '单音', interval: '音程', chord: '和弦', rhythm: '节奏', melody: '旋律',
    exam: '综合考试', homework: '作业'
};

function recordAssessmentSafe(kind, record) {
    try {
        if (typeof learningManager !== 'undefined' && learningManager.recordAssessment) {
            return learningManager.recordAssessment(kind, record);
        }
    } catch (e) {
        console.warn('测评成绩记录失败', e);
    }
    return null;
}

function recordModuleTestAssessment(module, state, full, meta) {
    if (!state || !state.totalQuestions) return;
    const accuracy = state.totalQuestions > 0 ? (state.correct / state.totalQuestions) * 100 : 0;
    recordAssessmentSafe('moduleTest', {
        module: module,
        title: (ASSESSMENT_MODULE_NAMES[module] || module) + '听辨测试',
        score: Number(state.score) || 0,
        full: Number(full) || 0,
        correct: Number(state.correct) || 0,
        total: Number(state.totalQuestions) || 0,
        accuracy: Math.round(accuracy * 10) / 10,
        elapsed: Number(state.elapsedTime) || 0,
        userInfo: state.userInfo,
        meta: meta || null
    });
}

// ---------- 阶段性学习分析：模块测试 / 综合考试 / 作业 / 风云榜单 ----------
function getAnalysisUser() {
    let saved = null;
    try { saved = (typeof getSavedUserInfo === 'function') ? getSavedUserInfo() : null; } catch (e) { }
    if (saved && saved.name) return saved;
    if (typeof chordAppState !== 'undefined' && chordAppState.userInfo) return chordAppState.userInfo;
    return {};
}

function _sameAnalysisUser(record, user) {
    if (!record) return false;
    const name = String(user && user.name || '').trim();
    if (!name) return false;
    if (String(record.name || '').trim() !== name) return false;
    const school = String(user.school || '').trim();
    const recSchool = String(record.school || '').trim();
    if (school && recSchool && recSchool !== '未填写' && recSchool !== school) return false;
    return true;
}

function collectLeaderboardInsights() {
    const user = getAnalysisUser();
    const sources = [
        { prefix: 'singlePitchLeaderboard_', module: 'single', name: '单音' },
        { prefix: 'intervalLeaderboard_', module: 'interval', name: '音程' },
        { prefix: 'chordLeaderboard_', module: 'chord', name: '和弦' },
        { prefix: 'rhythm_leaderboard_', module: 'rhythm', name: '节奏' },
        { key: 'melodyLeaderboard', module: 'melody', name: '旋律', exact: true },
        { key: 'comprehensiveExamLeaderboard', module: 'exam', name: '综合考试', exact: true }
    ];
    const boards = [];
    const byModule = {};
    try {
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (!key) continue;
            const src = sources.find(s => s.exact ? key === s.key : key.indexOf(s.prefix) === 0);
            if (!src) continue;
            let records = [];
            try { records = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { records = []; }
            if (!Array.isArray(records) || !records.length) continue;
            const myRows = [];
            records.forEach((r, idx) => {
                if (_sameAnalysisUser(r, user)) myRows.push({ record: r, rank: idx + 1 });
            });
            const best = myRows.slice().sort((a, b) => a.rank - b.rank)[0] || null;
            const suffix = src.exact ? '' : key.slice(src.prefix.length);
            const board = {
                id: key,
                module: src.module,
                moduleName: src.name,
                label: src.name + (suffix ? ' · ' + suffix.replace(/_/g, ' · ') : ''),
                count: records.length,
                myCount: myRows.length,
                bestRank: best ? best.rank : 0,
                bestScore: best ? best.record.score : 0,
                top3Count: myRows.filter(x => x.rank <= 3).length,
                top10Count: myRows.filter(x => x.rank <= 10).length,
                top3Names: records.slice(0, 3).map(r => r.name).filter(Boolean)
            };
            boards.push(board);
            if (!byModule[src.module]) {
                byModule[src.module] = {
                    module: src.module, moduleName: src.name, boards: 0, myCount: 0,
                    bestRank: 0, top3Count: 0, top10Count: 0, bestScore: 0
                };
            }
            const mod = byModule[src.module];
            mod.boards++;
            mod.myCount += board.myCount;
            mod.top3Count += board.top3Count;
            mod.top10Count += board.top10Count;
            if (board.bestRank && (!mod.bestRank || board.bestRank < mod.bestRank)) mod.bestRank = board.bestRank;
            if (Number(board.bestScore) > mod.bestScore) mod.bestScore = Number(board.bestScore);
        }
    } catch (e) {
        console.warn('读取风云榜单失败', e);
    }
    const order = { single: 1, interval: 2, chord: 3, rhythm: 4, melody: 5, exam: 6 };
    boards.sort((a, b) => (order[a.module] || 99) - (order[b.module] || 99) || a.label.localeCompare(b.label, 'zh-CN'));
    const honors = {
        boardCount: boards.length,
        myBoardCount: boards.filter(b => b.myCount > 0).length,
        top3Count: boards.reduce((s, b) => s + b.top3Count, 0),
        top10Count: boards.reduce((s, b) => s + b.top10Count, 0),
        bestRank: boards.filter(b => b.bestRank).reduce((m, b) => m ? Math.min(m, b.bestRank) : b.bestRank, 0)
    };
    return { boards, byModule, honors, user };
}

function _assessmentStats(list) {
    const rows = (list || []).slice().sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    if (!rows.length) {
        return { count: 0, latest: null, best: null, avg: 0, weighted: 0, trend: 0 };
    }
    const avg = rows.reduce((s, r) => s + (Number(r.accuracy) || 0), 0) / rows.length;
    const weightedFull = rows.reduce((s, r) => s + (Number(r.full) || 0), 0);
    const weightedScore = rows.reduce((s, r) => {
        const full = Number(r.full) || 0;
        const acc = Number(r.accuracy) || 0;
        return s + (full > 0 ? (acc / 100) * full : 0);
    }, 0);
    const best = rows.slice().sort((a, b) => (Number(b.accuracy) || 0) - (Number(a.accuracy) || 0))[0];
    const recent = rows.slice(0, 3);
    const previous = rows.slice(3, 6);
    const avgOf = arr => arr.length ? arr.reduce((s, r) => s + (Number(r.accuracy) || 0), 0) / arr.length : 0;
    const trend = previous.length ? Math.round((avgOf(recent) - avgOf(previous)) * 10) / 10 : 0;
    return {
        count: rows.length,
        latest: rows[0],
        best: best,
        avg: Math.round(avg * 10) / 10,
        weighted: weightedFull > 0 ? Math.round((weightedScore / weightedFull) * 1000) / 10 : Math.round(avg * 10) / 10,
        trend: trend
    };
}

function buildStageAnalysis() {
    const report = learningManager.generateReport();
    const user = getAnalysisUser();
    const history = learningManager.getAssessmentHistory().filter(r => {
        if (!user.name || !r.userName) return true;
        const sameName = String(r.userName) === String(user.name);
        const sameSchool = !user.school || !r.school || r.school === user.school;
        return sameName && sameSchool;
    });
    const moduleTests = {};
    ['single', 'interval', 'chord', 'rhythm', 'melody'].forEach(m => { moduleTests[m] = []; });
    const exams = [];
    const homework = [];
    history.forEach(r => {
        if (r.kind === 'moduleTest' && moduleTests[r.module]) moduleTests[r.module].push(r);
        else if (r.kind === 'exam') exams.push(r);
        else if (r.kind === 'homework') homework.push(r);
    });
    const moduleStats = {};
    Object.keys(moduleTests).forEach(m => { moduleStats[m] = _assessmentStats(moduleTests[m]); });
    let examStats = _assessmentStats(exams);
    let homeworkStats = _assessmentStats(homework);
    // 兼容更新前已存在的作业成绩（每个作业只保留最近一次）
    if (!homework.length && user.name && user.school && user.majorClass) {
        try {
            const legacyKey = 'listening_hw_' + [user.school, user.majorClass, user.name].join('|');
            const legacy = JSON.parse(localStorage.getItem(legacyKey) || '{}');
            Object.keys(legacy).forEach(aid => {
                const r = legacy[aid];
                if (!r || !r.full) return;
                homework.push({
                    kind: 'homework', module: 'homework', title: r.assignmentName || '作业',
                    score: Number(r.total) || 0, full: Number(r.full) || 0,
                    total: 6, correct: 0,
                    accuracy: Math.round(((Number(r.total) || 0) / (Number(r.full) || 1)) * 1000) / 10,
                    timestamp: r.savedAt || 0, date: r.endTime || '',
                    userName: user.name, school: user.school, majorClass: user.majorClass
                });
            });
            homeworkStats = _assessmentStats(homework);
        } catch (e) { /* 忽略旧数据读取失败 */ }
    }
    const allStats = _assessmentStats(history.concat(
        homework.filter(h => !history.some(x => x.timestamp === h.timestamp && x.title === h.title))
    ));
    const leaderboard = collectLeaderboardInsights();

    const practiceAccuracy = report.summary.overallAccuracy || 0;
    const effectScore = allStats.count ? allStats.weighted : practiceAccuracy;
    const typeNames = ASSESSMENT_MODULE_NAMES;
    const practiceRows = Object.entries(report.accuracyByType || {})
        .filter(([, v]) => v && v.total > 0)
        .sort((a, b) => b[1].rate - a[1].rate);
    const strongType = practiceRows[0] ? typeNames[practiceRows[0][0]] : '';
    const weakType = practiceRows.length > 1 ? typeNames[practiceRows[practiceRows.length - 1][0]] : '';

    let stageName = '基础·积累阶段';
    if (effectScore >= 90 && (leaderboard.honors.top3Count > 0 || allStats.avg >= 90)) stageName = '卓越·领跑阶段';
    else if (effectScore >= 80) stageName = '优秀·进阶阶段';
    else if (effectScore >= 65) stageName = '稳定·提升阶段';

    const situation = [
        `累计学习 ${report.summary.totalStudyDays} 天、练习 ${report.summary.totalQuestions} 题`,
        history.length ? `完成 ${history.length} 次完整测评` : '暂无完整测评记录',
        leaderboard.honors.myBoardCount ? `在 ${leaderboard.honors.myBoardCount} 个风云榜上榜` : '风云榜暂未上榜'
    ].join('；') + '。';

    const trendText = allStats.trend > 0 ? `较前期提升 ${allStats.trend}%` : (allStats.trend < 0 ? `较前期回落 ${Math.abs(allStats.trend)}%` : '近期基本稳定');
    const effect = `练习正确率 ${practiceAccuracy}%` +
        (allStats.count ? `，测评平均 ${allStats.avg}%（${trendText}）` : '，完成一次模块测试 / 综合考试 / 作业后生成测评均值') +
        (strongType ? `；优势：${strongType}` : '') +
        (weakType ? `；需加强：${weakType}` : '') + '。';

    const honors = `风云榜上榜 ${leaderboard.honors.myBoardCount} 项，前三 ${leaderboard.honors.top3Count} 次，前十 ${leaderboard.honors.top10Count} 次` +
        (leaderboard.honors.bestRank ? `，最佳名次第 ${leaderboard.honors.bestRank} 名` : '') +
        (homeworkStats.count ? `；作业 ${homeworkStats.count} 次，平均 ${homeworkStats.avg}%` : '') + '。';

    return {
        report, history, moduleStats, examStats, homeworkStats, allStats,
        leaderboard, practiceAccuracy, effectScore, stageName,
        situation, effect, honors,
        typeNames, moduleTests
    };
}

// 显示学习报告
function showLearningReport() {
    const report = learningManager.generateReport();
    const container = document.getElementById('learning-report-content');
    if (!container) return;

    let html = `
        <div class="report-header">
            <h3>📊 学习报告</h3>
            <div class="report-summary">
                <div class="summary-item">
                    <span class="summary-label">学习天数</span>
                    <span class="summary-value">${report.summary.totalStudyDays} 天</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">总题数</span>
                    <span class="summary-value">${report.summary.totalQuestions} 题</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">总体正确率</span>
                    <span class="summary-value">${report.summary.overallAccuracy}%</span>
                </div>
            </div>
        </div>
    `;

    // 各类型准确率
    html += '<div class="report-section"><h4>📈 各模块表现</h4><div class="accuracy-bars">';
    const typeNames = { single: '单音', interval: '音程', chord: '和弦', rhythm: '节奏', melody: '旋律' };
    for (const [type, name] of Object.entries(typeNames)) {
        const acc = report.accuracyByType[type];
        const barColor = acc.rate >= 85 ? '#4CAF50' : acc.rate >= 60 ? '#FF9800' : '#f44336';
        html += `
            <div class="accuracy-bar-item">
                <span class="bar-label">${name}</span>
                <div class="bar-container">
                    <div class="bar-fill" style="width: ${acc.rate}%; background: ${barColor};"></div>
                </div>
                <span class="bar-value">${acc.rate}% (${acc.correct}/${acc.total})</span>
            </div>
        `;
    }
    html += '</div></div>';

    // 薄弱环节
    const hasWeakAreas = Object.values(report.weakAreas).some(v => v.length > 0);
    if (hasWeakAreas) {
        html += '<div class="report-section"><h4>⚠️ 薄弱环节分析</h4>';
        for (const [type, weakAreas] of Object.entries(report.weakAreas)) {
            if (weakAreas.length > 0) {
                html += `<div class="weak-area-group"><strong>${typeNames[type]}：</strong>`;
                html += weakAreas.map(w =>
                    `<span class="weak-area-tag">${w.key} (错误率${w.errorRate}%)</span>`
                ).join('');
                html += '</div>';
            }
        }
        html += '</div>';
    }

    // 进步趋势
    html += '<div class="report-section"><h4>📅 最近7天学习趋势</h4><div class="trend-chart">';
    report.recentProgress.forEach(day => {
        const height = day.accuracy > 0 ? Math.max(10, day.accuracy) : 5;
        const color = day.total === 0 ? '#ddd' :
            day.accuracy >= 85 ? '#4CAF50' : day.accuracy >= 60 ? '#FF9800' : '#f44336';
        html += `
            <div class="trend-bar-wrapper">
                <div class="trend-bar" style="height: ${height}%; background: ${color};"></div>
                <div class="trend-label">${day.date.slice(5)}</div>
                <div class="trend-value">${day.total > 0 ? day.accuracy + '%' : '-'}</div>
                <div class="trend-count">${day.total}题</div>
            </div>
        `;
    });
    html += '</div></div>';

    // 学习建议
    html += '<div class="report-section"><h4>💡 智能学习建议</h4><div class="suggestions-list">';
    report.suggestions.forEach(s => {
        const icon = { success: '✅', info: '📝', warning: '⚠️', focus: '🎯', adaptive: '🤖' }[s.type] || '📌';
        html += `<div class="suggestion-item suggestion-${s.type}">${icon} ${s.text}</div>`;
    });
    html += '</div></div>';

    container.innerHTML = html;
}

// 显示错题本
function showErrorBook(type) {
    const container = document.getElementById('error-book-content');
    if (!container) return;

    const errors = learningManager.getErrorBook(type, 20);
    if (errors.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>🎉 太棒了！没有错题记录</p><p class="empty-hint">继续练习保持好成绩！</p></div>';
        return;
    }

    let html = '<div class="error-book-header"><h4>📝 错题本</h4><p class="error-book-hint">以下是您答错的题目，建议重点复习</p></div>';
    html += '<div class="error-book-list">';
    errors.forEach((item, index) => {
        html += `
            <div class="error-item" data-key="${item.key}">
                <div class="error-index">#${index + 1}</div>
                <div class="error-content">
                    <div class="error-question">${item.key}</div>
                    <div class="error-meta">错误次数：${item.errorCount} 次</div>
                </div>
                <button class="review-btn" onclick="reviewErrorQuestion('${type}', '${item.key.replace(/'/g, "\\'")}')">练习</button>
            </div>
        `;
    });
    html += '</div>';

    container.innerHTML = html;
}

// 切换错题本类型
function switchErrorBookType(type, btn) {
    // 更新按钮状态
    const tabBtns = document.querySelectorAll('#error-book-page .tab-btn');
    tabBtns.forEach(b => b.classList.remove('active'));
    if (btn) {
        btn.classList.add('active');
    }

    // 重新加载错题本
    showErrorBook(type);
}

// 复习错题
function reviewErrorQuestion(type, key) {
    const typeNames = { single: '单音', interval: '音程', chord: '和弦', rhythm: '节奏', melody: '旋律' };
    alert(`即将为您生成"${key}"的专项练习，请在${typeNames[type] || type}练习模式中选择对应难度进行针对性训练。`);
}

// 显示自适应难度推荐
function showAdaptiveRecommendation() {
    const container = document.getElementById('adaptive-content');
    if (!container) return;

    const data = learningManager.init();
    const typeNames = { single: '单音', interval: '音程', chord: '和弦', rhythm: '节奏', melody: '旋律' };

    let html = '<div class="adaptive-header"><h4>🤖 智能难度推荐</h4><p class="adaptive-hint">基于您的学习表现，系统为您推荐以下难度级别</p></div>';
    html += '<div class="adaptive-list">';

    for (const [type, name] of Object.entries(typeNames)) {
        const adaptive = data.adaptiveLevel[type];
        const accuracy = Math.round((adaptive.accuracy || 0) * 100);
        const statusText = adaptive.accuracy >= 0.85 ? '表现优秀，可以挑战更高难度' :
            adaptive.accuracy >= 0.5 ? '表现稳定，继续当前难度' : '基础待加强，建议降低难度';
        const statusIcon = adaptive.accuracy >= 0.85 ? '📈' : adaptive.accuracy >= 0.5 ? '➡️' : '📉';

        html += `
            <div class="adaptive-item">
                <div class="adaptive-icon">${statusIcon}</div>
                <div class="adaptive-info">
                    <div class="adaptive-name">${name}练习</div>
                    <div class="adaptive-level">推荐难度：<strong>${adaptive.currentLevel}级</strong></div>
                    <div class="adaptive-accuracy">最近正确率：${accuracy}%</div>
                    <div class="adaptive-status">${statusText}</div>
                </div>
                <button class="apply-level-btn" onclick="applyAdaptiveLevel('${type}', ${adaptive.currentLevel})">应用此难度</button>
            </div>
        `;
    }

    html += '</div>';
    container.innerHTML = html;
}

// 应用自适应难度
function applyAdaptiveLevel(type, level) {
    const typeNames = { single: '单音', interval: '音程', chord: '和弦' };
    const levelSelect = document.getElementById(`scale-difficulty-${type}`);
    if (levelSelect) {
        levelSelect.value = level;
        levelSelect.dispatchEvent(new Event('change'));
        alert(`已将${typeNames[type]}练习难度调整为${level}级`);
    }
}

// 学习数据管理入口
function initLearningFeatures() {
    // 初始化学习数据
    learningManager.init();

    // 更新首页学习状态
    updateLearningStatus();

    // 绑定学习路径推荐按钮
    const reportBtn = document.getElementById('learning-report-btn');
    if (reportBtn) {
        reportBtn.addEventListener('click', () => {
            showLearningPathModal();
        });
    }

    // 绑定错题分析按钮
    const errorBookBtn = document.getElementById('error-book-btn');
    if (errorBookBtn) {
        errorBookBtn.addEventListener('click', () => {
            showErrorbookModal('chord');
        });
    }

    // 绑定乐理知识中心按钮（理论答疑·和弦库·音乐小知识）
    const knowledgeHubBtn = document.getElementById('knowledge-hub-btn');
    if (knowledgeHubBtn) {
        knowledgeHubBtn.addEventListener('click', () => {
            showKnowledgeHub();
            document.getElementById('knowledge-hub-modal').style.display = 'flex';
        });
    }

    // 绑定数据管理按钮
    const dataManageBtn = document.getElementById('data-manage-btn');
    if (dataManageBtn) {
        dataManageBtn.addEventListener('click', () => {
            document.getElementById('data-modal').style.display = 'flex';
        });
    }

    // 绑定导出/导入按钮
    const exportBtn = document.getElementById('export-data-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            const data = learningManager.exportData();
            const blob = new Blob([data], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `ear-training-data-${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
            URL.revokeObjectURL(url);
        });
    }

    const importBtn = document.getElementById('import-data-btn');
    if (importBtn) {
        importBtn.addEventListener('click', () => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.json';
            input.onchange = (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (evt) => {
                        if (learningManager.importData(evt.target.result)) {
                            alert('数据导入成功！');

                        } else {
                            alert('数据导入失败，请检查文件格式');
                        }
                    };
                    reader.readAsText(file);
                }
            };
            input.click();
        });
    }

    const clearDataBtn = document.getElementById('clear-data-btn');
    if (clearDataBtn) {
        clearDataBtn.addEventListener('click', () => {
            if (confirm('确定要清除所有学习数据吗？此操作不可恢复！')) {
                learningManager.clearAllData();
                alert('数据已清除！');
                updateLearningStatus();
            }
        });
    }

    // 绑定每日签到按钮
    const signInBtn = document.getElementById('sign-in-btn');
    if (signInBtn) {
        signInBtn.addEventListener('click', () => {
            showSignInModal();
            document.getElementById('signin-modal').style.display = 'flex';
        });
    }

    // 绑定学习计划按钮
    const planBtn = document.getElementById('study-plan-btn');
    if (planBtn) {
        planBtn.addEventListener('click', () => {
            showStudyPlan();
            document.getElementById('plan-modal').style.display = 'flex';
        });
    }
}

// ==================== AI学习助手弹窗功能 ====================

// 关闭弹窗
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// 显示乐理知识中心（默认进入理论答疑 tab）
function showKnowledgeHub() {
    const firstTab = document.querySelector('#knowledge-hub-modal .tab-btn[data-hub="qa"]');
    switchKnowledgeHubTab('qa', firstTab);
}

// 切换乐理知识中心 tab（理论答疑 / 和弦库 / 音乐小知识）
function switchKnowledgeHubTab(tab, btn) {
    if (!btn) return;
    // 更新 tab 高亮
    const tabs = btn.parentElement.querySelectorAll('.tab-btn');
    tabs.forEach(t => t.classList.remove('active'));
    btn.classList.add('active');

    // 切换 panel 显隐
    const panels = { qa: 'hub-panel-qa', chordlib: 'hub-panel-chordlib', knowledge: 'hub-panel-knowledge' };
    Object.entries(panels).forEach(([key, id]) => {
        const panel = document.getElementById(id);
        if (panel) panel.style.display = key === tab ? 'block' : 'none';
    });

    // 底部"换一个"按钮仅音乐小知识 tab 显示
    const refreshBtn = document.getElementById('knowledge-refresh-btn');
    if (refreshBtn) refreshBtn.style.display = tab === 'knowledge' ? 'inline-block' : 'none';

    // 初始化各 tab 内容
    if (tab === 'chordlib') showChordLibrary('chord');
    if (tab === 'knowledge') getDailyKnowledge();
}

// ==================== 学习等级（经验值成长制） ====================

// 经验值获取规则
const XP_RULES = {
    practiceCorrect: 2,   // 练习模式答对
    wrong: 1,             // 练习模式答错（参与奖励）
    signin: 5,            // 每日签到
    dailyGoal: 20         // 达成每日目标
};

// 测试模式得分分层经验奖励（按得分率，测试结束统一结算）
const TEST_XP_TIERS = [
    { min: 90, xp: 10 },   // 优秀：90%+
    { min: 75, xp: 5 },    // 良好：75-89%
    { min: 60, xp: 2 },    // 及格：60-74%
    { min: 0, xp: 0 }      // 未达标：60%以下
];

// 等级配置（经验值阈值，等级只升不降）
const LEVEL_CONFIG = [
    { level: 1, name: '闻乐', xpRequired: 0 },
    { level: 2, name: '伶人', xpRequired: 50 },
    { level: 3, name: '乐工', xpRequired: 150 },
    { level: 4, name: '知音', xpRequired: 350 },
    { level: 5, name: '乐正', xpRequired: 700 },
    { level: 6, name: '乐师', xpRequired: 1200 },
    { level: 7, name: '大师', xpRequired: 2000 },
    { level: 8, name: '大司乐', xpRequired: 3200 }
];

// 根据经验值计算等级信息
function getLevelInfo(xp) {
    xp = xp || 0;
    let current = LEVEL_CONFIG[0];
    let next = null;
    for (let i = 0; i < LEVEL_CONFIG.length; i++) {
        if (xp >= LEVEL_CONFIG[i].xpRequired) {
            current = LEVEL_CONFIG[i];
            next = LEVEL_CONFIG[i + 1] || null;
        } else {
            break;
        }
    }
    const currentXp = xp - current.xpRequired;
    const nextLevelXp = next ? next.xpRequired - current.xpRequired : 0;
    const progress = next ? Math.min(100, Math.round((currentXp / nextLevelXp) * 100)) : 100;
    return {
        level: current.level,
        name: current.name,
        sublevel: getSublevelName(progress),
        xp,
        currentXp,
        nextLevelXp,
        progress,
        nextName: next ? next.name : null
    };
}

// 每级内部的小进级（按该级经验进度百分比划分，仿修仙小说境界）
function getSublevelName(progress) {
    if (progress >= 66) return '圆满';
    if (progress >= 33) return '大成';
    return '小成';
}

// 检测等级晋升（经验值跨过等级阈值时触发晋升提示）
function checkLevelUp(beforeXp, afterXp) {
    const before = getLevelInfo(beforeXp);
    const after = getLevelInfo(afterXp);
    if (after.level > before.level) {
        showLevelUpModal(after);
    }
}

// 显示晋升提示弹窗
function showLevelUpModal(levelInfo) {
    // 任课教师荣誉卡固定为满级，不再弹学生式升级提示。
    if (typeof honorManager !== 'undefined' && typeof honorManager.isTeacher === 'function' && honorManager.isTeacher()) return;
    const title = document.getElementById('levelup-title');
    const desc = document.getElementById('levelup-desc');
    if (title) title.textContent = `晋升为「${levelInfo.name}」`;
    if (desc) desc.textContent = `恭喜！你的境界提升至 Lv.${levelInfo.level} ${levelInfo.name} · ${levelInfo.sublevel}`;
    const avatar = document.getElementById('levelup-avatar');
    if (avatar && typeof honorManager !== 'undefined') {
        const src = honorManager.avatarSource();
        if (src) avatar.src = src;
    }
    const unlock = document.getElementById('levelup-unlock');
    if (unlock) {
        const cosmetic = (typeof HONOR_LEVEL_UNLOCKS !== 'undefined' && HONOR_LEVEL_UNLOCKS[levelInfo.level])
            ? ('解锁装扮：' + HONOR_LEVEL_UNLOCKS[levelInfo.level] + '。')
            : '';
        unlock.textContent = cosmetic + (levelInfo.nextName
            ? `新目标：距「${levelInfo.nextName}」还需 ${levelInfo.nextLevelXp - levelInfo.currentXp} XP`
            : '已解锁满级荣誉 · 大司乐');
    }
    const modal = document.getElementById('levelup-modal');
    if (modal) modal.style.display = 'flex';
}

// 测试模式按得分率分层奖励经验（测试结束统一结算）
function awardTestXp(accuracyPercent) {
    if (typeof accuracyPercent !== 'number' || isNaN(accuracyPercent)) return 0;
    let xp = 0;
    for (const tier of TEST_XP_TIERS) {
        if (accuracyPercent >= tier.min) { xp = tier.xp; break; }
    }
    if (xp > 0) {
        const data = learningManager.init();
        const beforeXp = data.xp || 0;
        data.xp = (data.xp || 0) + xp;
        learningManager.saveData(data);
        updateLearningStatus();
        checkLevelUp(beforeXp, data.xp);
    }
    return xp;
}

// 计算连续学习天数（基于真实学习记录的去重日期，非签到）
function calculateStudyStreak(data) {
    const dates = new Set();
    Object.values(data.learningRecords || {}).forEach(records => {
        (records || []).forEach(r => { if (r.date) dates.add(r.date); });
    });
    let streak = 0;
    const cursor = new Date();
    const todayStr = cursor.toLocaleDateString('zh-CN');
    // 今天没学习则从昨天开始算连续
    if (!dates.has(todayStr)) cursor.setDate(cursor.getDate() - 1);
    while (dates.has(cursor.toLocaleDateString('zh-CN'))) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
}

// 更新首页学习状态
function updateLearningStatus() {
    const data = learningManager.init();
    const totalRecords = Object.values(data.learningRecords).reduce((sum, arr) => sum + arr.length, 0);
    const correctRecords = Object.values(data.learningRecords).flat().filter(r => r.correct);
    const accuracy = totalRecords > 0 ? Math.round((correctRecords.length / totalRecords) * 100) : 0;

    // 学习等级：经验值成长制（只升不降）
    const levelInfo = getLevelInfo(data.xp || 0);

    const levelEl = document.getElementById('user-level');
    const accuracyEl = document.getElementById('user-accuracy');
    const xpFillEl = document.getElementById('xp-progress-fill');
    const xpTextEl = document.getElementById('xp-progress-text');

    if (levelEl) levelEl.textContent = `Lv.${levelInfo.level} ${levelInfo.name} · ${levelInfo.sublevel}`;
    if (accuracyEl) accuracyEl.textContent = totalRecords > 0 ? accuracy + '%' : '--';
    if (xpFillEl) xpFillEl.style.width = levelInfo.progress + '%';
    if (xpTextEl) {
        xpTextEl.textContent = levelInfo.nextName
            ? `${levelInfo.currentXp}/${levelInfo.nextLevelXp} XP · 距${levelInfo.nextName}还需${levelInfo.nextLevelXp - levelInfo.currentXp} XP`
            : '已满级 · 大司乐';
    }

    // 连续学习天数（基于真实学习记录，非签到）
    const streakEl = document.getElementById('user-streak');
    if (streakEl) streakEl.textContent = calculateStudyStreak(data) + '天';

    if (typeof honorManager !== 'undefined' && honorManager.profile) honorManager.render();
}

// 测评成绩概览 HTML
function _analysisEscape(v) {
    return String(v == null ? '' : v)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function _assessmentAccuracyClass(acc) {
    return acc >= 85 ? 'good' : acc >= 60 ? 'mid' : 'low';
}

function _assessmentLine(stats, leaderboardFallback) {
    if (stats.count && stats.latest) {
        const latest = stats.latest;
        const score = latest.full > 0 ? `${latest.score}/${latest.full}` : `${latest.score}`;
        return `最近 ${score}（${latest.accuracy}%），最佳 ${stats.best ? stats.best.accuracy : 0}%，均分 ${stats.avg}%`;
    }
    if (leaderboardFallback && leaderboardFallback.myCount) {
        return `榜单最佳 ${leaderboardFallback.bestScore} 分（第 ${leaderboardFallback.bestRank} 名），已上榜 ${leaderboardFallback.myCount} 次`;
    }
    return '暂无成绩，完成一次测试后自动生成';
}

function renderStageAnalysisHTML(analysis) {
    return `<div class="report-section-block assessment-stage-block">
        <h4>🧭 阶段性水平</h4>
        <div class="assessment-stage-head">
            <span class="assessment-stage-name">${analysis.stageName}</span>
            <span class="assessment-stage-score">综合达成度 <b>${analysis.effectScore}%</b></span>
        </div>
        <div class="assessment-stage-grid">
            <div class="assessment-stage-card">
                <div class="assessment-stage-label">📚 学习情况</div>
                <p>${analysis.situation}</p>
            </div>
            <div class="assessment-stage-card">
                <div class="assessment-stage-label">📈 学习效果</div>
                <p>${analysis.effect}</p>
            </div>
            <div class="assessment-stage-card">
                <div class="assessment-stage-label">🏆 荣誉情况</div>
                <p>${analysis.honors}</p>
            </div>
        </div>
    </div>`;
}

function renderAssessmentOverviewHTML(analysis) {
    const modules = ['single', 'interval', 'chord', 'rhythm', 'melody'];
    let rows = '';
    modules.forEach(m => {
        const st = analysis.moduleStats[m] || _assessmentStats([]);
        const lb = analysis.leaderboard.byModule[m];
        rows += `<div class="assessment-row">
            <span class="assessment-name">${analysis.typeNames[m]}</span>
            <span class="assessment-main">${_assessmentLine(st, lb)}</span>
            <span class="assessment-count">${st.count} 次</span>
        </div>`;
    });
    let html = `<div class="report-section-block"><h4>📝 各版块测试成绩</h4><div class="assessment-list">${rows}</div>`;
    html += `<div class="assessment-subtitle">🎓 综合考试</div><div class="assessment-list">
        <div class="assessment-row"><span class="assessment-name">综合考试</span>
        <span class="assessment-main">${_assessmentLine(analysis.examStats, analysis.leaderboard.byModule.exam)}</span>
        <span class="assessment-count">${analysis.examStats.count} 次</span></div>
    </div>`;
    html += `<div class="assessment-subtitle">📚 作业成绩</div><div class="assessment-list">
        <div class="assessment-row"><span class="assessment-name">全部作业</span>
        <span class="assessment-main">${_assessmentLine(analysis.homeworkStats, null)}</span>
        <span class="assessment-count">${analysis.homeworkStats.count} 次</span></div>`;
    const recentHomework = analysis.history.filter(r => r.kind === 'homework')
        .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0)).slice(0, 4);
    recentHomework.forEach(r => {
        html += `<div class="assessment-row assessment-row-minor">
            <span class="assessment-name">${_analysisEscape(r.title || '作业')}</span>
            <span class="assessment-main">${r.score}/${r.full}（${r.accuracy}%）</span>
            <span class="assessment-count">${_analysisEscape(r.date || '')}</span>
        </div>`;
    });
    html += '</div></div>';
    return html;
}

function renderLeaderboardHonorsHTML(analysis) {
    const lb = analysis.leaderboard;
    let html = `<div class="report-section-block"><h4>🏆 风云榜单荣誉</h4>`;
    html += `<div class="honor-summary">
        <span class="honor-chip">上榜 ${lb.honors.myBoardCount}/${lb.honors.boardCount} 项</span>
        <span class="honor-chip gold">前三 ${lb.honors.top3Count} 次</span>
        <span class="honor-chip">前十 ${lb.honors.top10Count} 次</span>
        ${lb.honors.bestRank ? `<span class="honor-chip best">最佳第 ${lb.honors.bestRank} 名</span>` : ''}
    </div>`;
    const boards = lb.boards.slice().sort((a, b) => {
        if (a.myCount !== b.myCount) return b.myCount - a.myCount;
        return (a.bestRank || 999) - (b.bestRank || 999);
    }).slice(0, 8);
    if (!boards.length) {
        html += '<p class="empty-hint-text">暂无风云榜数据；完成模块测试后会自动进入对应榜单。</p>';
    } else {
        html += '<div class="assessment-list">';
        boards.forEach(b => {
            const rankText = b.myCount ? `我的最佳：第 ${b.bestRank} 名（${b.bestScore} 分）` : '暂未上榜';
            html += `<div class="assessment-row">
                <span class="assessment-name">${_analysisEscape(b.label)}</span>
                <span class="assessment-main">${rankText}${b.top3Names.length ? ' · 榜首 ' + _analysisEscape(b.top3Names[0]) : ''}</span>
                <span class="assessment-count">${b.myCount}/${b.count}</span>
            </div>`;
        });
        html += '</div>';
    }
    html += '</div>';
    return html;
}


function showLearningPathModal() {
    const data = learningManager.init();
    const report = learningManager.generateReport();
    const container = document.getElementById('report-modal-content');
    if (!container) return;

    const typeNames = { single: '单音', interval: '音程', chord: '和弦', rhythm: '节奏', melody: '旋律' };
    const analysis = buildStageAnalysis();
    let html = '';

    // ========== 1. 学习数据摘要 ==========
    const levelInfo = getLevelInfo(data.xp || 0);
    html += '<div class="report-summary-cards">';
    html += `
        <div class="summary-card highlight">
            <div class="summary-value">${levelInfo.name} · ${levelInfo.sublevel}</div>
            <div class="summary-label">当前称号 Lv.${levelInfo.level}</div>
        </div>
        <div class="summary-card">
            <div class="summary-value">${report.summary.totalStudyDays}</div>
            <div class="summary-label">学习天数</div>
        </div>
        <div class="summary-card">
            <div class="summary-value">${report.summary.totalQuestions}</div>
            <div class="summary-label">总题数</div>
        </div>
        <div class="summary-card highlight">
            <div class="summary-value">${report.summary.overallAccuracy}%</div>
            <div class="summary-label">正确率</div>
        </div>
    `;
    html += '</div>';

    // ========== 1.5 阶段性水平 & 完整测评成绩 ==========
    html += renderStageAnalysisHTML(analysis);
    html += renderAssessmentOverviewHTML(analysis);
    html += renderLeaderboardHonorsHTML(analysis);

    // ========== 2. 各模块表现 ==========
    html += '<div class="report-section-block"><h4>📊 各模块表现</h4>';
    html += '<div class="accuracy-bars-list">';
    let hasData = false;
    for (const [type, name] of Object.entries(typeNames)) {
        const acc = report.accuracyByType[type];
        if (acc.total > 0) {
            hasData = true;
            const barColor = acc.rate >= 85 ? '#4db6ac' : acc.rate >= 60 ? '#ffb347' : '#e74c3c';
            html += `
                <div class="accuracy-bar-item">
                    <span class="bar-label">${name}</span>
                    <div class="bar-container">
                        <div class="bar-fill" style="width: ${acc.rate}%; background: ${barColor};"></div>
                    </div>
                    <span class="bar-value">${acc.rate}% (${acc.correct}/${acc.total})</span>
                </div>
            `;
        }
    }
    if (!hasData) {
        html += '<p class="empty-hint-text">暂无练习记录，开始练习后可查看表现数据</p>';
    }
    html += '</div></div>';

    // ========== 3. 最近7天学习趋势 ==========
    html += '<div class="report-section-block"><h4>📅 最近7天学习趋势</h4>';
    html += '<div class="trend-chart-v2">';
    let hasTrendData = false;
    report.recentProgress.forEach(day => {
        if (day.total > 0) hasTrendData = true;
        const height = day.accuracy > 0 ? Math.max(10, day.accuracy) : 5;
        const color = day.total === 0 ? 'rgba(255,255,255,0.1)' :
            day.accuracy >= 85 ? '#4db6ac' : day.accuracy >= 60 ? '#ffb347' : '#e74c3c';
        html += `
            <div class="trend-bar-wrapper-v2">
                <div class="trend-bar-v2" style="height: ${height}%; background: ${color};"></div>
                <div class="trend-label-v2">${day.date.slice(5)}</div>
                <div class="trend-value-v2">${day.total > 0 ? day.accuracy + '%' : '-'}</div>
                <div class="trend-count-v2">${day.total}题</div>
            </div>
        `;
    });
    if (!hasTrendData) {
        html += '<p class="empty-hint-text" style="text-align:center; width:100%;">开始练习后可查看7天学习趋势</p>';
    }
    html += '</div></div>';

    // ========== 4. 薄弱环节分析 ==========
    const hasWeakAreas = Object.values(report.weakAreas).some(v => v.length > 0);
    if (hasWeakAreas) {
        html += '<div class="report-section-block"><h4>⚠️ 薄弱环节分析</h4>';
        for (const [type, weakAreas] of Object.entries(report.weakAreas)) {
            if (weakAreas.length > 0) {
                html += `<div class="weak-area-group"><span class="weak-area-title">${typeNames[type]}：</span>`;
                html += weakAreas.slice(0, 3).map(w =>
                    `<span class="weak-area-tag">${w.key} (${w.errorRate}%)</span>`
                ).join('');
                html += '</div>';
            }
        }
        html += '</div>';
    }

    // ========== 5. 智能学习路径推荐 ==========
    html += '<div class="report-section-block"><h4>🎯 智能学习路径推荐</h4>';

    const suggestions = [];
    for (const [type, weakAreas] of Object.entries(report.weakAreas)) {
        if (weakAreas.length > 0) {
            const acc = report.accuracyByType[type];
            suggestions.push({
                title: `${typeNames[type]} - ${weakAreas[0].key}`,
                details: `重点强化：${weakAreas[0].key}`,
                accuracy: acc.rate,
                priority: '重点',
                priorityStyle: 'background: rgba(231, 76, 60, 0.9)'
            });
        }
    }

    if (suggestions.length === 0) {
        for (const [type, name] of Object.entries(typeNames)) {
            const acc = report.accuracyByType[type];
            if (acc.total > 0 && acc.rate < 85) {
                suggestions.push({
                    title: `${name} - 加强基础`,
                    details: `巩固基础${name}练习`,
                    accuracy: acc.rate,
                    priority: acc.rate < 60 ? '重点' : '建议',
                    priorityStyle: acc.rate < 60 ? 'background: rgba(231, 76, 60, 0.9)' : 'background: rgba(255, 179, 71, 0.9)'
                });
            }
        }
    }

    if (suggestions.length === 0) {
        html += '<div class="no-suggestions"><p>🎉 太棒了！暂无薄弱环节</p><p>继续保持良好的学习状态！</p></div>';
    } else {
        suggestions.sort((a, b) => {
            if (a.priority === '重点' && b.priority !== '重点') return -1;
            if (b.priority === '重点' && a.priority !== '重点') return 1;
            return b.accuracy - a.accuracy;
        });

        suggestions.slice(0, 3).forEach((s, i) => {
            html += `
                <div class="path-item">
                    <div class="path-item-header">
                        <span class="path-item-title">${s.title}</span>
                        <span class="path-item-badge" style="${s.priorityStyle}">${s.priority}</span>
                    </div>
                    <div class="path-item-info">
                        <span>🎯 ${s.details}</span>
                        <span>📊 正确率：${s.accuracy}%</span>
                        <span>⏱️ 建议：${3 - i}0分钟</span>
                    </div>
                </div>
            `;
        });
    }
    html += '</div>';

    // ========== 6. 学习成就 ==========
    html += '<div class="report-section-block"><h4>🏆 学习成就</h4>';
    html += generateAchievementsHTML(report);
    html += '</div>';

    // ========== 7. 学习时长统计（并入学习分析） ==========
    const timeStats = calculateTimeStats(data);
    html += '<div class="report-section-block"><h4>⏱️ 学习时长</h4>';
    html += '<div class="report-summary-cards">';
    html += `<div class="summary-card"><div class="summary-value">${formatTime(timeStats.totalTime)}</div><div class="summary-label">总时长</div></div>`;
    html += `<div class="summary-card"><div class="summary-value">${timeStats.totalDays}</div><div class="summary-label">学习天数</div></div>`;
    html += `<div class="summary-card highlight"><div class="summary-value">${formatTime(timeStats.avgDailyTime)}</div><div class="summary-label">日均时长</div></div>`;
    html += '</div>';
    html += '<div class="time-stats-section" style="margin-top:10px;"><h4>📈 各模块学习时长</h4><div class="time-type-bars">';
    const typeNamesTime = { single: '单音', interval: '音程', chord: '和弦', rhythm: '节奏', melody: '旋律' };
    const maxTypeTime = Math.max(...Object.values(timeStats.typeTime), 1);
    Object.entries(timeStats.typeTime).forEach(([type, time]) => {
        const pct = maxTypeTime > 0 ? (time / maxTypeTime) * 100 : 0;
        html += `<div class="time-type-item"><span class="time-type-name">${typeNamesTime[type] || type}</span><div class="time-type-bar-container"><div class="time-type-bar" style="width: ${pct}%;"></div></div><span class="time-type-value">${formatTime(time)}</span></div>`;
    });
    html += '</div></div></div>';

    container.innerHTML = html;
    document.getElementById('report-modal').style.display = 'flex';
}

// 生成成就徽章HTML
function generateAchievementsHTML(report) {
    const totalQuestions = report.summary.totalQuestions;
    const accuracy = report.summary.overallAccuracy;
    const achievements = [];

    if (totalQuestions >= 10) achievements.push({ icon: '🎯', name: '初露锋芒', desc: '完成10道题目', unlocked: true });
    if (totalQuestions >= 50) achievements.push({ icon: '📚', name: '勤学苦练', desc: '完成50道题目', unlocked: true });
    if (totalQuestions >= 100) achievements.push({ icon: '🚀', name: '百题斩', desc: '完成100道题目', unlocked: true });
    if (accuracy >= 70 && totalQuestions >= 20) achievements.push({ icon: '✨', name: '稳步提升', desc: '正确率达到70%', unlocked: true });
    if (accuracy >= 85 && totalQuestions >= 30) achievements.push({ icon: '🌟', name: '听觉敏锐', desc: '正确率达到85%', unlocked: true });
    if (accuracy >= 95 && totalQuestions >= 50) achievements.push({ icon: '💎', name: '听音达人', desc: '正确率达到95%', unlocked: true });

    if (achievements.length === 0) {
        return '<p class="empty-hint-text">继续练习解锁成就徽章！</p>';
    }

    let html = '<div class="achievements-grid">';
    achievements.slice(0, 6).forEach(a => {
        html += `
            <div class="achievement-badge ${a.unlocked ? 'unlocked' : 'locked'}">
                <div class="achievement-icon">${a.icon}</div>
                <div class="achievement-name">${a.name}</div>
                <div class="achievement-desc">${a.desc}</div>
            </div>
        `;
    });
    html += '</div>';
    return html;
}

// 开始推荐练习
function startRecommendedPractice() {
    closeModal('report-modal');
    const data = learningManager.init();

    // 找到最薄弱的类型
    let weakestType = 'chord';
    let lowestAccuracy = 100;

    for (const type of ['chord', 'interval', 'single', 'rhythm', 'melody']) {
        const records = data.learningRecords[type] || [];
        if (records.length > 0) {
            const correct = records.filter(r => r.correct).length;
            const accuracy = (correct / records.length) * 100;
            if (accuracy < lowestAccuracy) {
                lowestAccuracy = accuracy;
                weakestType = type;
            }
        }
    }

    // 跳转到对应的练习页面
    const pageMap = { chord: 'chord-page', interval: 'interval-page', single: 'single-page', rhythm: 'rhythm-page', melody: 'melody-page' };
    if (pageMap[weakestType]) {
        pageManager.switchToPage(pageMap[weakestType]);
    }
}

// 显示错题分析弹窗
let currentErrorbookType = 'chord';
function showErrorbookModal(type) {
    currentErrorbookType = type;
    renderErrorbookContent();
    document.getElementById('errorbook-modal').style.display = 'flex';
}

// 切换错题本类型
function switchErrorbookModalTab(type, btn) {
    currentErrorbookType = type;
    const tabs = btn.parentElement.querySelectorAll('.tab-btn');
    tabs.forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    renderErrorbookContent();
}

// 渲染错题本内容
function renderErrorbookContent() {
    const container = document.getElementById('errorbook-modal-content');
    if (!container) return;

    const errors = learningManager.getErrorBook(currentErrorbookType, 20);
    if (errors.length === 0) {
        container.innerHTML = `
            <div class="errorbook-empty">
                <p>🎉 暂无错题记录</p>
                <p>继续练习，系统将自动分析您的错误</p>
            </div>
        `;
        return;
    }

    let html = '<div class="errorbook-list">';
    errors.forEach((item, index) => {
        html += `
            <div class="errorbook-item">
                <div class="errorbook-item-info">
                    <div class="errorbook-item-question">${item.key}</div>
                    <div class="errorbook-item-meta">错误次数：${item.errorCount} 次</div>
                </div>
                <button class="modal-btn primary" style="padding:6px 14px; font-size:0.8rem;" onclick="practiceSingleError('${item.key.replace(/'/g, "\\'")}')">练习</button>
            </div>
        `;
    });
    html += '</div>';
    container.innerHTML = html;
}

// 练习单个错题
function practiceSingleError(key) {
    alert(`即将为您生成"${key}"的专项练习。建议在对应练习模式中选择相近难度进行针对性训练。`);
}

// 开始专项练习
function startErrorbookPractice() {
    closeModal('errorbook-modal');
    const pageMap = { chord: 'chord-page', interval: 'interval-page', single: 'single-page', rhythm: 'rhythm-page', melody: 'melody-page' };
    if (pageMap[currentErrorbookType]) {
        pageManager.switchToPage(pageMap[currentErrorbookType]);
    }
}

// AI答疑功能
const musicKnowledgeBase = {
    '大三和弦': {
        title: '大三和弦',
        content: `
            <p><strong>定义：</strong>大三和弦是根音与三音构成大三度、三音与五音构成小三度的和弦。</p>
            <p><strong>结构：</strong>根音 + 大三度 + 纯五度（大三度+小三度）</p>
            <p><strong>示例：</strong>C大三和弦 = C + E + G</p>
            <p><strong>听觉特点：</strong>明亮、稳定、协和，是最常用的和弦类型之一。</p>
            <p><strong>应用场景：</strong>大调主和弦、终止和弦，常用于歌曲的开头和结尾。</p>
        `
    },
    '小三和弦': {
        title: '小三和弦',
        content: `
            <p><strong>定义：</strong>小三和弦是根音与三音构成小三度、三音与五音构成大三度的和弦。</p>
            <p><strong>结构：</strong>根音 + 小三度 + 纯五度（小三度+大三度）</p>
            <p><strong>示例：</strong>C小三和弦 = C + Eb + G</p>
            <p><strong>听觉特点：</strong>柔和、含蓄、略带忧伤色彩。</p>
            <p><strong>应用场景：</strong>小调主和弦，常用于营造情感氛围。</p>
        `
    },
    '纯五度': {
        title: '纯五度音程',
        content: `
            <p><strong>音程距离：</strong>7个半音</p>
            <p><strong>示例：</strong>C-G、D-A、E-B</p>
            <p><strong>听觉特点：</strong>非常协和、稳定，是音乐中最基础的音程之一。</p>
            <p><strong>识别技巧：</strong>听起来像钟声或钟声般空旷的感觉，两个音融合度高。</p>
            <p><strong>测试方法：</strong>可以先听低音，再听高音，感受其和谐程度。</p>
        `
    },
    'C大调': {
        title: 'C自然大调',
        content: `
            <p><strong>音阶组成：</strong>C D E F G A B C</p>
            <p><strong>特点：</strong>没有升降号，是最简单的大调式。</p>
            <p><strong>调式结构：</strong>全全半全全全半</p>
            <p><strong>主和弦：</strong>C大三和弦 (C-E-G)</p>
            <p><strong>常用和弦：</strong>C、Am、F、G、Dm、Em</p>
        `
    },
    '听辨技巧': {
        title: '听辨练习技巧',
        content: `
            <p><strong>1. 建立音程基准：</strong></p>
            <p>• 熟悉常用音程（大三度、纯五度、八度）的音响特征</p>
            <p>• 可以用熟悉的歌曲来记忆音程，如《小星星》开头是纯五度</p>
            
            <p><strong>2. 和弦识别步骤：</strong></p>
            <p>• 先听根音，确定低音位置</p>
            <p>• 再听三音，判断大小三和弦（三音高低）</p>
            <p>• 最后确认五音是否为纯五度</p>
            
            <p><strong>3. 练习方法：</strong></p>
            <p>• 从简单的开始：先听音程，再听和弦</p>
            <p>• 每天坚持15-20分钟的集中练习</p>
            <p>• 错的题目要反复听，建立听觉记忆</p>
        `
    }
};

// AI答疑功能
function askAIQuestion() {
    const input = document.getElementById('qa-input');
    const question = input ? input.value.trim() : '';
    if (!question) return;
    renderQAResult(question);
}

// 快速提问
function quickAsk(topic) {
    renderQAResult(topic);
}

// 渲染问答结果
function renderQAResult(question) {
    const content = document.getElementById('qa-modal-content');
    if (!content) return;

    // 从知识库查找
    const knowledge = musicKnowledgeBase[question];

    if (knowledge) {
        content.innerHTML = `
            <div class="qa-answer">
                <h4><i class="fas fa-book"></i> ${knowledge.title}</h4>
                ${knowledge.content}
            </div>
        `;
    } else {
        // 通用回答
        content.innerHTML = `
            <div class="qa-answer">
                <h4><i class="fas fa-search"></i> 关于"${question}"</h4>
                <p>您询问的"${question}"是一个很好的音乐学习主题。</p>
                <p><strong>建议学习路径：</strong></p>
                <p>1. 从基础乐理开始，理解相关概念</p>
                <p>2. 通过听辨练习来加深理解</p>
                <p>3. 在实际作品中体会其应用</p>
                <p style="margin-top:12px; color:#80cbc4;"><strong>提示：</strong>您也可以尝试点击下方的热门问题获取更多帮助！</p>
            </div>
        `;
    }
}

// ==================== 乐理知识速查功能 ====================

// 乐理知识库
const musicTheoryLibrary = {
    chord: [
        {
            name: '大三和弦',
            formula: '根音 + 大三度 + 纯五度',
            example: 'C = C-E-G',
            characteristic: '明亮、稳定、协和',
            usage: '大调主和弦、终止和弦'
        },
        {
            name: '小三和弦',
            formula: '根音 + 小三度 + 纯五度',
            example: 'Cm = C-Eb-G',
            characteristic: '柔和、含蓄、忧伤',
            usage: '小调主和弦、情感铺垫'
        },
        {
            name: '增三和弦',
            formula: '根音 + 大三度 + 增五度',
            example: 'Caug = C-E-G#',
            characteristic: '紧张、不稳定',
            usage: '过渡和弦、转调桥梁'
        },
        {
            name: '减三和弦',
            formula: '根音 + 小三度 + 减五度',
            example: 'Cdim = C-Eb-Gb',
            characteristic: '极度紧张、需解决',
            usage: '经过和弦、减七和弦基础'
        },
        {
            name: '大小七和弦',
            formula: '根音 + 大三度 + 纯五度 + 小七度',
            example: 'C7 = C-E-G-Bb',
            characteristic: '不稳定、需解决到主和弦',
            usage: '属功能组、蓝调和声'
        },
        {
            name: '大大七和弦',
            formula: '根音 + 大三度 + 纯五度 + 大七度',
            example: 'CM7 = C-E-G-B',
            characteristic: '柔和、爵士感',
            usage: '爵士和声、流行音乐'
        }
    ],
    interval: [
        {
            name: '小二度',
            semitones: '1个半音',
            example: 'C-C#',
            characteristic: '最不协和、紧张',
            tip: '听起来像两个很近的音'
        },
        {
            name: '大二度',
            semitones: '2个半音',
            example: 'C-D',
            characteristic: '不协和',
            tip: '两个相邻音符'
        },
        {
            name: '小三度',
            semitones: '3个半音',
            example: 'C-Eb',
            characteristic: '柔和、小调色彩',
            tip: '第一个小三音程是低音3'
        },
        {
            name: '大三度',
            semitones: '4个半音',
            example: 'C-E',
            characteristic: '明亮、大调色彩',
            tip: '与"啦啦"开头相似'
        },
        {
            name: '纯四度',
            semitones: '5个半音',
            example: 'C-F',
            characteristic: '协和、中空',
            tip: '像"国歌"开头'
        },
        {
            name: '纯五度',
            semitones: '7个半音',
            example: 'C-G',
            characteristic: '非常协和、稳定',
            tip: '钟声般的感觉'
        },
        {
            name: '大六度',
            semitones: '9个半音',
            example: 'C-A',
            characteristic: '温暖、协和',
            tip: '下行像"哎呀"'
        },
        {
            name: '八度',
            semitones: '12个半音',
            example: 'C-C',
            characteristic: '完全协和',
            tip: '同音高不同八度'
        }
    ],
    scale: [
        {
            name: '自然大调',
            formula: '全全半全全全半',
            example: 'C D E F G A B',
            characteristic: '明亮、开阔',
            usage: '最常用的调式'
        },
        {
            name: '自然小调',
            formula: '全半全全半全全',
            example: 'C D Eb F G Ab Bb',
            characteristic: '暗淡、忧郁',
            usage: '小调作品基础'
        },
        {
            name: '和声小调',
            formula: '全半全全半增半',
            example: 'C D Eb F G Ab B',
            characteristic: '更有张力',
            usage: '古典、浪漫派'
        },
        {
            name: '旋律小调',
            formula: '全半全全全全半',
            example: 'C D Eb F G A B',
            characteristic: '上行明亮',
            usage: '爵士乐'
        },
        {
            name: '五声调式',
            formula: '宫商角徵羽',
            example: 'C D E G A',
            characteristic: '中国传统音乐',
            usage: '民族音乐、古风'
        }
    ]
};

// 显示乐理知识库
function showChordLibrary(type) {
    const container = document.getElementById('chordlib-content');
    if (!container) return;

    const items = musicTheoryLibrary[type] || [];
    const typeNames = { chord: '和弦', interval: '音程', scale: '调式' };

    let html = `<div class="chordlib-intro"><p>以下是常见${typeNames[type]}的知识点总结，帮助您快速查阅和对比。</p></div>`;
    html += '<div class="chordlib-cards">';

    items.forEach(item => {
        html += `
            <div class="theory-card">
                <div class="theory-card-header">
                    <span class="theory-card-name">${item.name}</span>
                </div>
                <div class="theory-card-body">
                    <div class="theory-item"><span class="theory-label">构成：</span><span class="theory-value">${item.formula || item.semitones}</span></div>
                    <div class="theory-item"><span class="theory-label">示例：</span><span class="theory-value code">${item.example}</span></div>
                    <div class="theory-item"><span class="theory-label">特点：</span><span class="theory-value">${item.characteristic}</span></div>
                    ${item.usage ? `<div class="theory-item"><span class="theory-label">应用：</span><span class="theory-value">${item.usage}</span></div>` : ''}
                    ${item.tip ? `<div class="theory-item"><span class="theory-label">💡：</span><span class="theory-value">${item.tip}</span></div>` : ''}
                </div>
            </div>
        `;
    });

    html += '</div>';
    container.innerHTML = html;
}

// 切换乐理Tab
function switchChordlibTab(type, btn) {
    const tabs = btn.parentElement.querySelectorAll('.tab-btn');
    tabs.forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    showChordLibrary(type);
}

// ==================== 每日目标功能 ====================

// 渲染今日目标区块（学习计划内嵌，可手动设定题数/正确率/练习类型）
function renderDailyGoalBlock() {
    const today = new Date().toDateString();
    const data = learningManager.init();
    const existingGoal = data.dailyGoals?.[today];

    if (!existingGoal) {
        return `
            <div class="plan-section">
                <div class="plan-section-title">🎯 今日学习目标</div>
                <div class="goal-form-group">
                    <label>每日练习题数</label>
                    <div class="goal-options" id="goal-questions">
                        <button class="goal-option" data-value="10">10题</button>
                        <button class="goal-option active" data-value="20">20题</button>
                        <button class="goal-option" data-value="30">30题</button>
                        <button class="goal-option" data-value="50">50题</button>
                    </div>
                </div>
                <div class="goal-form-group">
                    <label>目标正确率</label>
                    <div class="goal-options" id="goal-accuracy">
                        <button class="goal-option" data-value="60">60%</button>
                        <button class="goal-option" data-value="70">70%</button>
                        <button class="goal-option active" data-value="80">80%</button>
                        <button class="goal-option" data-value="90">90%</button>
                    </div>
                </div>
                <div class="goal-form-group">
                    <label>练习类型（可多选）</label>
                    <div class="goal-options" id="goal-types">
                        <button class="goal-option active" data-type="chord">和弦</button>
                        <button class="goal-option" data-type="interval">音程</button>
                        <button class="goal-option" data-type="single">单音</button>
                        <button class="goal-option" data-type="rhythm">节奏</button>
                        <button class="goal-option" data-type="melody">旋律</button>
                    </div>
                </div>
                <button class="modal-btn primary" style="width:100%; margin-top:12px;" onclick="saveDailyGoal()">保存今日目标</button>
            </div>
        `;
    }

    const totalRecords = Object.values(data.learningRecords).flat().filter(r =>
        new Date(r.timestamp).toDateString() === today
    );
    const correctCount = totalRecords.filter(r => r.correct).length;
    const progress = totalRecords.length;
    const accuracy = progress > 0 ? Math.round((correctCount / progress) * 100) : 0;
    const questionsGoal = existingGoal.questions || 20;
    const accuracyGoal = existingGoal.accuracy || 80;
    const typeNames = { chord: '和弦', interval: '音程', single: '单音', rhythm: '节奏', melody: '旋律' };
    const typesText = (existingGoal.types || []).map(t => typeNames[t] || t).join('、');
    const questionsPercent = Math.min(100, Math.round((progress / questionsGoal) * 100));
    const accuracyMet = accuracy >= accuracyGoal;
    const achieved = progress >= questionsGoal && accuracyMet;

    return `
        <div class="plan-section">
            <div class="plan-section-title">🎯 今日学习目标</div>
            <div class="goal-info-row">
                <span>练习类型：${typesText}</span>
                <span>📅 ${new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' })}</span>
            </div>
            <div class="progress-section">
                <div class="progress-label"><span>完成题数</span><span class="progress-current">${progress}/${questionsGoal}</span></div>
                <div class="progress-bar-container"><div class="progress-bar" style="width: ${questionsPercent}%;"></div></div>
            </div>
            <div class="progress-section">
                <div class="progress-label"><span>当前正确率</span><span class="${accuracyMet ? 'progress-success' : 'progress-warning'}">${accuracy}% / ${accuracyGoal}%</span></div>
            </div>
            <div class="goal-status ${achieved ? 'achieved' : ''}">
                ${achieved ? '🎉 恭喜达成今日目标！' : progress >= questionsGoal ? '✅ 题数已完成，继续提升正确率！' : '💪 继续加油，距离目标还差 ' + (questionsGoal - progress) + ' 题'}
            </div>
            ${achieved ? '<button class="modal-btn primary" style="width:100%; margin-top:12px;" onclick="resetDailyGoal()">重新设定目标</button>' : ''}
        </div>
    `;
}

// 显示每日目标
function showDailyGoals() {
    const container = document.getElementById('goals-modal-content');
    if (!container) return;

    const today = new Date().toDateString();
    const data = learningManager.init();
    const existingGoal = data.dailyGoals?.[today];

    if (!existingGoal) {
        // 显示设置目标界面
        container.innerHTML = `
            <div class="goals-setup">
                <h4>🎯 设定今日学习目标</h4>
                <div class="goal-form-group">
                    <label>每日练习题数</label>
                    <div class="goal-options" id="goal-questions">
                        <button class="goal-option" data-value="10">10题</button>
                        <button class="goal-option active" data-value="20">20题</button>
                        <button class="goal-option" data-value="30">30题</button>
                        <button class="goal-option" data-value="50">50题</button>
                    </div>
                </div>
                <div class="goal-form-group">
                    <label>目标正确率</label>
                    <div class="goal-options" id="goal-accuracy">
                        <button class="goal-option" data-value="60">60%</button>
                        <button class="goal-option" data-value="70">70%</button>
                        <button class="goal-option active" data-value="80">80%</button>
                        <button class="goal-option" data-value="90">90%</button>
                    </div>
                </div>
                <div class="goal-form-group">
                    <label>练习类型（可多选）</label>
                    <div class="goal-options" id="goal-types">
                        <button class="goal-option active" data-type="chord">和弦</button>
                        <button class="goal-option" data-type="interval">音程</button>
                        <button class="goal-option" data-type="single">单音</button>
                        <button class="goal-option" data-type="rhythm">节奏</button>
                        <button class="goal-option" data-type="melody">旋律</button>
                    </div>
                </div>
                <p class="goal-tip">💡 提示：建议选择适合当前水平的目标，循序渐进</p>
            </div>
        `;

        // 绑定选项点击
        setupGoalOptions();
    } else {
        // 显示今日进度
        const totalRecords = Object.values(data.learningRecords).flat().filter(r =>
            new Date(r.timestamp).toDateString() === today
        );
        const correctCount = totalRecords.filter(r => r.correct).length;
        const progress = totalRecords.length;
        const accuracy = progress > 0 ? Math.round((correctCount / progress) * 100) : 0;
        const questionsGoal = existingGoal.questions || 20;
        const accuracyGoal = existingGoal.accuracy || 80;
        const typeNames = { chord: '和弦', interval: '音程', single: '单音', rhythm: '节奏', melody: '旋律' };
        const typesText = (existingGoal.types || []).map(t => typeNames[t]).join('、');

        const questionsPercent = Math.min(100, Math.round((progress / questionsGoal) * 100));
        const accuracyMet = accuracy >= accuracyGoal;

        container.innerHTML = `
            <div class="goals-progress">
                <h4>📊 今日学习进度</h4>
                <div class="goal-info-row">
                    <span>练习类型：${typesText}</span>
                    <span>📅 ${new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' })}</span>
                </div>
                
                <div class="progress-section">
                    <div class="progress-label">
                        <span>完成题数</span>
                        <span class="progress-current">${progress}/${questionsGoal}</span>
                    </div>
                    <div class="progress-bar-container">
                        <div class="progress-bar" style="width: ${questionsPercent}%;"></div>
                    </div>
                </div>
                
                <div class="progress-section">
                    <div class="progress-label">
                        <span>当前正确率</span>
                        <span class="${accuracyMet ? 'progress-success' : 'progress-warning'}">${accuracy}% / ${accuracyGoal}%</span>
                    </div>
                </div>
                
                <div class="goal-status ${progress >= questionsGoal && accuracyMet ? 'achieved' : ''}">
                    ${progress >= questionsGoal && accuracyMet ?
                '🎉 恭喜达成今日目标！' :
                progress >= questionsGoal ?
                    '✅ 题数已完成，继续提升正确率！' :
                    '💪 继续加油，距离目标还差 ' + (questionsGoal - progress) + ' 题'
            }
                </div>
                
                ${progress >= questionsGoal && accuracyMet ? `
                    <button class="modal-btn primary" style="width:100%; margin-top:16px;" onclick="resetDailyGoal()">重新设定目标</button>
                ` : ''}
            </div>
        `;
    }
}

// 设置目标选项交互
function setupGoalOptions() {
    const questionsGroup = document.getElementById('goal-questions');
    const accuracyGroup = document.getElementById('goal-accuracy');
    const typesGroup = document.getElementById('goal-types');

    if (questionsGroup) {
        questionsGroup.querySelectorAll('.goal-option').forEach(btn => {
            btn.onclick = () => {
                questionsGroup.querySelectorAll('.goal-option').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            };
        });
    }

    if (accuracyGroup) {
        accuracyGroup.querySelectorAll('.goal-option').forEach(btn => {
            btn.onclick = () => {
                accuracyGroup.querySelectorAll('.goal-option').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            };
        });
    }

    if (typesGroup) {
        typesGroup.querySelectorAll('.goal-option').forEach(btn => {
            btn.onclick = () => {
                btn.classList.toggle('active');
            };
        });
    }
}

// 保存每日目标
function saveDailyGoal() {
    const questionsGroup = document.getElementById('goal-questions');
    const accuracyGroup = document.getElementById('goal-accuracy');
    const typesGroup = document.getElementById('goal-types');

    if (!questionsGroup) return;

    const selectedQuestions = questionsGroup.querySelector('.active')?.dataset.value || '20';
    const selectedAccuracy = accuracyGroup.querySelector('.active')?.dataset.value || '80';
    const selectedTypes = Array.from(typesGroup.querySelectorAll('.active')).map(b => b.dataset.type);

    if (selectedTypes.length === 0) {
        alert('请至少选择一种练习类型');
        return;
    }

    const data = learningManager.init();
    const today = new Date().toDateString();

    data.dailyGoals = data.dailyGoals || {};
    data.dailyGoals[today] = {
        questions: parseInt(selectedQuestions),
        accuracy: parseInt(selectedAccuracy),
        types: selectedTypes,
        createdAt: Date.now()
    };

    // 每日目标也反向同步到本周计划：保持“周计划-每日安排-今日目标”一致。
    if (data.studyPlan && data.studyPlan.version === 1) {
        const dayKey = new Date().getDay();
        const planDay = data.studyPlan.days && data.studyPlan.days[dayKey];
        if (planDay) {
            planDay.enabled = true;
            if (selectedTypes[0]) planDay.type = selectedTypes[0];
            planDay.minutes = planDay.minutes || data.studyPlan.weekly.minutesPerDay || 30;
            planDay.task = selectedTypes[0] ? '今日目标 · ' + (STUDY_PLAN_TYPE_NAMES[selectedTypes[0]] || selectedTypes[0]) : planDay.task;
            data.studyPlan.weekly.questionsPerDay = parseInt(selectedQuestions);
            data.studyPlan.weekly.accuracy = parseInt(selectedAccuracy);
            data.studyPlan.tips = studyPlanTips(data.studyPlan, studyPlanStats(data));
        }
    }

    learningManager.saveData(data);
    alert('🎯 目标设定成功！开始练习吧！');
    showStudyPlan(); // 刷新学习计划中的目标进度
}

// 重置每日目标
function resetDailyGoal() {
    if (confirm('确定要重新设定今日目标吗？')) {
        const data = learningManager.init();
        const today = new Date().toDateString();
        if (data.dailyGoals) {
            delete data.dailyGoals[today];
            learningManager.saveData(data);
        }
        showStudyPlan();
    }
}

// ==================== 每日签到功能 ====================

// 签到数据存储键
const SIGNIN_KEY = 'earTraining_signinData';

// 获取签到数据
function getSigninData() {
    try {
        const data = localStorage.getItem(SIGNIN_KEY);
        return data ? JSON.parse(data) : { signinDays: [], streak: 0, totalDays: 0, lastSigninDate: null };
    } catch (e) {
        return { signinDays: [], streak: 0, totalDays: 0, lastSigninDate: null };
    }
}

// 保存签到数据
function saveSigninData(data) {
    localStorage.setItem(SIGNIN_KEY, JSON.stringify(data));
}

// 显示每日签到弹窗
function showSignInModal() {
    const container = document.getElementById('signin-modal-content');
    const btn = document.getElementById('signin-btn');
    if (!container) return;

    const data = getSigninData();
    const today = new Date().toDateString();
    const hasSignedToday = data.signinDays.includes(today);

    // 计算7天签到状态
    const weekDays = [];
    const todayObj = new Date();
    for (let i = 6; i >= 0; i--) {
        const date = new Date(todayObj);
        date.setDate(date.getDate() - i);
        const dateStr = date.toDateString();
        weekDays.push({
            date: dateStr,
            label: ['日', '一', '二', '三', '四', '五', '六'][date.getDay()],
            hasSigned: data.signinDays.includes(dateStr),
            isToday: dateStr === today
        });
    }

    container.innerHTML = `
        <div class="signin-header">
            <div class="signin-streak">
                <span class="streak-icon">🔥</span>
                <span class="streak-number">${data.streak}</span>
                <span class="streak-label">天连续签到</span>
            </div>
            <div class="signin-total">
                累计签到 <strong>${data.totalDays}</strong> 天
            </div>
        </div>

        <div class="signin-week">
            ${weekDays.map(day => `
                <div class="signin-day ${day.hasSigned ? 'signed' : ''} ${day.isToday ? 'today' : ''}">
                    <div class="day-label">周${day.label}</div>
                    <div class="day-circle">${day.hasSigned ? '✓' : day.isToday ? '●' : ''}</div>
                    <div class="day-date">${new Date(day.date).getMonth() + 1}/${new Date(day.date).getDate()}</div>
                </div>
            `).join('')}
        </div>

        <div class="signin-status ${hasSignedToday ? 'signed' : ''}">
            ${hasSignedToday ? '🎉 今日已签到，明天继续加油！' : '点击"立即签到"开启今日学习'}
        </div>

        <div class="signin-tips">
            <h4>💡 签到奖励</h4>
            <ul>
                <li>连续7天：解锁"坚持不懈"徽章</li>
                <li>连续30天：解锁"学习达人"徽章</li>
                <li>累计100天：解锁"听音大师"徽章</li>
            </ul>
        </div>
    `;

    // 更新按钮状态
    if (hasSignedToday) {
        btn.textContent = '已签到 ✓';
        btn.disabled = true;
        btn.style.opacity = '0.6';
    } else {
        btn.textContent = '立即签到';
        btn.disabled = false;
        btn.style.opacity = '1';
    }
}

// 执行签到
function doSignIn() {
    const data = getSigninData();
    const today = new Date().toDateString();

    if (data.signinDays.includes(today)) {
        alert('今日已签到！');
        return;
    }

    // 添加今日签到
    data.signinDays.push(today);
    data.totalDays++;

    // 计算连续签到天数
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toDateString();

    if (data.lastSigninDate === yesterdayStr) {
        data.streak++;
    } else if (data.lastSigninDate !== today) {
        data.streak = 1;
    }

    data.lastSigninDate = today;

    // 只保留最近90天的签到记录
    if (data.signinDays.length > 90) {
        data.signinDays = data.signinDays.slice(-90);
    }

    saveSigninData(data);

    // 签到奖励经验值
    const ldata = learningManager.init();
    const beforeXp = ldata.xp || 0;
    ldata.xp = (ldata.xp || 0) + XP_RULES.signin;
    learningManager.saveData(ldata);
    updateLearningStatus();
    checkLevelUp(beforeXp, ldata.xp);

    // 奖励提示
    let rewardMsg = '签到成功！';
    if (data.streak === 7) rewardMsg += ' 🎉 恭喜连续7天，获得"坚持不懈"徽章！';
    if (data.streak === 30) rewardMsg += ' 🏆 连续30天，获得"学习达人"徽章！';
    if (data.totalDays >= 100) rewardMsg += ' 💎 累计100天，获得"听音大师"徽章！';

    alert(rewardMsg);
    showSignInModal();
}

// ==================== 学习时长统计功能 ====================

// 显示学习时长统计
function showTimeStats() {
    const container = document.getElementById('time-stats-content');
    if (!container) return;

    const data = learningManager.init();
    const stats = calculateTimeStats(data);

    container.innerHTML = `
        <div class="time-stats-overview">
            <div class="time-stat-card">
                <div class="time-stat-icon">⏱️</div>
                <div class="time-stat-value">${formatTime(stats.totalTime)}</div>
                <div class="time-stat-label">总学习时长</div>
            </div>
            <div class="time-stat-card">
                <div class="time-stat-icon">📅</div>
                <div class="time-stat-value">${stats.totalDays}</div>
                <div class="time-stat-label">学习天数</div>
            </div>
            <div class="time-stat-card">
                <div class="time-stat-icon">📊</div>
                <div class="time-stat-value">${formatTime(stats.avgDailyTime)}</div>
                <div class="time-stat-label">日均时长</div>
            </div>
        </div>

        <div class="time-stats-section">
            <h4>📈 各模块学习时长</h4>
            <div class="time-type-bars">
                ${Object.entries(stats.typeTime).map(([type, time]) => {
        const typeNames = { single: '单音', interval: '音程', chord: '和弦', rhythm: '节奏', melody: '旋律' };
        const maxTime = Math.max(...Object.values(stats.typeTime));
        const percent = maxTime > 0 ? (time / maxTime) * 100 : 0;
        return `
                        <div class="time-type-item">
                            <span class="time-type-name">${typeNames[type] || type}</span>
                            <div class="time-type-bar-container">
                                <div class="time-type-bar" style="width: ${percent}%;"></div>
                            </div>
                            <span class="time-type-value">${formatTime(time)}</span>
                        </div>
                    `;
    }).join('')}
            </div>
        </div>

        <div class="time-stats-section">
            <h4>📅 最近7天学习时长</h4>
            <div class="time-week-chart">
                ${stats.dailyTime.map(day => `
                    <div class="time-week-item">
                        <div class="time-week-bar" style="height: ${day.percent}%;"></div>
                        <div class="time-week-label">${day.label}</div>
                        <div class="time-week-value">${day.shortTime}</div>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="time-tips">
            <h4>💡 学习建议</h4>
            <p>${generateTimeTip(stats)}</p>
        </div>
    `;
}

// 计算时长统计
function calculateTimeStats(data) {
    const result = {
        totalTime: 0,
        totalDays: 0,
        avgDailyTime: 0,
        typeTime: { single: 0, interval: 0, chord: 0, rhythm: 0, melody: 0 },
        dailyTime: []
    };

    // 使用每条记录的真实耗时（duration），旧记录无 duration 时回退到 30 秒估算
    for (const type of ['single', 'interval', 'chord', 'rhythm', 'melody']) {
        const records = data.learningRecords[type] || [];
        const typeTime = records.reduce((s, r) => s + (r.duration || 30), 0);
        result.typeTime[type] = typeTime;
        result.totalTime += typeTime;
    }

    // 计算天数
    const studyDates = new Set();
    for (const records of Object.values(data.learningRecords)) {
        records.forEach(r => studyDates.add(r.date));
    }
    result.totalDays = studyDates.size;
    result.avgDailyTime = result.totalDays > 0 ? Math.round(result.totalTime / result.totalDays) : 0;

    // 计算最近7天每日时长
    const today = new Date();
    let maxDailyTime = 0;
    const allTypes = ['single', 'interval', 'chord', 'rhythm', 'melody'];
    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateStr = date.toLocaleDateString('zh-CN');
        const dayOfWeek = ['日', '一', '二', '三', '四', '五', '六'][date.getDay()];

        let dayTime = 0;
        for (const type of allTypes) {
            const records = data.learningRecords[type] || [];
            const dayRecords = records.filter(r => r.date === dateStr);
            dayTime += dayRecords.reduce((s, r) => s + (r.duration || 30), 0);
        }

        maxDailyTime = Math.max(maxDailyTime, dayTime);

        result.dailyTime.push({
            date: dateStr,
            label: i === 0 ? '今天' : '周' + dayOfWeek,
            time: dayTime,
            shortTime: dayTime > 0 ? Math.round(dayTime / 60) + '分' : '-',
            percent: maxDailyTime > 0 ? (dayTime / maxDailyTime) * 100 : 0
        });
    }

    return result;
}

// 格式化时间
function formatTime(seconds) {
    if (seconds === 0) return '0分钟';
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
        return `${hours}小时${minutes}分`;
    }
    return `${minutes}分钟`;
}

// 生成时长建议
function generateTimeTip(stats) {
    if (stats.totalDays === 0) {
        return '欢迎开始学习！建议每天至少练习15-30分钟，循序渐进提升听觉能力。';
    }
    if (stats.avgDailyTime < 15 * 60) {
        return '日均学习时间较短，建议每天增加到30分钟以上，保持规律学习节奏效果更佳。';
    }
    if (stats.avgDailyTime < 60 * 60) {
        return '学习时间适中，建议保持当前节奏。可以尝试将学习时间分成两次，每次30分钟左右。';
    }
    return '学习时间充足！注意适当休息，避免过度疲劳影响学习效果。建议每学习45分钟休息5-10分钟。';
}

// ==================== 音乐小知识功能 ====================

// 音乐小知识库
const musicKnowledgeDaily = [
    {
        category: '听辨技巧',
        title: '如何区分大小三和弦？',
        content: '听辨大小三和弦的关键在于三音：大三和弦的三音偏高（明亮感），小三和弦的三音偏低（柔和感）。可以通过"啦啦"（大三）和"呜呜"（小三）来辅助记忆。',
        tip: '💡 练习建议：先听根音，再关注三音的高低位置'
    },
    {
        category: '乐理知识',
        title: '什么是等音？',
        content: '等音是指音名不同但音高相同的音。例如升C（C#）和降D（Db）在钢琴上是同一个键。在实际演奏和听辨中，等音会根据调性语境有不同的写法。',
        tip: '💡 记忆方法：在自然大调中，7个基本音是CDEFGAB，等音是它们的升降形式'
    },
    {
        category: '听辨技巧',
        title: '纯五度的音响特征',
        content: '纯五度是最协和的音程之一，听起来像钟声或钟声响起的空旷感觉。两个音融合度非常高，有时甚至像一个音。可以用《小星星》开头的"一闪一闪"来记忆。',
        tip: '💡 训练方法：先听低音，再感受高音的泛音共鸣'
    },
    {
        category: '乐理知识',
        title: '大调式与小调式的区别',
        content: '大调式：明亮、开阔，结构为"全全半全全全半"。小调式：暗淡、忧郁，结构为"全半全全半全全"。区分关键在于第3、6、7音（大调比小调高一个半音）。',
        tip: '💡 听辨技巧：先听主音到三音的距离，大三度=大调，小三度=小调'
    },
    {
        category: '学习方法',
        title: '如何高效练习视唱练耳？',
        content: '1. 从简单到复杂：先单音→再音程→最后和弦\n2. 每日坚持：15-30分钟集中练习\n3. 错题反复：错误的题目要反复听\n4. 结合理论：理解乐理有助于听辨\n5. 使用乐器辅助：钢琴验证答案',
        tip: '💡 最佳时间：建议在注意力集中的时段练习'
    },
    {
        category: '乐理知识',
        title: '和声功能基础',
        content: '主功能（T）：稳定，和弦I级；下属功能（S）：不稳定，和弦IV级；属功能（D）：最不稳定，和弦V级。终止公式：D→T（正格终止）、S→T（变格终止）。',
        tip: '💡 听觉感受：主和弦像"回家"，属和弦像"需要解决"'
    },
    {
        category: '听辨技巧',
        title: '如何识别音程转位？',
        content: '原位音程：低音到高音。转位音程：高音到低音。转位规律：大变小，小变大，纯变纯，增变减，减变增。度数：原位+转位=9度。',
        tip: '💡 快速计算：转位音程=9-原音程度数'
    },
    {
        category: '音乐家故事',
        title: '贝多芬的听觉训练',
        content: '贝多芬在晚年失聪后，仍能创作伟大的交响乐作品。他通过在钢琴上放置木棍，用牙齿咬着木棍来"听"振动，继续进行音乐创作。这告诉我们，听觉训练可以通过多种方式进行。',
        tip: '💡 启示：用心去感受音乐，触觉和想象也是学习的一部分'
    },
    {
        category: '乐理知识',
        title: '七和弦的种类',
        content: '常见七和弦：大小七和弦（属七）、大大七和弦（大七）、小小七和弦（小七）、减小七和弦（半减七）、减减七和弦（减七）。每种都有独特的色彩和功能。',
        tip: '💡 记忆口诀：大小七=大三+小七，大大七=大三+大七'
    },
    {
        category: '学习方法',
        title: '建立音乐听觉记忆',
        content: '听觉记忆是视唱练耳的核心能力。方法包括：\n1. 模唱练习：跟着钢琴唱\n2. 背谱：背诵简单旋律\n3. 听写：记录听到的音\n4. 移调：将旋律转到不同调性\n5. 分析：理解和声结构',
        tip: '💡 每日5分钟模唱，长期效果显著'
    }
];

// 显示每日音乐小知识
function showDailyKnowledge() {
    const container = document.getElementById('knowledge-content');
    if (!container) return;
    getDailyKnowledge(container);
}

// 获取并显示小知识
function getDailyKnowledge(container) {
    if (!container) {
        container = document.getElementById('knowledge-content');
    }
    if (!container) return;

    // 随机选取一条
    const index = Math.floor(Math.random() * musicKnowledgeDaily.length);
    const knowledge = musicKnowledgeDaily[index];

    container.innerHTML = `
        <div class="knowledge-card">
            <div class="knowledge-category">${knowledge.category}</div>
            <h4 class="knowledge-title">${knowledge.title}</h4>
            <p class="knowledge-content">${knowledge.content.replace(/\n/g, '<br>')}</p>
            <div class="knowledge-tip">${knowledge.tip}</div>
        </div>
        <div class="knowledge-footer">
            <span>🎵 每天学一点，进步看得见</span>
        </div>
    `;
}

// ==================== 学习计划功能 ====================

// 显示学习计划（可编辑：周计划 → 每日安排 → 重点方向 → 小贴士）
function showStudyPlan() {
    const container = document.getElementById('plan-content');
    if (!container) return;
    hidePlanNotice();
    const data = learningManager.init();
    const plan = normalizeStudyPlan(data);
    container.innerHTML = renderStudyPlanEditor(plan, data);
    setupGoalOptions();
    setupStudyPlanEditorEvents();
}

// 学习计划提示条：避免“点了没反应”或提示滚出视口
let planNoticeTimer = null;
function showPlanNotice(message, type, duration) {
    const el = document.getElementById('plan-notice');
    if (!el) return;
    clearTimeout(planNoticeTimer);
    el.textContent = message || '';
    el.className = 'plan-notice' + (type ? ' ' + type : '');
    el.style.display = message ? 'block' : 'none';
    if (message && duration !== 0) {
        planNoticeTimer = setTimeout(() => {
            el.style.display = 'none';
        }, duration || 6000);
    }
}

function hidePlanNotice() {
    const el = document.getElementById('plan-notice');
    if (el) { clearTimeout(planNoticeTimer); el.style.display = 'none'; el.textContent = ''; }
}

function studyPlanSummaryText(plan) {
    const activeDays = Object.values(plan.days || {}).filter(d => d && d.enabled).length;
    const focusName = STUDY_PLAN_TYPE_NAMES[plan.weekly && plan.weekly.focusType] || '智能选择';
    return '本周 ' + activeDays + ' 天 / 每次 ' + (plan.weekly && plan.weekly.minutesPerDay || 30) + ' 分钟 / 每日 ' + (plan.weekly && plan.weekly.questionsPerDay || 20) + ' 题 / 重点 ' + focusName;
}


const STUDY_PLAN_TYPE_NAMES = { single: '单音', interval: '音程', chord: '和弦', rhythm: '节奏', melody: '旋律' };
const STUDY_PLAN_DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];
const STUDY_PLAN_DAY_LABELS = { 0: '周日', 1: '周一', 2: '周二', 3: '周三', 4: '周四', 5: '周五', 6: '周六' };

function studyPlanDateKey(date) {
    const d = date instanceof Date ? date : new Date(date);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function studyPlanWeekStartKey(date) {
    const d = new Date(date || Date.now());
    const day = d.getDay();
    d.setDate(d.getDate() + (day === 0 ? -6 : 1 - day));
    return studyPlanDateKey(d);
}

function studyPlanStats(data) {
    const stats = {};
    for (const type of Object.keys(STUDY_PLAN_TYPE_NAMES)) {
        const records = (data && data.learningRecords && data.learningRecords[type]) || [];
        const correct = records.filter(r => r.correct).length;
        stats[type] = { total: records.length, accuracy: records.length ? Math.round((correct / records.length) * 100) : 0 };
    }
    return stats;
}

function studyPlanPickFocus(stats, preferred) {
    if (preferred && preferred !== 'auto' && stats[preferred]) return preferred;
    const rows = Object.entries(stats)
        .filter(([, s]) => s.total > 0)
        .sort((a, b) => a[1].accuracy - b[1].accuracy || b[1].total - a[1].total);
    return rows.length ? rows[0][0] : 'single';
}


function studyPlanFocusAreas(stats, focusType) {
    const rows = Object.entries(stats).sort((a, b) => {
        if (a[1].total === 0 && b[1].total !== 0) return 1;
        if (a[1].total !== 0 && b[1].total === 0) return -1;
        return a[1].accuracy - b[1].accuracy;
    });
    return rows.map(([type, s]) => {
        const isFocus = type === focusType;
        const priority = isFocus ? '优先突破' : s.total === 0 ? '待开始' : s.accuracy >= 85 ? '保持' : s.accuracy >= 60 ? '加强' : '重点';
        const priorityColor = isFocus ? '#ffd966' : s.total === 0 ? '#78909c' : s.accuracy >= 85 ? '#4db6ac' : s.accuracy >= 60 ? '#ffb347' : '#e74c3c';
        return {
            type,
            name: STUDY_PLAN_TYPE_NAMES[type] || type,
            total: s.total,
            accuracy: s.accuracy,
            priority,
            priorityColor,
            desc: s.total > 0 ? '正确率 ' + s.accuracy + '% · ' + priority : '暂无记录 · 建议从基础开始',
            selected: isFocus
        };
    });
}

function studyPlanDayPattern(count, today) {
    const patterns = { 3: [1, 3, 5], 4: [1, 2, 4, 5], 5: [1, 2, 3, 4, 5], 6: [1, 2, 3, 4, 5, 6], 7: [1, 2, 3, 4, 5, 6, 0] };
    let days = (patterns[count] || patterns[5]).slice();
    // 计划必须能反馈到今天：若推荐日不含今天，用今天替换最后一个练习日。
    if (today !== undefined && today !== null && days.indexOf(today) < 0) {
        days[days.length - 1] = today;
        days = Array.from(new Set(days));
    }
    return days;
}

function studyPlanTips(plan, stats) {
    const weekly = plan.weekly || {};
    const activeDays = Object.values(plan.days || {}).filter(d => d && d.enabled).length || weekly.daysPerWeek || 5;
    const focusType = weekly.focusType || studyPlanPickFocus(stats, weekly.focus);
    const focusName = STUDY_PLAN_TYPE_NAMES[focusType] || '单音';
    const focus = stats[focusType] || { accuracy: 0, total: 0 };
    const tips = [];
    tips.push(focus.total > 0
        ? '🎯 优先突破' + focusName + '：当前正确率 ' + focus.accuracy + '%，本周至少安排 2 次专项练习。'
        : '🎯 先用 2~3 次短练习找到薄弱模块，建立听辨信心。');
    tips.push('⏱ 每次 ' + (weekly.minutesPerDay || 30) + ' 分钟，分成“热身 5 分钟 + 专项 15 分钟 + 复盘 5 分钟”更容易坚持。');
    if (activeDays >= 6) tips.push('🌿 本周练习 6~7 天，至少留半天休息，避免听觉疲劳。');
    else if (activeDays <= 3) tips.push('📅 本周练习天数较少，优先保证练习日不缺席，再逐步增加。');
    else tips.push('📅 保持规律比一次练很久更有效，建议固定在同一时间段练习。');
    tips.push('📝 每次结束前复习 1~2 道错题，并完成今日目标；达成目标会反馈到荣誉卡第二条建议。');
    return tips.slice(0, 4);
}

function buildSmartStudyPlan(data, options) {
    const o = options || {};
    const stats = studyPlanStats(data);
    const daysPerWeek = Math.min(7, Math.max(1, Number(o.days) || 5));
    const minutesPerDay = Math.min(120, Math.max(5, Number(o.minutes) || 30));
    const questionsPerDay = Math.min(100, Math.max(5, Number(o.questions) || 20));
    const focusMode = o.focus || 'auto';
    const focusType = studyPlanPickFocus(stats, focusMode);
    const others = Object.keys(stats)
        .filter(type => type !== focusType)
        .sort((a, b) => (stats[b].total - stats[a].total) || (stats[a].accuracy - stats[b].accuracy));
    const secondary = others[0] || (focusType === 'single' ? 'interval' : 'single');
    const activeDays = studyPlanDayPattern(daysPerWeek, new Date().getDay());
    const days = {};
    STUDY_PLAN_DAY_ORDER.forEach((day, index) => {
        const enabled = activeDays.indexOf(day) >= 0;
        const type = enabled ? (index % 3 === 1 ? secondary : focusType) : 'rest';
        days[day] = {
            enabled,
            type,
            minutes: enabled ? minutesPerDay : 0,
            task: enabled ? (index % 3 === 1 ? '巩固 ' + (STUDY_PLAN_TYPE_NAMES[type] || type) : '重点练 ' + (STUDY_PLAN_TYPE_NAMES[type] || type)) : '休息与复盘'
        };
    });
    const plan = {
        version: 1,
        weekStart: studyPlanWeekStartKey(),
        updatedAt: Date.now(),
        weekly: {
            daysPerWeek,
            minutesPerDay,
            questionsPerDay,
            accuracy: Number(o.accuracy) || 80,
            focus: focusMode,
            focusType
        },
        days,
        focusAreas: studyPlanFocusAreas(stats, focusType),
        tips: []
    };
    plan.tips = studyPlanTips(plan, stats);
    return plan;
}

function normalizeStudyPlan(data) {
    const saved = data && data.studyPlan;
    const currentWeek = studyPlanWeekStartKey();
    if (!saved || saved.version !== 1 || saved.weekStart !== currentWeek) {
        return buildSmartStudyPlan(data);
    }
    const smart = buildSmartStudyPlan(data, {
        days: saved.weekly && saved.weekly.daysPerWeek,
        minutes: saved.weekly && saved.weekly.minutesPerDay,
        questions: saved.weekly && saved.weekly.questionsPerDay,
        accuracy: saved.weekly && saved.weekly.accuracy,
        focus: saved.weekly && saved.weekly.focus
    });
    const plan = Object.assign({}, smart, saved);
    plan.weekly = Object.assign({}, smart.weekly, saved.weekly || {});
    plan.days = Object.assign({}, smart.days, saved.days || {});
    STUDY_PLAN_DAY_ORDER.forEach(day => {
        const fallback = smart.days[day];
        const current = plan.days[day] || fallback;
        plan.days[day] = {
            enabled: !!current.enabled,
            type: current.type || fallback.type,
            minutes: current.enabled ? (Number(current.minutes) || fallback.minutes) : 0,
            task: current.task || fallback.task
        };
    });
    plan.weekly.focusType = plan.weekly.focusType || studyPlanPickFocus(studyPlanStats(data), plan.weekly.focus);
    plan.focusAreas = studyPlanFocusAreas(studyPlanStats(data), plan.weekly.focusType);
    plan.tips = studyPlanTips(plan, studyPlanStats(data));
    return plan;
}

// 生成学习计划（保留旧调用名，返回可编辑计划对象）
function generateStudyPlan(data) {
    return buildSmartStudyPlan(data);
}

// 学习计划编辑器 HTML
function renderStudyPlanEditor(plan, data) {
    const activeDays = Object.values(plan.days).filter(d => d && d.enabled).length;
    const focusType = plan.weekly.focusType || 'single';
    const focusName = STUDY_PLAN_TYPE_NAMES[focusType] || '单音';
    const focusData = studyPlanStats(data)[focusType] || { accuracy: 0, total: 0 };
    const option = (value, current) => value === current ? ' selected' : '';
    const typeOptions = (current) => Object.entries(STUDY_PLAN_TYPE_NAMES).map(([key, name]) =>
        '<option value="' + key + '"' + option(key, current) + '>' + name + '</option>').join('') +
        '<option value="rest"' + option('rest', current) + '>休息</option>';
    const dayRows = STUDY_PLAN_DAY_ORDER.map(day => {
        const d = plan.days[day] || { enabled: false, type: 'rest', minutes: 0, task: '' };
        return '<div class="plan-day-row' + (d.enabled ? '' : ' rest') + '">' +
            '<label class="plan-day-toggle"><input type="checkbox" data-plan-day="' + day + '"' + (d.enabled ? ' checked' : '') + '> ' + STUDY_PLAN_DAY_LABELS[day] + '</label>' +
            '<select data-plan-day-type="' + day + '"' + (d.enabled ? '' : ' disabled') + '>' + typeOptions(d.type) + '</select>' +
            '<input type="number" data-plan-day-minutes="' + day + '" min="5" max="120" step="5" value="' + (d.minutes || 0) + '"' + (d.enabled ? '' : ' disabled') + '>' +
            '<span class="plan-day-unit">分钟</span>' +
            '<span class="plan-day-task">' + (d.task || '') + '</span>' +
            '</div>';
    }).join('');
    const focusRows = plan.focusAreas.map(area =>
        '<button type="button" class="plan-focus-item plan-focus-selectable' + (area.selected ? ' selected' : '') + '" data-plan-focus="' + area.type + '">' +
        '<span class="focus-type">' + area.name + '</span>' +
        '<span class="focus-content">' + area.desc + '</span>' +
        '<span class="focus-priority" style="background:' + area.priorityColor + '">' + area.priority + '</span>' +
        '</button>').join('');
    const goals = [
        { icon: '🎯', name: '重点突破 ' + focusName, desc: focusData.total > 0 ? '当前正确率 ' + focusData.accuracy + '%，优先安排专项练习' : '暂无记录，先用短练习建立基础' },
        { icon: '📅', name: '每周练习 ' + activeDays + ' 天', desc: '每次 ' + plan.weekly.minutesPerDay + ' 分钟，规律比突击更有效' },
        { icon: '📝', name: '每日目标 ' + plan.weekly.questionsPerDay + ' 题', desc: '周目标约 ' + (activeDays * plan.weekly.questionsPerDay) + ' 题，完成可获每日目标 XP' },
        { icon: '📈', name: '正确率目标 ' + plan.weekly.accuracy + '%', desc: '达到目标后再挑战更高难度或测试' }
    ];
    return `<div class="plan-editor-intro">
            <h4>📋 我的学习计划</h4>
            <p>先选参数，点「一键智能生成」会自动生成本周目标、每日安排、重点方向和贴士；生成后不会自动保存，请再点「保存计划」。</p>
        </div>
        ${renderDailyGoalBlock()}
        <div class="plan-editor-bar">
            <label>每周练习
                <select id="plan-days">${[3, 4, 5, 6, 7].map(n => '<option value="' + n + '"' + option(n, plan.weekly.daysPerWeek) + '>' + n + ' 天</option>').join('')}</select>
            </label>
            <label>每次时长
                <select id="plan-minutes">${[15, 20, 30, 45, 60].map(n => '<option value="' + n + '"' + option(n, plan.weekly.minutesPerDay) + '>' + n + ' 分钟</option>').join('')}</select>
            </label>
            <label>每日题数
                <select id="plan-questions">${[10, 15, 20, 30, 50].map(n => '<option value="' + n + '"' + option(n, plan.weekly.questionsPerDay) + '>' + n + ' 题</option>').join('')}</select>
            </label>
            <label>重点模块
                <select id="plan-focus">
                    <option value="auto"${option('auto', plan.weekly.focus)}>智能选择</option>
                    ${Object.entries(STUDY_PLAN_TYPE_NAMES).map(([key, name]) => '<option value="' + key + '"' + option(key, plan.weekly.focus) + '>' + name + '</option>').join('')}
                </select>
            </label>
            <button type="button" class="plan-smart-btn" onclick="applySmartStudyPlan()">⚡ 一键智能生成</button>
        </div>
        <div class="plan-week-summary">
            <span>本周 <b>${activeDays}</b> 天</span>
            <span>每次 <b>${plan.weekly.minutesPerDay}</b> 分钟</span>
            <span>每日 <b>${plan.weekly.questionsPerDay}</b> 题</span>
            <span>正确率 <b>${plan.weekly.accuracy}%</b></span>
        </div>
        <div class="plan-section">
            <div class="plan-section-title">🎯 本周学习计划</div>
            <div class="plan-goals">${goals.map(g => '<div class="plan-goal-item"><div class="plan-goal-icon">' + g.icon + '</div><div class="plan-goal-info"><div class="plan-goal-name">' + g.name + '</div><div class="plan-goal-desc">' + g.desc + '</div></div></div>').join('')}</div>
        </div>
        <div class="plan-section">
            <div class="plan-section-title">📅 每日练习安排 <span class="plan-section-hint">勾选练习日，可改模块/分钟</span></div>
            <div class="plan-day-list">${dayRows}</div>
        </div>
        <div class="plan-section">
            <div class="plan-section-title">📈 重点提升方向 <span class="plan-section-hint">点击设为计划重点</span></div>
            <div class="plan-focus">${focusRows}</div>
        </div>
        <div class="plan-section">
            <div class="plan-section-title">💡 学习小贴士</div>
            <div class="plan-tips">${plan.tips.map(tip => '<p>' + tip + '</p>').join('')}</div>
        </div>
        <div id="plan-save-status" class="plan-save-status"></div>`;
}


function setupStudyPlanEditorEvents() {
    const rerender = () => applySmartStudyPlan();
    ['plan-days', 'plan-minutes', 'plan-questions', 'plan-focus'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('change', rerender);
    });
    document.querySelectorAll('[data-plan-day]').forEach(checkbox => {
        checkbox.addEventListener('change', function () {
            const day = this.getAttribute('data-plan-day');
            const type = document.querySelector('[data-plan-day-type="' + day + '"]');
            const minutes = document.querySelector('[data-plan-day-minutes="' + day + '"]');
            if (type) type.disabled = !this.checked;
            if (minutes) minutes.disabled = !this.checked;
            const row = this.closest('.plan-day-row');
            if (row) row.classList.toggle('rest', !this.checked);
        });
    });
    document.querySelectorAll('[data-plan-focus]').forEach(btn => {
        btn.addEventListener('click', function () {
            setStudyPlanFocus(this.getAttribute('data-plan-focus'));
        });
    });
}

function applySmartStudyPlan() {
    const data = learningManager.init();
    const val = id => { const el = document.getElementById(id); return el ? el.value : ''; };
    const plan = buildSmartStudyPlan(data, {
        days: val('plan-days') || 5,
        minutes: val('plan-minutes') || 30,
        questions: val('plan-questions') || 20,
        focus: val('plan-focus') || 'auto'
    });
    const container = document.getElementById('plan-content');
    if (!container) return;
    container.innerHTML = renderStudyPlanEditor(plan, data);
    setupGoalOptions();
    setupStudyPlanEditorEvents();
    showPlanNotice('⚡ 已生成计划：' + studyPlanSummaryText(plan) + '。每日安排、重点方向和贴士已同步更新；点击「保存计划」后才会写入。', 'info', 7000);
}

function resetStudyPlanToSmart() {
    const data = learningManager.init();
    const plan = buildSmartStudyPlan(data);
    const container = document.getElementById('plan-content');
    if (!container) return;
    container.innerHTML = renderStudyPlanEditor(plan, data);
    setupGoalOptions();
    setupStudyPlanEditorEvents();
    showPlanNotice('✨ 已恢复智能推荐，点击「保存计划」后生效。', 'info', 5000);
}

function setStudyPlanFocus(type) {
    if (!type || !STUDY_PLAN_TYPE_NAMES[type]) return;
    const select = document.getElementById('plan-focus');
    if (select) select.value = type;
    applySmartStudyPlan();
}

function generateNewPlan() {
    resetStudyPlanToSmart();
}



function saveStudyPlan() {
    const container = document.getElementById('plan-content');
    if (!container) return;
    const data = learningManager.init();
    const stats = studyPlanStats(data);
    const val = id => { const el = document.getElementById(id); return el ? el.value : ''; };
    const weeklyFocus = val('plan-focus') || 'auto';
    const focusType = weeklyFocus === 'auto' ? studyPlanPickFocus(stats, 'auto') : weeklyFocus;
    const weekly = {
        daysPerWeek: Number(val('plan-days')) || 5,
        minutesPerDay: Number(val('plan-minutes')) || 30,
        questionsPerDay: Number(val('plan-questions')) || 20,
        accuracy: 80,
        focus: weeklyFocus,
        focusType
    };
    const days = {};
    let activeCount = 0;
    STUDY_PLAN_DAY_ORDER.forEach(day => {
        const checkbox = document.querySelector('[data-plan-day="' + day + '"]');
        const typeEl = document.querySelector('[data-plan-day-type="' + day + '"]');
        const minutesEl = document.querySelector('[data-plan-day-minutes="' + day + '"]');
        const enabled = !!(checkbox && checkbox.checked);
        if (enabled) activeCount++;
        const type = enabled && typeEl && typeEl.value !== 'rest' ? typeEl.value : 'rest';
        days[day] = {
            enabled,
            type,
            minutes: enabled ? Math.max(5, Math.min(120, Number(minutesEl && minutesEl.value) || weekly.minutesPerDay)) : 0,
            task: enabled ? (type === 'rest' ? '回顾与休息' : (type === secondaryPlanType(stats, focusType) ? '巩固 ' : '重点练 ') + (STUDY_PLAN_TYPE_NAMES[type] || type)) : '休息与复盘'
        };
    });
    if (!activeCount) {
        showPlanNotice('请至少勾选一天练习，再保存学习计划。', 'error', 4000);
        return;
    }
    weekly.daysPerWeek = activeCount;
    const plan = {
        version: 1,
        weekStart: studyPlanWeekStartKey(),
        updatedAt: Date.now(),
        weekly,
        days,
        focusAreas: studyPlanFocusAreas(stats, focusType),
        tips: []
    };
    plan.tips = studyPlanTips(plan, stats);
    data.studyPlan = plan;

    // 计划与今日目标联动：今天若是练习日，自动写入今日目标。
    const todayKey = new Date().toDateString();
    const todayDay = days[new Date().getDay()];
    data.dailyGoals = data.dailyGoals || {};
    if (todayDay && todayDay.enabled) {
        const goalTypes = todayDay.type && todayDay.type !== 'rest' ? [todayDay.type] : [focusType];
        data.dailyGoals[todayKey] = {
            questions: weekly.questionsPerDay,
            accuracy: weekly.accuracy,
            types: goalTypes,
            createdAt: Date.now(),
            planLinked: true
        };
    }
    learningManager.saveData(data);
    if (typeof honorManager !== 'undefined' && honorManager.profile) honorManager.render();
    showStudyPlan();
    const status = document.getElementById('plan-save-status');
    if (status) {
        status.textContent = '✅ 计划已保存，今日目标与荣誉卡第二条建议已同步';
        status.style.display = 'block';
    }
    showPlanNotice('✅ 已保存学习计划：' + studyPlanSummaryText(plan) + '。今日目标已同步，荣誉卡第二条建议已更新。', 'success', 8000);
}

function secondaryPlanType(stats, focusType) {
    const rows = Object.keys(stats)
        .filter(type => type !== focusType)
        .sort((a, b) => (stats[b].total - stats[a].total) || (stats[a].accuracy - stats[b].accuracy));
    return rows[0] || (focusType === 'single' ? 'interval' : 'single');
}

function getTodayStudyPlanStatus() {
    const data = learningManager.init();
    const plan = data.studyPlan;
    if (!plan || plan.version !== 1 || plan.weekStart !== studyPlanWeekStartKey()) return null;
    const day = plan.days && plan.days[new Date().getDay()];
    if (!day || !day.enabled) return null;
    const target = Math.max(1, Number(plan.weekly && plan.weekly.questionsPerDay) || 20);
    const todayRecords = Object.values(data.learningRecords || {}).flat().filter(r => {
        return r && r.timestamp && new Date(r.timestamp).toDateString() === new Date().toDateString();
    });
    const progress = todayRecords.length;
    const correct = todayRecords.filter(r => r.correct).length;
    const accuracy = progress ? Math.round((correct / progress) * 100) : 0;
    const accuracyTarget = Number(plan.weekly && plan.weekly.accuracy) || 80;
    return {
        plan,
        day,
        typeName: STUDY_PLAN_TYPE_NAMES[day.type] || '综合',
        target,
        progress,
        accuracy,
        accuracyTarget,
        achieved: progress >= target && accuracy >= accuracyTarget
    };
}

function getStudyPlanHonorSuggestion() {
    const status = getTodayStudyPlanStatus();
    if (!status) return null;
    if (status.achieved) {
        return {
            action: 'plan',
            title: '今日计划已完成',
            text: `已完成 ${status.progress}/${status.target} 题 · 可打开计划复盘`,
            xp: 0
        };
    }
    return {
        action: 'plan',
        title: `完成今日计划：${status.typeName} ${status.target} 题`,
        text: `今日已练 ${status.progress}/${status.target} 题 · 完成后可获 +20 XP`,
        xp: 20
    };
}

// ==================== 综合考试模块 ====================
// --- 配置常量 ---
// 7 种考试题型元数据
const EXAM_QUESTION_TYPES = [
    { type: 'single', name: '单音听辨', unit: '个', defaultCount: 10, defaultScore: 1, defaultDifficulty: 1, difficultySource: 'scale', difficultyLevels: 8, scoreModel: 'perCount' },
    { type: 'interval-pitch', name: '音程音准听辨', unit: '个', defaultCount: 10, defaultScore: 2, defaultDifficulty: 1, difficultySource: 'scale', difficultyLevels: 8, scoreModel: 'perCount' },
    { type: 'interval-quality', name: '音程性质听辨', unit: '个', defaultCount: 10, defaultScore: 2, defaultDifficulty: 1, difficultySource: 'interval', difficultyLevels: 3, scoreModel: 'perCount' },
    { type: 'chord-pitch', name: '和弦音准听辨', unit: '个', defaultCount: 10, defaultScore: 3, defaultDifficulty: 1, difficultySource: 'chord', difficultyLevels: 3, scoreModel: 'perCount' },
    { type: 'chord-quality', name: '和弦性质听辨', unit: '个', defaultCount: 10, defaultScore: 3, defaultDifficulty: 1, difficultySource: 'chord', difficultyLevels: 3, scoreModel: 'perCount' },
    { type: 'rhythm', name: '节奏听辨', unit: '小节', defaultCount: 4, defaultScore: 2, defaultDifficulty: 1, difficultySource: 'rhythm', difficultyLevels: 3, scoreModel: 'perCountPlus1' },
    { type: 'melody', name: '旋律听辨', unit: '小节', defaultCount: 8, defaultScore: 2, defaultDifficulty: 1, difficultySource: 'scale', difficultyLevels: 8, scoreModel: 'perCountPlus2' }
];
// scoreModel: perCount=count*score | perCountPlus1=(count+1)*score (timeSig) | perCountPlus2=(count+2)*score (key+timeSig)

// 默认考卷（6题）
function buildDefaultExamPaper() {
    return [
        { id: 1, type: 'single', count: 10, score: 1, difficulty: 1, plays: 3 },
        { id: 2, type: 'interval-pitch', count: 10, score: 2, difficulty: 1, plays: 3 },
        { id: 3, type: 'chord-pitch', count: 10, score: 3, difficulty: 2, plays: 3 },
        { id: 4, type: 'rhythm', count: 4, score: 2, difficulty: 1, plays: 3, timeSig: '2/4' },
        { id: 5, type: 'rhythm', count: 4, score: 2, difficulty: 1, plays: 3, timeSig: '3/4' },
        { id: 6, type: 'melody', count: 8, score: 2, difficulty: 1, plays: 3 }
    ];
}

function getExamTypeMeta(type) { return EXAM_QUESTION_TYPES.find(t => t.type === type); }

function getExamItemScore(q) {
    const meta = getExamTypeMeta(q.type);
    if (!meta) return 0;
    if (meta.scoreModel === 'perCount') return q.count * q.score;
    if (meta.scoreModel === 'perCountPlus1') return (q.count + 1) * q.score;
    if (meta.scoreModel === 'perCountPlus2') return (q.count + 2) * q.score;
    return 0;
}

function getDifficultyOptions(difficultySource) {
    if (difficultySource === 'scale') {
        const arr = [];
        for (let i = 1; i <= 8; i++) arr.push({ value: i, label: scaleDifficultyConfig[i].name });
        return arr;
    }
    if (difficultySource === 'chord') {
        const arr = [];
        for (let i = 1; i <= 3; i++) arr.push({ value: i, label: difficultyConfig[i].name });
        return arr;
    }
    if (difficultySource === 'interval') {
        const arr = [];
        for (let i = 1; i <= 3; i++) arr.push({ value: i, label: intervalLevelConfig[i].name });
        return arr;
    }
    if (difficultySource === 'rhythm') {
        return [
            { value: 1, label: '简单（基础节奏型）' },
            { value: 2, label: '中等（含切分附点）' },
            { value: 3, label: '困难（含复杂节奏型）' }
        ];
    }
    return [];
}

const EXAM_NOTES = [];
for (let oct = 3; oct <= 7; oct++) {
    ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'].forEach(n => {
        if (oct === 7 && n !== 'C') return; // 最高到 C7（容纳和弦转位高音）
        EXAM_NOTES.push(n + oct);
    });
}

// 考试出题音域 A3-F5（单音/音程/和弦/旋律出题音域）
const HUMAN_VOICE_NOTES = [];
(function () {
    const a3 = getFrequency('A3');
    const f5 = getFrequency('F5');
    for (let oct = 3; oct <= 6; oct++) {
        ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'].forEach(n => {
            const note = n + oct;
            const f = getFrequency(note);
            if (f >= a3 - 0.01 && f <= f5 + 0.01) HUMAN_VOICE_NOTES.push(note);
        });
    }
})();

const EXAM_CHORD_TYPES = [
    { name: '大三', intervals: [0, 4, 7] }, { name: '小三', intervals: [0, 3, 7] },
    { name: '增三', intervals: [0, 4, 8] }, { name: '减三', intervals: [0, 3, 6] },
    { name: '大七', intervals: [0, 4, 7, 11] }, { name: '属七', intervals: [0, 4, 7, 10] },
    { name: '小七', intervals: [0, 3, 7, 10] }, { name: '半减七', intervals: [0, 3, 6, 10] },
    { name: '减七', intervals: [0, 3, 6, 9] }
];

const EXAM_RHYTHM_1BEAT = ['四分', '2个八分', '4个十六分', '前十六', '后十六', '小切分', '小附点', '小后附点', '三连音'];
const EXAM_RHYTHM_2BEAT = ['二分', '八分大切分', '十六分大切分', '前十六大切分', '后十六大切分', '八分大附点', '八分大后附点', '十六分大附点', '十六分大后附点'];

const EXAM_KEYS = [
    { value: 'C', name: 'C大调', scale: ['C', 'D', 'E', 'F', 'G', 'A', 'B'] },
    { value: 'G', name: 'G大调', scale: ['G', 'A', 'B', 'C', 'D', 'E', 'F#'] },
    { value: 'F', name: 'F大调', scale: ['F', 'G', 'A', 'Bb', 'C', 'D', 'E'] },
    { value: 'D', name: 'D大调', scale: ['D', 'E', 'F#', 'G', 'A', 'B', 'C#'] },
    { value: 'a', name: 'a小调', scale: ['A', 'B', 'C', 'D', 'E', 'F', 'G'] },
    { value: 'e', name: 'e小调', scale: ['E', 'F#', 'G', 'A', 'B', 'C', 'D'] },
    { value: 'd', name: 'd小调', scale: ['D', 'E', 'F', 'G', 'A', 'Bb', 'C'] }
];

// 民族五声调式（宫商角徵羽）
const PENTATONIC_KEYS = [
    { value: 'C', name: 'C宫调式', tonic: 'C', scale: ['C', 'D', 'E', 'G', 'A'], semitones: [0, 2, 4, 7, 9], pianyin: ['F', 'B'] },
    { value: 'G', name: 'G宫调式', tonic: 'G', scale: ['G', 'A', 'B', 'D', 'E'], semitones: [0, 2, 4, 7, 9], pianyin: ['C', 'F#'] },
    { value: 'F', name: 'F宫调式', tonic: 'F', scale: ['F', 'G', 'A', 'C', 'D'], semitones: [0, 2, 4, 7, 9], pianyin: ['Bb', 'E'] },
    { value: 'D', name: 'D商调式', tonic: 'D', scale: ['D', 'E', 'G', 'A', 'C'], semitones: [0, 2, 5, 7, 10], pianyin: ['F', 'B'] },
    { value: 'E', name: 'E角调式', tonic: 'E', scale: ['E', 'G', 'A', 'C', 'D'], semitones: [0, 3, 5, 8, 10], pianyin: ['F', 'B'] },
    { value: 'A', name: 'A羽调式', tonic: 'A', scale: ['A', 'C', 'D', 'E', 'G'], semitones: [0, 3, 5, 7, 10], pianyin: ['F', 'B'] }
];

// 调式音阶的半音间隔（相对主音）
const SCALE_SEMITONES = {
    major: [0, 2, 4, 5, 7, 9, 11],
    minor: [0, 2, 3, 5, 7, 8, 10],
    pentatonic: [0, 2, 4, 7, 9]
};

const examState = {
    phase: 'setup', questions: [], currentQIndex: 0, currentPlayIndex: 0,
    isPlaying: false, skipRequested: false, stopRequested: false,
    countdownTimer: null, elapsedTimer: null, elapsedTime: 0,
    score: 0, scoreBreakdown: [], testStartTime: null, testEndTime: null, leaderboard: [],
    answers: null, currentQuestion: 1, selectedMeasure: -1, selectedBeat: -1,
    jumpToNextQ: false, rhythmTab: '1beat',
    melodyDuration: 'q', melodyDots: 0, melodyKeySig: 'none',
    melodyScaleType: 'major', melodyCurrentPitch: null,
    melodyQuickAcc: 0, melodyQuickOctave: 4,
    // 综合考试各题型族的播放速度（BPM）：单音/音程/和弦 65，节奏/旋律 45，可在播放面板调节
    bpmByFamily: { pitch: 65, rhythm: 45, melody: 45 },
    examPaper: buildDefaultExamPaper()
};

// --- 初始化 ---
function initExamPage() {
    const back = document.getElementById('back-home-exam');
    if (back) back.onclick = () => pageManager.switchToPage('home-page');
    const start = document.getElementById('start-exam-btn');
    if (start) start.onclick = () => startExam();
    const submit = document.getElementById('submit-exam-btn');
    if (submit) submit.onclick = () => submitExamAnswers();
    const setupTab = document.getElementById('setup-btn-exam');
    if (setupTab) setupTab.onclick = () => showExamTab('setup');
    const lbTab = document.getElementById('leaderboard-btn-exam');
    if (lbTab) lbTab.onclick = () => showExamTab('leaderboard');
    // 教师隐藏功能入口：仅任课教师显示
    const teacherArea = document.getElementById('teacher-export-area');
    if (teacherArea) teacherArea.style.display = isTeacherUser() ? 'block' : 'none';
    const teacherBtn = document.getElementById('teacher-export-btn');
    if (teacherBtn) teacherBtn.onclick = () => teacherExportExam();
    renderExamConfig();
    renderExamLeaderboard();
}

function showExamTab(tab) {
    const setupBtn = document.getElementById('setup-btn-exam');
    const lbBtn = document.getElementById('leaderboard-btn-exam');
    const hwBtn = document.getElementById('homework-btn-exam');
    const setupSec = document.getElementById('exam-setup-section');
    const lbSec = document.getElementById('leaderboard-content-exam');
    const hwSec = document.getElementById('exam-homework-section');
    const rsSec = document.getElementById('exam-result-section');
    const ansSec = document.getElementById('exam-answering-section');
    const playSec = document.getElementById('exam-playing-section');
    if (tab === 'homework') {
        const hwAlreadyVisible = !!(hwSec && hwSec.style.display === 'block');
        if (setupBtn) setupBtn.classList.remove('active');
        if (lbBtn) lbBtn.classList.remove('active');
        if (hwBtn) hwBtn.classList.add('active');
        if (setupSec) setupSec.style.display = 'none';
        if (lbSec) lbSec.style.display = 'none';
        if (rsSec) rsSec.style.display = 'none';
        if (ansSec) ansSec.style.display = 'none';
        if (playSec) playSec.style.display = 'none';
        if (hwSec) hwSec.style.display = 'block';
        // 已经在作业页时不重复渲染，避免误点标签丢失未提交的作答
        if (typeof renderHomeworkHome === 'function' && !hwAlreadyVisible) renderHomeworkHome();
        return;
    }
    if (hwBtn) hwBtn.classList.remove('active');
    if (hwSec) hwSec.style.display = 'none';
    if (tab === 'setup') {
        if (setupBtn) setupBtn.classList.add('active');
        if (lbBtn) lbBtn.classList.remove('active');
        if (setupSec) setupSec.style.display = 'block';
        if (lbSec) lbSec.style.display = 'none';
    } else {
        if (setupBtn) setupBtn.classList.remove('active');
        if (lbBtn) lbBtn.classList.add('active');
        if (setupSec) setupSec.style.display = 'none';
        if (lbSec) lbSec.style.display = 'block';
        if (rsSec) rsSec.style.display = 'none';
        if (ansSec) ansSec.style.display = 'none';
        renderExamLeaderboard();
    }
}

function renderExamConfig() {
    const el = document.getElementById('exam-config-table');
    if (!el) return;
    let html = '';
    const paper = examState.examPaper;
    paper.forEach((q, idx) => {
        const meta = getExamTypeMeta(q.type);
        if (!meta) return;
        // Type select: 7 options
        let typeOptions = '';
        EXAM_QUESTION_TYPES.forEach(t => {
            typeOptions += `<option value="${t.type}" ${q.type === t.type ? 'selected' : ''}>${t.name}</option>`;
        });
        // Difficulty select: based on difficultySource
        const diffOpts = getDifficultyOptions(meta.difficultySource);
        let diffOptions = '';
        diffOpts.forEach(d => {
            diffOptions += `<option value="${d.value}" ${q.difficulty === d.value ? 'selected' : ''}>${d.label}</option>`;
        });
        // Count select
        let countOptions = '';
        const countStart = meta.unit === '小节' ? 2 : 5;
        const countEnd = meta.unit === '小节' ? 16 : 30;
        const countStep = meta.unit === '小节' ? 2 : 5;
        for (let c = countStart; c <= countEnd; c += countStep) {
            countOptions += `<option value="${c}" ${q.count === c ? 'selected' : ''}>${c}</option>`;
        }
        // Score select
        let scoreOptions = '';
        for (let s = 1; s <= 5; s++) {
            scoreOptions += `<option value="${s}" ${q.score === s ? 'selected' : ''}>${s}分</option>`;
        }
        const itemTotal = getExamItemScore(q);
        // 演奏遍数（默认3遍，上限4遍）
        let playOptions = '';
        for (let p = 1; p <= 4; p++) {
            playOptions += `<option value="${p}" ${(q.plays || 3) === p ? 'selected' : ''}>${p}遍</option>`;
        }
        // 拍号（仅节奏题型显示）
        let timeSigHtml = '';
        if (q.type === 'rhythm') {
            const curTs = q.timeSig || '2/4';
            timeSigHtml = `<label class="q-field">
                <span class="q-field-label">拍号</span>
                <select class="q-timesig-select" onchange="setExamPaperField(${idx}, 'timeSig', this.value)">
                    <option value="2/4" ${curTs === '2/4' ? 'selected' : ''}>2/4</option>
                    <option value="3/4" ${curTs === '3/4' ? 'selected' : ''}>3/4</option>
                </select>
            </label>`;
        }
        html += `<div class="exam-config-row">
            <div class="q-head">
                <span class="q-name">第${idx + 1}题</span>
                <span class="q-total">${itemTotal}分</span>
                <button class="q-del-btn" onclick="removeExamPaperItem(${idx})" title="删除该题型">✕</button>
            </div>
            <div class="q-fields">
                <label class="q-field q-field-wide">
                    <span class="q-field-label">题型</span>
                    <select class="q-type-select" onchange="setExamPaperField(${idx}, 'type', this.value)">${typeOptions}</select>
                </label>
                <label class="q-field">
                    <span class="q-field-label">难度</span>
                    <select class="q-difficulty-select" onchange="setExamPaperField(${idx}, 'difficulty', parseInt(this.value))">${diffOptions}</select>
                </label>
                <label class="q-field">
                    <span class="q-field-label">数量（${meta.unit}）</span>
                    <select class="q-count-select" onchange="setExamPaperField(${idx}, 'count', parseInt(this.value))">${countOptions}</select>
                </label>
                <label class="q-field">
                    <span class="q-field-label">单项分（分/${meta.unit}）</span>
                    <select class="q-score-select" onchange="setExamPaperField(${idx}, 'score', parseInt(this.value))">${scoreOptions}</select>
                </label>
                <label class="q-field">
                    <span class="q-field-label">演奏遍数</span>
                    <select class="q-plays-select" title="演奏遍数（上限4遍）" onchange="setExamPaperField(${idx}, 'plays', parseInt(this.value))">${playOptions}</select>
                </label>
                ${timeSigHtml}
            </div>
        </div>`;
    });
    html += `<div class="exam-add-row"><button class="exam-add-btn" onclick="addExamPaperItem()">＋ 添加题型</button></div>`;
    el.innerHTML = html;
    updateExamTotalScore();
    renderExamInstructions();
}

// 添加题型
function addExamPaperItem() {
    const maxId = examState.examPaper.reduce((m, q) => Math.max(m, q.id || 0), 0);
    examState.examPaper.push({ id: maxId + 1, type: 'single', count: 10, score: 1, difficulty: 1, plays: 3 });
    renderExamConfig();
}

// 删除题型
function removeExamPaperItem(idx) {
    if (examState.examPaper.length <= 1) {
        alert('至少保留一道题');
        return;
    }
    examState.examPaper.splice(idx, 1);
    renderExamConfig();
}

function setExamPaperField(idx, field, val) {
    const q = examState.examPaper[idx];
    if (!q) return;
    // When changing type, reset count/score/difficulty to defaults
    if (field === 'type') {
        const meta = getExamTypeMeta(val);
        if (meta) {
            q.count = meta.defaultCount;
            q.score = meta.defaultScore;
            q.difficulty = meta.defaultDifficulty;
            q.plays = 3; // 重置演奏遍数为默认3遍
        }
        // 节奏题型默认拍号
        if (val === 'rhythm' && !q.timeSig) {
            q.timeSig = '2/4';
        }
    }
    q[field] = val;
    renderExamConfig();
}

function updateExamTotalScore() {
    let total = 0;
    examState.examPaper.forEach(q => { total += getExamItemScore(q); });
    const el = document.getElementById('exam-total-score');
    if (el) el.textContent = total;
}

// 动态渲染"考试流程"（根据上面的题型/数量/分值/遍数设置灵活调整）
function renderExamInstructions() {
    const list = document.getElementById('exam-instructions-list');
    if (!list) return;
    let html = '';
    examState.examPaper.forEach((q, idx) => {
        const meta = getExamTypeMeta(q.type);
        if (!meta) return;
        const total = getExamItemScore(q);
        const plays = q.plays || 3;
        html += `<li><strong>第${idx + 1}题</strong>：${meta.name}，${q.count}${meta.unit}，共${total}分，演奏${plays}遍</li>`;
    });
    const totalScore = examState.examPaper.reduce((s, q) => s + getExamItemScore(q), 0);
    html += `<li class="exam-flow-summary">共 ${examState.examPaper.length} 题，总分 ${totalScore} 分</li>`;
    if (examState.examPaper.length < 5) {
        html += `<li style="color:#ffab40;font-size:0.78rem;">⚠️ 至少设置 5 道题才能获得经验值（当前 ${examState.examPaper.length} 题）</li>`;
    }
    list.innerHTML = html;
}

// ==================== 教师隐藏功能：任课教师出卷（PDF + MIDI） ====================
// 教师模式开关：专业班级填写「任课教师」即启用（不硬编码任何具体姓名）
const TEACHER_MODE_KEY = 'teacherModeEnabled';

function getSavedUserInfo() {
    try { return JSON.parse(localStorage.getItem('userInfo') || 'null'); } catch (e) { return null; }
}

// 是否任课教师：专业班级填「任课教师」
function isTeacherUser() {
    const ui = getSavedUserInfo() || (typeof melodyAppState !== 'undefined' ? melodyAppState.userInfo : null) || {};
    if (ui.role === 'teacher' || ui.majorClass === '任课教师') return true;
    if (ui.role === 'student') return false;
    try { return localStorage.getItem(TEACHER_MODE_KEY) === '1'; } catch (e) { return false; }
}

// 音名 → MIDI 编号（C4 = 60）
function noteNameToMidi(note) {
    const map = { 'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'D#': 3, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'Gb': 6, 'G': 7, 'G#': 8, 'Ab': 8, 'A': 9, 'A#': 10, 'Bb': 10, 'B': 11 };
    const m = (note || '').match(/^([A-G][#b]?)(\d)$/);
    if (!m) return 60;
    return (parseInt(m[2]) + 1) * 12 + (map[m[1]] !== undefined ? map[m[1]] : 0);
}

// MIDI 变长数值编码（variable-length quantity）
function midiVLV(value) {
    const buf = [value & 0x7f];
    while ((value >>= 7) > 0) buf.unshift((value & 0x7f) | 0x80);
    return buf;
}

// 时值 → MIDI ticks（TPQN = 480，四分音符 = 480 ticks）
function midiDurTicks(duration, dots, tpqn = 480) {
    const baseMap = { 'w': 4, 'h': 2, 'q': 1, '8': 0.5, '16': 0.25, 'triplet': 1 / 3 };
    let beats = baseMap[(duration || 'q').replace('.', '')] || 1;
    if (dots) beats *= 1.5;
    return Math.round(beats * tpqn);
}

// 组装一条 MIDI 轨道（轨道名 + 拍号 + 速度 + 音符事件 + 结束）
function buildMidiTrack(trackName, timeSig, noteEvents, tpqn = 480) {
    const bytes = [];
    const nameBytes = [];
    for (let i = 0; i < trackName.length; i++) nameBytes.push(trackName.charCodeAt(i) & 0x7f);
    bytes.push(0x00, 0xFF, 0x03, nameBytes.length, ...nameBytes);
    const [beats, beatType] = (timeSig || '4/4').split('/');
    const denom = parseInt(beatType) || 4;
    bytes.push(0x00, 0xFF, 0x58, 0x04, parseInt(beats) || 4, Math.round(Math.log2(denom)), 24, 8);
    bytes.push(0x00, 0xFF, 0x51, 0x03, 0x07, 0xA1, 0x20); // 120 BPM
    noteEvents.forEach(ev => { bytes.push(...midiVLV(ev.delta), ...ev.data); });
    bytes.push(0x00, 0xFF, 0x2F, 0x00);
    return bytes;
}

// 生成综合考试 MIDI 文件（SMF Format 1：每道题一条轨道）
function buildExamMIDI(questions) {
    const tpqn = 480;
    const tracks = [];
    questions.forEach((q, qi) => {
        const trackName = `Q${qi + 1}-${q.type}`;
        const evs = [];
        let timeSig = '4/4';
        const addNote = (pitch, dur) => { evs.push({ delta: 0, data: [0x90, pitch, 80] }); evs.push({ delta: dur, data: [0x80, pitch, 0] }); };
        const addChord = (pitches, dur) => {
            pitches.forEach(p => evs.push({ delta: 0, data: [0x90, p, 80] }));
            pitches.forEach((p, i) => evs.push({ delta: i === 0 ? dur : 0, data: [0x80, p, 0] }));
        };
        const qTicks = midiDurTicks('q', 0, tpqn);

        if (q.type === 'single') {
            (q.data || []).forEach(n => addNote(noteNameToMidi(n), qTicks));
        } else if (q.type === 'interval-pitch' || q.type === 'interval-quality') {
            (q.data || []).forEach(iv => addChord([noteNameToMidi(iv.note1), noteNameToMidi(iv.note2)], qTicks));
        } else if (q.type === 'chord-pitch' || q.type === 'chord-quality') {
            (q.data || []).forEach(ch => {
                addChord((ch.notes || []).map(noteNameToMidi), qTicks);
                if (ch.resolution && ch.resolution.notes) addChord(ch.resolution.notes.map(noteNameToMidi), qTicks);
            });
        } else if (q.type === 'rhythm') {
            timeSig = (q.data && q.data.timeSignature) || q.timeSig || '4/4';
            ((q.data && q.data.measures) || []).forEach(bar => {
                bar.forEach(pattern => {
                    const rn = RHYTHM_DURATION_MAP[pattern];
                    if (rn) rn.forEach(n => addNote(noteNameToMidi('C4'), midiDurTicks(n.duration, n.dots, tpqn)));
                });
            });
        } else if (q.type === 'melody') {
            timeSig = (q.data && q.data.timeSignature) || '4/4';
            ((q.data && q.data.notes) || []).forEach(n => addNote(noteNameToMidi(n.pitch), midiDurTicks(n.duration, n.dots, tpqn)));
        }
        tracks.push(buildMidiTrack(trackName, timeSig, evs, tpqn));
    });

    const chunk = (id, data) => {
        const out = [];
        for (let i = 0; i < 4; i++) out.push(id.charCodeAt(i));
        out.push((data.length >> 24) & 0xff, (data.length >> 16) & 0xff, (data.length >> 8) & 0xff, data.length & 0xff);
        out.push(...data);
        return out;
    };
    const headerData = [0, 1, (tracks.length >> 8) & 0xff, tracks.length & 0xff, (tpqn >> 8) & 0xff, tpqn & 0xff];
    const header = chunk('MThd', headerData);
    const body = tracks.map(t => chunk('MTrk', t));
    const all = [header, ...body];
    const total = all.reduce((s, a) => s + a.length, 0);
    const bytes = new Uint8Array(total);
    let off = 0;
    all.forEach(a => { bytes.set(a, off); off += a.length; });
    return bytes;
}

// 下载 Uint8Array 为文件
function downloadBytes(bytes, filename, mime) {
    const blob = new Blob([bytes], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ==================== 试卷 PDF 渲染（VexFlow 出版级五线谱） ====================
const TEACHER_STAFF_W = 720;   // 每行五线谱宽度（CSS 逻辑宽度）
const TEACHER_ROW_H = 150;     // 每行五线谱高度（恢复到上一版第1题的上下留白）
const TEACHER_STAVE_Y = 50;    // 第一行五线谱顶部 y
const TEACHER_SCALE = 2;       // VexFlow 渲染分辨率倍率（高分辨率，缩小后音符清晰）

// 音名 → VexFlow key（'C4'→'c/4'，'C#4'→'c#/4'，'Bb4'→'bb/4'）
function noteNameToVexKey(note) {
    const m = (note || '').match(/^([A-G])([#b]?)(\d)$/);
    if (!m) return 'c/4';
    // key 只写音名+八度，升降号由 addAccidental 单独绘制
    return m[1].toLowerCase() + '/' + m[3];
}

// 用一组音名创建 VexFlow 全音符，并按音名补上 # / b
function makeVexPitchNote(noteNames, clef, duration) {
    const VF = Vex.Flow;
    const names = (noteNames || []).filter(n => n);
    const keys = names.map(noteNameToVexKey);
    const note = new VF.StaveNote({ clef, keys, duration: duration || 'w' });
    names.forEach((n, i) => {
        const acc = pitchAccidentalForKey(n, {});
        if (acc) note.addAccidental(i, new VF.Accidental(acc));
    });
    return note;
}

// 时值 → VexFlow duration（三连音用八分音符近似，由 Tuplet 处理）
function durToVex(d) {
    return d === 'triplet' ? '8' : d;
}

// 在一行五线谱上渲染多个小节（每小节一个 Stave，横向紧贴，小节线自然形成）
function renderVexStaffLine(ctx, bars, opts) {
    opts = opts || {};
    const W = TEACHER_STAFF_W;
    const marginX = 10;
    const staveY = opts.staveY || TEACHER_STAVE_Y;
    const clef = opts.clef || 'treble';
    const beatsPerBar = opts.beatsPerBar || 4;
    const beatValue = opts.beatValue || 4;
    // 小节宽度按基础宽度（bar.width）比例分配，小节线随内容灵活移动
    const totalWidth = bars.reduce((s, bar) => s + ((bar && bar.width) || 92), 0);
    const availW = W - marginX * 2;
    let x = marginX;
    bars.forEach((bar, i) => {
        const staveW = Math.max(40, availW * ((bar && bar.width) || 92) / totalWidth);
        const stave = new Vex.Flow.Stave(x, staveY, staveW, { fill_style: '#000000', stroke_style: '#000000', space_above_staff_ln: 2 });
        if (i === 0) {
            stave.addClef(clef);
            if (opts.timeSig) stave.addTimeSignature(opts.timeSig);
            if (opts.keySig) stave.addKeySignature(opts.keySig);
        }
        stave.setContext(ctx).draw();
        const tickables = (bar && bar.tickables) || [];
        if (tickables.length) {
            const voice = new Vex.Flow.Voice({ num_beats: beatsPerBar, beat_value: beatValue });
            voice.setMode(Vex.Flow.Voice.Mode.SOFT);
            voice.addTickables(tickables);
            const noteArea = stave.getNoteEndX() - stave.getNoteStartX();
            new Vex.Flow.Formatter().joinVoices([voice]).format([voice], Math.max(1, noteArea));
            voice.draw(ctx, stave);
            // VexFlow 4.2.3 的 beam/tuplet 需显式 draw（与考试渲染 renderExamRhythmVexflow 一致）
            ((bar && bar.beams) || []).forEach(b => { try { b.setContext(ctx); b.draw(); } catch (e) { /* ignore */ } });
            ((bar && bar.tuplets) || []).forEach(t => { try { t.setContext(ctx); t.draw(); } catch (e) { /* ignore */ } });
        }
        x += staveW;
    });
}

// 把题目数据构造成五线谱小节（bars：每元素 {tickables, beams, tuplets, width}）
// 节奏/旋律复用 app 成熟的 buildVexRhythmNotes / buildMelodyVexNotes（含符杠、三连音、符干方向）
function buildExamStaffBars(q) {
    const clef = 'treble';
    const bars = [];
    const barGroups = []; // 每个 bar 的题项索引（和弦题用于保持"解决搭配"不拆行）
    const opts = { clef, beatsPerBar: 4, beatValue: 4 };
    const pushBar = (tickables, beams, tuplets, width, groupIdx) => {
        bars.push({ tickables, beams: beams || [], tuplets: tuplets || [], width });
        barGroups.push(groupIdx);
    };
    if (q.type === 'single') {
        (q.data || []).forEach(n => pushBar([makeVexPitchNote([n], clef)], [], [], 92, barGroups.length));
    } else if (q.type === 'interval-pitch' || q.type === 'interval-quality') {
        (q.data || []).forEach(iv => pushBar([makeVexPitchNote([iv.note1, iv.note2], clef)], [], [], 92, barGroups.length));
    } else if (q.type === 'chord-pitch' || q.type === 'chord-quality') {
        // 每个和弦（含搭配的解决三和弦）1 小节（全音符），总 count 个小节
        (q.data || []).forEach((ch, ci) => {
            pushBar([makeVexPitchNote(_sortNotesByMidi(ch.notes || []), clef)], [], [], 92, ci);
        });
    } else if (q.type === 'rhythm') {
        const ts = (q.data && q.data.timeSignature) || q.timeSig || '4/4';
        const bpb = parseInt(ts.split('/')[0]) || 4;
        opts.timeSig = ts; opts.beatsPerBar = bpb;
        ((q.data && q.data.measures) || []).forEach(bar => {
            const desc = [];
            (bar || []).forEach(pattern => {
                const rn = RHYTHM_DURATION_MAP[pattern];
                if (rn) rn.forEach(n => desc.push({ duration: n.duration, beats: n.beats, dots: n.dots || 0, rest: false }));
            });
            const built = buildVexRhythmNotes(desc, 'a/4');
            pushBar(built.notes, built.beams, built.tuplets, 50 + bpb * 60, barGroups.length);
        });
    } else if (q.type === 'melody') {
        const ts = (q.data && q.data.timeSignature) || '4/4';
        const bpb = parseInt(ts.split('/')[0]) || 4;
        opts.timeSig = ts; opts.beatsPerBar = bpb;
        ((q.data && q.data.measures) || []).forEach(bar => {
            const built = buildMelodyVexNotes(bar || [], (q.data && q.data.key) || 'C');
            pushBar(built.notes, built.beams, built.tuplets, 50 + bpb * 60, barGroups.length);
        });
    }
    return { bars, opts, barGroups };
}

// 生成试卷预览 HTML（题干 + 每题的 VexFlow 五线谱容器）
function buildTeacherExamHTML(questions) {
    let html = `<div style="font-family:'Times New Roman',serif;color:#111;width:${TEACHER_STAFF_W}px;box-sizing:border-box;">
        <h1 style="text-align:center;font-size:22px;margin:0 0 4px;">视唱练耳综合考试试卷（参考答案）</h1>
        <p style="text-align:center;font-size:13px;margin:0 0 14px;color:#555;">默认 6 题 · 共 100 分</p>`;
    questions.forEach((q, qi) => {
        const meta = getExamTypeMeta(q.type);
        const total = getExamItemScore(q);
        html += `<div class="tq" style="margin-bottom:14px;">
            <div style="font-size:15px;font-weight:bold;margin-bottom:2px;">第${qi + 1}题　${meta ? meta.name : q.type}（${total} 分）</div>
            <div class="tq-canvas" data-idx="${qi}" style="background:#fff;"></div>
        </div>`;
    });
    html += `</div>`;
    return html;
}

// 用 VexFlow 渲染每题的五线谱（答案）
function drawTeacherExamCanvases(container, questions) {
    questions.forEach((q, qi) => {
        const wrap = container.querySelector(`.tq-canvas[data-idx="${qi}"]`);
        if (!wrap) return;
        wrap.innerHTML = '';
        const { bars, opts, barGroups } = buildExamStaffBars(q);
        if (!bars.length) return;
        // 折行：旋律每 4 小节；和弦按题项（每行 10 个题项，解决和弦不拆行）；其余一行放下
        const lines = [];
        if (q.type === 'melody') {
            for (let i = 0; i < bars.length; i += 4) lines.push(bars.slice(i, i + 4));
        } else if ((q.type === 'chord-pitch' || q.type === 'chord-quality') && bars.length > 10) {
            // 和弦题折行：每行约 10 小节，但"解决搭配"（七和弦+解决）不拆行
            let line = [], lineBars = 0;
            for (let i = 0; i < bars.length; i++) {
                line.push(bars[i]);
                lineBars++;
                const nextSameGroup = i + 1 < bars.length && barGroups[i + 1] === barGroups[i];
                if (lineBars >= 10 && !nextSameGroup) { lines.push(line); line = []; lineBars = 0; }
            }
            if (line.length) lines.push(line);
        } else {
            lines.push(bars);
        }
        const canvas = document.createElement('canvas');
        canvas.width = TEACHER_STAFF_W * TEACHER_SCALE;
        canvas.height = lines.length * TEACHER_ROW_H * TEACHER_SCALE;
        canvas.style.display = 'block';
        canvas.style.width = TEACHER_STAFF_W + 'px';
        canvas.style.height = (lines.length * TEACHER_ROW_H) + 'px';
        wrap.appendChild(canvas);
        const renderer = new Vex.Flow.Renderer(canvas, Vex.Flow.Renderer.Backends.CANVAS);
        const ctx = renderer.getContext();
        ctx.scale(TEACHER_SCALE, TEACHER_SCALE);
        lines.forEach((line, li) => {
            renderVexStaffLine(ctx, line, Object.assign({}, opts, { staveY: TEACHER_STAVE_Y + li * TEACHER_ROW_H }));
        });
    });
}

// 由多张 JPEG 组装 PDF（A4，每页一张图片）
function buildPDFFromJPEGs(jpegs, pageW, pageH) {
    const objs = [];
    const newObj = (str) => { objs.push(str); return objs.length; };
    const catalogNum = newObj('');
    const pagesNum = newObj('');
    const kids = [];
    jpegs.forEach(jp => {
        const imageNum = newObj(`<< /Type /XObject /Subtype /Image /Width ${jp.w} /Height ${jp.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jp.stream.length} >>\nstream\n${jp.stream}\nendstream`);
        const displayH = pageW * jp.h / jp.w;
        const yOffset = pageH - displayH;
        const content = `q ${pageW} 0 0 ${displayH} 0 ${yOffset} cm /Im0 Do Q`;
        const contentNum = newObj(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
        const pageNum = newObj(`<< /Type /Page /Parent ${pagesNum} 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 ${imageNum} 0 R >> >> /Contents ${contentNum} 0 R >>`);
        kids.push(pageNum);
    });
    objs[catalogNum - 1] = `<< /Type /Catalog /Pages ${pagesNum} 0 R >>`;
    objs[pagesNum - 1] = `<< /Type /Pages /Kids [${kids.map(k => k + ' 0 R').join(' ')}] /Count ${kids.length} >>`;

    let pdf = '%PDF-1.4\n';
    const offsets = [];
    objs.forEach((content, i) => {
        offsets.push(pdf.length);
        pdf += `${i + 1} 0 obj\n${content}\nendobj\n`;
    });
    const xrefStart = pdf.length;
    pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
    offsets.forEach(off => pdf += String(off).padStart(10, '0') + ' 00000 n \n');
    pdf += `trailer\n<< /Size ${objs.length + 1} /Root ${catalogNum} 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;
    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i++) bytes[i] = pdf.charCodeAt(i) & 0xff;
    return bytes;
}

// 生成试卷 PDF（html2canvas 渲染 → 切页 → 嵌入 PDF）
async function buildExamPDF(questions) {
    const container = document.createElement('div');
    container.id = 'teacher-exam-preview';
    container.innerHTML = buildTeacherExamHTML(questions);
    container.style.cssText = 'position:fixed;left:-10000px;top:0;background:#fff;padding:24px;font-family:"Times New Roman",serif;';
    document.body.appendChild(container);
    drawTeacherExamCanvases(container, questions);
    await new Promise(r => setTimeout(r, 120));
    const canvas = await html2canvas(container, { scale: 2, backgroundColor: '#ffffff', useCORS: true });
    document.body.removeChild(container);

    const A4_W = 595.28, A4_H = 841.89;
    const pagePxH = Math.round(canvas.width * A4_H / A4_W);
    const jpegs = [];
    for (let y = 0; y < canvas.height; y += pagePxH) {
        const h = Math.min(pagePxH, canvas.height - y);
        const pc = document.createElement('canvas');
        pc.width = canvas.width;
        pc.height = h;
        const ctx = pc.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, pc.width, h);
        ctx.drawImage(canvas, 0, y, canvas.width, h, 0, 0, canvas.width, h);
        const dataUrl = pc.toDataURL('image/jpeg', 0.9);
        jpegs.push({ w: pc.width, h, stream: atob(dataUrl.split(',')[1]) });
    }
    return buildPDFFromJPEGs(jpegs, A4_W, A4_H);
}

// 教师出卷入口
async function teacherExportExam() {
    if (!isTeacherUser()) { alert('仅任课教师可使用该功能'); return; }
    try {
        examState.examPaper = buildDefaultExamPaper();
        const questions = generateExamQuestions();
        downloadBytes(buildExamMIDI(questions), '综合考试_默认组卷.mid', 'audio/midi');
        const pdf = await buildExamPDF(questions);
        downloadBytes(pdf, '综合考试_默认组卷.pdf', 'application/pdf');
        alert('已生成试卷 PDF 与 MIDI 文件，请查看浏览器下载。');
    } catch (e) {
        console.error(e);
        alert('出卷失败：' + e.message);
    }
}

// --- 题目生成 ---
function generateExamQuestions() {
    const paper = examState.examPaper;
    const questions = [];
    paper.forEach((q, idx) => {
        if (q.type === 'single') questions.push({ paperIdx: idx, ...q, data: _genSingle(q.count, q.difficulty) });
        else if (q.type === 'interval-pitch') questions.push({ paperIdx: idx, ...q, data: _genInterval(q.count, q.difficulty) });
        else if (q.type === 'interval-quality') questions.push({ paperIdx: idx, ...q, data: _genIntervalQuality(q.count, q.difficulty) });
        else if (q.type === 'chord-pitch') questions.push({ paperIdx: idx, ...q, data: _genChord(q.count, q.difficulty) });
        else if (q.type === 'chord-quality') questions.push({ paperIdx: idx, ...q, data: _genChordQuality(q.count, q.difficulty) });
        else if (q.type === 'rhythm') questions.push({ paperIdx: idx, ...q, data: _genRhythm(q.timeSig || null, q.count, q.difficulty) });
        else if (q.type === 'melody') questions.push({ paperIdx: idx, ...q, data: _genMelody(q.count, q.difficulty) });
    });
    return questions;
}

function _genIntervalQuality(count, difficulty) {
    // Generate intervals and mark quality name (correct answer)
    const semisPool = intervalLevelConfig[difficulty] ? intervalLevelConfig[difficulty].intervals : [1, 2, 3, 4];
    const out = [];
    const notePool = EXAM_NOTES;
    for (let i = 0; i < count; i++) {
        const n1 = notePool[Math.floor(Math.random() * Math.max(1, notePool.length - 8))];
        const st = semisPool[Math.floor(Math.random() * semisPool.length)];
        const f1 = getFrequency(n1), f2 = f1 * Math.pow(2, st / 12);
        let best = null, md = Infinity;
        for (const n of notePool) { const d = Math.abs(getFrequency(n) - f2); if (d < md) { md = d; best = n; } }
        const quality = getIntervalName(st);
        out.push({ note1: n1, note2: best, quality, semitones: st });
    }
    return out;
}

// 和弦性质听辨：与和弦音准听辨同源出题（三和弦原位/转位 + 七和弦省略五音+解决三和弦）
function _genChordQuality(count, difficulty) {
    return _genChord(count, difficulty).map(item => ({ ...item, quality: item.typeName }));
}

function _genSingle(count, difficulty) {
    const rawPool = scaleDifficultyConfig[difficulty] ? buildScaleNotesForLevel(difficulty) : EXAM_NOTES;
    // 限制到考试音域 A3-F5
    const notePool = rawPool.filter(n => HUMAN_VOICE_NOTES.includes(n));
    const finalPool = notePool.length ? notePool : HUMAN_VOICE_NOTES;
    // 黑键音（升降号）与白键音（自然音）
    const blackKeys = finalPool.filter(n => /[#b]/.test(n));
    const whiteKeys = finalPool.filter(n => !/[#b]/.test(n));
    const out = [];
    const used = new Set();
    // 适当出现 1 个黑键音（随机位置，避开首尾）
    const blackIndex = (Math.random() < 0.5 && blackKeys.length) ? 1 + Math.floor(Math.random() * Math.max(1, count - 2)) : -1;
    let prev = null;
    for (let i = 0; i < count; i++) {
        const basePool = (i === blackIndex ? blackKeys : whiteKeys).filter(n => !used.has(n));
        // 平稳（级进 ≤2 半音）与跳进（>2 半音）穿插；相邻音不超过八度（≤12 半音）
        const wantStep = Math.random() < 0.5;
        let candidates = basePool;
        if (prev) {
            candidates = basePool.filter(n => {
                const d = Math.abs(noteNameToMidi(n) - noteNameToMidi(prev));
                if (d > 12) return false;
                return wantStep ? d <= 2 : d > 2;
            });
        }
        if (!candidates.length) candidates = basePool.filter(n => !prev || Math.abs(noteNameToMidi(n) - noteNameToMidi(prev)) <= 12);
        if (!candidates.length) candidates = basePool;
        if (!candidates.length) candidates = finalPool.filter(n => !used.has(n));
        const n = candidates[Math.floor(Math.random() * candidates.length)];
        used.add(n);
        out.push(n);
        prev = n;
    }
    return out;
}

function _genInterval(count, difficulty) {
    const rawPool = scaleDifficultyConfig[difficulty] ? scaleDifficultyConfig[difficulty].notes : EXAM_NOTES;
    // 限制到考试音域 A3-F5
    const notePool = rawPool.filter(n => HUMAN_VOICE_NOTES.includes(n));
    const finalPool = notePool.length ? notePool : HUMAN_VOICE_NOTES;
    const out = [];
    // 决定增音程（三全音：增四度/减五度）数量 k（每个占 2 小节：增音程 + 解决音程；可为 0）
    const maxK = Math.floor(count / 2);
    const minK = 0;
    const k = minK + Math.floor(Math.random() * (maxK - minK + 1));
    const seq = [];
    for (let j = 0; j < k; j++) seq.push('tritone');
    for (let j = 0; j < count - 2 * k; j++) seq.push('interval');
    for (let j = seq.length - 1; j > 0; j--) { const r = Math.floor(Math.random() * (j + 1)); [seq[j], seq[r]] = [seq[r], seq[j]]; }

    const nearest = (f) => {
        let best = null, md = Infinity;
        for (const n of finalPool) { const d = Math.abs(getFrequency(n) - f); if (d < md) { md = d; best = n; } }
        return best;
    };
    // 三全音（增四度/减五度）及解决：只生成调内音池里真正相差 6 半音的组合（如 F-B、D-G#）
    const genTritone = () => {
        const pairs = [];
        for (const n1 of finalPool) {
            const n2 = _noteFromSemitone(n1, 6);
            if (Math.abs(noteNameToMidi(n2) - noteNameToMidi(n1)) === 6 && finalPool.includes(n2)) {
                pairs.push({ n1, n2 });
            }
        }
        if (!pairs.length) return null;
        const pair = pairs[Math.floor(Math.random() * pairs.length)];
        const n1 = pair.n1, n2 = pair.n2;
        const letters = { 'C': 0, 'D': 1, 'E': 2, 'F': 3, 'G': 4, 'A': 5, 'B': 6 };
        const degree = ((letters[n2[0]] - letters[n1[0]] + 7) % 7) + 1;
        let resolution = null;
        if (degree === 4) {
            resolution = { note1: _resolveToNatural(n1, -1), note2: _resolveToNatural(n2, 1), kind: 'resolution' };
        } else if (degree === 5) {
            resolution = { note1: _resolveToNatural(n1, 1), note2: _resolveToNatural(n2, -1), kind: 'resolution' };
        }
        return { note1: n1, note2: n2, kind: 'tritone', resolution };
    };
    // 普通音程（1-8 度，半音 1-12 中除 6 三全音），避免连续同性质
    let prevSemis = -1;
    const genInterval = () => {
        const semisPool = [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12];
        let n1, n2, semis, tries = 0;
        do {
            n1 = finalPool[Math.floor(Math.random() * Math.max(1, finalPool.length - 7))];
            semis = semisPool[Math.floor(Math.random() * semisPool.length)];
            n2 = nearest(getFrequency(n1) * Math.pow(2, semis / 12));
            tries++;
        } while ((semis === prevSemis || n1 === n2) && tries < 50 && finalPool.length > 2);
        prevSemis = semis;
        return { note1: n1, note2: n2, kind: 'interval' };
    };

    seq.forEach(item => {
        if (item === 'tritone') {
            const t = genTritone();
            if (t) {
                out.push({ note1: t.note1, note2: t.note2, kind: 'tritone' });
                if (t.resolution) out.push(t.resolution);
                else out.push(genInterval());
            } else {
                out.push(genInterval()); // 调内无三全音组合时退化为普通音程
            }
        } else {
            out.push(genInterval());
        }
    });
    return out;
}

// 综合考试和弦出题定义（3 音七和弦外壳 / 4 音减减七；最多 3 对解决）
const EXAM_CHORD_DEFS = {
    '大三': { intervals: [0, 4, 7], seventh: false },
    '小三': { intervals: [0, 3, 7], seventh: false },
    '增三': { intervals: [0, 4, 8], seventh: false },
    '减三': { intervals: [0, 3, 6], seventh: false },
    // 大小七（属七）：省五音，3 音，解决到上四度大三/小三和弦
    '属七': { intervals: [0, 4, 7, 10], seventh: true, shell: 'omitFifth', resolveTypes: ['大三', '小三'], resolveSemitone: 5 },
    // 小小七：省五音，3 音，独立，不解决
    '小七': { intervals: [0, 3, 7, 10], seventh: true, shell: 'omitFifth', standalone: true },
    // 减小七（半减七）：省三音，3 音，只解决到大调 I（大三）
    '减小七': { intervals: [0, 3, 6, 10], seventh: true, shell: 'omitThird', resolveTypes: ['大三'], resolveSemitone: 1 },
    // 减减七（减七）：4 音，解决到大三或小三
    '减七': { intervals: [0, 3, 6, 9], seventh: true, shell: 'full', resolveTypes: ['大三', '小三'], resolveSemitone: 1 }
};

// 从根音 + 半音数得到音名（映射到宽音域 C3-C6，保证转位/七和弦音程正确）
function _noteFromSemitone(root, semitone) {
    const f = getFrequency(root) * Math.pow(2, semitone / 12);
    let best = null, md = Infinity;
    for (const n of EXAM_NOTES) { const d = Math.abs(getFrequency(n) - f); if (d < md) { md = d; best = n; } }
    return best;
}

// 按 MIDI 音高排序音名数组（低音在前，用于 VexFlow 纵向排列）
function _sortNotesByMidi(notes) {
    return [...notes].sort((a, b) => noteNameToMidi(a) - noteNameToMidi(b));
}

// 解决到相邻自然音（无升降号音阶 C D E F G A B），按半音数找最近自然音
function _resolveToNatural(note, direction) {
    const naturalNotes = { 0: 'C', 2: 'D', 4: 'E', 5: 'F', 7: 'G', 9: 'A', 11: 'B' };
    const naturalPcs = [0, 2, 4, 5, 7, 9, 11];
    const midi = noteNameToMidi(note);
    const pc = ((midi % 12) + 12) % 12;
    let targetPc;
    if (direction > 0) {
        const candidates = naturalPcs.filter(p => p > pc);
        targetPc = candidates.length ? Math.min(...candidates) : 0; // 越八度到 C
    } else {
        const candidates = naturalPcs.filter(p => p < pc);
        targetPc = candidates.length ? Math.max(...candidates) : 11; // 越八度到 B
    }
    let octave = Math.floor(midi / 12) - 1; // MIDI→八度（C4=60）
    if (direction > 0 && targetPc <= pc) octave++;
    if (direction < 0 && targetPc >= pc) octave--;
    return naturalNotes[targetPc] + octave;
}

// 生成三和弦题项（原位 0 / 一转 1 / 二转 2）
function _genTriadItem(root, typeName, def) {
    const inversion = Math.floor(Math.random() * 3);
    const invIntervals = def.intervals.map((it, idx) => (idx < inversion ? it + 12 : it));
    const invNotes = invIntervals.map(iv => _noteFromSemitone(root, iv));
    const notes = _sortNotesByMidi(invNotes);
    let resolution = null;
    if (typeName === '减三') {
        // 减三和弦解决到主和弦：根音上行到自然音、三音/五音下行到自然音
        const resNotes = invNotes.map((n, idx) => {
            if (idx === 0) return _resolveToNatural(n, 1);  // 根音上行
            return _resolveToNatural(n, -1);                // 三音、五音下行
        });
        resolution = { root: resNotes[0], typeName: '大三', notes: _sortNotesByMidi(resNotes) };
    }
    return { root, typeName, notes, kind: 'triad', inversion, resolution };
}

// 生成七和弦题项（3 音外壳或 4 音减减七 + 原/转位 + 可选解决三和弦）
function _genSeventhItem(root, typeName, def, opts) {
    const o = opts || {};
    const intervals = def.intervals;
    let shell;
    if (def.shell === 'omitFifth') shell = [0, intervals[1], intervals[3]];
    else if (def.shell === 'omitThird') shell = [0, intervals[2], intervals[3]];
    else shell = intervals.slice();

    const inversion = Math.floor(Math.random() * shell.length);
    const invIntervals = shell.map((it, idx) => idx < inversion ? it + 12 : it);
    const invNotes = invIntervals.map(iv => _noteFromSemitone(root, iv));
    const notes = _sortNotesByMidi(invNotes);

    let resolution = null;
    if (!def.standalone && !o.standalone) {
        const targetRoot = _noteFromSemitone(root, def.resolveSemitone || 1);
        const types = def.resolveTypes || ['大三'];
        const rType = types[Math.floor(Math.random() * types.length)];
        const rDef = EXAM_CHORD_DEFS[rType];
        const rInv = Math.floor(Math.random() * 3);
        const rIntervals = rDef.intervals.map((it, idx) => idx < rInv ? it + 12 : it);
        const rNotes = _sortNotesByMidi(rIntervals.map(iv => _noteFromSemitone(targetRoot, iv)));
        resolution = { root: targetRoot, typeName: rType, notes: rNotes };
    }
    return { root, typeName, notes, kind: 'seventh', inversion, resolution };
}

function _genChord(count, difficulty) {
    const out = [];
    // 根音池 = 调内音（scaleDifficultyConfig）∩ 考试音域 A3-F5
    const rawPool = scaleDifficultyConfig[difficulty] ? scaleDifficultyConfig[difficulty].notes : EXAM_NOTES;
    const allRoots = rawPool.filter(n => HUMAN_VOICE_NOTES.includes(n));
    const finalRoots = allRoots.length ? allRoots : HUMAN_VOICE_NOTES;
    const f5midi = noteNameToMidi('F5');
    const c6midi = noteNameToMidi('C6');
    // 需要解决的和弦：大小七/减小七/减减七（小小七独立，不解决）
    const resolvingNames = ['属七', '减小七', '减七'];
    // 独立和弦：三和弦 + 小小七外壳
    const plainNames = ['大三', '小三', '增三', '减三', '小七'];
    const rootPoolFor = (name) => {
        const def = EXAM_CHORD_DEFS[name];
        if (!def.seventh) {
            return finalRoots.filter(r => noteNameToMidi(r) + 16 <= f5midi);
        }
        let shellMax;
        if (def.shell === 'omitThird') shellMax = Math.max(0, def.intervals[2], def.intervals[3]);
        else if (def.shell === 'omitFifth') shellMax = Math.max(0, def.intervals[1], def.intervals[3]);
        else shellMax = Math.max(...def.intervals);
        const resolveSpan = (def.resolveSemitone || 0) + 7 + 12;
        const span = Math.max(shellMax + 12, resolveSpan);
        return finalRoots.filter(r => noteNameToMidi(r) + span <= c6midi);
    };
    // 最多 3 对“七和弦 + 解决三和弦”，其余为独立和弦
    const maxK = Math.min(3, Math.floor(count / 2));
    const minK = Math.min(1, maxK);
    const k = minK + Math.floor(Math.random() * (maxK - minK + 1));
    const seq = [];
    for (let j = 0; j < k; j++) seq.push('resolving');
    for (let j = 0; j < count - 2 * k; j++) seq.push('triad');
    for (let j = seq.length - 1; j > 0; j--) {
        const r = Math.floor(Math.random() * (j + 1));
        [seq[j], seq[r]] = [seq[r], seq[j]];
    }
    // 生成和弦（每个占 1 小节，总 count 个小节）
    let pairPool = resolvingNames.slice();
    let plainPool = plainNames.slice();
    let plainFirstDone = false;
    let prevType = null;  // 避免连续同性质
    let prevLow = null;   // 相邻低音 ≤ 5 度（半音 ≤ 7）
    const pickRoot = (name, pool) => {
        let cands = pool;
        if (prevLow) {
            const near = cands.filter(r => Math.abs(noteNameToMidi(r) - noteNameToMidi(prevLow)) <= 7);
            if (near.length) cands = near;
        }
        return cands[Math.floor(Math.random() * cands.length)];
    };
    const pushChord = (ch) => {
        out.push(ch);
        prevType = ch.typeName;
        prevLow = ch.notes && ch.notes.length ? _sortNotesByMidi(ch.notes)[0] : prevLow;
    };
    // 生成并约束低音（转位可能使低音偏离根音，重试换根音/转位）
    const genWithLowRange = (makeChord) => {
        let ch = makeChord();
        for (let attempt = 0; attempt < 30; attempt++) {
            const low = _sortNotesByMidi(ch.notes)[0];
            if (!prevLow || Math.abs(noteNameToMidi(low) - noteNameToMidi(prevLow)) <= 7) break;
            ch = makeChord();
        }
        return ch;
    };
    seq.forEach(item => {
        if (item === 'resolving') {
            if (!pairPool.length) pairPool = resolvingNames.slice();
            let pi = Math.floor(Math.random() * pairPool.length);
            let name = pairPool.splice(pi, 1)[0];
            const def = EXAM_CHORD_DEFS[name];
            const mk = () => {
                const root = pickRoot(name, rootPoolFor(name));
                return _genSeventhItem(root, name, def);
            };
            const item1 = genWithLowRange(mk);
            pushChord({ root: item1.root, typeName: item1.typeName, notes: item1.notes, kind: 'seventh', inversion: item1.inversion });
            if (item1.resolution) {
                pushChord({ root: item1.resolution.root, typeName: item1.resolution.typeName, notes: item1.resolution.notes, kind: 'resolution' });
            }
        } else {
            let name;
            if (!plainFirstDone) {
                name = '小七';
                plainPool = plainPool.filter(x => x !== '小七');
                plainFirstDone = true;
            } else {
                if (!plainPool.length) plainPool = plainNames.slice();
                let pi = Math.floor(Math.random() * plainPool.length);
                name = plainPool.splice(pi, 1)[0];
            }
            const def = EXAM_CHORD_DEFS[name];
            const mk = () => {
                const root = pickRoot(name, rootPoolFor(name));
                return def.standalone ? _genSeventhItem(root, name, def, { standalone: true }) : _genTriadItem(root, name, def);
            };
            const t = genWithLowRange(mk);
            pushChord({ root: t.root, typeName: t.typeName, notes: t.notes, kind: def.standalone ? 'seventh' : 'triad', inversion: t.inversion });
        }
    });
    return out;
}

function _genRhythm(timeSig, bars, difficulty) {
    // timeSig=null => random 2/4 or 3/4 (考核项，不固定)
    const finalTimeSig = timeSig || (Math.random() > 0.5 ? '2/4' : '3/4');
    const bpb = parseInt(finalTimeSig.split('/')[0]);
    // 难度池（扩大一拍/二拍种类，便于避免重复出题）
    let easy1 = ['四分', '2个八分', '4个十六分', '前十六', '后十六', '小附点'];
    let easy2 = ['二分', '八分大切分', '八分大附点'];
    let med1 = ['四分', '2个八分', '4个十六分', '前十六', '后十六', '小附点'];
    let med2 = ['二分', '八分大切分', '八分大附点', '后十六大切分'];
    let hard1 = EXAM_RHYTHM_1BEAT;
    let hard2 = EXAM_RHYTHM_2BEAT;
    let pool1, pool2;
    if (difficulty <= 1) { pool1 = easy1; pool2 = easy2; }
    else if (difficulty === 2) { pool1 = med1; pool2 = med2; }
    else { pool1 = hard1; pool2 = hard2; }

    const measures = [];
    const used = new Set();
    const pickUnused = (pool, extraFilter) => {
        let cands = pool.filter(p => !used.has(p));
        if (extraFilter) cands = cands.filter(extraFilter);
        if (!cands.length) cands = pool.filter(p => !used.has(p));
        if (!cands.length) cands = pool;
        const p = cands[Math.floor(Math.random() * cands.length)];
        used.add(p);
        return p;
    };

    if (bpb === 2) {
        // 2/4：最后小节用二分（长时值收尾）
        measures[bars - 1] = ['二分'];
        used.add('二分');
        // 前 bars-1 小节：只允许 1 个"非二分二拍节奏型"，其余为两个一拍
        const nonHalf2 = pool2.filter(p => p !== '二分');
        const twoBeatPos = nonHalf2.length ? Math.floor(Math.random() * (bars - 1)) : -1;
        for (let m = 0; m < bars - 1; m++) {
            if (m === twoBeatPos) {
                measures[m] = [pickUnused(pool2, p => p !== '二分')];
            } else {
                measures[m] = [pickUnused(pool1), pickUnused(pool1)];
            }
        }
    } else {
        // 3/4：最后小节用附点二分（长时值收尾）
        measures[bars - 1] = ['附点二分'];
        used.add('附点二分');
        // 前 bars-1 小节：自由组合一拍 + 二拍（1+2 或 2+1），不重复
        for (let m = 0; m < bars - 1; m++) {
            const twoFirst = Math.random() < 0.5;
            if (twoFirst) {
                measures[m] = [pickUnused(pool2), pickUnused(pool1)];
            } else {
                measures[m] = [pickUnused(pool1), pickUnused(pool2)];
            }
        }
    }
    return { timeSignature: finalTimeSig, bars, measures };
}

// 生成旋律音高序列（体现中西风格差异 + 黄金分割点高潮）
function _genMelodyPitches(scaleNotes, tonicName, style, semitones, pianyin, noteCount) {
    const n = semitones.length;
    const tonicNote = tonicName + '4';
    const degrees = [];
    let degree = 0;

    const goldenIndex = Math.floor(noteCount * 0.618);

    for (let i = 0; i < noteCount; i++) {
        let d;
        if (i === goldenIndex && noteCount > 3) {
            d = n - 1;  // 黄金分割点：旋律高潮，放最高音
        } else {
            d = _nextMelodyDegree(degree, n, style);
        }
        degree = d;
        degrees.push(d);
    }

    // 结尾：最后音 = 主音（音级0）
    if (noteCount > 0) degrees[noteCount - 1] = 0;
    // 西洋大小调：倒数第二音 = 属音（音级4，属→主解决）
    if ((style === 'major' || style === 'minor') && noteCount >= 2 && n >= 7) {
        degrees[noteCount - 2] = 4;
    }
    // 消除相邻同音反复（黄金分割点或边界截断可能导致），保持高潮位置不动
    for (let i = 1; i < degrees.length; i++) {
        if (degrees[i] === degrees[i - 1]) {
            if (i === goldenIndex) degrees[i - 1] = degrees[i - 1] > 0 ? degrees[i - 1] - 1 : 1;
            else degrees[i] = degrees[i] > 0 ? degrees[i] - 1 : 1;
        }
    }

    const result = degrees.map(deg => degreeToPitch(tonicNote, semitones, deg));

    // 民族五声：随机 1-2 个位置（避开结尾）替换为偏音
    if (style === 'pentatonic' && pianyin && pianyin.length && noteCount > 4) {
        const pianCount = 1 + Math.floor(Math.random() * 2);
        for (let k = 0; k < pianCount; k++) {
            const idx = 1 + Math.floor(Math.random() * (noteCount - 2));
            result[idx] = pianyinToPitch(pianyin[Math.floor(Math.random() * pianyin.length)]);
        }
    }

    return result;
}

// 根据风格决定下一个音级（避免同音反复）
function _nextMelodyDegree(current, n, style) {
    const r = Math.random();
    let d;
    if (style === 'major' || style === 'minor') {
        // 西洋大小调：级进为主 + 少量跳进 + 和弦化进行
        if (r < 0.55) {
            const step = Math.random() < 0.5 ? 1 : -1;
            d = Math.max(0, Math.min(n - 1, current + step));
        } else if (r < 0.85) {
            const leap = [2, 3, -2, -3][Math.floor(Math.random() * 4)];
            d = Math.max(0, Math.min(n - 1, current + leap));
        } else {
            // 和弦化进行（分解和弦：主和弦音级 0,2,4，排除当前音避免同音反复）
            const chordTones = [0, 2, 4].filter(t => t !== current);
            d = chordTones[Math.floor(Math.random() * chordTones.length)];
        }
    } else {
        // 民族五声：音阶级进为主，偶尔五声跳进
        if (r < 0.8) {
            const step = Math.random() < 0.5 ? 1 : -1;
            d = Math.max(0, Math.min(n - 1, current + step));
        } else {
            const leap = [2, -2][Math.floor(Math.random() * 2)];
            d = Math.max(0, Math.min(n - 1, current + leap));
        }
    }
    // 边界截断仍可能同音，微调
    if (d === current && n > 1) d = current > 0 ? current - 1 : 1;
    return d;
}

// 音级 → 实际音名（含八度，限制在人声音域 G3-G5）
function degreeToPitch(tonicNote, semitones, degree) {
    const n = semitones.length;
    const d = ((degree % n) + n) % n;
    const octaveShift = Math.floor(degree / n);
    const semitone = semitones[d] + octaveShift * 12;
    const f = getFrequency(tonicNote) * Math.pow(2, semitone / 12);
    let best = tonicNote, md = Infinity;
    for (const note of HUMAN_VOICE_NOTES) {
        const diff = Math.abs(getFrequency(note) - f);
        if (diff < md) { md = diff; best = note; }
    }
    return best;
}

// 偏音名 → 人声音域内的实际音名（含八度，等音映射）
function pianyinToPitch(pianyinName) {
    const targetF = getFrequency(pianyinName + '4');
    let best = pianyinName + '4', md = Infinity;
    for (const note of HUMAN_VOICE_NOTES) {
        const diff = Math.abs(getFrequency(note) - targetF);
        if (diff < md) { md = diff; best = note; }
    }
    return best;
}

function _genMelody(bars, difficulty) {
    // 1. 确定调式（西洋大小调 或 民族五声调式）
    const usePentatonic = Math.random() < 0.5;
    let scaleNotes, tonicName, keyValue, keyName, style, semitones, pianyin;

    if (usePentatonic) {
        const pk = PENTATONIC_KEYS[Math.floor(Math.random() * PENTATONIC_KEYS.length)];
        scaleNotes = pk.scale;
        tonicName = pk.tonic;
        keyValue = pk.value;
        keyName = pk.name;
        style = 'pentatonic';
        semitones = pk.semitones;
        pianyin = pk.pianyin;
    } else {
        const scaleConfig = scaleDifficultyConfig[difficulty] || scaleDifficultyConfig[1];
        const scaleKeys = Object.keys(scaleConfig.scales);
        const selectedScale = scaleKeys[Math.floor(Math.random() * scaleKeys.length)];
        scaleNotes = scaleConfig.scales[selectedScale];
        const isMinor = selectedScale.includes('小调');
        style = isMinor ? 'minor' : 'major';
        semitones = SCALE_SEMITONES[style];
        pianyin = null;
        let key = EXAM_KEYS.find(k => k.name === selectedScale);
        if (!key) {
            const match = selectedScale.match(/^([A-G][#b]?)/);
            key = { value: match ? match[1] : 'C', name: selectedScale, scale: scaleNotes };
        }
        keyValue = key.value;
        keyName = key.name;
        tonicName = key.value;
    }

    const timeSig = Math.random() > 0.5 ? '2/4' : '3/4';
    const bpb = parseInt(timeSig.split('/')[0]);
    const measures = [];
    const notes = [];

    // Reverse lookup: duration key → rhythm pattern label
    const DURATION_TO_RHYTHM = {};
    Object.keys(RHYTHM_DURATION_MAP).forEach(pat => {
        const arr = RHYTHM_DURATION_MAP[pat];
        if (arr.length === 1) {
            DURATION_TO_RHYTHM[arr[0].duration + (arr[0].dots || 0)] = pat;
        }
    });
    const rhythmForDur = (dur, dots) => {
        const k = dur + (dots || 0);
        if (DURATION_TO_RHYTHM[k]) return DURATION_TO_RHYTHM[k];
        const map = { 'w': '全音', 'h': '二分', 'q': '四分', '8': '八分', '16': '十六分', 'h.': '附点二分', 'q.': '附点四分', '8.': '附点八分', 'triplet': '三连音' };
        return map[dur] || dur;
    };

    // 2. 先收集节奏（扁平），再生成音高序列
    // 长时值收尾节奏型（换气/结束）：2/4 用二分，3/4 用附点二分
    const longPat = bpb === 2 ? '二分' : '附点二分';
    const half = Math.max(1, Math.floor(bars / 2)); // 前半小节数（默认 8 小节时为 4）
    const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
    // 变化重复：同拍数节奏型互换（保持或换一个）
    const varyPattern = (pat) => {
        if (Math.random() < 0.5) return pat; // 重复
        const beats = getRhythmBeats(pat);
        const pool = beats <= 1.01 ? EXAM_RHYTHM_1BEAT : EXAM_RHYTHM_2BEAT;
        const others = pool.filter(x => x !== pat);
        return others.length ? pickRandom(others) : pat;
    };
    // 生成一个非收尾小节的节奏型列表
    const genBar = () => {
        const bar = [];
        let rem = bpb;
        while (rem > 0.001) {
            if (rem >= 2 - 0.001 && Math.random() > 0.6) {
                bar.push(pickRandom(EXAM_RHYTHM_2BEAT));
                rem -= 2;
            } else {
                bar.push(pickRandom(EXAM_RHYTHM_1BEAT));
                rem -= 1;
            }
        }
        return bar;
    };
    // 前半（第1..half 小节），第 half 小节为长时值换气
    const frontBars = [];
    for (let m = 0; m < half; m++) {
        frontBars.push(m === half - 1 ? [longPat] : genBar());
    }
    // 后半 = 前半的变化重复，最后小节长时值收尾
    const backBars = frontBars.map((bar, m) => (m === half - 1 ? [longPat] : bar.map(varyPattern)));
    const allBars = frontBars.concat(backBars).slice(0, bars);
    while (allBars.length < bars) allBars.push(allBars.length === bars - 1 ? [longPat] : genBar());
    // 展开为扁平 rhythmNotes
    const rhythmNotes = [];
    allBars.forEach(bar => {
        bar.forEach(pat => {
            const rn = RHYTHM_DURATION_MAP[pat];
            if (rn && rn.length > 0) {
                rn.forEach(n => rhythmNotes.push({ duration: n.duration, beats: n.beats, dots: n.dots || 0 }));
            }
        });
    });

    // 3. 生成音高序列（体现中西风格 + 黄金分割高潮）
    const totalNotes = rhythmNotes.length;
    const pitchList = _genMelodyPitches(scaleNotes, tonicName, style, semitones, pianyin, totalNotes);

    // 4. 组装 measures 和 notes
    let idx = 0;
    for (let m = 0; m < bars; m++) {
        const bar = [];
        let startBeat = 0;
        let rem = bpb;
        while (rem > 0.001 && idx < totalNotes) {
            const rn = rhythmNotes[idx];
            const pitch = pitchList[idx];
            const nb = rn.beats;
            bar.push({
                pitch,
                rhythm: rhythmForDur(rn.duration, rn.dots),
                duration: rn.duration,
                dots: rn.dots,
                startBeat: startBeat
            });
            notes.push({ pitch, duration: rn.duration, beats: nb, dots: rn.dots });
            startBeat += nb;
            rem -= nb;
            idx++;
        }
        measures.push(bar);
    }

    return { key: keyValue, keyName, scale: scaleNotes, timeSignature: timeSig, bars, measures, notes };
}

// --- 播放 ---
function examSleep(ms) {
    return new Promise(resolve => {
        if (examState.stopRequested || ms <= 0) return resolve();
        const start = Date.now();
        const t = setInterval(() => {
            if (examState.skipRequested || examState.stopRequested || Date.now() - start >= ms) {
                clearInterval(t);
                // Keep skipRequested active when jumping to next question
                if (examState.skipRequested && !examState.jumpToNextQ) examState.skipRequested = false;
                resolve();
            }
        }, 100);
        examState._sleepTimer = t;
    });
}

function _updateStatus(text) { const el = document.getElementById('exam-status'); if (el) el.textContent = text; }
function _updateProgress(qIdx, pIdx) {
    const totalQs = examState.questions.length;
    const qEl = document.getElementById('exam-current-q'); if (qEl) qEl.textContent = `${qIdx + 1}/${totalQs}`;
    const curQ = examState.questions[qIdx];
    const plays = curQ ? (curQ.plays || 3) : 4;
    const pEl = document.getElementById('exam-current-play'); if (pEl) pEl.textContent = `${pIdx + 1}/${plays}`;
    const nameEl = document.getElementById('exam-question-name');
    if (nameEl && curQ) {
        const meta = getExamTypeMeta(curQ.type);
        nameEl.textContent = meta ? meta.name : `第${qIdx + 1}题`;
    }
    const fill = document.getElementById('exam-progress-fill');
    if (fill) {
        let total = 0, done = 0;
        examState.questions.forEach((qq, i) => {
            const pp = qq.plays || 3;
            total += pp;
            if (i < qIdx) done += pp;
            else if (i === qIdx) done += pIdx;
        });
        fill.style.width = (total > 0 ? (done / total * 100) : 0) + '%';
    }
}

const EXAM_BPM_DEFAULTS = { pitch: 65, rhythm: 45, melody: 45 };
let examMetronomeTimer = null;

function examBpmFamily(type) {
    if (type === 'rhythm') return 'rhythm';
    if (type === 'melody') return 'melody';
    return 'pitch'; // single, interval-*, chord-*
}

function getBpmForType(type) {
    const fam = examBpmFamily(type);
    const raw = examState.bpmByFamily && examState.bpmByFamily[fam];
    return clampPracticeBpm(raw || EXAM_BPM_DEFAULTS[fam], fam === 'pitch' ? 'single' : fam);
}

function examCurrentQuestionType() {
    const q = getExamQuestionAt(examState.currentQuestion || 1);
    return q ? q.type : 'single';
}

// 播放面板里的速度显示：默认 65（单音/音程/和弦）或 45（节奏/旋律），学生可 −/+ 调节
function updateExamBpmUI() {
    const el = document.getElementById('exam-bpm-value');
    if (el) el.textContent = String(getBpmForType(examCurrentQuestionType()));
}

function changeExamBpm(delta) {
    const type = examCurrentQuestionType();
    const fam = examBpmFamily(type);
    const next = clampPracticeBpm(getBpmForType(type) + delta, fam === 'pitch' ? 'single' : fam);
    examState.bpmByFamily[fam] = next;
    if (examMetronomeTimer) startExamMetronome(); // 按新速度重新起拍
    updateExamBpmUI();
}

function stopExamMetronome() {
    if (examMetronomeTimer) { clearInterval(examMetronomeTimer); examMetronomeTimer = null; }
    const btn = document.getElementById('exam-met-btn');
    if (btn) { btn.classList.remove('active'); btn.textContent = '▶ 节拍器'; }
}

function startExamMetronome() {
    stopExamMetronome();
    try { ensureAudioReady(); } catch (e) { }
    const bpm = getBpmForType(examCurrentQuestionType());
    examMetronomeTimer = setInterval(() => { try { ptPlayClick(); } catch (e) { } }, 60000 / bpm);
    try { ptPlayClick(); } catch (e) { }
    const btn = document.getElementById('exam-met-btn');
    if (btn) { btn.classList.add('active'); btn.textContent = '⏹ 节拍器'; }
}

function toggleExamMetronome() {
    if (examMetronomeTimer) stopExamMetronome();
    else startExamMetronome();
}

function buildPlaySequence() {
    const qs = examState.questions;
    return qs.map(q => {
        const meta = getExamTypeMeta(q.type);
        const name = meta ? meta.name : q.type;
        // 播放时实时读取当前速度，学生在播放面板里调节后，下一次播放立即生效
        let playFn;
        switch (q.type) {
            case 'single':
                playFn = () => _playSingleOnce(q.data, getBpmForType(q.type)); break;
            case 'interval-pitch':
                playFn = () => _playIntervalOnce(q.data, getBpmForType(q.type)); break;
            case 'interval-quality':
                playFn = () => _playIntervalOnce(q.data, getBpmForType(q.type)); break;
            case 'chord-pitch':
                playFn = () => _playChordOnce(q.data, getBpmForType(q.type)); break;
            case 'chord-quality':
                playFn = () => _playChordOnce(q.data, getBpmForType(q.type)); break;
            case 'rhythm':
                playFn = () => _playRhythmOnce(q.data, getBpmForType(q.type)); break;
            case 'melody':
                playFn = () => _playMelodyOnce(q.data, getBpmForType(q.type)); break;
            default:
                playFn = () => Promise.resolve();
        }
        return { name, play: playFn, type: q.type, plays: q.plays || 3 };
    });
}

async function startExam() {
    // 防止重复点击「开始考试」导致题目重复生成、多遍播放交叉
    if (examState.isPlaying) return;
    examState.isPlaying = true;
    stopExamMetronome();
    await ensureAudioReady();
    // 综合考试优先等采样钢琴加载完成（超时则用合成兜底，避免卡住考试）
    try { await waitForPianoSamples(2500); } catch (e) { }
    try { await Tone.start(); } catch (e) { console.warn('Tone.start failed:', e); }
    examState.questions = generateExamQuestions();
    examState.phase = 'playing';
    examState.stopRequested = false;
    examState.skipRequested = false;
    examState.jumpToNextQ = false;
    examState.testStartTime = new Date();
    examState.elapsedTime = 0;
    // Start elapsed timer
    examState.elapsedTimer = setInterval(() => {
        examState.elapsedTime++;
        const el = document.getElementById('exam-elapsed');
        if (el) {
            const m = Math.floor(examState.elapsedTime / 60);
            const s = examState.elapsedTime % 60;
            el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        }
    }, 1000);

    // Show playing section and answer sheet
    document.getElementById('exam-setup-section').style.display = 'none';
    document.getElementById('exam-playing-section').style.display = 'block';
    document.getElementById('exam-answering-section').style.display = 'block';
    document.getElementById('exam-result-section').style.display = 'none';

    // Initialize answers and show answer sheet alongside playing controls
    initExamAnswers();
    showAnswerSheet();
    updateExamBpmUI();

    await playExamSequence();

    if (examState.stopRequested) {
        _updateStatus('考试已终止');
        clearInterval(examState.elapsedTimer);
        examState.isPlaying = false;
        stopExamMetronome();
        return;
    }

    // Finalize: hide playing controls, keep answer sheet
    examState.phase = 'answering';
    examState.isPlaying = false;
    const playingSec = document.getElementById('exam-playing-section');
    if (playingSec) playingSec.style.display = 'none';
}

async function playExamSequence() {
    const seq = buildPlaySequence();
    const totalQs = seq.length;

    for (let qi = 0; qi < totalQs; qi++) {
        if (examState.stopRequested) return;
        if (examState.jumpToNextQ) {
            examState.jumpToNextQ = false;
            examState.skipRequested = false;
            await examSleep(500);
        }
        examState.currentQIndex = qi;
        examState.currentQuestion = qi + 1;
        // 切换题目后刷新速度显示（单音/音程/和弦 65，节奏/旋律 45）
        updateExamBpmUI();
        if (examMetronomeTimer) startExamMetronome();
        // Update answer sheet to show current question
        const navBar = document.getElementById('exam-nav-bar');
        const inputArea = document.getElementById('exam-input-area');
        if (navBar && inputArea) {
            renderExamNavBar();
            renderExamQuestion(examState.currentQuestion);
        }
        const plays = seq[qi].plays || 3;
        for (let pi = 0; pi < plays; pi++) {
            if (examState.stopRequested) return;
            if (examState.jumpToNextQ) {
                examState.jumpToNextQ = false;
                await examSleep(1000);
                break; // Exit inner loop to advance to next question
            }
            examState.currentPlayIndex = pi;
            _updateProgress(qi, pi);
            _updateStatus(`正在播放第${qi + 1}题「${seq[qi].name}」第${pi + 1}遍...`);
            const cdEl = document.getElementById('exam-countdown');
            if (cdEl) cdEl.textContent = '播放中';

            await seq[qi].play();

            if (examState.stopRequested) return;
            if (examState.jumpToNextQ) {
                examState.jumpToNextQ = false;
                break; // Skip waiting, go to next question
            }

            // Wait between plays (30s), skip last play's wait
            if (pi < plays - 1) {
                await _examCountdown(15, `第${pi + 2}遍播放`);
            }
        }
        // Wait between questions (2 min), skip last question
        if (qi < totalQs - 1) {
            _updateStatus(`第${qi + 1}题播放完毕，准备下一题...`);
            if (!examState.jumpToNextQ) {
                await _examCountdown(30, `下一题（第${qi + 2}题）`);
            }
        }
    }
    _updateStatus('全部题目播放完毕，请答题！');
    clearInterval(examState.elapsedTimer);
}

async function _examCountdown(seconds, label) {
    const cdEl = document.getElementById('exam-countdown');
    for (let s = seconds; s > 0; s--) {
        if (examState.skipRequested || examState.stopRequested) {
            if (!examState.jumpToNextQ) examState.skipRequested = false;
            break;
        }
        _updateStatus(`${label}倒计时：${s}秒`);
        if (cdEl) cdEl.textContent = s + '秒';
        await new Promise(r => setTimeout(r, 1000));
    }
    if (cdEl) cdEl.textContent = '--';
}

async function _playNoteDelay(note, dur) {
    playNoteWithWebAudio(note, dur, 0.8);
    await examSleep(dur * 1000 + 200);
}

async function _playSingleOnce(notes, bpm) {
    const beat = 60 / (bpm || getBpmForType('single'));
    // 每遍之前给标准音 A4（2 拍）
    await _playNoteDelay('A4', beat * 2);
    await examSleep(250);
    // 每个音 2.5 拍，间隔 0.25 秒，整体速度随 BPM
    for (const n of notes) {
        playNoteWithWebAudio(n, beat * 2.5, 0.8);
        await examSleep(beat * 2.5 * 1000 + 250);
    }
}

async function _playIntervalOnce(intervals, bpm) {
    const beat = 60 / (bpm || getBpmForType('interval-pitch'));
    // 每遍之前给标准音 A4（2 拍）
    await _playNoteDelay('A4', beat * 2);
    await examSleep(250);
    for (const iv of intervals) {
        playNoteWithWebAudio(iv.note1, beat * 1.2, 0.8);
        await examSleep(beat * 1.2 * 1000 + 250);
        playNoteWithWebAudio(iv.note2, beat * 1.2, 0.8);
        await examSleep(beat * 1.2 * 1000 + 250);
    }
}

async function _playChordOnce(chords, bpm) {
    const beat = 60 / (bpm || getBpmForType('chord-pitch'));
    // 每遍之前给标准音 A4（2 拍）
    await _playNoteDelay('A4', beat * 2);
    await examSleep(250);
    // 和弦各音同时发声，持续 2 拍，整体速度随 BPM
    for (const c of chords) {
        c.notes.forEach(n => playNoteWithWebAudio(n, beat * 2, 0.8));
        await examSleep(beat * 2 * 1000 + 250);
        // 七和弦：随后播放解决三和弦（功能进行）
        if (c.resolution && c.resolution.notes) {
            c.resolution.notes.forEach(n => playNoteWithWebAudio(n, beat * 2, 0.8));
            await examSleep(beat * 2 * 1000 + 250);
        }
    }
}

async function _playRhythmOnce(rhythm, bpm) {
    const beatDur = 60 / bpm;
    for (let i = 0; i < 4; i++) { playNoteWithWebAudio('A4', 0.3, 0.6); await examSleep(beatDur * 1000); }
    await examSleep(300);
    // Play rhythm
    const notes = [];
    rhythm.measures.forEach(bar => bar.forEach(pat => {
        const rn = RHYTHM_DURATION_MAP[pat];
        if (rn) rn.forEach(n => notes.push(n));
    }));
    for (const n of notes) {
        const dur = beatDur * n.beats;
        playNoteWithWebAudio('C4', dur, 0.8);
        await examSleep(dur * 1000);
    }
}

async function _playMelodyOnce(melody, bpm) {
    const beatDur = 60 / bpm;
    for (let i = 0; i < 4; i++) { playNoteWithWebAudio('A4', 0.3, 0.6); await examSleep(beatDur * 1000); }
    await examSleep(300);
    for (const n of melody.notes) {
        const dur = beatDur * n.beats;
        playNoteWithWebAudio(n.pitch, dur, 0.8);
        await examSleep(dur * 1000);
    }
    await examSleep(300);
    await _playNoteDelay('A4', 1.5);
}

// Helper: get question config at 1-based qIdx
function getExamQuestionAt(qIdx) {
    return examState.questions[qIdx - 1];
}

function getExamAnswerAt(qIdx) {
    return examState.answers[qIdx - 1];
}

function getQuestionHint(type) {
    switch (type) {
        case 'single': return '点击五线谱小节选中，然后点击钢琴键盘输入答案，连击键盘自动进入下一小节';
        case 'interval-pitch': return '点击小节选中，然后点击钢琴键盘输入2个音（不自动进下一小节）';
        case 'interval-quality': return '点击小节选中，然后点击钢琴键盘输入2个音（不自动进下一小节）';
        case 'chord-pitch': return '点击小节选中，然后点击钢琴键盘输入和弦各音（不自动进下一小节）';
        case 'chord-quality': return '点击小节选中，然后点击钢琴键盘输入和弦各音（不自动进下一小节）';
        case 'rhythm': return '选择拍号，点击小节选中后点击节奏按钮填入每拍节奏型';
        case 'melody': return '选择调和拍号，先选定时值，然后点击钢琴键盘输入旋律';
        default: return '';
    }
}

// --- 答卷 ---
function initExamAnswers() {
    examState.answers = examState.questions.map(q => {
        const meta = getExamTypeMeta(q.type);
        const count = q.count;
        switch (q.type) {
            case 'single':
                return new Array(count).fill('');
            case 'interval-pitch':
            case 'interval-quality':
                return Array.from({ length: count }, () => []);
            case 'chord-pitch':
            case 'chord-quality':
                return Array.from({ length: count }, () => []);
            case 'rhythm':
                return { timeSig: '2/4', bars: Array.from({ length: count }, () => []) };
            case 'melody':
                return { key: 'C', timeSig: '2/4', bars: Array.from({ length: count }, () => []) };
            default:
                return null;
        }
    });
    examState.currentQuestion = 1;
    examState.selectedMeasure = -1;
    examState.selectedBeat = -1;
    examState.rhythmTab = '1beat';
    examState.melodyDuration = 'q';
    examState.melodyDots = 0;
    examState.melodyKeySig = 'none';
    examState.melodyScaleType = 'major';
    examState.melodyCurrentPitch = null;
}

function showAnswerSheet() {
    const el = document.getElementById('exam-answer-sheet');
    if (!el) return;
    initExamAnswers();
    el.innerHTML = `
        <div class="exam-nav-bar" id="exam-nav-bar"></div>
        <div id="exam-q-info" class="exam-q-info"></div>
        <div id="exam-staff-area" class="exam-staff-container"></div>
        <div id="exam-input-area"></div>
    `;
    renderExamNavBar();
    renderExamQuestion(examState.currentQuestion);
}

function renderExamNavBar() {
    const el = document.getElementById('exam-nav-bar');
    if (!el) return;
    let html = '';
    const totalQs = examState.questions.length;
    for (let i = 1; i <= totalQs; i++) {
        const q = getExamQuestionAt(i);
        const meta = q ? getExamTypeMeta(q.type) : null;
        const shortName = meta ? meta.name.replace('听辨', '').substring(0, 4) : `题${i}`;
        const active = i === examState.currentQuestion ? ' active' : '';
        html += `<button class="exam-nav-btn${active}" onclick="switchExamQuestion(${i})"><span class="nav-q-num">第${i}题</span>${shortName}</button>`;
    }
    el.innerHTML = html;
}

function switchExamQuestion(qIdx) {
    examState.currentQuestion = qIdx;
    examState.selectedMeasure = -1;
    examState.selectedBeat = -1;
    renderExamNavBar();
    renderExamQuestion(qIdx);
}

function renderExamQuestion(qIdx) {
    const q = getExamQuestionAt(qIdx);
    if (!q) return;
    updateExamBpmUI();
    const meta = getExamTypeMeta(q.type);
    const qName = meta ? meta.name : '';
    const qTotal = getExamItemScore(q);
    const hint = getQuestionHint(q.type);
    const infoEl = document.getElementById('exam-q-info');
    if (infoEl) {
        infoEl.innerHTML = `<div class="eqi-title">第${qIdx}题 ${qName}（${qTotal}分）</div><div class="eqi-hint">${hint}</div>`;
    }
    renderExamStaffSVG(qIdx);
    renderExamInputArea(qIdx);
}

// ==================== 综合考试五线谱（VexFlow 渲染） ====================
// 单音/音程/和弦用全音符、4/4 拍；节奏/旋律照搬对应训练模块的成熟 VexFlow 渲染。
// 所有题型均支持「点击小节变色选中」后作答/修改。

function renderExamStaffVexflow(qIdx) {
    const el = document.getElementById('exam-staff-area');
    if (!el) return;
    const q = getExamQuestionAt(qIdx);
    const ans = getExamAnswerAt(qIdx);
    if (!q || !ans) return;
    el.innerHTML = '';
    if (typeof Vex === 'undefined' || !Vex.Flow) {
        el.innerHTML = '<div style="color:#999;padding:12px;text-align:center;">五线谱组件未加载</div>';
        return;
    }
    const qType = q.type;
    if (qType === 'single' || qType === 'interval-pitch' || qType === 'interval-quality' || qType === 'chord-pitch' || qType === 'chord-quality') {
        renderExamPitchVexflow(qIdx);
    } else if (qType === 'rhythm') {
        renderExamRhythmVexflow(qIdx);
    } else if (qType === 'melody') {
        renderExamMelodyVexflow(qIdx);
    }
}

function _overlayExamMeasureClicks(container, measureRects, selectedMeasure, selectedBeat, beatsPerMeasure) {
    const svg = container.querySelector('svg');
    if (!svg) return;
    let layer = svg.querySelector('.exam-measure-layer');
    if (!layer) {
        layer = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        layer.setAttribute('class', 'exam-measure-layer');
        svg.appendChild(layer);
    } else {
        layer.innerHTML = '';
    }
    const bpb = Number(beatsPerMeasure) || 0;
    measureRects.forEach((r, m) => {
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', r.x);
        rect.setAttribute('y', r.y);
        rect.setAttribute('width', r.width);
        rect.setAttribute('height', r.height);
        const sel = m === selectedMeasure;
        rect.setAttribute('fill', sel ? 'rgba(255,183,77,0.28)' : 'transparent');
        rect.setAttribute('stroke', sel ? '#FFB74D' : 'transparent');
        rect.setAttribute('stroke-width', sel ? '2' : '0');
        rect.setAttribute('cursor', 'pointer');
        rect.setAttribute('rx', '4');
        rect.addEventListener('click', () => selectExamMeasure(m));
        layer.appendChild(rect);
        // 小节号（每小节都显示）
        const num = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        num.setAttribute('x', r.x + r.width / 2);
        num.setAttribute('y', Math.max(r.y + 14, 8));
        num.setAttribute('text-anchor', 'middle');
        num.setAttribute('font-size', '12');
        num.setAttribute('fill', '#555');
        num.setAttribute('font-weight', '600');
        num.textContent = (m + 1);
        layer.appendChild(num);
    });
    if (bpb <= 0) return;
    // 节奏/旋律：按拍点击定位 + 虚线光标
    measureRects.forEach((r, m) => {
        const noteStart = r.noteStart != null ? r.noteStart : r.x + 45;
        const noteEnd = r.noteEnd != null ? r.noteEnd : r.x + r.width - 10;
        const beatW = (noteEnd - noteStart) / bpb;
        for (let b = 0; b < bpb; b++) {
            const hit = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            hit.setAttribute('class', 'exam-beat-hit');
            hit.setAttribute('x', String(noteStart + b * beatW));
            hit.setAttribute('y', String(r.y));
            hit.setAttribute('width', String(beatW));
            hit.setAttribute('height', String(r.height));
            hit.setAttribute('fill', 'transparent');
            hit.setAttribute('cursor', 'pointer');
            hit.addEventListener('click', () => selectExamBeat(m, b));
            layer.appendChild(hit);
        }
        if (m === selectedMeasure && selectedBeat >= 0) {
            const cb = Math.max(0, Math.min(bpb, selectedBeat));
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            const x = noteStart + cb * beatW;
            line.setAttribute('x1', String(x));
            line.setAttribute('y1', String(r.y + 4));
            line.setAttribute('x2', String(x));
            line.setAttribute('y2', String(r.y + r.height - 4));
            line.setAttribute('stroke', '#ff9800');
            line.setAttribute('stroke-width', '2');
            line.setAttribute('stroke-dasharray', '5,4');
            line.setAttribute('pointer-events', 'none');
            layer.appendChild(line);
        }
    });
}

function _examPitchMeasureKeys(qType, ans, m) {
    if (qType === 'single') {
        const n = ans[m];
        return n ? [pitchToVexKey(n)] : [];
    }
    const arr = ((ans[m] || [])).filter(n => n);
    return arr.map(n => pitchToVexKey(n));
}

function renderExamPitchVexflow(qIdx) {
    const el = document.getElementById('exam-staff-area');
    const q = getExamQuestionAt(qIdx);
    const ans = getExamAnswerAt(qIdx);
    if (!q || !ans || !el) return;
    const VF = Vex.Flow;
    const qType = q.type;
    const measureCount = q.count;
    const timeSig = '4/4';
    const mw = 92;
    const firstExtra = 120;
    const totalWidth = firstExtra + measureCount * mw + 40;
    const height = 130;

    const renderer = new VF.Renderer(el, VF.Renderer.Backends.SVG);
    renderer.resize(totalWidth, height);
    const ctx = renderer.getContext();

    const measureRects = [];
    let x = 10;
    for (let m = 0; m < measureCount; m++) {
        const isFirst = m === 0;
        const stave = new VF.Stave(x, 10, mw + (isFirst ? firstExtra : 0));
        if (isFirst) {
            stave.addClef('treble').addTimeSignature(timeSig);
            stave.setBegBarType(VF.Barline.type.SINGLE);
        } else {
            stave.setBegBarType(VF.Barline.type.NONE);
        }
        stave.setEndBarType(m === measureCount - 1 ? VF.Barline.type.END : VF.Barline.type.SINGLE);
        stave.setContext(ctx).draw();

        const keys = _examPitchMeasureKeys(qType, ans, m);
        if (keys.length) {
            const src = qType === 'single' ? (ans[m] ? [ans[m]] : []) : ((ans[m] || []).filter(n => n));
            const note = new VF.StaveNote({ keys, duration: 'w' });
            src.forEach((p, i) => {
                const acc = pitchAccidentalForKey(p, {});
                if (acc) note.addAccidental(i, new VF.Accidental(acc));
            });
            const voice = new VF.Voice({ num_beats: 4, beat_value: 4 });
            voice.addTickables([note]);
            const noteArea = stave.getNoteEndX() - stave.getNoteStartX();
            new VF.Formatter().joinVoices([voice]).format([voice], noteArea);
            voice.draw(ctx, stave);
        }

        measureRects.push({ x: stave.getX(), y: 0, width: stave.getWidth(), height: 110 });
        x += mw + (isFirst ? firstExtra : 0);
    }

    _overlayExamMeasureClicks(el, measureRects, examState.selectedMeasure);
}

function renderExamRhythmVexflow(qIdx) {
    const el = document.getElementById('exam-staff-area');
    const q = getExamQuestionAt(qIdx);
    const ans = getExamAnswerAt(qIdx);
    if (!q || !ans || !el) return;
    const VF = Vex.Flow;
    const timeSig = ans.timeSig || '2/4';
    const beatsPerMeasure = parseInt(timeSig.split('/')[0]) || 2;
    const measureCount = q.count;

    if (examState.selectedMeasure < 0) {
        examState.selectedMeasure = 0;
        examState.selectedBeat = 0;
    } else if (examState.selectedBeat < 0) {
        examState.selectedBeat = 0;
    }

    const measures = (ans.bars || []).map(bar => {
        const descriptors = [];
        (bar || []).forEach(pattern => {
            if (!pattern) return;
            const rn = RHYTHM_DURATION_MAP[pattern];
            if (rn) rn.forEach(n => descriptors.push({ duration: n.duration, beats: n.beats, dots: n.dots || 0, rest: false }));
        });
        return descriptors;
    });

    const widths = [];
    for (let i = 0; i < measureCount; i++) {
        const beats = beatsPerMeasure;
        const extraFirst = i === 0 ? 120 : 0;
        widths.push(Math.max(90, 40 + extraFirst + beats * 55));
    }
    const totalWidth = widths.reduce((s, w) => s + w, 0) + 40;
    const baseWidth = el.clientWidth > 0 ? el.clientWidth : 700;
    const width = Math.max(baseWidth - 24, totalWidth);
    const height = 120;

    const renderer = new VF.Renderer(el, VF.Renderer.Backends.SVG);
    renderer.resize(width, height);
    const ctx = renderer.getContext();

    const measureRects = [];
    let x = 10;
    for (let i = 0; i < measureCount; i++) {
        const stave = new VF.Stave(x, 10, widths[i]);
        if (i === 0) {
            stave.addClef('treble').addTimeSignature(timeSig);
            stave.setBegBarType(VF.Barline.type.SINGLE);
        } else {
            stave.setBegBarType(VF.Barline.type.NONE);
        }
        stave.setEndBarType(i === measureCount - 1 ? VF.Barline.type.END : VF.Barline.type.SINGLE);
        stave.setContext(ctx).draw();

        const measureNotes = measures[i] || [];
        if (measureNotes.length) {
            const usedBeats = measureNotes.reduce((s, d) => s + (d.beats || 0), 0);
            const padded = usedBeats < beatsPerMeasure - 0.001
                ? measureNotes.concat(ghostDescriptorsForBeats(beatsPerMeasure - usedBeats))
                : measureNotes;
            const built = buildVexRhythmNotes(padded);
            if (built.notes.length) {
                const voice = new VF.Voice({ num_beats: built.totalBeats, beat_value: 4 });
                voice.addTickables(built.notes);
                const noteArea = stave.getNoteEndX() - stave.getNoteStartX();
                new VF.Formatter().joinVoices([voice]).format([voice], noteArea);
                voice.draw(ctx, stave);
                built.beams.forEach(b => b.setContext(ctx).draw());
                built.tuplets.forEach(t => t.setContext(ctx).draw());
            }
        }

        measureRects.push({
            x: stave.getX(), y: 0, width: stave.getWidth(), height: 110,
            noteStart: stave.getNoteStartX(), noteEnd: stave.getNoteEndX()
        });
        x += widths[i];
    }

    _overlayExamMeasureClicks(el, measureRects, examState.selectedMeasure, examState.selectedBeat, beatsPerMeasure);
}

function renderExamMelodyVexflow(qIdx) {
    const el = document.getElementById('exam-staff-area');
    const q = getExamQuestionAt(qIdx);
    const ans = getExamAnswerAt(qIdx);
    if (!q || !ans || !el) return;
    const VF = Vex.Flow;
    const timeSig = ans.timeSig || '4/4';
    const key = ans.key || 'C';
    const beatsPerMeasure = parseInt(timeSig.split('/')[0]) || 4;
    const beatValue = parseInt(timeSig.split('/')[1]) || 4;

    if (examState.selectedMeasure < 0) {
        examState.selectedMeasure = 0;
        examState.selectedBeat = 0;
    } else if (examState.selectedBeat < 0) {
        examState.selectedBeat = 0;
    }

    const measures = (ans.bars || []).map(bar => bar || []);
    const vexKey = keyToVexKeySignature(key);
    const keySigCount = (() => {
        const sharps = { 'G': 1, 'D': 2, 'A': 3, 'E': 4, 'B': 5, 'F#': 6 };
        const flats = { 'F': 1, 'Bb': 2, 'Eb': 3, 'Ab': 4, 'Db': 5, 'Gb': 6 };
        return sharps[vexKey] || flats[vexKey] || 0;
    })();

    const measuresPerLine = 4;
    const baseWidths = measures.map(() => Math.max(80, 30 + beatsPerMeasure * 50));

    const lines = [];
    for (let i = 0; i < measures.length; i += measuresPerLine) {
        const row = [];
        for (let j = i; j < Math.min(i + measuresPerLine, measures.length); j++) row.push(j);
        lines.push(row);
    }

    const lineHeight = 75;
    const lineStartExtra = (lineIdx) => 40 + keySigCount * 10 + (lineIdx === 0 ? 40 : 0);
    const lineWidths = lines.map((line, lineIdx) => {
        let w = 0;
        line.forEach((mi, posInLine) => {
            const extra = posInLine === 0 ? lineStartExtra(lineIdx) : 0;
            w += baseWidths[mi] + extra;
        });
        return w;
    });
    const width = Math.max(...lineWidths) + 20;
    const height = lines.length * lineHeight + 20;

    const renderer = new VF.Renderer(el, VF.Renderer.Backends.SVG);
    renderer.resize(width, height);
    const ctx = renderer.getContext();

    const measureRects = [];
    lines.forEach((lineMeasures, lineIdx) => {
        const lineY = lineIdx * lineHeight;
        let x = 10;
        lineMeasures.forEach((mi, posInLine) => {
            const m = measures[mi];
            const isLineStart = posInLine === 0;
            const extra = isLineStart ? lineStartExtra(lineIdx) : 0;
            const stave = new VF.Stave(x, lineY - 10, baseWidths[mi] + extra);
            if (isLineStart) {
                stave.addClef('treble');
                if (vexKey !== 'C') stave.addKeySignature(vexKey);
                if (lineIdx === 0) stave.addTimeSignature(timeSig);
                stave.setBegBarType(VF.Barline.type.SINGLE);
            } else {
                stave.setBegBarType(VF.Barline.type.NONE);
            }
            const isLast = (lineIdx === lines.length - 1 && posInLine === lineMeasures.length - 1);
            stave.setEndBarType(isLast ? VF.Barline.type.END : VF.Barline.type.SINGLE);
            stave.setContext(ctx).draw();

            if (m.length) {
                const usedBeats = m.reduce((s, n) => s + getNoteBeatsForDuration(n.duration, n.dots || 0), 0);
                const padded = usedBeats < beatsPerMeasure - 0.001
                    ? m.concat(ghostDescriptorsForBeats(beatsPerMeasure - usedBeats))
                    : m;
                const built = buildMelodyVexNotes(padded, key);
                if (built.notes.length) {
                    const voice = new VF.Voice({ num_beats: built.totalBeats, beat_value: beatValue });
                    voice.addTickables(built.notes);
                    const noteArea = stave.getNoteEndX() - stave.getNoteStartX();
                    new VF.Formatter().joinVoices([voice]).format([voice], noteArea);
                    voice.draw(ctx, stave);
                    built.beams.forEach(b => b.setContext(ctx).draw());
                    built.tuplets.forEach(t => t.setContext(ctx).draw());
                }
            }

            measureRects.push({
                x: stave.getX(), y: lineY - 20, width: stave.getWidth(), height: 80,
                noteStart: stave.getNoteStartX(), noteEnd: stave.getNoteEndX()
            });
            x += baseWidths[mi] + extra;
        });
    });

    _overlayExamMeasureClicks(el, measureRects, examState.selectedMeasure, examState.selectedBeat, beatsPerMeasure);
}

// --- SVG五线谱渲染 ---
const STAFF_CFG = { lineSpacing: 10, topY: 40, leftMargin: 20, measureWidth: 72, noteR: 5 };

function _noteToStep(note) {
    const idx = { 'C': 0, 'D': 1, 'E': 2, 'F': 3, 'G': 4, 'A': 5, 'B': 6 };
    const m = note.match(/^([A-G])(#|b)?(\d)$/);
    if (!m) return 0;
    return (parseInt(m[3]) * 7 + idx[m[1]]) - 34;
}

function _stepToY(step) {
    return (STAFF_CFG.topY + 2 * STAFF_CFG.lineSpacing) - step * (STAFF_CFG.lineSpacing / 2);
}

function _ledgerSteps(step) {
    const lines = [];
    if (step < -4) { for (let s = -6; s >= step; s -= 2) lines.push(s); }
    else if (step > 4) { for (let s = 6; s <= step; s += 2) lines.push(s); }
    return lines;
}

function _renderNoteSVG(x, step, opts) {
    const y = _stepToY(step);
    const r = STAFF_CFG.noteR;
    let svg = '';
    for (const ls of _ledgerSteps(step)) {
        const ly = _stepToY(ls);
        svg += `<line x1="${x - 7}" y1="${ly}" x2="${x + 7}" y2="${ly}" stroke="#1a1a2e" stroke-width="1.2"/>`;
    }
    if (opts.accidental) {
        svg += `<text x="${x - 11}" y="${y + 4}" font-size="13" fill="#1a1a2e" font-family="serif" font-weight="bold">${opts.accidental}</text>`;
    }
    if (opts.filled) {
        svg += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.78}" fill="#1a1a2e" transform="rotate(-20 ${x} ${y})"/>`;
    } else {
        svg += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.78}" fill="none" stroke="#1a1a2e" stroke-width="1.5" transform="rotate(-20 ${x} ${y})"/>`;
    }
    if (opts.stem) {
        const stemX = x + r + 0.5;
        const stemDir = opts.stemDown ? 1 : -1;
        const stemTopY = opts.beamY !== null && opts.beamY !== undefined ? opts.beamY : y + stemDir * 20;
        svg += `<line x1="${stemX}" y1="${y}" x2="${stemX}" y2="${stemTopY}" stroke="#1a1a2e" stroke-width="1.2"/>`;

        // Add flags for eighth/sixteenth notes (skip if beamed - beam drawn separately)
        if (opts.duration && !opts.isBeamed) {
            const dur = opts.duration.replace('.', '');
            let flagCount = 0;
            if (dur === '8') flagCount = 1;
            else if (dur === '16') flagCount = 2;

            if (flagCount > 0) {
                const flagStartX = stemX;
                const flagStartY = stemTopY;
                const flagEndY = stemTopY + (flagCount - 1) * 4 + 8;

                // Draw flags as curved path
                if (stemDir === -1) {
                    // Stem up - flags on left
                    svg += `<path d="M ${flagStartX} ${flagStartY} Q ${flagStartX - 8} ${flagStartY + 4} ${flagStartX - 3} ${flagEndY}" fill="#1a1a2e" stroke="none"/>`;
                    if (flagCount === 2) {
                        svg += `<path d="M ${flagStartX} ${flagStartY + 4} Q ${flagStartX - 10} ${flagStartY + 10} ${flagStartX - 3} ${flagEndY + 4}" fill="#1a1a2e" stroke="none"/>`;
                    }
                } else {
                    // Stem down - flags on right
                    svg += `<path d="M ${flagStartX} ${flagStartY} Q ${flagStartX + 8} ${flagStartY + 4} ${flagStartX + 3} ${flagEndY}" fill="#1a1a2e" stroke="none"/>`;
                    if (flagCount === 2) {
                        svg += `<path d="M ${flagStartX} ${flagStartY + 4} Q ${flagStartX + 10} ${flagStartY + 10} ${flagStartX + 3} ${flagEndY + 4}" fill="#1a1a2e" stroke="none"/>`;
                    }
                }
            }
        }
    }
    // Add dots for dotted notes
    if (opts.dots && opts.dots > 0) {
        const dotX = x + r + 6;
        const dotY = y - 3;
        for (let i = 0; i < opts.dots; i++) {
            svg += `<circle cx="${dotX + i * 6}" cy="${dotY}" r="2.5" fill="#1a1a2e"/>`;
        }
    }
    return svg;
}

function _renderStaffLines(x, width) {
    let svg = '';
    for (let i = 0; i < 5; i++) {
        const y = STAFF_CFG.topY + i * STAFF_CFG.lineSpacing;
        svg += `<line x1="${x}" y1="${y}" x2="${x + width}" y2="${y}" stroke="#333" stroke-width="1"/>`;
    }
    return svg;
}

function _renderTrebleClef(x) {
    const staffTop = STAFF_CFG.topY;
    const thirdLineY = staffTop + 2 * STAFF_CFG.lineSpacing;
    const clefFontSize = 96;
    return `<text x="${x}" y="${thirdLineY + STAFF_CFG.lineSpacing * 2.8}" font-size="${clefFontSize}" fill="#1a1a2e" font-family="serif">𝄞</text>`;
}

function _renderTimeSig(x, timeSig) {
    const staffTop = STAFF_CFG.topY;
    const thirdLineY = staffTop + 2 * STAFF_CFG.lineSpacing;
    const fontSize = STAFF_CFG.lineSpacing * 1.6;
    const parts = timeSig.split('/');
    const gap = 1;
    return `<text x="${x}" y="${thirdLineY - fontSize / 2 - gap / 2}" font-size="${fontSize}" fill="#1a1a2e" font-family="serif" font-weight="bold" text-anchor="middle">${parts[0]}</text>
            <text x="${x}" y="${thirdLineY + fontSize / 2 + gap / 2}" font-size="${fontSize}" fill="#1a1a2e" font-family="serif" font-weight="bold" text-anchor="middle">${parts[1]}</text>`;
}

function _renderKeySignature(x, key) {
    if (key === 'C' || key === 'a') return '';
    const y = STAFF_CFG.topY + 2 * STAFF_CFG.lineSpacing;
    const sharps = { 'G': 1, 'D': 2, 'e': 1 };
    const flats = { 'F': 1, 'd': 1 };
    let svg = '';
    const stepPositions = { sharp: [2, -1, 3, 0, 2, -1, 3], flat: [-1, 2, -2, 1, -3, 0, -2] };
    let count = 0;
    let symbol = '';
    const fontSize = STAFF_CFG.lineSpacing * 1.4;
    if (sharps[key] !== undefined) { count = sharps[key]; symbol = '♯'; }
    else if (flats[key] !== undefined) { count = flats[key]; symbol = '♭'; }
    for (let i = 0; i < count; i++) {
        const step = symbol === '♯' ? stepPositions.sharp[i] : stepPositions.flat[i];
        const sy = _stepToY(step);
        svg += `<text x="${x + i * (fontSize * 0.45)}" y="${sy + fontSize * 0.35}" font-size="${fontSize}" fill="#1a1a2e" font-family="serif">${symbol}</text>`;
    }
    return { svg, width: count * fontSize * 0.5 };
}

// Calculate beam groups for exam melody (flat notes array)
function _calcExamBeamGroups(notes) {
    const noteBeatInfo = notes.map(note => {
        const dur = note.duration.replace('.', '');
        const isBeamable = dur === '8' || dur === '16' || dur === 'triplet';
        const beatNum = Math.floor((note.startBeat || 0) + 0.001);
        return { isBeamable, beatNum, dur };
    });
    const groups = [];
    let currentGroup = [];
    for (let i = 0; i < noteBeatInfo.length; i++) {
        const info = noteBeatInfo[i];
        if (info.isBeamable) {
            if (currentGroup.length === 0) {
                currentGroup.push(i);
            } else {
                const prev = noteBeatInfo[currentGroup[currentGroup.length - 1]];
                if (info.beatNum === prev.beatNum) {
                    currentGroup.push(i);
                } else {
                    if (currentGroup.length >= 2) groups.push([...currentGroup]);
                    currentGroup = [i];
                }
            }
        } else {
            if (currentGroup.length >= 2) groups.push([...currentGroup]);
            currentGroup = [];
        }
    }
    if (currentGroup.length >= 2) groups.push([...currentGroup]);
    return groups;
}

function renderExamStaffSVG(qIdx) {
    // ==== 五线谱改用 VexFlow 渲染（单音/音程/和弦用全音符4/4拍；节奏/旋律照搬对应测试模式） ====
    renderExamStaffVexflow(qIdx);
    return;
    // ==== 以下旧的自制 SVG 渲染逻辑已废弃，保留备用 ====
    const el = document.getElementById('exam-staff-area');
    if (!el) return;
    const q = getExamQuestionAt(qIdx);
    const ans = getExamAnswerAt(qIdx);
    if (!q || !ans) return;
    const qType = q.type;
    const mw = STAFF_CFG.measureWidth;
    const lineSpace = STAFF_CFG.lineSpacing;
    const staffTop = STAFF_CFG.topY;
    const staffHeight = 4 * lineSpace;
    const staffBottom = staffTop + staffHeight;
    let measureCount, isRhythm = false, timeSig = '4/4';
    let keySig = null;
    let pitchNotes = [];
    let rhythmData = null;
    let isPitchQ = false, isMelodyQ = false;

    if (qType === 'single') {
        isPitchQ = true;
        measureCount = q.count;
        pitchNotes = ans.map(n => n ? { notes: [_noteToStep(n)], accidental: n.includes('#') ? '♯' : (n.includes('b') ? '♭' : null), filled: false, stem: false } : null);
    } else if (qType === 'interval-pitch' || qType === 'interval-quality') {
        isPitchQ = true;
        measureCount = q.count;
        pitchNotes = ans.map(arr => arr.length ? { notes: arr.map(n => _noteToStep(n)), accidentals: arr.map(n => n.includes('#') ? '♯' : (n.includes('b') ? '♭' : null)), filled: false, stem: false } : null);
    } else if (qType === 'chord-pitch' || qType === 'chord-quality') {
        isPitchQ = true;
        measureCount = q.count;
        pitchNotes = ans.map(arr => arr.length ? { notes: arr.map(n => _noteToStep(n)), accidentals: arr.map(n => n.includes('#') ? '♯' : (n.includes('b') ? '♭' : null)), filled: false, stem: false } : null);
    } else if (qType === 'rhythm') {
        isRhythm = true;
        measureCount = q.count;
        timeSig = ans.timeSig;
        rhythmData = { bpb: parseInt(timeSig.split('/')[0]), bars: ans.bars };
    } else if (qType === 'melody') {
        isRhythm = true;
        isMelodyQ = true;
        measureCount = q.count;
        timeSig = ans.timeSig;
        keySig = ans.key;
        rhythmData = { bpb: parseInt(timeSig.split('/')[0]), bars: ans.bars };
    } else {
        measureCount = q.count || 1;
    }

    // Layout: clef + time signature + key sig all inside staff area
    const clefX = 8;
    const clefWidth = lineSpace * 7;
    const tsWidth = lineSpace * 2;
    const ksWidth = (keySig && keySig !== 'C' && keySig !== 'a') ? lineSpace * 2 : 0;
    const preWidth = clefWidth + tsWidth + ksWidth + 8;
    const staffStartX = preWidth;
    const staffWidth = measureCount * mw;
    const totalWidth = staffStartX + staffWidth + 12;

    // Total height: top padding + staff + bottom padding for ledger lines
    const topPad = staffTop;
    let bottomPad;
    if (qIdx === 6) {
        bottomPad = 60;
    } else if (isRhythm) {
        bottomPad = 20;
    } else {
        bottomPad = 45;
    }
    const totalHeight = topPad + staffHeight + bottomPad;

    let svg = `<svg width="${totalWidth}" height="${totalHeight}" viewBox="0 0 ${totalWidth} ${totalHeight}" xmlns="http://www.w3.org/2000/svg">`;

    // Staff lines - start from clef position so clef/timeSig are inside staff
    svg += _renderStaffLines(clefX - 2, staffWidth + preWidth + 6);

    // Treble clef - positioned on the staff
    svg += _renderTrebleClef(clefX);

    // Time signature - positioned on the staff after clef
    svg += _renderTimeSig(clefX + clefWidth + 2, timeSig);

    // Key signature - positioned on the staff after time sig
    if (keySig && keySig !== 'C' && keySig !== 'a') {
        const ksInfo = _renderKeySignature(clefX + clefWidth + tsWidth + 4, keySig);
        svg += ksInfo.svg;
    }

    // Measures
    const totalH = totalHeight;
    for (let m = 0; m < measureCount; m++) {
        const mx = staffStartX + m * mw;
        const isSel = (examState.selectedMeasure === m);
        const measureBg = isSel ? 'rgba(255,183,77,0.22)' : (m % 2 === 0 ? 'rgba(200,200,200,0.06)' : 'transparent');
        svg += `<g class="measure-group${isSel ? ' selected' : ''}" onclick="selectExamMeasure(${m})">`;
        svg += `<rect x="${mx}" y="0" width="${mw}" height="${totalH}" fill="${measureBg}" stroke="none"/>`;

        // Bar line
        svg += `<line x1="${mx}" y1="${staffTop}" x2="${mx}" y2="${staffBottom}" stroke="#333" stroke-width="${m === 0 ? 1.5 : 1}"/>`;

        // Measure number
        svg += `<text x="${mx + mw / 2}" y="${staffTop - 5}" class="measure-num">${m + 1}</text>`;

        if (isMelodyQ) {
            // Melody: flat notes array with beam support
            const bpb = rhythmData.bpb;
            const notes = rhythmData.bars[m] || [];
            const beatW = mw / bpb;

            // Beat selection highlight
            if (isSel && examState.selectedBeat >= 0) {
                const selX = mx + examState.selectedBeat * beatW;
                svg += `<rect class="beat-bg" x="${selX}" y="0" width="${beatW}" height="${totalH}" fill="rgba(255,217,102,0.3)" stroke="none"/>`;
            }

            // Calculate beam groups
            const beamGroups = _calcExamBeamGroups(notes);
            const beamedSet = new Set();
            beamGroups.forEach(g => g.forEach(idx => beamedSet.add(idx)));

            // Calculate beam Y for each beamed note (uniform stem height)
            const beamYMap = {};
            beamGroups.forEach(group => {
                const stemTops = group.map(idx => {
                    const note = notes[idx];
                    const nb = getNoteBeatsForDuration(note.duration, note.dots || 0);
                    const nx = mx + (note.startBeat + nb / 2) * beatW;
                    const step = _noteToStep(note.pitch);
                    return { idx, x: nx, y: _stepToY(step) };
                });
                // Find extreme (highest note = smallest Y, stem up)
                const extremeIdx = stemTops.reduce((best, p, i) => p.y < stemTops[best].y ? i : best, 0);
                const isSlanted = extremeIdx === 0 || extremeIdx === stemTops.length - 1;
                const beamBaseOffset = -20;
                if (!isSlanted) {
                    const flatY = stemTops[extremeIdx].y + beamBaseOffset;
                    group.forEach((idx, i) => { beamYMap[idx] = flatY; });
                } else {
                    const startP = stemTops[extremeIdx];
                    const endP = stemTops[extremeIdx === 0 ? stemTops.length - 1 : 0];
                    group.forEach((idx, i) => {
                        const t = (stemTops[i].x - startP.x) / (endP.x - startP.x || 1);
                        beamYMap[idx] = startP.y + beamBaseOffset + (endP.y - startP.y) * t;
                    });
                }
            });

            // Render notes
            notes.forEach((note, idx) => {
                const nb = getNoteBeatsForDuration(note.duration, note.dots || 0);
                const nx = mx + (note.startBeat + nb / 2) * beatW;
                const step = _noteToStep(note.pitch);
                const accidental = note.pitch.includes('#') ? '♯' : (note.pitch.includes('b') ? '♭' : null);
                const baseDur = note.duration.replace('.', '');
                const isFilled = baseDur !== 'h' && baseDur !== 'w';
                const isBeamed = beamedSet.has(idx);
                const beamY = beamYMap[idx];
                svg += _renderNoteSVG(nx, step, { filled: isFilled, stem: true, accidental, dots: note.dots || 0, duration: note.duration, isBeamed, beamY });
            });

            // Render beams
            beamGroups.forEach(group => {
                if (group.length < 2) return;
                const stemTops = group.map(idx => {
                    const note = notes[idx];
                    const nb = getNoteBeatsForDuration(note.duration, note.dots || 0);
                    const nx = mx + (note.startBeat + nb / 2) * beatW;
                    const r = STAFF_CFG.noteR;
                    return { x: nx + r + 0.5, y: beamYMap[idx], level: note.duration.replace('.', '') === '16' ? 2 : 1 };
                });
                // Main beam
                svg += `<line x1="${stemTops[0].x}" y1="${stemTops[0].y}" x2="${stemTops[stemTops.length - 1].x}" y2="${stemTops[stemTops.length - 1].y}" stroke="#1a1a2e" stroke-width="3"/>`;
                // Second beam for 16th sub-groups
                let subStart = -1;
                for (let i = 0; i <= stemTops.length; i++) {
                    if (i < stemTops.length && stemTops[i].level >= 2) {
                        if (subStart === -1) subStart = i;
                    } else {
                        if (subStart !== -1) {
                            const sf = stemTops[subStart], sl = stemTops[i - 1];
                            svg += `<line x1="${sf.x}" y1="${sf.y + 5}" x2="${sl.x}" y2="${sl.y + 5}" stroke="#1a1a2e" stroke-width="3"/>`;
                            subStart = -1;
                        }
                    }
                }
                // Triplet "3" mark
                const hasTriplet = group.some(idx => notes[idx].duration.replace('.', '') === 'triplet');
                if (hasTriplet) {
                    const midIdx = group[Math.floor(group.length / 2)];
                    const mn = notes[midIdx];
                    const mb = getNoteBeatsForDuration(mn.duration, mn.dots || 0);
                    const midX = mx + (mn.startBeat + mb / 2) * beatW;
                    svg += `<text x="${midX}" y="${beamYMap[midIdx] - 6}" font-size="9" fill="#1a1a2e" text-anchor="middle" font-family="serif" font-weight="bold">3</text>`;
                }
            });
        } else if (isRhythm) {
            const bpb = rhythmData.bpb;
            const bar = rhythmData.bars[m] || [];
            const beatW = mw / bpb;
            for (let beat = 0; beat < bpb; beat++) {
                const bx = mx + beat * beatW;
                const beatSel = isSel && examState.selectedBeat === beat;
                const item = bar[beat];
                if (beatSel) {
                    svg += `<rect class="beat-bg" x="${bx + 2}" y="0" width="${beatW - 4}" height="${totalH}" fill="rgba(255,217,102,0.4)" stroke="none"/>`;
                }
                if (item) {
                    if (typeof item === 'object' && item.pitch) {
                        // Melody note object: {pitch, rhythm, duration, dots}
                        const nx = bx + beatW / 2;
                        const step = _noteToStep(item.pitch);
                        const accidental = item.pitch.includes('#') ? '♯' : (item.pitch.includes('b') ? '♭' : null);
                        const duration = item.duration || 'q';
                        // Get base duration (remove dot suffix) for filled check
                        const baseDur = duration.replace('.', '');
                        const isFilled = baseDur !== 'h' && baseDur !== 'w';
                        svg += `<text x="${bx + beatW / 2}" y="${staffTop - 7}" font-size="7" fill="#444" text-anchor="middle" font-family="sans-serif">${item.rhythm}</text>`;
                        const durInfo = RHYTHM_DURATION_MAP[item.rhythm];
                        const itemDots = item.dots || (durInfo && durInfo[0] && durInfo[0].dots) || 0;
                        if (durInfo && durInfo.length > 1) {
                            const noteSpacing = Math.min(8, (beatW - 8) / durInfo.length);
                            const startX = nx - (durInfo.length - 1) * noteSpacing / 2;
                            durInfo.forEach((dn, di) => {
                                const dnBaseDur = dn.duration.replace('.', '');
                                const isF = dnBaseDur !== 'h' && dnBaseDur !== 'w';
                                const dots = dn.dots || 0;
                                svg += _renderNoteSVG(startX + di * noteSpacing, step, { filled: isF, stem: true, accidental: di === 0 ? accidental : null, dots, duration: dn.duration });
                            });
                        } else {
                            svg += _renderNoteSVG(nx, step, { filled: isFilled, stem: true, accidental, dots: itemDots, duration });
                        }
                    } else {
                        // Rhythm pattern string (backward compatible)
                        const pattern = item;
                        svg += `<text x="${bx + beatW / 2}" y="${staffTop - 7}" font-size="8" fill="#444" text-anchor="middle" font-family="sans-serif">${pattern}</text>`;
                        const nx = bx + beatW / 2;
                        const a4step = _noteToStep('A4');
                        const durInfo = RHYTHM_DURATION_MAP[pattern];
                        if (durInfo && durInfo.length > 0) {
                            const noteSpacing = Math.min(10, (beatW - 8) / Math.max(durInfo.length, 1));
                            const startX = nx - (durInfo.length - 1) * noteSpacing / 2;
                            durInfo.forEach((dn, di) => {
                                const isFilled = dn.duration !== 'h' && dn.duration !== 'w';
                                svg += _renderNoteSVG(startX + di * noteSpacing, a4step, { filled: isFilled, stem: true, accidental: null, duration: dn.duration });
                            });
                        } else {
                            const isLong = pattern === '二分';
                            svg += _renderNoteSVG(nx, a4step, { filled: !isLong, stem: true, accidental: null, duration: 'q' });
                        }
                    }
                } else {
                    svg += `<text x="${bx + beatW / 2}" y="${staffBottom + 12}" font-size="9" fill="#ccc" text-anchor="middle" font-family="sans-serif">·</text>`;
                }
            }
        } else if (isPitchQ) {
            const pn = pitchNotes[m];
            if (pn) {
                if (qType === 'single') {
                    svg += _renderNoteSVG(mx + mw / 2, pn.notes[0], { filled: false, stem: false, accidental: pn.accidental });
                } else if (qType === 'interval-pitch' || qType === 'interval-quality') {
                    const nx = mx + mw / 2;
                    pn.notes.forEach((step, i) => {
                        svg += _renderNoteSVG(nx, step, { filled: false, stem: false, accidental: pn.accidentals[i] });
                    });
                } else if (qType === 'chord-pitch' || qType === 'chord-quality') {
                    pn.notes.forEach((step, i) => {
                        svg += _renderNoteSVG(mx + mw / 2, step, { filled: false, stem: false, accidental: pn.accidentals[i] });
                    });
                }
            }
        }

        svg += `</g>`;
    }

    // Final bar line
    const endX = staffStartX + measureCount * mw;
    svg += `<line x1="${endX}" y1="${staffTop}" x2="${endX}" y2="${staffBottom}" stroke="#333" stroke-width="1.5"/>`;
    svg += `<line x1="${endX + 3}" y1="${staffTop}" x2="${endX + 3}" y2="${staffBottom}" stroke="#333" stroke-width="3"/>`;

    svg += `</svg>`;
    el.innerHTML = svg;
}

// 通用钢琴键盘渲染：复用其他版块（单音/音程/和弦/旋律）的琴键外观与结构
function renderSharedPiano(container, options) {
    if (!container) return;
    const opts = options || {};
    const onNotePress = opts.onNotePress || (() => {});
    const selectedNotes = opts.selectedNotes || new Set();
    const pianoId = opts.pianoId || 'exam-piano';
    container.innerHTML = '';

    // 横向滚动容器（琴键可左右滑动）
    const scrollWrap = document.createElement('div');
    scrollWrap.className = 'piano-scroll-wrap';

    const piano = document.createElement('div');
    piano.className = 'piano';
    piano.id = pianoId;

    const whiteNotes = allNotes.filter(n => n.type === 'white');
    whiteNotes.forEach((note, index) => {
        const key = document.createElement('div');
        key.className = 'white-key' + (selectedNotes.has(note.note) ? ' active' : '');
        key.innerHTML = `<span class="note-name">${note.display}</span>`;
        key.dataset.note = note.note;
        key.dataset.index = index;
        const octaveLabel = document.createElement('div');
        octaveLabel.className = `octave-label ${note.group}`;
        if (note.group === 'group1') octaveLabel.textContent = '小字组';
        else if (note.group === 'group2') octaveLabel.textContent = '小字一组';
        else if (note.group === 'group3') octaveLabel.textContent = '小字二组';
        else if (note.group === 'group4') octaveLabel.textContent = '小字三组';
        key.appendChild(octaveLabel);
        key.addEventListener('click', () => onNotePress(note.note));
        piano.appendChild(key);
    });

    const blackNotes = allNotes.filter(n => n.type === 'black');
    blackNotes.forEach(note => {
        const key = document.createElement('div');
        key.className = 'black-key' + (selectedNotes.has(note.note) ? ' active' : '');
        // 与其他模块的琴键保持一致：黑键音名也放在 .note-name 里（字号/颜色由同一套 CSS 控制）
        key.innerHTML = `<span class="note-name">${note.display}</span>`;
        key.dataset.note = note.note;
        key.addEventListener('click', () => onNotePress(note.note));
        piano.appendChild(key);
    });

    scrollWrap.appendChild(piano);
    container.appendChild(scrollWrap);
    positionBlackKeys(pianoId);

    // 初始滚动到 F4 居中
    requestAnimationFrame(() => {
        const f4 = piano.querySelector('[data-note="F4"]');
        if (f4 && scrollWrap.scrollWidth > scrollWrap.clientWidth) {
            scrollWrap.scrollLeft = Math.max(0, f4.offsetLeft - scrollWrap.clientWidth / 2 + f4.offsetWidth / 2);
        }
    });
}

// --- 输入区渲染 ---
function renderExamInputArea(qIdx) {
    const el = document.getElementById('exam-input-area');
    if (!el) return;
    const q = getExamQuestionAt(qIdx);
    if (!q) return;
    const t = q.type;
    if (t === 'single' || t === 'interval-pitch' || t === 'interval-quality' || t === 'chord-pitch' || t === 'chord-quality') {
        renderExamPiano(qIdx);
    } else if (t === 'melody') {
        renderExamMelodyInput(qIdx);
    } else if (t === 'rhythm') {
        renderExamRhythmInput(qIdx);
    }
}

function renderExamPiano(qIdx) {
    const el = document.getElementById('exam-input-area');
    if (!el) return;
    const q = getExamQuestionAt(qIdx);
    const ans = getExamAnswerAt(qIdx);
    if (!q || !ans) return;

    let selectedNotes = new Set();
    if (examState.selectedMeasure >= 0) {
        const m = examState.selectedMeasure;
        if (q.type === 'single') {
            const n = ans[m];
            if (n) selectedNotes.add(n);
        } else {
            (ans[m] || []).forEach(n => { if (n) selectedNotes.add(n); });
        }
    }

    // 复用其他版块的通用琴键（不再新建 exam 专用琴键）
    renderSharedPiano(el, { onNotePress: (n) => handleExamPianoInput(n), selectedNotes, pianoId: 'exam-piano' });
}

function renderExamRhythmInput(qIdx) {
    const el = document.getElementById('exam-input-area');
    if (!el) return;
    const ans = getExamAnswerAt(qIdx);
    if (!ans) return;
    let timeSig = ans.timeSig;
    let bars = ans.bars;

    let html = '<div class="exam-selector-bar">';
    // Time signature selector
    const tsOptions = ['2/4', '3/4', '4/4'];
    html += '<div class="exam-selector-group"><span class="esg-label">拍号：</span>';
    tsOptions.forEach(ts => {
        const active = ts === timeSig ? ' active' : '';
        html += `<button class="exam-selector-btn${active}" onclick="setExamTimeSig(${qIdx}, '${ts}')">${ts}</button>`;
    });
    html += '</div></div>';

    // Rhythm tabs
    const activeTab = examState.rhythmTab || '1beat';
    html += '<div class="exam-rhythm-section">';
    html += '<div class="rhythm-tabs">';
    html += `<button class="rhythm-tab${activeTab === '1beat' ? ' active' : ''}" onclick="setExamRhythmTab('1beat')">1拍节奏型</button>`;
    html += `<button class="rhythm-tab${activeTab === '2beat' ? ' active' : ''}" onclick="setExamRhythmTab('2beat')">2拍节奏型</button>`;
    html += '</div>';

    html += '<div class="exam-rhythm-grid">';
    const patterns = activeTab === '1beat' ? EXAM_RHYTHM_1BEAT : EXAM_RHYTHM_2BEAT;
    patterns.forEach(r => {
        html += `<button class="exam-rhythm-btn" onclick="handleExamRhythmInput('${r}')">${r}</button>`;
    });
    html += '</div></div>';

    el.innerHTML = html;
}

function setExamRhythmTab(tab) {
    examState.rhythmTab = tab;
    renderExamInputArea(examState.currentQuestion);
}

const MELODY_DURATION_BUTTONS = [
    { duration: 'w', label: '全音', dots: 0 },
    { duration: 'h', label: '二分', dots: 0 },
    { duration: 'q', label: '四分', dots: 0 },
    { duration: '8', label: '八分', dots: 0 },
    { duration: '16', label: '十六分', dots: 0 },
    { duration: 'h.', label: '附点二分', dots: 1 },
    { duration: 'q.', label: '附点四分', dots: 1 },
    { duration: '8.', label: '附点八分', dots: 1 },
    { duration: 'triplet', label: '三连音', dots: 0 }
];

const MELODY_KEY_SIGNATURES = [
    { value: 'none', name: '无升降' },
    { value: '1sharp', name: '一升' },
    { value: '1flat', name: '一降' },
    { value: '2sharp', name: '二升' },
    { value: '2flat', name: '二降' },
    { value: '3sharp', name: '三升' },
    { value: '3flat', name: '三降' }
];

const MELODY_SCALE_TYPES = [
    { value: 'major', name: '大调' },
    { value: 'minor', name: '小调' },
    { value: 'gong', name: '宫' },
    { value: 'shang', name: '商' },
    { value: 'jue', name: '角' },
    { value: 'zhi', name: '徵' },
    { value: 'yu', name: '羽' }
];

const MELODY_KEY_MAP = {
    'none_major': 'C', 'none_minor': 'a',
    '1sharp_major': 'G', '1sharp_minor': 'e',
    '1flat_major': 'F', '1flat_minor': 'd',
    '2sharp_major': 'D', '2sharp_minor': 'b',
    '2flat_major': 'Bb', '2flat_minor': 'g',
    '3sharp_major': 'A', '3sharp_minor': 'f#',
    '3flat_major': 'Eb', '3flat_minor': 'c'
};

function renderExamMelodyInput(qIdx) {
    const el = document.getElementById('exam-input-area');
    if (!el) return;
    const ans = getExamAnswerAt(qIdx);
    if (!ans || typeof ans !== 'object') return;

    // Initialize melody state
    if (!examState.melodyDuration) examState.melodyDuration = 'q';
    if (!examState.melodyKeySig) examState.melodyKeySig = 'none';
    if (!examState.melodyScaleType) examState.melodyScaleType = 'major';
    if (!examState.melodyCurrentPitch) examState.melodyCurrentPitch = null;

    // Update key based on dropdowns
    const keyMapKey = `${examState.melodyKeySig}_${examState.melodyScaleType}`;
    if (MELODY_KEY_MAP[keyMapKey]) {
        ans.key = MELODY_KEY_MAP[keyMapKey];
    }

    const timeSig = ans.timeSig;
    const bars = ans.bars;

    let html = '<div class="exam-selector-bar">';

    // Key signature dropdown
    html += '<div class="exam-selector-group">';
    html += '<span class="esg-label">调号：</span>';
    html += '<select class="exam-select-select" onchange="setExamMelodyKeySig(this.value)">';
    MELODY_KEY_SIGNATURES.forEach(k => {
        const sel = k.value === examState.melodyKeySig ? ' selected' : '';
        html += `<option value="${k.value}"${sel}>${k.name}</option>`;
    });
    html += '</select>';
    html += '</div>';

    // Scale type dropdown
    html += '<div class="exam-selector-group">';
    html += '<span class="esg-label">调式：</span>';
    html += '<select class="exam-select-select" onchange="setExamMelodyScaleType(this.value)">';
    MELODY_SCALE_TYPES.forEach(s => {
        const sel = s.value === examState.melodyScaleType ? ' selected' : '';
        html += `<option value="${s.value}"${sel}>${s.name}</option>`;
    });
    html += '</select>';
    html += '</div>';

    // Time signature selector
    html += '<div class="exam-selector-group"><span class="esg-label">拍号：</span>';
    ['2/4', '3/4'].forEach(ts => {
        const active = ts === timeSig ? ' active' : '';
        html += `<button class="exam-selector-btn${active}" onclick="setExamTimeSig(${qIdx}, '${ts}')">${ts}</button>`;
    });
    html += '</div></div>';

    // Duration buttons - two rows
    html += '<div class="exam-rhythm-section">';
    html += '<div class="ers-subtitle">选择时值后点击钢琴键盘输入</div>';
    const row1 = MELODY_DURATION_BUTTONS.slice(0, 5);
    const row2 = MELODY_DURATION_BUTTONS.slice(5);
    html += '<div class="melody-duration-row">';
    row1.forEach(b => {
        const active = examState.melodyDuration === b.duration ? ' active' : '';
        html += `<button class="melody-duration-btn${active}" onclick="setExamMelodyDuration('${b.duration}', ${b.dots})">${b.label}</button>`;
    });
    html += '</div>';
    html += '<div class="melody-duration-row">';
    row2.forEach(b => {
        const active = examState.melodyDuration === b.duration ? ' active' : '';
        html += `<button class="melody-duration-btn${active}" onclick="setExamMelodyDuration('${b.duration}', ${b.dots})">${b.label}</button>`;
    });
    html += '</div></div>';

    // 快速记写条：音名 + 升降号 + 八度 + 2/4/8/16 时值（浮于钢琴上方）
    html += '<div class="qe-bar" id="exam-quick-entry">'
        + '<div class="qe-row"><span class="qe-label">音名</span>'
        + ['C', 'D', 'E', 'F', 'G', 'A', 'B'].map(l =>
            `<button class="qe-btn qe-note" onclick="examQuickNote('${l}')">${l}</button>`).join('')
        + '<button class="qe-btn qe-acc" data-qe-acc="1" onclick="examQuickAcc(1)" title="升号（下一次输入生效）">♯</button>'
        + '<button class="qe-btn qe-acc" data-qe-acc="-1" onclick="examQuickAcc(-1)" title="降号（下一次输入生效）">♭</button>'
        + '<button class="qe-btn qe-oct" onclick="examQuickOctave(-1)" title="降八度">◀</button>'
        + '<span class="qe-oct-display" id="exam-qe-octave">4</span>'
        + '<button class="qe-btn qe-oct" onclick="examQuickOctave(1)" title="升八度">▶</button>'
        + '</div>'
        + '<div class="qe-row"><span class="qe-label">时值</span>'
        + '<button class="qe-btn qe-dur" data-qe-dur="2" onclick="examQuickDur(2)" title="二分音符">2</button>'
        + '<button class="qe-btn qe-dur" data-qe-dur="1" onclick="examQuickDur(1)" title="四分音符">4</button>'
        + '<button class="qe-btn qe-dur" data-qe-dur="0.5" onclick="examQuickDur(0.5)" title="八分音符">8</button>'
        + '<button class="qe-btn qe-dur" data-qe-dur="0.25" onclick="examQuickDur(0.25)" title="十六分音符">16</button>'
        + '<button class="qe-btn qe-dot" onclick="examQuickDot()" title="附点（与 2/4/8/16 组合，如 4 + · = 附点四分）">·</button>'
        + '<button class="qe-btn qe-triplet" onclick="examQuickTriplet()" title="三连音（每音 1/3 拍，连点三次为一组）">三连</button>'
        + '<button class="qe-btn qe-undo" onclick="examQuickUndo()" title="删除末音">⌫</button>'
        + '</div>'
        + '<div class="qe-hint">点音名直接加音；键盘 A S D F G H J · 1-4 时值 · . 附点 · T 三连 · #/B 升降 · ←→ 八度 · Backspace 删除</div>'
        + '</div>';

    // Piano keyboard（复用其他版块的通用琴键）
    html += '<div id="exam-piano-container"></div>';

    el.innerHTML = html;

    const pianoContainer = document.getElementById('exam-piano-container');
    if (pianoContainer) {
        const selectedNotes = new Set();
        if (examState.melodyCurrentPitch) selectedNotes.add(examState.melodyCurrentPitch);
        renderSharedPiano(pianoContainer, { onNotePress: (n) => handleExamMelodyPiano(n), selectedNotes, pianoId: 'exam-melody-piano' });
    }
    updateExamQuickBar();
}

/* ---------------- 综合考试旋律：快速记写条 ---------------- */
function examQuickBaseBeats() {
    return getNoteBeatsForDuration((examState.melodyDuration || 'q').replace('.', ''), 0);
}

function examQuickBeats() {
    return getNoteBeatsForDuration(examState.melodyDuration || 'q', examState.melodyDots || 0);
}

function updateExamQuickBar() {
    const octEl = document.getElementById('exam-qe-octave');
    if (octEl) octEl.textContent = String(examState.melodyQuickOctave || 4);
    document.querySelectorAll('#exam-quick-entry .qe-acc').forEach(b => {
        b.classList.toggle('active', Number(b.dataset.qeAcc) === (examState.melodyQuickAcc || 0));
    });
    const baseBeats = examQuickBaseBeats();
    document.querySelectorAll('#exam-quick-entry .qe-dur').forEach(b => {
        b.classList.toggle('active', Math.abs(Number(b.dataset.qeDur) - baseBeats) < 0.001);
    });
    const dotBtn = document.querySelector('#exam-quick-entry .qe-dot');
    if (dotBtn) dotBtn.classList.toggle('active', !!(examState.melodyDots) && examState.melodyDuration !== 'triplet');
    const tripletBtn = document.querySelector('#exam-quick-entry .qe-triplet');
    if (tripletBtn) tripletBtn.classList.toggle('active', examState.melodyDuration === 'triplet');
}

function examQuickNote(letter) {
    const pitch = qePitchName(letter, examState.melodyQuickAcc || 0, examState.melodyQuickOctave || 4);
    examState.melodyCurrentPitch = pitch;
    handleExamMelodyPiano(pitch);
    examState.melodyQuickAcc = 0; // 升降号只作用于下一次输入
    updateExamQuickBar();
}

function examQuickAcc(acc) {
    examState.melodyQuickAcc = (examState.melodyQuickAcc === acc) ? 0 : acc;
    updateExamQuickBar();
}

function examQuickOctave(delta) {
    examState.melodyQuickOctave = qeClampOctave((examState.melodyQuickOctave || 4) + delta);
    updateExamQuickBar();
}

function examQuickDur(beats) {
    const map = { 2: 'h', 1: 'q', 0.5: '8', 0.25: '16' };
    const dots = examState.melodyDuration === 'triplet' ? 0 : (examState.melodyDots || 0);
    setExamMelodyDuration(map[beats] || 'q', dots);
}

function examQuickDot() {
    let base = examState.melodyDuration || 'q';
    if (base === 'triplet') base = 'q';
    const dots = examState.melodyDots ? 0 : 1;
    setExamMelodyDuration(base, dots);
}

function examQuickTriplet() {
    const cur = examState.melodyDuration || 'q';
    if (cur === 'triplet') setExamMelodyDuration('q', 0);
    else setExamMelodyDuration('triplet', 0);
}

function examQuickUndo() {
    const qIdx = examState.currentQuestion;
    const ans = getExamAnswerAt(qIdx);
    if (!ans || !Array.isArray(ans.bars)) return;
    // 从最后一个小节往前找最后一个音（快速记写按顺序录入，撤销即回退最近输入）
    let mi = -1;
    let target = null;
    for (let i = ans.bars.length - 1; i >= 0; i--) {
        if (ans.bars[i] && ans.bars[i].length) {
            mi = i;
            target = ans.bars[i][ans.bars[i].length - 1];
            break;
        }
    }
    if (!target || mi < 0) return;
    ans.bars[mi] = ans.bars[mi].filter(n => n !== target);
    examState.selectedMeasure = mi;
    examState.selectedBeat = target.startBeat || 0;
    renderExamStaffSVG(qIdx);
    renderExamInputArea(qIdx);
}

function setExamMelodyDuration(duration, dots) {
    examState.melodyDuration = duration;
    examState.melodyDots = dots;
    renderExamInputArea(examState.currentQuestion);
}

function setExamMelodyKeySig(value) {
    examState.melodyKeySig = value;
    const qIdx = examState.currentQuestion;
    const ans = getExamAnswerAt(qIdx);
    const keyMapKey = `${value}_${examState.melodyScaleType}`;
    if (MELODY_KEY_MAP[keyMapKey] && ans && typeof ans === 'object') {
        ans.key = MELODY_KEY_MAP[keyMapKey];
    }
    renderExamStaffSVG(qIdx);
    renderExamInputArea(qIdx);
}

function setExamMelodyScaleType(value) {
    examState.melodyScaleType = value;
    const qIdx = examState.currentQuestion;
    const ans = getExamAnswerAt(qIdx);
    const keyMapKey = `${examState.melodyKeySig}_${value}`;
    if (MELODY_KEY_MAP[keyMapKey] && ans && typeof ans === 'object') {
        ans.key = MELODY_KEY_MAP[keyMapKey];
    }
    renderExamStaffSVG(qIdx);
    renderExamInputArea(qIdx);
}

function handleExamMelodyPiano(note) {
    const qIdx = examState.currentQuestion;
    const ans = getExamAnswerAt(qIdx);
    if (!ans || typeof ans !== 'object') return;
    let m = examState.selectedMeasure;
    if (m < 0) {
        examState.selectedMeasure = 0;
        examState.selectedBeat = 0;
        return handleExamMelodyPiano(note);
    }
    m = examState.selectedMeasure;

    examState.melodyCurrentPitch = note;

    const dur = examState.melodyDuration || 'q';
    const dots = examState.melodyDots || 0;
    const beats = getNoteBeatsForDuration(dur, dots);

    const rhythmName = dur === 'w' ? '全音' : dur === 'h' ? '二分' : dur === 'q' ? '四分' : dur === '8' ? '八分' : dur === '16' ? '十六分' : dur === 'h.' ? '附点二分' : dur === 'q.' ? '附点四分' : dur === '8.' ? '附点八分' : dur === 'triplet' ? '三连音' : dur;
    const actualDots = dur.endsWith('.') ? 1 : dots;

    const bars = ans.bars;
    const bpb = parseInt(ans.timeSig.split('/')[0]);
    const bar = bars[m] || [];
    const currentBeat = examState.selectedBeat >= 0 ? examState.selectedBeat : 0;

    // Remove any notes that overlap with the new note's time slot
    const newBar = bar.filter(n => {
        const nBeats = getNoteBeatsForDuration(n.duration, n.dots || 0);
        return (n.startBeat + nBeats <= currentBeat + 0.01 || n.startBeat >= currentBeat + beats - 0.01);
    });

    // Add the new note with startBeat
    newBar.push({ pitch: note, rhythm: rhythmName, duration: dur, dots: actualDots, startBeat: currentBeat });
    newBar.sort((a, b) => a.startBeat - b.startBeat);
    bars[m] = newBar;

    // Advance beat
    let nextBeat = currentBeat + beats;
    if (nextBeat >= bpb - 0.01) {
        examState.selectedMeasure = (m + 1) % bars.length;
        examState.selectedBeat = 0;
    } else {
        examState.selectedBeat = nextBeat;
    }

    // 只高亮不出声（避免漏题）
    renderExamStaffSVG(qIdx);
    renderExamInputArea(qIdx);
}

const DURATION_BEAT_MAP = {
    'w': { beats: 4 },
    'h': { beats: 2 },
    'q': { beats: 1 },
    '8': { beats: 0.5 },
    '16': { beats: 0.25 },
    'h.': { beats: 3 },
    'q.': { beats: 1.5 },
    '8.': { beats: 0.75 },
    'triplet': { beats: 1 / 3 }
};

function setExamMelodyKey(key) {
    const qIdx = examState.currentQuestion;
    const ans = getExamAnswerAt(qIdx);
    if (ans && typeof ans === 'object' && ans.key !== undefined) {
        ans.key = key;
    }
    renderExamInputArea(qIdx);
}

function setExamTimeSig(qIdx, ts) {
    const q = getExamQuestionAt(qIdx);
    const ans = getExamAnswerAt(qIdx);
    if (!q || !ans || typeof ans !== 'object') return;
    ans.timeSig = ts;
    ans.bars = Array.from({ length: q.count }, () => []);
    examState.selectedMeasure = -1;
    examState.selectedBeat = -1;
    renderExamStaffSVG(qIdx);
    renderExamInputArea(qIdx);
}

// --- 选中与输入 ---
function selectExamBeat(m, beat) {
    const qIdx = examState.currentQuestion;
    const q = getExamQuestionAt(qIdx);
    if (!q || (q.type !== 'rhythm' && q.type !== 'melody')) return;
    examState.selectedMeasure = m;
    examState.selectedBeat = Math.max(0, Math.round(Number(beat) || 0));
    renderExamStaffSVG(qIdx);
    renderExamInputArea(qIdx);
}

function selectExamMeasure(m) {
    const qIdx = examState.currentQuestion;
    const q = getExamQuestionAt(qIdx);
    const ans = getExamAnswerAt(qIdx);
    if (!q || !ans) return;
    examState.selectedMeasure = m;
    if (q.type === 'melody') {
        // Melody: calculate next empty beat from flat notes array
        const bar = ans.bars[m] || [];
        const bpb = parseInt(ans.timeSig.split('/')[0]);
        let usedBeats = 0;
        bar.forEach(n => {
            usedBeats += getNoteBeatsForDuration(n.duration, n.dots || 0);
        });
        examState.selectedBeat = usedBeats >= bpb - 0.01 ? 0 : usedBeats;
    } else if (q.type === 'rhythm') {
        // Rhythm: auto-select first empty beat
        const bar = ans.bars[m] || [];
        examState.selectedBeat = bar.length;
        const bpb = parseInt(ans.timeSig.split('/')[0]);
        if (examState.selectedBeat >= bpb) examState.selectedBeat = 0;
    } else {
        examState.selectedBeat = -1;
    }
    renderExamStaffSVG(qIdx);
    renderExamInputArea(qIdx);
}

function handleExamPianoInput(note) {
    const qIdx = examState.currentQuestion;
    const q = getExamQuestionAt(qIdx);
    const ans = getExamAnswerAt(qIdx);
    if (!q || !ans) return;
    let m = examState.selectedMeasure;
    const count = q.count;
    if (m < 0) {
        // Auto-select first empty measure
        for (let i = 0; i < count; i++) {
            let isEmpty = false;
            if (q.type === 'single') isEmpty = !ans[i];
            else isEmpty = (ans[i] || []).length === 0;
            if (isEmpty) { examState.selectedMeasure = i; return handleExamPianoInput(note); }
        }
        examState.selectedMeasure = 0;
        return handleExamPianoInput(note);
    }
    m = examState.selectedMeasure;
    if (q.type === 'single') {
        ans[m] = note;
        // Auto-advance to next measure
        const next = (m + 1) % count;
        examState.selectedMeasure = next;
    } else if (q.type === 'interval-pitch' || q.type === 'interval-quality') {
        if (!Array.isArray(ans[m])) ans[m] = [];
        const arr = ans[m];
        const idx = arr.indexOf(note);
        if (idx !== -1) { arr.splice(idx, 1); }
        else { arr.push(note); if (arr.length > 2) arr.shift(); }
    } else if (q.type === 'chord-pitch' || q.type === 'chord-quality') {
        if (!Array.isArray(ans[m])) ans[m] = [];
        const arr = ans[m];
        const expectedNotes = q.data && q.data[m] && q.data[m].notes ? q.data[m].notes : null;
        const maxNotes = expectedNotes ? Math.min(4, Math.max(3, expectedNotes.length)) : 4;
        const idx = arr.indexOf(note);
        if (idx !== -1) { arr.splice(idx, 1); }
        else { arr.push(note); if (arr.length > maxNotes) arr.shift(); }
    }
    // 只高亮不出声（避免漏题）
    renderExamStaffSVG(qIdx);
    renderExamInputArea(qIdx);
}

function handleExamRhythmInput(pattern) {
    const qIdx = examState.currentQuestion;
    const q = getExamQuestionAt(qIdx);
    const ans = getExamAnswerAt(qIdx);
    if (!q || !ans || typeof ans !== 'object') return;
    let m = examState.selectedMeasure;
    if (m < 0) {
        // Auto-select first measure
        examState.selectedMeasure = 0;
        examState.selectedBeat = 0;
        return handleExamRhythmInput(pattern);
    }
    m = examState.selectedMeasure;
    const bars = ans.bars;
    const bpb = parseInt(ans.timeSig.split('/')[0]);

    const bar = bars[m];
    const isTwoBeat = EXAM_RHYTHM_2BEAT.includes(pattern);
    const beatIdx = examState.selectedBeat >= 0 ? examState.selectedBeat : bar.length;
    const remaining = bpb - beatIdx;
    if (isTwoBeat && remaining < 2) {
        // Not enough space - wrap to next measure, but keep later beats intact
        const next = (m + 1) % bars.length;
        examState.selectedMeasure = next;
        examState.selectedBeat = 0;
        const nextBar = bars[next] || [];
        while (nextBar.length < bpb) nextBar.push('');
        nextBar[0] = pattern;
        if (bpb > 1) nextBar[1] = '';
        bars[next] = nextBar;
        // find next free beat after the inserted two beats
        let nb = 2;
        while (nb < bpb && nextBar[nb]) nb++;
        examState.selectedBeat = nb >= bpb ? 0 : nb;
        if (nb >= bpb) {
            examState.selectedMeasure = (next + 1) % bars.length;
        }
        renderExamStaffSVG(qIdx);
        return;
    }
    // Place the pattern at the current beat
    while (bar.length < beatIdx) bar.push(''); // fill gaps
    if (isTwoBeat) {
        // Remove any existing pattern at beatIdx and beatIdx+1
        if (bar[beatIdx]) bar[beatIdx] = pattern;
        else bar.push(pattern);
        // If there was a pattern at beatIdx+1, remove it
        if (bar.length > beatIdx + 1) bar.splice(beatIdx + 1, 1, '');
        examState.selectedBeat = beatIdx + 2;
    } else {
        if (beatIdx < bar.length) bar[beatIdx] = pattern;
        else bar.push(pattern);
        examState.selectedBeat = beatIdx + 1;
    }
    // Auto-advance to next beat or measure
    if (examState.selectedBeat >= bpb) {
        const next = (m + 1) % bars.length;
        examState.selectedMeasure = next;
        examState.selectedBeat = 0;
    }
    renderExamStaffSVG(qIdx);
}

// --- 提交与评分 ---
function submitExamAnswers() {
    if (!confirm('确定提交答卷吗？提交后将自动评分。')) return;
    // 立即停止播放（中途提交答卷即视为停止考试，无需单独"终止考试"按钮）
    examState.stopRequested = true;
    examState.skipRequested = true;
    examState.jumpToNextQ = false;
    stopExamMetronome();
    clearInterval(examState.elapsedTimer);
    const playingSec = document.getElementById('exam-playing-section');
    if (playingSec) playingSec.style.display = 'none';
    const qs = examState.questions;
    const ans = examState.answers;
    if (!Array.isArray(qs) || !Array.isArray(ans) || qs.length !== ans.length) {
        alert('答卷数据不完整，请重新开始考试后再提交。');
        return;
    }
    const breakdown = [];
    let totalScore = 0;

    qs.forEach((q, qi) => {
        const userAns = ans[qi];
        const meta = getExamTypeMeta(q.type);
        const name = meta ? meta.name : q.type;
        const totalPossible = getExamItemScore(q);
        const scorePerItem = q.score;
        let result = null;

        switch (q.type) {
            case 'single': {
                const results = [];
                let score = 0;
                for (let i = 0; i < q.count; i++) {
                    const user = userAns[i] || '';
                    const correct = q.data[i] || '';
                    const ok = !!(user && correct && areEnharmonic(user, correct));
                    results.push({ user: user || '未填', correct: correct || '—', ok });
                    if (ok) score += scorePerItem;
                }
                result = { name, score, total: totalPossible, results, type: 'single' };
                break;
            }
            case 'interval-pitch': {
                const results = [];
                let score = 0;
                for (let i = 0; i < q.count; i++) {
                    const ua = (userAns[i] || [])[0] || '';
                    const ub = (userAns[i] || [])[1] || '';
                    const item = q.data[i] || {};
                    const ca = item.note1, cb = item.note2;
                    const ok = !!(ua && ub && ca && cb && ((areEnharmonic(ua, ca) && areEnharmonic(ub, cb)) || (areEnharmonic(ua, cb) && areEnharmonic(ub, ca))));
                    results.push({ user: ua && ub ? `${ua} + ${ub}` : '未填', correct: ca && cb ? `${ca} + ${cb}` : '—', ok });
                    if (ok) score += scorePerItem;
                }
                result = { name, score, total: totalPossible, results, type: 'interval' };
                break;
            }
            case 'interval-quality': {
                const results = [];
                let score = 0;
                for (let i = 0; i < q.count; i++) {
                    // Grade quality: compare quality name
                    const ua = (userAns[i] || [])[0] || '';
                    const ub = (userAns[i] || [])[1] || '';
                    const correct = q.data[i] || {};
                    // Compute user's quality from their two notes
                    let userQuality = '';
                    if (ua && ub) {
                        const st = Math.abs(getIntervalSemitones(ua, ub));
                        userQuality = getIntervalName(st);
                    }
                    const correctQuality = correct.quality || '';
                    // Also accept correct pitch order as alternative check
                    const ca = correct.note1, cb = correct.note2;
                    const pitchOk = !!(ua && ub && ca && cb && ((areEnharmonic(ua, ca) && areEnharmonic(ub, cb)) || (areEnharmonic(ua, cb) && areEnharmonic(ub, ca))));
                    const qualityOk = !!(userQuality && correctQuality && userQuality === correctQuality);
                    const ok = pitchOk || qualityOk;
                    results.push({
                        user: ua && ub ? `${ua} + ${ub}（${userQuality || '未识别'}）` : '未填',
                        correct: ca && cb ? `${ca} + ${cb}（${correctQuality || '—'}）` : '—',
                        ok
                    });
                    if (ok) score += scorePerItem;
                }
                result = { name, score, total: totalPossible, results, type: 'interval' };
                break;
            }
            case 'chord-pitch': {
                const results = [];
                let score = 0;
                for (let i = 0; i < q.count; i++) {
                    const userNotes = (userAns[i] || []).filter(n => n);
                    const correctNotes = (q.data[i] && q.data[i].notes) || [];
                    const expMidi = correctNotes.map(noteNameToMidi);
                    const pool = userNotes.map(noteNameToMidi);
                    let hit = 0;
                    expMidi.forEach(m => {
                        const idx = pool.indexOf(m);
                        if (idx >= 0) { hit++; pool.splice(idx, 1); }
                    });
                    const itemFull = scorePerItem;
                    const per = correctNotes.length ? itemFull / correctNotes.length : itemFull;
                    const got = Math.round(hit * per * 100) / 100;
                    score += got;
                    results.push({
                        user: userNotes.length ? userNotes.join(' + ') : '未填',
                        correct: correctNotes.length ? correctNotes.join(' + ') : '—',
                        ok: correctNotes.length > 0 && got >= itemFull - 1e-6,
                        got: got,
                        full: itemFull
                    });
                }
                result = { name, score, total: totalPossible, results, type: 'chord' };
                break;
            }
            case 'chord-quality': {
                const results = [];
                let score = 0;
                for (let i = 0; i < q.count; i++) {
                    const userNotes = (userAns[i] || []).filter(n => n);
                    const correct = q.data[i] || {};
                    const correctNotes = correct.notes || [];
                    const expMidi = correctNotes.map(noteNameToMidi);
                    const pool = userNotes.map(noteNameToMidi);
                    let hit = 0;
                    expMidi.forEach(m => {
                        const idx = pool.indexOf(m);
                        if (idx >= 0) { hit++; pool.splice(idx, 1); }
                    });
                    const itemFull = scorePerItem;
                    const per = correctNotes.length ? itemFull / correctNotes.length : itemFull;
                    const got = Math.round(hit * per * 100) / 100;
                    score += got;
                    results.push({
                        user: userNotes.length ? userNotes.join(' + ') : '未填',
                        correct: correctNotes.length ? correctNotes.join(' + ') + '（' + (correct.typeName || '—') + '）' : '—',
                        ok: correctNotes.length > 0 && got >= itemFull - 1e-6,
                        got: got,
                        full: itemFull
                    });
                }
                result = { name, score, total: totalPossible, results, type: 'chord' };
                break;
            }
            case 'rhythm': {
                // perCountPlus1: (count + 1) * score => scoreTimeSig=score, scorePerBar=score
                const graded = _gradeRhythm(userAns, q.data, scorePerItem, scorePerItem);
                result = { name, score: graded.score, total: totalPossible, ...graded, type: 'rhythm' };
                break;
            }
            case 'melody': {
                // perCountPlus2: (count + 2) * score => scoreKey=score, scoreTimeSig=score, scorePerBar=score
                const graded = _gradeMelody(userAns, q.data, scorePerItem);
                result = { name, score: graded.score, total: totalPossible, ...graded, type: 'melody' };
                break;
            }
            default:
                result = { name, score: 0, total: totalPossible, type: 'single', results: [] };
        }
        breakdown.push(result);
        totalScore += result.score;
    });

    examState.score = totalScore;
    examState.scoreBreakdown = breakdown;
    examState.testEndTime = new Date();
    examState.phase = 'graded';

    document.getElementById('exam-answering-section').style.display = 'none';
    document.getElementById('exam-result-section').style.display = 'block';
    showExamResults(breakdown, totalScore);
    updateExamLeaderboard();
    const examFull = breakdown.reduce((s, b) => s + (Number(b.total) || 0), 0);
    recordAssessmentSafe('exam', {
        module: 'exam',
        title: '综合考试',
        score: totalScore,
        full: examFull,
        correct: 0,
        total: breakdown.length,
        accuracy: examFull > 0 ? Math.round((totalScore / examFull) * 1000) / 10 : 0,
        elapsed: examState.testStartTime ? Math.floor((examState.testEndTime - examState.testStartTime) / 1000) : 0,
        userInfo: chordAppState.userInfo,
        meta: { questionCount: breakdown.length }
    });

    // 综合考试按得分率分层奖励经验（至少5道题，防止刷经验）
    if (breakdown.length >= 5) {
        const examTotalPossible = breakdown.reduce((s, b) => s + b.total, 0);
        awardTestXp(examTotalPossible > 0 ? Math.round(totalScore / examTotalPossible * 100) : 0);
    }
}

function _gradeRhythm(userAns, correct, scoreTimeSig, scorePerBar) {
    const ua = userAns || {};
    const userTS = ua.timeSig || '';
    const tsOk = userTS === correct.timeSignature;
    let score = tsOk ? scoreTimeSig : 0;
    const barResults = [];
    for (let b = 0; b < correct.bars; b++) {
        const correctBar = (correct.measures && correct.measures[b]) || [];
        const userBar = (ua.bars && ua.bars[b]) || [];
        let barOk = tsOk && userBar.length === correctBar.length;
        if (barOk) {
            for (let j = 0; j < correctBar.length; j++) {
                if ((userBar[j] || '') !== correctBar[j]) { barOk = false; break; }
            }
        }
        barResults.push({
            user: userBar.map(v => v || '?').join(' ') || '空',
            correct: correctBar.join(' '),
            ok: barOk
        });
        if (barOk) score += scorePerBar;
    }
    return { score, tsOk, userTS, correctTS: correct.timeSignature, barResults };
}

function _gradeMelody(userAns, correct, scorePerItem) {
    const ua = userAns || {};
    const userKey = ua.key || '';
    const userTS = ua.timeSig || '';
    const keyOk = userKey === correct.key;
    const tsOk = userTS === correct.timeSignature;
    let score = (keyOk ? scorePerItem : 0) + (tsOk ? scorePerItem : 0);
    const barResults = [];
    for (let b = 0; b < correct.bars; b++) {
        const correctBar = (correct.measures && correct.measures[b]) || [];
        const userBar = (ua.bars && ua.bars[b]) || [];

        // Normalize to comparable strings: pitch (enharmonic-aware) + duration|dots
        const normalize = (n) => {
            if (!n || typeof n !== 'object') return '';
            const p = n.pitch || '';
            const d = n.duration || '';
            const dt = n.dots || 0;
            return `${p}|${d}|${dt}`;
        };
        const userNorm = userBar.map(normalize).filter(s => s);
        const correctNorm = correctBar.map(normalize).filter(s => s);

        let barOk = tsOk && userNorm.length === correctNorm.length;
        const perNoteResults = [];
        if (barOk) {
            for (let j = 0; j < correctNorm.length; j++) {
                const [uPitch, uDur, uDots] = userNorm[j].split('|');
                const [cPitch, cDur, cDots] = correctNorm[j].split('|');
                const pOk = areEnharmonic(uPitch, cPitch);
                const dOk = uDur === cDur && uDots === cDots;
                const noteOk = pOk && dOk;
                if (!noteOk) barOk = false;
                perNoteResults.push({ user: userNorm[j], correct: correctNorm[j], ok: noteOk });
            }
        } else {
            // Still build per-note display of what was there
            const maxLen = Math.max(userNorm.length, correctNorm.length);
            for (let j = 0; j < maxLen; j++) {
                const u = userNorm[j] || '—';
                const c = correctNorm[j] || '—';
                perNoteResults.push({ user: u, correct: c, ok: false });
            }
        }

        const userDisplay = userNorm.map(s => {
            const [p, d, dt] = s.split('|');
            return `${p}${d}${parseInt(dt) > 0 ? '.'.repeat(parseInt(dt)) : ''}`;
        }).join(' ') || '空';
        const correctDisplay = correctNorm.map(s => {
            const [p, d, dt] = s.split('|');
            return `${p}${d}${parseInt(dt) > 0 ? '.'.repeat(parseInt(dt)) : ''}`;
        }).join(' ');

        barResults.push({
            user: userDisplay,
            correct: correctDisplay,
            ok: barOk
        });
        if (barOk) score += scorePerItem;
    }
    return { score, keyOk, tsOk, userKey, correctKey: correct.keyName || correct.key, userTS, correctTS: correct.timeSignature, barResults };
}

// 重置综合考试到初始"考试设置"页面（结束页返回时使用）
function resetExamToSetup() {
    examState.phase = 'setup';
    examState.questions = [];
    examState.answers = null;
    examState.score = 0;
    examState.scoreBreakdown = [];
    examState.currentQIndex = 0;
    examState.currentPlayIndex = 0;
    examState.selectedMeasure = -1;
    examState.selectedBeat = -1;
    examState.isPlaying = false;
    clearInterval(examState.elapsedTimer);
    stopExamMetronome();
    examState.bpmByFamily = { pitch: 65, rhythm: 45, melody: 45 };
    const playingSec = document.getElementById('exam-playing-section');
    const answeringSec = document.getElementById('exam-answering-section');
    const resultSec = document.getElementById('exam-result-section');
    const lbSec = document.getElementById('leaderboard-content-exam');
    if (setupSec) setupSec.style.display = 'block';
    if (playingSec) playingSec.style.display = 'none';
    if (answeringSec) answeringSec.style.display = 'none';
    if (resultSec) resultSec.style.display = 'none';
    if (lbSec) lbSec.style.display = 'none';
    showExamTab('setup');
    renderExamConfig();
}

// --- 结果展示 ---
function showExamResults(breakdown, totalScore) {
    const el = document.getElementById('exam-result-content');
    if (!el) return;
    const elapsed = Math.floor((examState.testEndTime - examState.testStartTime) / 1000);
    const totalPossible = breakdown.reduce((s, b) => s + b.total, 0);
    const pct = totalPossible > 0 ? totalScore / totalPossible : 0;
    const grade = pct >= 0.9 ? '优秀' : pct >= 0.75 ? '良好' : pct >= 0.6 ? '及格' : '不及格';
    const ui = chordAppState.userInfo || {};
    const endTime = new Date().toLocaleString('zh-CN');
    const fmtScore = v => String(Math.round((Number(v) || 0) * 100) / 100);
    const resultCell = r => (r.got !== undefined)
        ? (r.ok ? '✓' : (r.got > 0 ? fmtScore(r.got) + '/' + fmtScore(r.full) : '✗'))
        : (r.ok ? '✓' : '✗');
    let html = `
    <div class="test-end-header">
        <h2>🎉 综合考试完成！</h2>
        <p>您已完成综合考试，以下是您的成绩报告</p>
    </div>
    <div class="compact-user-info">
        <p><strong>学校：</strong>${ui.school || '未填写'}</p>
        <p><strong>专业班级：</strong>${ui.majorClass || '未填写'}</p>
        <p><strong>姓名：</strong>${ui.name || '未填写'}</p>
        <p><strong>指导教师：</strong>${ui.teacher || '未填写'}</p>
        <p><strong>测试结束时间：</strong>${endTime}</p>
    </div>
    <div class="exam-result-summary">
        <div class="exam-result-score">${fmtScore(totalScore)}<span class="ers-unit"> / ${fmtScore(totalPossible)} 分</span></div>
        <div class="exam-result-grade">${grade}</div>
        <div class="exam-result-breakdown">`;
    breakdown.forEach(b => {
        const full = Math.abs(b.score - b.total) < 1e-6;
        const cls = full ? 'full' : b.score > 0 ? 'partial' : 'zero';
        html += `<div class="erb-item"><div class="erb-label">${b.name}</div><div class="erb-value" style="color:${full ? '#81c784' : b.score > 0 ? '#FFB74D' : '#ef9a9a'}">${fmtScore(b.score)}/${fmtScore(b.total)}</div></div>`;
    });
    html += `</div></div>`;

    // Per-question comparison
    breakdown.forEach((b, idx) => {
        const fullCard = Math.abs(b.score - b.total) < 1e-6;
        const cls = fullCard ? 'full' : b.score > 0 ? 'partial' : 'zero';
        html += `<div class="exam-comparison-card" id="ec-${idx}">
            <div class="exam-comparison-header" onclick="document.getElementById('ec-${idx}').classList.toggle('expanded')">
                <span class="ec-title">第${idx + 1}题 ${b.name}</span>
                <span class="ec-score ${cls}">${fmtScore(b.score)}/${fmtScore(b.total)}分</span>
            </div><div class="exam-comparison-body">`;

        if (b.type === 'single' || b.type === 'interval' || b.type === 'chord') {
            html += `<table class="compare-table"><tr><th>题号</th><th>你的答案</th><th>正确答案</th><th>结果</th></tr>`;
            b.results.forEach((r, i) => {
                const rowCls = r.ok ? 'correct' : (r.got > 0 ? 'partial' : 'mismatch');
                html += `<tr><td>${i + 1}</td><td class="${rowCls}">${r.user || '未填'}</td><td class="correct">${r.correct}</td><td>${resultCell(r)}</td></tr>`;
            });
            html += `</table>`;
        } else if (b.type === 'rhythm') {
            html += `<p style="margin-bottom:6px"><strong>拍号：</strong>你的答案 <span class="${b.tsOk ? 'correct' : 'mismatch'}">${b.userTS}</span> | 正确答案 <span class="correct">${b.correctTS}</span> ${b.tsOk ? '✓' : '✗'}</p>`;
            html += `<table class="compare-table"><tr><th>小节</th><th>你的答案</th><th>正确答案</th><th>结果</th></tr>`;
            b.barResults.forEach((r, i) => {
                html += `<tr><td>${i + 1}</td><td class="${r.ok ? 'correct' : 'mismatch'}">${r.user}</td><td class="correct">${r.correct}</td><td>${resultCell(r)}</td></tr>`;
            });
            html += `</table>`;
        } else if (b.type === 'melody') {
            html += `<p style="margin-bottom:4px"><strong>调：</strong>你的答案 <span class="${b.keyOk ? 'correct' : 'mismatch'}">${b.userKey}</span> | 正确答案 <span class="correct">${b.correctKey}</span> ${b.keyOk ? '✓' : '✗'}</p>`;
            html += `<p style="margin-bottom:6px"><strong>拍号：</strong>你的答案 <span class="${b.tsOk ? 'correct' : 'mismatch'}">${b.userTS}</span> | 正确答案 <span class="correct">${b.correctTS}</span> ${b.tsOk ? '✓' : '✗'}</p>`;
            html += `<table class="compare-table"><tr><th>小节</th><th>你的答案</th><th>正确答案</th><th>结果</th></tr>`;
            b.barResults.forEach((r, i) => {
                html += `<tr><td>${i + 1}</td><td class="${r.ok ? 'correct' : 'mismatch'}">${r.user}</td><td class="correct">${r.correct}</td><td>${resultCell(r)}</td></tr>`;
            });
            html += `</table>`;
        }
        html += `</div></div>`;
    });

    // Analysis
    const weak = breakdown.filter(b => b.total > 0 && b.score / b.total < 0.6);
    html += `<div class="exam-analysis-section"><h4>📊 简要分析</h4>`;
    html += `<p>总分 ${totalScore}/${totalPossible}，用时 ${Math.floor(elapsed / 60)}分${elapsed % 60}秒。`;
    if (weak.length > 0) {
        html += `以下题型需要加强练习：`;
        weak.forEach(w => html += `<span class="weak-tag">${w.name} (${w.score}/${w.total})</span>`);
    } else {
        html += `各题型表现均衡，继续保持！`;
    }
    html += `</p></div>`;

    // 结束页按钮：截图 / 风云榜单 / 返回首页（参照其他训练板块结束页）
    html += `<div class="end-page-buttons">
        <button id="screenshot-btn-exam" class="btn primary">📷 截图保存成绩</button>
        <button id="leaderboard-goto-btn-exam" class="btn">🏆 查看风云榜单</button>
        <button id="back-home-exam-result" class="btn">返回考试设置</button>
    </div>`;

    el.innerHTML = html;
    el.scrollIntoView({ behavior: 'smooth' });

    // 绑定结束页按钮
    const shotBtn = document.getElementById('screenshot-btn-exam');
    if (shotBtn) shotBtn.onclick = () => captureElementAsImage('#comprehensive-exam-page .exercise-page', '综合考试', () => { });
    const lbBtn = document.getElementById('leaderboard-goto-btn-exam');
    if (lbBtn) lbBtn.onclick = () => showExamTab('leaderboard');
    const backBtn = document.getElementById('back-home-exam-result');
    if (backBtn) backBtn.onclick = () => resetExamToSetup();
}

// --- 风云榜单 ---
function updateExamLeaderboard() {
    const userInfo = chordAppState.userInfo;
    if (!userInfo || !userInfo.name) return;
    const key = 'comprehensiveExamLeaderboard';
    let lb = localStorage.getItem(key);
    lb = lb ? JSON.parse(lb) : [];
    const elapsed = Math.floor((examState.testEndTime - examState.testStartTime) / 1000);
    lb.push({
        name: userInfo.name,
        school: userInfo.school || '未填写',
        majorClass: userInfo.majorClass || '未填写',
        score: examState.score,
        time: elapsed,
        date: new Date().toLocaleString('zh-CN')
    });
    lb.sort((a, b) => b.score - a.score || a.time - b.time);
    lb = lb.slice(0, 10);
    localStorage.setItem(key, JSON.stringify(lb));
    examState.leaderboard = lb;
    console.log('综合考试榜单已更新', lb);
}

function renderExamLeaderboard() {
    const list = document.getElementById('leaderboard-list-exam');
    const info = document.getElementById('exam-leaderboard-info');
    if (!list) return;
    const key = 'comprehensiveExamLeaderboard';
    let lb = localStorage.getItem(key);
    lb = lb ? JSON.parse(lb) : [];
    if (lb.length === 0) {
        list.innerHTML = '<div style="text-align:center;padding:40px;color:rgba(255,255,255,0.5)">暂无榜单数据</div>';
        if (info) info.textContent = '完成综合考试后成绩将自动记入榜单';
        return;
    }
    let html = '';
    lb.forEach((r, i) => {
        const rank = i + 1;
        const rc = rank <= 3 ? `lb-rank-${rank}` : '';
        const m = Math.floor(r.time / 60), s = r.time % 60;
        html += `<div class="leaderboard-row ${rc}"><div class="lb-rank-value">${rank}</div><div class="lb-name-value">${r.name}</div><div class="lb-score-value">${r.score}</div><div class="lb-time-value">${m}:${String(s).padStart(2, '0')}</div></div>`;
    });
    list.innerHTML = html;
    if (info) info.textContent = `共 ${lb.length} 条记录`;
}

// ==================== 确保DOM加载后初始化 ====================
if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', function () { init(); }); } else { init(); }

// 后续：其余模块（音程/单音/节奏/旋律）定义与实现保留在此文件（已提取）


// 王向辉老师：返回个人主页入口（仅任课教师 + 姓名/指导教师均为「王向辉」时显示）
function updateTeacherHomeButton() {
    const btn = document.getElementById('teacher-home-btn');
    if (btn === null || btn === undefined) return;
    const ui = (typeof getSavedUserInfo === 'function' ? getSavedUserInfo() : null) || {};
    const isTeacher = ui.role === 'teacher' || ui.majorClass === '任课教师';
    const show = isTeacher && String(ui.name || '').trim() === '王向辉' && String(ui.teacher || '').trim() === '王向辉';
    btn.style.display = show ? 'inline-flex' : 'none';
    btn.onclick = function () { window.open('https://williamwang1103.github.io/home.html', '_blank'); };
}

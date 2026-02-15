// 周易算卦主应用

// 全局状态
let currentMethod = '';
let throwCount = 0;
let lines = [];  // 存储6个爻，从下到上
let changingLines = [];  // 动爻位置

// 页面切换
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');

    // 特殊页面初始化
    if (pageId === 'hexagram-list') {
        renderHexagramList();
    } else if (pageId === 'history-page') {
        renderHistory();
    }
}

// 开始占卜
function startDivination(method) {
    currentMethod = method;
    throwCount = 0;
    lines = [];
    changingLines = [];

    if (method === 'coin') {
        showPage('coin-page');
        resetCoinPage();
    } else if (method === 'time') {
        performTimeDivination();
    } else if (method === 'random') {
        performRandomDivination();
    }
}

// 重置铜钱占卜页面
function resetCoinPage() {
    throwCount = 0;
    lines = [];
    changingLines = [];
    document.getElementById('throw-count').textContent = '1';
    document.getElementById('throw-btn').disabled = false;
    document.getElementById('question').value = '';

    // 重置铜钱显示
    for (let i = 1; i <= 3; i++) {
        const coin = document.getElementById('coin' + i);
        coin.textContent = '?';
        coin.className = 'coin';
    }

    // 重置爻显示
    const lineRows = document.querySelectorAll('.hexagram-building .line-row');
    lineRows.forEach(row => {
        const placeholder = row.querySelector('.line-placeholder');
        placeholder.textContent = '—';
        placeholder.className = 'line-placeholder';
    });
}

// 抛掷铜钱
function throwCoins() {
    if (throwCount >= 6) return;

    const coins = [];
    const coinElements = [
        document.getElementById('coin1'),
        document.getElementById('coin2'),
        document.getElementById('coin3')
    ];

    // 禁用按钮
    document.getElementById('throw-btn').disabled = true;

    // 动画效果
    coinElements.forEach(coin => {
        coin.classList.add('flipping');
    });

    // 延迟显示结果
    setTimeout(() => {
        let sum = 0;
        coinElements.forEach((coin, index) => {
            // 随机正反面：2=背面(字)阴，3=正面(花)阳
            const value = Math.random() < 0.5 ? 2 : 3;
            coins.push(value);
            sum += value;

            coin.classList.remove('flipping');
            if (value === 3) {
                coin.textContent = '花';
                coin.className = 'coin yang';
            } else {
                coin.textContent = '字';
                coin.className = 'coin yin';
            }
        });

        // 计算爻
        // 6=老阴(变)，7=少阳，8=少阴，9=老阳(变)
        const isYang = sum % 2 === 1;
        const isChanging = sum === 6 || sum === 9;

        // 存储爻（从下往上）
        lines.push({
            isYang: isYang,
            isChanging: isChanging,
            sum: sum
        });

        if (isChanging) {
            changingLines.push(throwCount);
        }

        // 更新显示（从下往上显示，所以要反向索引）
        updateLineDisplay(throwCount, isYang, isChanging);

        throwCount++;
        document.getElementById('throw-count').textContent = Math.min(throwCount + 1, 6);

        // 启用按钮或显示结果
        setTimeout(() => {
            if (throwCount < 6) {
                document.getElementById('throw-btn').disabled = false;
                // 重置铜钱显示
                coinElements.forEach(coin => {
                    coin.textContent = '?';
                    coin.className = 'coin';
                });
            } else {
                document.getElementById('throw-btn').textContent = '查看结果';
                document.getElementById('throw-btn').disabled = false;
                document.getElementById('throw-btn').onclick = showResult;
            }
        }, 500);

    }, 500);
}

// 更新爻显示
function updateLineDisplay(index, isYang, isChanging) {
    const lineRows = document.querySelectorAll('.hexagram-building .line-row');
    // 爻从下往上排列，所以用 5 - index
    const row = lineRows[5 - index];
    const placeholder = row.querySelector('.line-placeholder');

    if (isYang) {
        placeholder.textContent = '━━━━━';
        placeholder.className = 'line-placeholder line-yang';
    } else {
        placeholder.textContent = '━━ ━━';
        placeholder.className = 'line-placeholder line-yin';
    }

    if (isChanging) {
        placeholder.classList.add('line-changing');
        placeholder.textContent += isYang ? '○' : '×';
    }
}

// 时间起卦（梅花易数）
function performTimeDivination() {
    const now = new Date();

    // 计算农历相关数值（简化版，使用公历）
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const hour = Math.floor((now.getHours() + 1) / 2);  // 时辰

    // 上卦：年+月+日 除以8取余
    const upperNum = (year + month + day) % 8 || 8;
    // 下卦：年+月+日+时 除以8取余
    const lowerNum = (year + month + day + hour) % 8 || 8;
    // 动爻：年+月+日+时 除以6取余
    const changingLine = (year + month + day + hour) % 6 || 6;

    // 数字对应八卦（先天八卦序）
    // 1乾 2兑 3离 4震 5巽 6坎 7艮 8坤
    const trigramBinary = {
        1: '111',  // 乾
        2: '110',  // 兑
        3: '101',  // 离
        4: '100',  // 震
        5: '011',  // 巽
        6: '010',  // 坎
        7: '001',  // 艮
        8: '000'   // 坤
    };

    const upperBinary = trigramBinary[upperNum];
    const lowerBinary = trigramBinary[lowerNum];
    const hexagramBinary = lowerBinary + upperBinary;  // 下卦在前

    // 构造爻数据
    lines = [];
    for (let i = 0; i < 6; i++) {
        lines.push({
            isYang: hexagramBinary[i] === '1',
            isChanging: i === (changingLine - 1),
            sum: 0
        });
    }
    changingLines = [changingLine - 1];

    showResult();
}

// 随机起卦
function performRandomDivination() {
    lines = [];
    changingLines = [];

    for (let i = 0; i < 6; i++) {
        // 模拟三钱法的概率分布
        // 老阴(6): 1/8, 少阳(7): 3/8, 少阴(8): 3/8, 老阳(9): 1/8
        const rand = Math.random();
        let sum;
        if (rand < 0.125) {
            sum = 6;  // 老阴
        } else if (rand < 0.5) {
            sum = 7;  // 少阳
        } else if (rand < 0.875) {
            sum = 8;  // 少阴
        } else {
            sum = 9;  // 老阳
        }

        const isYang = sum % 2 === 1;
        const isChanging = sum === 6 || sum === 9;

        lines.push({
            isYang: isYang,
            isChanging: isChanging,
            sum: sum
        });

        if (isChanging) {
            changingLines.push(i);
        }
    }

    showResult();
}

// 显示结果
function showResult() {
    // 构建本卦二进制
    let originalBinary = '';
    for (let i = 0; i < 6; i++) {
        originalBinary += lines[i].isYang ? '1' : '0';
    }

    // 构建变卦二进制（动爻变化）
    let changedBinary = '';
    for (let i = 0; i < 6; i++) {
        let isYang = lines[i].isYang;
        if (lines[i].isChanging) {
            isYang = !isYang;  // 变爻
        }
        changedBinary += isYang ? '1' : '0';
    }

    const originalHexagram = getHexagram(originalBinary);
    const changedHexagram = getHexagram(changedBinary);

    if (!originalHexagram) {
        alert('卦象数据错误');
        return;
    }

    // 显示本卦
    document.getElementById('original-symbol').textContent = originalHexagram.symbol;
    document.getElementById('original-name').textContent = originalHexagram.fullName;
    document.getElementById('original-lines').innerHTML = renderLines(lines, false);

    // 显示变卦（如果有动爻）
    const hasChanging = changingLines.length > 0;
    const changedBox = document.getElementById('changed-box');
    const arrow = document.getElementById('hexagram-arrow');

    if (hasChanging && changedHexagram) {
        changedBox.classList.remove('hidden');
        arrow.classList.remove('hidden');
        document.getElementById('changed-symbol').textContent = changedHexagram.symbol;
        document.getElementById('changed-name').textContent = changedHexagram.fullName;

        // 构建变卦的爻显示
        const changedLines = lines.map((line, i) => ({
            isYang: line.isChanging ? !line.isYang : line.isYang,
            isChanging: false
        }));
        document.getElementById('changed-lines').innerHTML = renderLines(changedLines, false);
    } else {
        changedBox.classList.add('hidden');
        arrow.classList.add('hidden');
    }

    // 显示卦辞
    document.getElementById('judgment').textContent = originalHexagram.judgment;
    document.getElementById('judgment-explain').textContent = originalHexagram.judgmentExplain;

    // 显示象辞
    document.getElementById('image-text').textContent = originalHexagram.image;

    // 显示动爻
    const changingSection = document.getElementById('changing-line-section');
    if (hasChanging && originalHexagram.lines) {
        changingSection.style.display = 'block';
        // 取第一个动爻
        const lineIndex = changingLines[0];
        const lineData = originalHexagram.lines[lineIndex];
        if (lineData) {
            document.getElementById('changing-line-name').textContent = lineData.name;
            document.getElementById('changing-line-text').textContent = lineData.text;
            document.getElementById('changing-line-explain').textContent = lineData.explain;
        }
    } else {
        changingSection.style.display = 'none';
    }

    // 显示现代解读
    document.getElementById('modern-interpret').textContent = originalHexagram.modernInterpret;

    // 显示运势
    const fortuneGrid = document.getElementById('fortune-grid');
    const fortune = originalHexagram.fortune;
    fortuneGrid.innerHTML = `
        <div class="fortune-item">
            <span class="fortune-label">总运</span>
            <span class="fortune-value ${getFortuneClass(fortune.overall)}">${fortune.overall}</span>
        </div>
        <div class="fortune-item">
            <span class="fortune-label">事业</span>
            <span class="fortune-value">${fortune.career}</span>
        </div>
        <div class="fortune-item">
            <span class="fortune-label">感情</span>
            <span class="fortune-value">${fortune.love}</span>
        </div>
        <div class="fortune-item">
            <span class="fortune-label">财运</span>
            <span class="fortune-value">${fortune.wealth}</span>
        </div>
    `;

    // 存储当前结果用于保存
    window.currentResult = {
        method: currentMethod,
        question: document.getElementById('question')?.value || '',
        originalHexagram: originalHexagram,
        changedHexagram: hasChanging ? changedHexagram : null,
        changingLines: changingLines,
        timestamp: new Date().toISOString()
    };

    showPage('result-page');

    // 重置铜钱页面
    if (currentMethod === 'coin') {
        setTimeout(() => {
            document.getElementById('throw-btn').textContent = '点击抛掷铜钱';
            document.getElementById('throw-btn').onclick = throwCoins;
            resetCoinPage();
        }, 100);
    }
}

// 渲染爻线
function renderLines(linesData, showChanging = true) {
    let html = '';
    // 从上到下显示
    for (let i = 5; i >= 0; i--) {
        const line = linesData[i];
        let lineClass = line.isYang ? 'yang' : 'yin';
        let lineText = line.isYang ? '━━━━━' : '━━ ━━';

        if (showChanging && line.isChanging) {
            lineClass += ' changing';
            lineText += line.isYang ? '○' : '×';
        }

        html += `<div class="line ${lineClass}">${lineText}</div>`;
    }
    return html;
}

// 获取运势样式类
function getFortuneClass(fortune) {
    if (fortune.includes('大吉') || fortune.includes('吉')) {
        return 'good';
    } else if (fortune.includes('凶')) {
        return 'bad';
    }
    return 'neutral';
}

// 保存记录
function saveRecord() {
    if (!window.currentResult) return;

    const records = JSON.parse(localStorage.getItem('divination_history') || '[]');

    const record = {
        id: Date.now(),
        timestamp: window.currentResult.timestamp,
        method: window.currentResult.method,
        question: window.currentResult.question,
        hexagram: {
            number: window.currentResult.originalHexagram.number,
            name: window.currentResult.originalHexagram.name,
            fullName: window.currentResult.originalHexagram.fullName,
            symbol: window.currentResult.originalHexagram.symbol
        },
        changedHexagram: window.currentResult.changedHexagram ? {
            number: window.currentResult.changedHexagram.number,
            name: window.currentResult.changedHexagram.name,
            fullName: window.currentResult.changedHexagram.fullName,
            symbol: window.currentResult.changedHexagram.symbol
        } : null,
        changingLines: window.currentResult.changingLines
    };

    records.unshift(record);

    // 最多保存50条记录
    if (records.length > 50) {
        records.pop();
    }

    localStorage.setItem('divination_history', JSON.stringify(records));
    alert('记录已保存！');
}

// 渲染历史记录
function renderHistory() {
    const records = JSON.parse(localStorage.getItem('divination_history') || '[]');
    const historyList = document.getElementById('history-list');
    const emptyState = document.getElementById('empty-history');

    if (records.length === 0) {
        historyList.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';

    const methodNames = {
        'coin': '三钱法',
        'time': '时间起卦',
        'random': '随机起卦'
    };

    historyList.innerHTML = records.map(record => {
        const date = new Date(record.timestamp);
        const dateStr = `${date.getMonth() + 1}月${date.getDate()}日 ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;

        return `
            <div class="history-item" onclick="viewHistoryDetail(${record.id})">
                <div class="history-info">
                    <h4>${record.hexagram.fullName}${record.changedHexagram ? ' → ' + record.changedHexagram.name : ''}</h4>
                    <p>${methodNames[record.method] || '占卜'} · ${dateStr}</p>
                    ${record.question ? `<p>"${record.question}"</p>` : ''}
                </div>
                <div class="history-symbol">${record.hexagram.symbol}</div>
            </div>
        `;
    }).join('');
}

// 查看历史详情（简化版，直接跳转到结果页）
function viewHistoryDetail(id) {
    const records = JSON.parse(localStorage.getItem('divination_history') || '[]');
    const record = records.find(r => r.id === id);

    if (record) {
        // 获取卦象数据
        const originalHexagram = Object.values(HEXAGRAMS).find(h => h.number === record.hexagram.number);

        if (originalHexagram) {
            window.currentResult = {
                method: record.method,
                question: record.question,
                originalHexagram: originalHexagram,
                changedHexagram: record.changedHexagram ?
                    Object.values(HEXAGRAMS).find(h => h.number === record.changedHexagram.number) : null,
                changingLines: record.changingLines || [],
                timestamp: record.timestamp
            };

            lines = [];
            changingLines = record.changingLines || [];

            showResultFromHistory(originalHexagram, window.currentResult.changedHexagram);
        }
    }
}

// 从历史显示结果
function showResultFromHistory(originalHexagram, changedHexagram) {
    // 显示本卦
    document.getElementById('original-symbol').textContent = originalHexagram.symbol;
    document.getElementById('original-name').textContent = originalHexagram.fullName;

    // 简化显示
    let linesHtml = '';
    for (let i = 5; i >= 0; i--) {
        linesHtml += `<div class="line">━━━━━</div>`;
    }
    document.getElementById('original-lines').innerHTML = '';

    // 显示变卦
    const hasChanged = !!changedHexagram;
    const changedBox = document.getElementById('changed-box');
    const arrow = document.getElementById('hexagram-arrow');

    if (hasChanged) {
        changedBox.classList.remove('hidden');
        arrow.classList.remove('hidden');
        document.getElementById('changed-symbol').textContent = changedHexagram.symbol;
        document.getElementById('changed-name').textContent = changedHexagram.fullName;
        document.getElementById('changed-lines').innerHTML = '';
    } else {
        changedBox.classList.add('hidden');
        arrow.classList.add('hidden');
    }

    // 显示解读
    document.getElementById('judgment').textContent = originalHexagram.judgment;
    document.getElementById('judgment-explain').textContent = originalHexagram.judgmentExplain;
    document.getElementById('image-text').textContent = originalHexagram.image;
    document.getElementById('changing-line-section').style.display = 'none';
    document.getElementById('modern-interpret').textContent = originalHexagram.modernInterpret;

    // 显示运势
    const fortuneGrid = document.getElementById('fortune-grid');
    const fortune = originalHexagram.fortune;
    fortuneGrid.innerHTML = `
        <div class="fortune-item">
            <span class="fortune-label">总运</span>
            <span class="fortune-value ${getFortuneClass(fortune.overall)}">${fortune.overall}</span>
        </div>
        <div class="fortune-item">
            <span class="fortune-label">事业</span>
            <span class="fortune-value">${fortune.career}</span>
        </div>
        <div class="fortune-item">
            <span class="fortune-label">感情</span>
            <span class="fortune-value">${fortune.love}</span>
        </div>
        <div class="fortune-item">
            <span class="fortune-label">财运</span>
            <span class="fortune-value">${fortune.wealth}</span>
        </div>
    `;

    showPage('result-page');
}

// 渲染六十四卦列表
function renderHexagramList() {
    const grid = document.getElementById('hexagram-grid');
    const hexagrams = getAllHexagrams();

    grid.innerHTML = hexagrams.map(h => `
        <div class="hexagram-item" onclick="showHexagramDetail('${h.binary}')">
            <span class="symbol">${h.symbol}</span>
            <span class="name">${h.name}</span>
        </div>
    `).join('');
}

// 显示卦象详情
function showHexagramDetail(binary) {
    const hexagram = getHexagram(binary);
    if (!hexagram) return;

    // 设置为无动爻
    lines = [];
    for (let i = 0; i < 6; i++) {
        lines.push({
            isYang: binary[i] === '1',
            isChanging: false
        });
    }
    changingLines = [];

    window.currentResult = {
        method: 'manual',
        question: '',
        originalHexagram: hexagram,
        changedHexagram: null,
        changingLines: [],
        timestamp: new Date().toISOString()
    };

    // 显示结果
    document.getElementById('original-symbol').textContent = hexagram.symbol;
    document.getElementById('original-name').textContent = hexagram.fullName;
    document.getElementById('original-lines').innerHTML = renderLines(lines, false);

    document.getElementById('changed-box').classList.add('hidden');
    document.getElementById('hexagram-arrow').classList.add('hidden');

    document.getElementById('judgment').textContent = hexagram.judgment;
    document.getElementById('judgment-explain').textContent = hexagram.judgmentExplain;
    document.getElementById('image-text').textContent = hexagram.image;
    document.getElementById('changing-line-section').style.display = 'none';
    document.getElementById('modern-interpret').textContent = hexagram.modernInterpret;

    const fortuneGrid = document.getElementById('fortune-grid');
    const fortune = hexagram.fortune;
    fortuneGrid.innerHTML = `
        <div class="fortune-item">
            <span class="fortune-label">总运</span>
            <span class="fortune-value ${getFortuneClass(fortune.overall)}">${fortune.overall}</span>
        </div>
        <div class="fortune-item">
            <span class="fortune-label">事业</span>
            <span class="fortune-value">${fortune.career}</span>
        </div>
        <div class="fortune-item">
            <span class="fortune-label">感情</span>
            <span class="fortune-value">${fortune.love}</span>
        </div>
        <div class="fortune-item">
            <span class="fortune-label">财运</span>
            <span class="fortune-value">${fortune.wealth}</span>
        </div>
    `;

    showPage('result-page');
}

// 初始化
document.addEventListener('DOMContentLoaded', function () {
    // 默认显示首页
    showPage('home-page');
});

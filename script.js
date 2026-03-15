const ACTIVITIES = [
    { id: 'hustle', icon: '🚀', label: 'Side Hustle' },
    { id: 'job', icon: '💼', label: 'The J-O-B' },
    { id: 'maintenance', icon: '👶', label: 'Mini-Me Maintenance' },
    { id: 'sleep', icon: '💤', label: 'Server Downtime' },
    { id: 'exercise', icon: '🏋️‍♂️', label: 'Hardware Maintenance' }
];

const WINNER_MESSAGES = [
    "Promoted to CEO of Productivity! Bow down!",
    "Your code compiled on the first try, and so did your life today. 🏆",
    "Looks like someone had their coffee via IV drip today. Victory!",
    "You're the root user of this friendship now. Sudo get me a trophy!",
    "Deploying victory to production! The crowd goes wild! 🎉",
    "Out-hustled, out-coded, out-slept. You are the supreme being.",
    "Error 404: Colleague's motivation not found. You WIN!",
    "Ticket resolved: Crushed the competition. Status: Legend.",
    "You just pushed straight to the main branch of life. Bold and victorious!",
    "Your productivity is scaling faster than our AWS bill! 💸",
    "Git commit -m 'I am simply better than you today.' 👑",
    "Bandwidth fully utilized! You left them buffering in the dust.",
    "Is your name Wi-Fi? Because I'm feeling a strong connection to this WIN.",
    "You didn't just clear your cache, you cleared the floor with them! 🧹",
    "Sprint goal achieved: Absolute domination.",
    "Your API returned a 200 OK, theirs returned a 500 Internal Server Error. 💥",
    "Ping... Pong! You returned faster and harder. Champion!",
    "You're running on Fiber, they're stuck on Dial-up. 📞",
    "Task successfully failed upward... into a glorious victory! 🚀",
    "Ctrl+C, Ctrl+V this feeling, because you are the champion today!"
];

const TIE_MESSAGES = [
    "Merge conflict! We have a tie. No one gets the trophy.",
    "Error 508: Loop detected. We are exactly the same level of average today.",
    "Both our batteries are at 50%. A perfectly balanced deadlock.",
    "We both pushed to production at the same time and broke the build. Handshake! 🤝",
    "Looks like we both spent exactly 4 hours 'looking at our screens'. Tie!",
    "Ping: 100ms. Ping: 100ms. We are synchronized in mediocrity.",
    "Two servers, perfectly load-balanced. A cosmic tie.",
    "We both survived the Monday-est Tuesday ever. That's a tie.",
    "Deadlock detected. Please restart both colleagues. 🔄",
    "Are we... clones? This tie is getting suspicious.",
    "We both clicked 'Reply All' by mistake today. Equal penalty, equal score.",
    "No winners, no losers, just two IT folks needing a reboot.",
    "Our productivity curves intersected. Math says it's a tie. 📉",
    "We both hit 'Snooze' the exact same number of times.",
    "A perfectly symmetrical split test. Result: We're both okay-ish.",
    "Both of us are stuck in the same infinite loop. while(true) { tie(); }",
    "We successfully converted caffeine into exactly the same amount of code.",
    "The algorithms have judged us... and found us equally exhausted.",
    "Tied! Let's just blame the firewall and go home.",
    "Status 202: Accepted. We accept that neither of us was better today."
];

// App State
let state = {
    date: '',
    p1: [0, 0, 0, 0, 0], // Santosh choices
    p1l: false,          // Santosh Locked
    p2: [0, 0, 0, 0, 0], // Jaimy choices
    p2l: false           // Jaimy Locked
};

// Render activity toggles
function renderActivities(containerId, isPlayer1) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    ACTIVITIES.forEach((activity, index) => {
        const item = document.createElement('div');
        item.className = 'activity-item';

        const labelStr = `<div class="activity-label">
                            <span class="activity-icon">${activity.icon}</span>
                            <span>${activity.label}</span>
                          </div>`;

        const toggle = document.createElement('div');
        toggle.className = 'toggle-switch';
        toggle.dataset.player = isPlayer1 ? '1' : '2';
        toggle.dataset.index = index;

        // Setup initial visual state
        const val = isPlayer1 ? state.p1[index] : state.p2[index];
        if (val === 1) toggle.classList.add('active');

        // Add event listener
        toggle.addEventListener('click', function () {
            // Prevent changing if locked
            if (isPlayer1 && state.p1l) return;
            if (!isPlayer1 && state.p2l) return;

            this.classList.toggle('active');
            const isActive = this.classList.contains('active');

            if (isPlayer1) {
                state.p1[index] = isActive ? 1 : 0;
            } else {
                state.p2[index] = isActive ? 1 : 0;
            }
            updateURL();
        });

        item.innerHTML = labelStr;
        item.appendChild(toggle);
        container.appendChild(item);
    });
}

// URL state management
function parseURL() {
    const params = new URLSearchParams(window.location.search);

    if (params.has('d')) {
        state.date = params.get('d');
    } else {
        // Default to yesterday
        let d = new Date();
        d.setDate(d.getDate() - 1);
        state.date = d.toISOString().split('T')[0];
    }
    document.getElementById('datePicker').value = state.date;

    if (params.has('p1')) {
        const p1str = params.get('p1');
        for (let i = 0; i < 5; i++) {
            state.p1[i] = p1str[i] === '1' ? 1 : 0;
        }
    }

    if (params.has('p1l')) {
        state.p1l = params.get('p1l') === '1';
    }

    if (params.has('p2')) {
        const p2str = params.get('p2');
        for (let i = 0; i < 5; i++) {
            state.p2[i] = p2str[i] === '1' ? 1 : 0;
        }
    }

    if (params.has('p2l')) {
        state.p2l = params.get('p2l') === '1';
    }
}

function updateURL() {
    const params = new URLSearchParams();
    params.set('d', state.date);

    const p1str = state.p1.join('');
    // Ensure we don't save empty states unless they touched it, but for simplicity we save the state.
    params.set('p1', p1str);
    params.set('p1l', state.p1l ? '1' : '0');

    if (state.p1l || state.p2l || state.p2.includes(1)) {
        const p2str = state.p2.join('');
        params.set('p2', p2str);
        params.set('p2l', state.p2l ? '1' : '0');
    }

    const newurl = window.location.protocol + "//" + window.location.host + window.location.pathname + '?' + params.toString();
    window.history.replaceState({ path: newurl }, '', newurl);
}

// Clipboard
function copyToClipboard() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        showToast();
    }).catch(err => {
        // Fallback for mobile if clipboard api fails
        const fallbackInput = document.createElement('input');
        fallbackInput.value = url;
        document.body.appendChild(fallbackInput);
        fallbackInput.select();
        document.execCommand('copy');
        document.body.removeChild(fallbackInput);
        showToast();
    });
}

function showToast() {
    const toast = document.getElementById('toastMsg');
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function copyInputBox(playerNum) {
    const inputBox = document.getElementById(`share-input-${playerNum}`);
    if (inputBox) {
        // Select text for mobile ease
        inputBox.select();
        inputBox.setSelectionRange(0, 99999); // For mobile devices

        navigator.clipboard.writeText(inputBox.value).then(() => {
            showToast();
        }).catch(err => {
            document.execCommand('copy');
            showToast();
        });
    }
}

// Logic flow
function handlePlayerAction(playerNum) {
    if (playerNum === 1) state.p1l = true;
    if (playerNum === 2) state.p2l = true;

    updateURL();
    applyUIState();

    // If one is locked but not both, copy to clipboard for sharing
    if (state.p1l ^ state.p2l) {
        copyToClipboard();
    }
}

function resetDay() {
    // Clear url parameters and reset to default
    window.location.href = window.location.pathname;
}

// Random deterministic choice based on state
function getDeterministicRandomItem(arr) {
    let rawStr = state.date + state.p1.join('') + state.p2.join('');
    let hash = 0;
    for (let i = 0; i < rawStr.length; i++) {
        hash = (hash << 5) - hash + rawStr.charCodeAt(i);
        hash |= 0;
    }
    return arr[Math.abs(hash) % arr.length];
}

// Apply UI state based on current variables
function applyUIState() {
    const p1Locked = state.p1l;
    const p2Locked = state.p2l;

    const ol1 = document.getElementById('overlay-1');
    const ol2 = document.getElementById('overlay-2');
    const btn1 = document.getElementById('action-btn-1');
    const btn2 = document.getElementById('action-btn-2');
    const acts1 = document.getElementById('activities-1');
    const acts2 = document.getElementById('activities-2');

    // Default buttons
    btn1.innerText = "Lock & Share 🔗";
    btn2.innerText = "Lock & Share 🔗";
    btn1.disabled = false;
    btn2.disabled = false;

    // Check if one is locked
    if (p2Locked && !p1Locked) btn1.innerText = "Lock & Reveal 🎯";
    if (p1Locked && !p2Locked) btn2.innerText = "Lock & Reveal 🎯";

    if (p1Locked) {
        btn1.innerText = "Locked 🔒";
        btn1.disabled = true;
        acts1.classList.add('locked');
    } else {
        acts1.classList.remove('locked');
    }

    if (p2Locked) {
        btn2.innerText = "Locked 🔒";
        btn2.disabled = true;
        acts2.classList.add('locked');
    } else {
        acts2.classList.remove('locked');
    }

    // Mask locked player only if the other isn't locked yet
    // Unmasks both when both are locked to allow revealing breakdown
    const sBox1 = document.getElementById('share-box-1');
    const sBox2 = document.getElementById('share-box-2');
    const sInput1 = document.getElementById('share-input-1');
    const sInput2 = document.getElementById('share-input-2');

    if (p1Locked && !p2Locked) {
        ol1.classList.remove('hidden');
        document.querySelector('#overlay-1 h3').innerHTML = `Locked<br><span class="final-score">Hidden</span>`;
        sBox1.classList.remove('hidden');
        sInput1.value = window.location.href;
    } else {
        ol1.classList.add('hidden');
        sBox1.classList.add('hidden');
    }

    if (p2Locked && !p1Locked) {
        ol2.classList.remove('hidden');
        document.querySelector('#overlay-2 h3').innerHTML = `Locked<br><span class="final-score">Hidden</span>`;
        sBox2.classList.remove('hidden');
        sInput2.value = window.location.href;
    } else {
        ol2.classList.add('hidden');
        sBox2.classList.add('hidden');
    }

    if (p1Locked && p2Locked) {
        evaluateScores();
    }
}

// --- History Logic ---
function saveToHistory(matchDate, score1, score2) {
    let history = [];
    try {
        const stored = localStorage.getItem('dailyCommitsHistory');
        if (stored) {
            history = JSON.parse(stored);
        }
    } catch (e) {
        console.error("Error reading history from localStorage:", e);
    }

    // Check if entry for this date already exists and remove to overwrite
    history = history.filter(item => item.date !== matchDate);

    history.push({
        date: matchDate,
        p1Score: score1,
        p2Score: score2,
        timestamp: Date.now()
    });

    // Sort descending by date
    history.sort((a, b) => new Date(b.date) - new Date(a.date));

    localStorage.setItem('dailyCommitsHistory', JSON.stringify(history));
}

function openHistoryModal() {
    const modal = document.getElementById('historyModal');
    const historyList = document.getElementById('historyList');

    let history = [];
    try {
        const stored = localStorage.getItem('dailyCommitsHistory');
        if (stored) {
            history = JSON.parse(stored);
        }
    } catch (e) {
        console.error(e);
    }

    if (history.length === 0) {
        historyList.innerHTML = '<p style="text-align:center; color: var(--text-secondary); padding: 2rem;">No match history found yet!<br>Complete a day to see it here.</p>';
    } else {
        historyList.innerHTML = history.map(item => {
            let p1Class = '';
            let p2Class = '';
            if (item.p1Score > item.p2Score) {
                p1Class = 'winner-name'; p2Class = 'loser-name';
            } else if (item.p2Score > item.p1Score) {
                p1Class = 'loser-name'; p2Class = 'winner-name';
            } else {
                p1Class = 'tie-name'; p2Class = 'tie-name';
            }

            // Format nice date
            const niceDate = new Date(item.date).toLocaleDateString(undefined, {
                weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
            });

            return `
            <div class="history-item">
                <div class="history-date">
                    <span>${niceDate}</span>
                    <span style="font-size: 0.8rem; font-weight: 500; opacity: 0.7;">${item.date}</span>
                </div>
                <div class="history-scores">
                    <span class="${p1Class}">Santosh: ${item.p1Score}</span>
                    <span>vs</span>
                    <span class="${p2Class}">Jaimy: ${item.p2Score}</span>
                </div>
            </div>`;
        }).join('');
    }

    modal.classList.remove('hidden');
}

function closeHistoryModal() {
    document.getElementById('historyModal').classList.add('hidden');
}

function clearHistory() {
    if (confirm("Are you sure you want to clear all match history?")) {
        localStorage.removeItem('dailyCommitsHistory');
        openHistoryModal(); // refresh view
    }
}

function evaluateScores() {
    const score1 = state.p1.reduce((a, b) => a + (b * 20), 0);
    const score2 = state.p2.reduce((a, b) => a + (b * 20), 0);

    const resultCenter = document.getElementById('center-result');
    const resultGraphic = document.getElementById('result-graphic');
    const resultTitle = document.getElementById('result-title');
    const resultMessage = document.getElementById('result-message');
    const scoreBreakdown = document.getElementById('score-breakdown');
    const p1Card = document.getElementById('profile-1');
    const p2Card = document.getElementById('profile-2');

    // Clear winner classes
    p1Card.classList.remove('winner');
    p2Card.classList.remove('winner');

    // Build breakdown table
    let breakdownHTML = `
        <div class="score-row" style="font-weight: 800; font-size: 0.8rem; text-transform: uppercase;">
            <div class="score-label">Category</div>
            <div class="score-val">Santosh</div>
            <div class="score-val">Jaimy</div>
        </div>
    `;

    for (let i = 0; i < ACTIVITIES.length; i++) {
        breakdownHTML += `
            <div class="score-row">
                <div class="score-label">${ACTIVITIES[i].icon} ${ACTIVITIES[i].label}</div>
                <div class="score-val text-green-400">${state.p1[i] * 20}</div>
                <div class="score-val text-green-400">${state.p2[i] * 20}</div>
            </div>
        `;
    }
    breakdownHTML += `
        <div class="score-row">
            <div class="score-label">Total Score</div>
            <div class="score-val" style="color:#10b981;">${score1}</div>
            <div class="score-val" style="color:#10b981;">${score2}</div>
        </div>
    `;
    scoreBreakdown.innerHTML = breakdownHTML;

    // Set score explicitly on overlay just in case they aren't fully hidden
    document.querySelector('#overlay-1 h3').innerHTML = `Locked<br><span class="final-score">${score1} pts</span>`;
    document.querySelector('#overlay-2 h3').innerHTML = `Locked<br><span class="final-score">${score2} pts</span>`;

    resultCenter.classList.remove('hidden');

    if (score1 > score2) {
        resultTitle.innerText = "🏆 Santosh Wins! 🏆";
        resultGraphic.innerText = '🏆';
        resultMessage.innerText = getDeterministicRandomItem(WINNER_MESSAGES);
        p1Card.classList.add('winner');
        resultCenter.style.left = '25%';
    } else if (score2 > score1) {
        resultTitle.innerText = "🏆 Jaimy Wins! 🏆";
        resultGraphic.innerText = '🏆';
        resultMessage.innerText = getDeterministicRandomItem(WINNER_MESSAGES);
        p2Card.classList.add('winner');
        resultCenter.style.left = '75%';
    } else {
        resultTitle.innerText = "🤝 It's a Tie! 🤝";
        resultGraphic.innerText = '🤝';
        resultMessage.innerText = getDeterministicRandomItem(TIE_MESSAGES);
        resultCenter.style.left = '50%';
    }

    // Save to LocalStorage History
    saveToHistory(state.date, score1, score2);
}

// Initialization
function init() {
    parseURL();

    document.getElementById('datePicker').addEventListener('change', (e) => {
        state.date = e.target.value;
        updateURL();
    });

    document.getElementById('resetBtn').addEventListener('click', resetDay);
    document.getElementById('historyBtn').addEventListener('click', openHistoryModal);
    document.getElementById('closeHistoryBtn').addEventListener('click', closeHistoryModal);
    document.getElementById('clearHistoryBtn').addEventListener('click', clearHistory);
    document.getElementById('action-btn-1').addEventListener('click', () => handlePlayerAction(1));
    document.getElementById('action-btn-2').addEventListener('click', () => handlePlayerAction(2));
    document.getElementById('copy-btn-1').addEventListener('click', () => copyInputBox(1));
    document.getElementById('copy-btn-2').addEventListener('click', () => copyInputBox(2));

    const shareResultBtn = document.getElementById('shareResultBtn');
    if (shareResultBtn) {
        shareResultBtn.addEventListener('click', copyToClipboard);
    }

    renderActivities('activities-1', true);
    renderActivities('activities-2', false);

    applyUIState();
}

window.addEventListener('DOMContentLoaded', init);

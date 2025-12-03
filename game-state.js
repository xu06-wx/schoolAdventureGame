// game-state.js
const initialState = { hasCotton: false, hasThread: false, hasFaucet: false, hasVolleyball: false };

function loadState() {
    const s = localStorage.getItem('schoolQuestState'); 
    return s ? JSON.parse(s) : initialState; 
}

function saveState(s) { 
    localStorage.setItem('schoolQuestState', JSON.stringify(s)); 
    updateInventoryUI(); 
}

function gainMaterial(name) { 
    let s = loadState(); 
    s[name] = true; 
    saveState(s); 
    alert(`恭喜獲得素材！`); 
    window.location.href = 'index.html'; // 贏了之後跳轉回首頁
}

function updateInventoryUI() {
    const s = loadState();
    // 檢查目前頁面有沒有素材欄位，有的話就更新顏色
    if(document.getElementById('slot-cotton')) document.getElementById('slot-cotton').className = s.hasCotton ? 'material-slot obtained' : 'material-slot shadow';
    if(document.getElementById('slot-thread')) document.getElementById('slot-thread').className = s.hasThread ? 'material-slot obtained' : 'material-slot shadow';
    if(document.getElementById('slot-faucet')) document.getElementById('slot-faucet').className = s.hasFaucet ? 'material-slot obtained' : 'material-slot shadow';
}

document.addEventListener('DOMContentLoaded', updateInventoryUI);
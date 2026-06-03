let cur = 0;
let curText = "";
let is=0;
let Start=0;
let End=0;
let CntEr=0;
let spanList = [];
const typeArea = document.getElementById('type-area');
const gameScreen = document.getElementById('game-screen');
const resultScreen = document.getElementById('result-screen');
const wpmVal = document.getElementById('wpm-val');
const acc = document.getElementById('acc');
function get(){
    if (resultScreen) resultScreen.classList.add('hidden');
    if (gameScreen) gameScreen.classList.remove('hidden');

    is = 0;
    Start = null;
    CntEr = 0;
    cur = 0;
    
    const i = Math.floor(Math.random() * list.length);
    curText = list[i].trim();
    
    const characters = curText.split('').map(char => {
        return `<span class="letter">${char}</span>`;
    });
    typeArea.innerHTML = characters.join('');
    spanList = typeArea.querySelectorAll('span');
    updCursor();
}
get();
function updCursor(){
    spanList.forEach(span => span.classList.remove('current'));
    if (cur < spanList.length) {
        spanList[cur].classList.add('current');
    }
}
updCursor();
function autoSkip(){
    while (cur < curText.length && curText[cur] === ' ') {
        spanList[cur].classList.remove('letter');
        spanList[cur].classList.add('correct');
        cur++;
    }
}
window.addEventListener('keydown', (event) => {
    if(Start==null)Start=new Date();
    if(event.key === 'Backspace'){
        if(cur>0){
            cur--;
            const prev=spanList[cur];
            prev.className = 'letter';
            spanList[cur].classList.remove('incorrect');
            spanList[cur].classList.add('letter');
            updCursor();
        }
        return;
    }
    if(event.key.length>1&&event.key != 'Enter')return;

    const need = curText[cur];
    const str = spanList[cur];

    if (event.key === need ||(need === '\n' && event.key === 'Enter')) {
        str.classList.remove('letter');
        str.classList.add('correct');
        cur++;
        if(need === '\n')autoSkip();
    } else {
        str.classList.remove('letter');
        str.classList.add('incorrect');
        cur++;
        CntEr++;
    }
    updCursor();
    if (cur >= curText.length) {
        
        cur = 0;
        End = new Date();
        is = 0;                                                                 
       const Minutes = (End - Start) / 1000 / 60;
        
        const wpm = Math.round((curText.length / 5) / Minutes);

        wpmVal.innerText = isNaN(wpm) || wpm === Infinity ? 0 : wpm;
        acc.innerText = Math.round(100-CntEr*100/curText.length);

        setTimeout(() => {
            if(gameScreen)gameScreen.classList.add('hidden');
            if(resultScreen)resultScreen.classList.remove('hidden');
            if(typeArea)typeArea.classList.add('hidden');
        }, 200);
    }
});
const restartBtn = document.getElementById('restart-btn');

if (restartBtn) {
    restartBtn.addEventListener('click', () => {
        location.reload();
    });
}
let totalTask = 0
let completeTask = 0
let hideTimeout = 0
let cardElements = 0

export function delay(ms = 5000){
    return new Promise((resolve)=>setTimeout(resolve,ms));
}

function initAsyncNotificationCard(){
    if(cardElements) return cardElements;
    const card = document.createElement('div');
    card.className = 'progress-card hidden';

    const title = document.createElement('div');
    title.className = 'progress-card-title';
    title.textContent = 'Sinkronisasi Data';

    const metaRow = document.createElement('div');
    metaRow.className = 'proress-card-meta';

    const counterText = document.createElement('span');
    counterText.textContent = '0/0';

    const labelText = document.createElement('span');
    labelText.textContent = ' Progress'

    metaRow.append(counterText, labelText);

    const track = document.createElement('div');
    track.className = 'progress-bar-track';

    const fill = document.createElement('div');
    fill.className = 'progress-bar-fill';
    track.appendChild(fill);

    const statusText = document.createElement('dive');
    statusText.className = 'progress-card-status';
    statusText.textContent = 'Menunggu Proses... ';

    card.append(title, metaRow, track, statusText);
    document.body.appendChild(card);

    cardElements = {card, counterText, fill, statusText};
    return cardElements;

}

function updateAsyncCard(label){
    const {card, counterText, fill, statusText} =  initAsyncNotificationCard();

    clearTimeout(hideTimeout);
    card.classList.remove('hidden');

    counterText.textContent = `${completeTask} / ${totalTask}`;
    statusText.textContent = label;

    const percentage = totalTask > 0 ? Math.round((completeTask/totalTask)*100):0;
    fill.style.width = `${percentage}%`;

    if (completeTask >= totalTask && totalTask > 0){
        statusText.textContent = `Selesai: ${label}`;
        hideTimeout = setTimeout(()=>{
            card.classList.add('hidden');
            totalTask = 0;
            completeTask = 0;
        },1500);
    }
}


export async function runWithProgress (actionLabel, asyncCallback) {
    if(totalTask>0 && completeTask === totalTask){
        totalTask = 0;
        completeTask = 0;
    }
    totalTask+=1
    updateAsyncCard(actionLabel);

    try{
        await asyncCallback();
    }finally{
        completeTask += 1;
        updateAsyncCard(actionLabel);
    }
}
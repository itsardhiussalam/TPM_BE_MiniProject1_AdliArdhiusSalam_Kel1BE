import {inputHandler, reRenderData, fillFormForEdit, resetForm, updateSummaryStats} from './ui/inputHandler.js';
import {validateInput} from './utils/validator.js';
import {errorNotification, clearErrorNotification} from './ui/errorNotification.js';
import {getAllData, addData, updateData, deleteData} from './data/data.js';
import { delay, runWithProgress } from './utils/async.js';

function refreshUi(){
    const data = getAllData();
    reRenderData(data);
    updateSummaryStats(data)
}

function statSync() {
    const rows = Array.from(document.querySelectorAll('#journalTableBody tr'));
    const total = rows.length;
    let spot = 0;
    let long = 0;
    let short = 0;

    rows.forEach((row) => {
        const typeText = row.children[2]?.textContent.trim();
        if (typeText === 'SPOT BUY') spot += 1;
        if (typeText === 'LONG') long += 1;
        if (typeText === 'SHORT') short += 1;
    });

    document.querySelector('#statTotalEntries').textContent = total;
    document.querySelector('#statSpotCount').textContent = spot;
    document.querySelector('#statLongCount').textContent = long;
    document.querySelector('#statShortCount').textContent = short;
}

async function capturedInput(data){
    const {isValid, errors} = validateInput(data);
    if(!isValid){
        errorNotification(errors);
        return;
    }

    clearErrorNotification();

    const isEditing = Boolean(data.id);
    if(isEditing){
        const targetId = data.id;
        const updateData = {...data, id:targetId};

        const existingRow = document.querySelector(`#journalTableBody tr[data-id-="${targetId}"]`)

        if(existingRow){
            existingRow.[0].textContent = updateData.ticker;
            existingRow.[1].textContent = updateData.assetClass;

            const 
        }
    }   
    const actionLabel = isEditing ? `Update data (${data.ticker})` : `Input data (${data.ticker})`;
    resetForm()

    await runWithProgress(actionLabel, async()=>{
        await delay(5000);
        if(isEditing){
            updateData(data.id, data);
        }else{
            addData(data);
        }
       refreshUi()
    });
}

function tableAction(){
    const tableBody = document.querySelector('#journalTableBody');
    const cancelEditBtn = document.querySelector('#cancelEditBtn');

    if(tableBody){
        tableBody.addEventListener('click', (event)=>{
            const target = event.target;
            const row =target.closest('tr');
            if(!row) return;

            const entryId = row.dataset.id;

            if(target.classList.contains('delete')){
                const tickerName = row.firstElementChild?.textContent || 'Aset';
                row.remove();
                
                if(tableBody.children.length ===0){
                    document.querySelector('#emptyState')?.classList.remove('hidden');
                }

                const currentEditId = document.querySelector('#entryId')?.value;
                if(currentEditId === entryId){
                    resetForm();
                }

                runWithProgress(`Delete data (${tickerName})`,async()=>{
                    await delay (5000);
                    deleteData(entryId);
                    refreshUi();
                });
            }

            if(target.classList.contains('edit')){
                const dataToEdit = getAllData().find((item)=> item.id === entryId);
                if(dataToEdit){
                    clearErrorNotification();
                    fillFormForEdit(dataToEdit);
                };
            };
        }); 
    }
    if(cancelEditBtn){
        cancelEditBtn.addEventListener('click', () =>{
            clearErrorNotification();
            resetForm();
        })
    }
};

document.addEventListener('DOMContentLoaded', () => {
    refreshUi();
    inputHandler(capturedInput);
    tableAction();
});


export function inputHandler(onInput){
    const form = document.getElementById('tradeForm');

    if(!form){
        console.error('Form element not found');
        return;
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const inputData = {
            id: document.querySelector('#entryId').value.trim() || null,
            ticker: document.querySelector('#assetTicker').value,
            assetClass: document.querySelector('#assetClass').value,
            positionType: document.querySelector('#positionType').value,
            entryPrice: parseFloat(document.querySelector('#entryPrice').value),
            confidanceScore: parseFloat(document.querySelector('#confidenceScore').value),
            strategyNote: document.querySelector('#strategyNote').value,
        };
        onInput(inputData);
    });

};

export function renderData(data){
    const tableBody = document.querySelector('#journalTableBody');
    const emptyState = document.querySelector('#emptyState');

    if(!tableBody || !emptyState){
        console.error('Table body or empty state element not found');
        return;
    }

    if(emptyState){
        emptyState.classList.add('hidden');
    }

    const tr = document.createElement('tr');
    tr.dataset.id = data.id || '-';

    const tdAsset = document.createElement('td');
    tdAsset.textContent = data.ticker|| '-';

    const tdKategori = document.createElement('td');
    tdKategori.textContent = data.assetClass || '-';

    const tdTipe = document.createElement('td');
    const badgeTipe = document.createElement('span');
    badgeTipe.className = `badge badge-${data.positionType.toLowerCase()}`;
    badgeTipe.textContent = data.positionType.replace('_', ' ');
    tdTipe.appendChild(badgeTipe);

    const tdHarga = document.createElement('td');
    tdHarga.textContent = Number.isNaN(data.entryPrice) ? '-' : `$${data.entryPrice}`;
    
    const tdConfidance = document.createElement('td');
    tdConfidance.textContent = Number.isNaN(data.confidanceScore) ? '-' : `${data.confidanceScore}%`;

    const tdStrategi = document.createElement('td');
    tdStrategi.textContent = data.strategyNote || '-';

    const tdAksi = document.createElement('td');
    tdAksi.className = 'text-right';

    const btnEdit = document.createElement('button');
    btnEdit.type = 'button';
    btnEdit.className = 'btn-icon edit';
    btnEdit.textContent = 'Edit';


    const btnHapus = document.createElement('button');
    btnHapus.type = 'button';
    btnHapus.className = 'btn-icon delete';
    btnHapus.textContent = 'Hapus';

    tdAksi.append(btnEdit, btnHapus);

    tr.append(
        tdAsset,
        tdKategori,
        tdTipe,
        tdHarga,
        tdConfidance,
        tdStrategi,
        tdAksi
    )

    tableBody.appendChild(tr);
};

export function reRenderData(data){
    const tableBody = document.querySelector('#journalTableBody');
    const emptyState = document.querySelector('#emptyState');

    if(!tableBody || !emptyState) return;

    tableBody.replaceChildren();

    if(data.length === 0){
        emptyState.classList.remove('hidden');
        emptyState.style.display = '';
        return;
    }

    emptyState.classList.add('hidden');
    data.forEach(entry => renderData(entry));
}

export function fillFormForEdit(entryData){
    document.querySelector('#entryId').value = entryData.id || '';
    document.querySelector('#assetTicker').value = entryData.ticker || '';
    document.querySelector('#assetClass').value = entryData.assetClass || '';
    document.querySelector('#positionType').value = entryData.positionType || '';
    document.querySelector('#entryPrice').value = entryData.entryPrice || '';
    document.querySelector('#confidenceScore').value = entryData.confidanceScore || '';
    document.querySelector('#strategyNote').value = entryData.strategyNote || '';

    document.querySelector('#formTitle').textContent = 'Edit Jurnal Aset';
    document.querySelector('#formModeBadge').textContent = 'EDIT MODE';
    document.querySelector('#submitBtn').textContent = 'Simpan Perubahan';
    document.querySelector('#cancelEditBtn').classList.remove('hidden');
}

export function resetForm(){
    const form = document.querySelector('#tradeForm');
    if(form) form.reset();

    document.querySelector('#entryId').value = '';
    document.querySelector('#formTitle').textContent = 'Catat Asset Baru';
    document.querySelector('#formModeBadge').textContent = 'CREATE MODE';
    document.querySelector('#submitBtn').textContent = 'Simpan Jurnal';
    document.querySelector('#cancelEditBtn').classList.add('hidden');
}

export function updateSummaryStats (data){
    const total = data.length;
    const spot = data.filter((item)=>item.positionType === 'SPOT_BUY').length;
    const long = data.filter((item)=>item.positionType === 'LONG').length;
    const short= data.filter((item)=>item.positionType === 'SHORT').length;

    document.querySelector('#statTotalEntries').textContent= total;
    document.querySelector('#statSpotCount').textContent = spot;
    document.querySelector('#statLongCount').textContent = long;
    document.querySelector('#statShortCount').textContent = short;
}
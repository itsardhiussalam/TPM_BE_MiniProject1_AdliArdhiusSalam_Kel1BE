const STORAGE_KEY = 'kuncinyaapaterserah';

let allData = loadData();

function loadData(){
    try{
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    }catch(e){
        console.error('Error loading data from localStorage:', e);
        return [];
    };
};

function saveData(data){
    try{
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }catch(e){
        console.error('Error saving data to localStorage:', e);
    };
}

export function getAllData(){
    return[...allData];
}

export function addData(newData){
    const addData = {
        ...newData,
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        createdAt: new Date().toISOString(),
    }

    allData.unshift(addData);
    saveData(allData);
    return newData;
}

export function deleteData(id){
    allData = allData.filter((entry) => entry.id !== id);
    saveData(allData);
}

export function updateData(id, updatedData){
    allData = allData.map((initiialData) => {
        return initiialData.id === id ? {...initiialData, ...updatedData, id} : initiialData;
    });
    saveData(allData);
}


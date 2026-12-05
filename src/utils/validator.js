export function validateInput(data){
    const errors = {};

    if(!data.ticker || data.ticker.trim() === ''){
        errors.ticker = 'Ticker is required';
    }

    if(!data.assetClass || data.assetClass.trim() === ''){
        errors.assetClass = 'Asset Class is required';
    }

    if(!data.positionType || data.positionType.trim() === ''){
        errors.positionType = 'Position Type is required';
    }

    if(Number.isNaN(data.entryPrice) || data.entryPrice <= 0){
        errors.entryPrice = 'Entry Price must be a positive number';
    }

    if(Number.isNaN(data.confidanceScore) || data.confidanceScore < 1 || data.confidanceScore > 100){
        errors.confidanceScore = 'Confidence Score must be a number between 1 and 100';
    }

    return {    
        isValid: Object.keys(errors).length === 0,
        errors: errors
    };
}
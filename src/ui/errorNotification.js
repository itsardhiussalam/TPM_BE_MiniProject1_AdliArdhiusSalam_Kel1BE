export function errorNotification(errors){
    const errorMap = {
        ticker: '#errorTicker',
        assetClass: '#errorClass',
        positionType: '#errorPositionType',
        entryPrice: '#errorPrice',
        confidanceScore: '#errorConfidence'
    };

    Object.entries(errorMap).forEach(([field, selector]) => {
        const errorElement = document.querySelector(selector);
        if (errorElement) {
            errorElement.textContent = errors[field] || '';
        }
    });
}


export function clearErrorNotification(){
    errorNotification({});
} 
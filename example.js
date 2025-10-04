import { LogisticsAPI } from './logistics-sdk.js';

const main = async () => {
    try {
        const api = new LogisticsAPI('your-secret-api-key');

        const customer = {
            customer_id: 'CUST-123',
            tenure_months: 5,
            monthly_shipments: 2,
        };

        const prediction = await api.predictChurn(customer);
        console.log('Prediction:', prediction);
    } catch (error) {
        console.error('Error:', error.message);
    }
};

main();

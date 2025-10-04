/**
 * @class LogisticsAPI
 * @description A JavaScript SDK for interacting with the Northern Logistics API.
 */
export class LogisticsAPI {
    /**
     * @param {string} apiKey - Your API key for the Northern Logistics API.
     */
    constructor(apiKey) {
        if (!apiKey) {
            throw new Error('API key is required.');
        }
        this.apiKey = apiKey;
        this.baseUrl = 'https://api.northernlogistics.com/v1';
    }

    /**
     * Predicts customer churn based on customer data.
     * @param {object} customerData - An object containing customer data.
     * @param {string} customerData.customer_id - The ID of the customer.
     * @returns {Promise<object>} A promise that resolves with the churn prediction.
     */
    async predictChurn(customerData) {
        if (!customerData || typeof customerData !== 'object' || !customerData.customer_id) {
            throw new Error('Invalid customer data. A customer object with a customer_id is required.');
        }

        const endpoint = `${this.baseUrl}/predict`;

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-API-Key': this.apiKey,
                },
                body: JSON.stringify(customerData),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(`API Error: ${errorData.error} - ${errorData.details}`);
            }

            return await response.json();
        } catch (error) {
            throw new Error(`Network Error: ${error.message}`);
        }
    }
}

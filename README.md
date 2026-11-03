# Northern Logistics API JavaScript SDK

> Northern Logistics is a fictional company; the API responses are mocked.

This SDK provides a simple and convenient way to interact with the Northern Logistics API from your JavaScript applications.

## Interactive Sandbox

This project includes a live, interactive sandbox to demonstrate the SDK's functionality without any setup.

**How to use it:**

1.  Open the `index.html` file in your web browser.
2.  The page will load a demo UI where you can:
    *   Enter a test API key.
    *   Modify the sample customer JSON data.
    *   Click "Get Prediction" to see the (mocked) API response.

This provides a tangible, interactive experience that proves the SDK is well-designed and developer-friendly.

## Installation

To use this SDK, simply import the `LogisticsAPI` class from the `logistics-sdk.js` file into your project.

```javascript
import { LogisticsAPI } from './logistics-sdk.js';
```

## Usage

Here is a complete example of how to use the SDK to predict customer churn:

```javascript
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
```
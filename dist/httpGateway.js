"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.httpGateway = void 0;
const undici_1 = require("undici");
const dispatcher = new undici_1.Agent({
    headersTimeout: 45000,
    bodyTimeout: 60000
});
class HttpGateway {
    async fetchData(url, method, requestBody, headersAdded, apiKey) {
        console.log("=== FETCHING ===");
        console.log("URL:", url);
        console.log("METHOD:", method);
        console.log("REQUEST BODY:", requestBody);
        const fetchOptions = {
            method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
                ...headersAdded
            },
            signal: AbortSignal.timeout(45000),
            dispatcher,
            ...(requestBody && { body: JSON.stringify(requestBody) })
        };
        const response = await (0, undici_1.fetch)(url, fetchOptions);
        if (!response.ok) {
            const errorBody = await response.json();
            console.log("HTTP error:", errorBody);
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response;
    }
}
exports.httpGateway = new HttpGateway();
//# sourceMappingURL=httpGateway.js.map
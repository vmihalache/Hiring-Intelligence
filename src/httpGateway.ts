import { Agent, fetch } from "undici";

const dispatcher = new Agent({
    headersTimeout: 45000,
    bodyTimeout: 60000
});

class HttpGateway {
    async fetchData(
        url: string,
        method: string,
        requestBody?: {},
        headersAdded?: {},
        apiKey?: string
    ): Promise<any> {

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

        const response = await fetch(url, fetchOptions);

        if (!response.ok) {
            const errorBody = await response.json();
            console.log("HTTP error:", errorBody);
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return response;
    }
}

export const httpGateway = new HttpGateway();
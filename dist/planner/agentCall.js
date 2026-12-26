"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkResponseMethod = void 0;
const plannerStaticConsts_1 = require("./plannerStaticConsts");
const agentData_1 = require("../agentData");
const stateManagement_1 = require("../stateManagement");
const euroStatAPIDataSets_1 = require("../euroStatAPI/euroStatAPIDataSets");
const euroStatAPIDataSets_2 = require("../euroStatAPI/euroStatAPIDataSets");
require('dotenv').config();
let counter = 0;
const agentRunner = async (agentMessage, state) => {
    // console.log("=== Agent Runner ===");
    // console.log("number of times run")
    agentData_1.geminiObject["messages"] = [
        agentMessage,
        {
            role: "user",
            content: JSON.stringify({
                userQuestion: state?.userQuestion,
                statistics: state?.statistics,
                employmentDataSets: euroStatAPIDataSets_1.empliymentDataSets,
                itDataSets: euroStatAPIDataSets_2.itDataSets
            })
        }
    ];
    // console.log("=== Agent is getting ===");
    // console.log(JSON.stringify({
    //     userQuestion: state?.userQuestion,
    //     statistics: state?.statistics,
    //     employmentDataSets: empliymentDataSets,
    //     itDataSets: itDataSets
    // }, null, 2));
    const getAgentResponse = async () => {
        // console.log("agent call in agentRunner")
        // console.log("DECISION ON ENTRY:", state?.decision);
        const data = await (0, stateManagement_1.basicAgentCall)(agentMessage, state, agentData_1.geminiObject, agentData_1.geminiContentPath, process.env.ProdGeminiEndpoint, process.env.GEMINI_API_KEY);
        console.log("=== State in the beginning of AgentCall ===");
        console.log(state);
        // const responseText = await agentResponse.text();
        // console.log("Agent Response: ", data);
        // const data: { choices?: Array<{ message?: { content?: string }, finish_reason?: string }> } = JSON.parse(JSON.stringify(agentResponse.analysis));
        // return agentResponse.analysis.then(async (data: { choices?: Array<{ message?: { content?: string }, finish_reason?: string }> }) => {
        // console.log("=== Agent Response Data ===");
        // console.log(data.finishReason1);
        let finishReason1 = data.finishReason1;
        let result = data.analysis || "";
        // console.log("=== Agent Response ===");
        // console.log("Finish Reason: ", finishReason1);
        // console.log("Result: ", result);
        if (result != "") {
            return { finishReason: finishReason1, result: result, analysis: data.analysis };
        }
        if (result == "" && counter < 2) {
            //  console.log("Agent response is empty. Retrying... Attempt:", counter + 1);
            counter++;
            return await getAgentResponse();
        }
        else {
            throw new Error("Agent response is empty after multiple attempts.");
        }
    };
    return getAgentResponse();
};
const checkResponseMethod = async (state) => {
    console.log("=== KeysDontMatch in the beginning of checkResponseMethod  ===");
    console.log(state.keysDontMatch);
    const checkResponse = await agentRunner(plannerStaticConsts_1.classifyMessage, state);
    //  console.log("REACHED AFTER HELPER DEFINITION");
    //  console.log("CHECK RESPONSE RECEIVED:", checkResponse);
    //  console.log("CHECK RESPONSE TYPE:", typeof checkResponse);
    //  console.log("REACHED BEFORE HELPER DEFINITION");
    const confirmMetricIsInDataSets = (intent, metric, datasets) => {
        const allDataSetKeywords = [...Object.values(datasets.keywords)];
        let localMetricValue;
        if (metric.hasOwnProperty("jsonWithStatisticsData")) {
            localMetricValue = metric.jsonWithStatisticsData.metrics;
        }
        else {
            localMetricValue = metric;
        }
        // console.log("=== Confirm Metric Is In Data Sets ===");
        // console.log(localMetricValue)
        // console.log("check response confirm")
        // console.log("intent", intent)
        // console.log("metric", metric)
        // console.log("datasets", datasets)
        // console.log("allDataSetKeywords", allDataSetKeywords)
        // console.log("dataset keywords:", allDataSetKeywords);
        // console.log("requested metrics:", metric);
        //     console.log("check1", allDataSetKeywords.some(
        // metricInDaset => typeof metricInDaset === "string"))
        // allDataSetKeywords.some(
        // metricInDaset => {
        //     if (typeof metricInDaset === "string") {
        // metricInDaset.trim().split(",").some(
        //     word => console.log("check2", word)
        // )}
        // })
        // Object.values(datasets).some(
        // innerDataSet => typeof innerDataSet === "string" && innerDataSet.includes(intent)))
        if (allDataSetKeywords.some(metricInDaset => typeof metricInDaset === "string" && localMetricValue.length === 1 && metricInDaset.trim().split(",").some((wordArray) => localMetricValue.includes(wordArray.trim())))) {
            // console.log("=== Confirm Metric Is In Data Sets2 ===");
            //         console.log(Object.values(datasets).some(
            // innerDataSet => typeof innerDataSet === "string" && innerDataSet.includes(intent)))
            return Object.values(datasets).some(innerDataSet => typeof innerDataSet === "string" && innerDataSet.includes(intent));
        }
    };
    //  console.log("=== Check Response ===");
    //  console.log(checkResponse)  
    let responseText = typeof checkResponse === "string" ? checkResponse : JSON.stringify(checkResponse);
    //  console.log("=== Response Text ===");
    //  console.log(responseText)
    const thoughtMatch = responseText.match(/<thought>([\s\S]*?)<\/thought>/i);
    const thoughts = thoughtMatch ? thoughtMatch[1]?.trim() : null;
    //   console.log("=== Thoughts Extracted ===");
    //   console.log(thoughts);
    // 2. Strip the <thought> block and any markdown code fences (```json ... ```)
    const cleanJsonString = responseText
        .replace(/<thought>[\s\S]*?<\/thought>/gi, "")
        .replace(/```json\s*|\s*```/gi, "")
        .trim();
    let jso = JSON.parse(cleanJsonString).result;
    //  console.log("JSO VALUE:", jso);
    //  console.log("=== JSON Check Response2 ===");
    //  console.log("checkThis", JSON.parse(jso))
    //  console.log(state.statistics)
    //  console.log(JSON.parse(responseText.replace(/```json|```/g, '').trim()))
    //  console.log(JSON.parse(jso).valid)
    //  console.log(state.keysDontMatch)
    //  console.log("check conditions")
    //  console.log("keysDontMatch:", state.keysDontMatch);
    //  console.log("statistics is array:", Array.isArray(state.statistics));
    // //  console.log("statistics intent:",((state.statistics as Record<string, unknown>[][])[0][0]).intent);
    //  console.log("metrics:", JSON.parse(jso).jsonWithStatisticsData.metrics);
    state.decision = "fetch";
    if (Array.isArray(state.statistics) &&
        Array.isArray(state.statistics[0]) &&
        state.statistics[0][0] !== undefined) {
        const intent = state.statistics[0][0].intent;
        //     console.log("=== REUSE DIAGNOSTICS ===");
        // console.log("keysDontMatch:", state.keysDontMatch);
        // console.log("statistics:", JSON.stringify(state.statistics));
        // console.log("intent:", intent);
        // console.log("requested metrics:", JSON.parse(jso).jsonWithStatisticsData.metrics);
        // console.log("Gemini reuseFetch:", JSON.parse(jso).reuseFetch);
        // console.log("keysDontMatch check:", state.keysDontMatch === false);
        // console.log("intent check:", typeof intent === "string");
        // console.log("metrics check:", Array.isArray(JSON.parse(jso).jsonWithStatisticsData.metrics));
        const datasetMatchForempliymentDataSets = typeof intent === "string"
            ? confirmMetricIsInDataSets(intent, JSON.parse(jso).jsonWithStatisticsData.metrics, euroStatAPIDataSets_1.empliymentDataSets)
            : false;
        const datasetMatchForitDataSets = typeof intent === "string"
            ? confirmMetricIsInDataSets(intent, JSON.parse(jso).jsonWithStatisticsData.metrics, euroStatAPIDataSets_2.itDataSets)
            : false;
        // console.log("dataset match for itDataSets :", datasetMatchForitDataSets);   
        // console.log("dataset match for empliymentDataSets :", datasetMatchForempliymentDataSets);
        if (state.keysDontMatch === false
            && typeof intent === "string"
            && Array.isArray(JSON.parse(jso).jsonWithStatisticsData.metrics)
            && JSON.parse(jso).reuseFetch === "reuse"
            &&
                (confirmMetricIsInDataSets(intent, JSON.parse(jso).jsonWithStatisticsData.metrics, euroStatAPIDataSets_1.empliymentDataSets)
                    ||
                        confirmMetricIsInDataSets(intent, JSON.parse(jso).jsonWithStatisticsData.metrics, euroStatAPIDataSets_2.itDataSets)
                            && JSON.parse(jso).reuseFetch === "reuse")) {
            //     console.log("dataset match:", confirmMetricIsInDataSets(
            //     intent,
            //     JSON.parse(jso).jsonWithStatisticsData.metrics,
            //     empliymentDataSets
            // )
            // );
            state.decision = "reuse";
        }
        //  console.log("=== Decision ===");
        //  console.log(state.decision)
        //  console.log(jso.reuseFetch)
        // let jso = JSON.parse(responseText).trim().result
        try {
            JSON.parse(jso);
        }
        catch (error) {
            console.error("Error parsing JSON:", error);
            console.error("Response content:", checkResponse);
            throw error; // Rethrow the error after logging
        }
    }
    console.log("FINAL JSO:", jso);
    console.log("JSO IS TRUTHY:", Boolean(jso));
    if (jso) {
        console.log("=== JSON Check Response ===");
        // console.log(jso)
        console.log(JSON.parse(jso));
        // console.log("RETURNING FROM checkResponseMethod");
        return JSON.parse(jso);
    }
};
exports.checkResponseMethod = checkResponseMethod;
//# sourceMappingURL=agentCall.js.map
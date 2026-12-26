"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.basicAgentCall = exports.graphStateChannelsChannels = void 0;
exports.shouldContinue = shouldContinue;
exports.contextLoader = contextLoader;
exports.writer = writer;
const httpGateway_1 = require("./httpGateway");
const agentData_1 = require("./agentData");
require('dotenv').config();
function shouldContinue(state) {
    console.log("Routing decision value in shouldContinue :", state.decision);
    return state.decision;
}
exports.graphStateChannelsChannels = {
    statistics: {
        value: (currentStatistics, newStatistics) => newStatistics ?? currentStatistics,
        default: () => []
    },
    analysis: {
        reducer: (_, newAnalysis) => newAnalysis,
        default: () => ""
    },
    userQuestion: {
        reducer: (currentQuestions, newQuestion) => typeof newQuestion === "string"
            ? [...(currentQuestions ?? []), newQuestion].slice(-2)
            : currentQuestions ?? [],
        default: () => []
    },
    isQuestionRelevantToGraph: {
        reducer: (_, newIsQuestionRelevantToGraph) => newIsQuestionRelevantToGraph,
        default: () => false
    },
    decision: {
        reducer: (_, newDecision) => newDecision,
        default: () => "fetch"
    },
    plannerResponse: {
        reducer: (_, newPlannerResponse) => newPlannerResponse,
        default: () => ({
            jsonWithStatisticsData: {}
        })
    },
    error: {
        reducer: (_, newError) => newError,
        default: () => ""
    },
    keysDontMatch: {
        reducer: (_, newKeysDontMatch) => newKeysDontMatch,
        default: () => false
    },
    plannerValidator: {
        reducer: (_, newPlannerValidator) => newPlannerValidator,
        default: () => ({})
    }
};
const basicAgentCall = async (agentMessage, state, agentObject, contentPath, agentProdEndpoint, apiKey) => {
    // console.log(agentProdEndpoint)
    // console.log(agentObject)
    if (!agentProdEndpoint) {
        throw new Error("Missing agentProdEndpoint in basicAgentCall");
    }
    const endpoint = agentProdEndpoint;
    const agentResponse = await httpGateway_1.httpGateway.fetchData(endpoint, "POST", agentObject, { "x-goog-api-key": apiKey }, apiKey);
    console.log("agentResponse after  httpGateway.fetchDatain state Management");
    return agentResponse.json().then(async (data) => {
        console.log("GEMINI RAW DATA:");
        console.dir(data, { depth: null });
        const content = await contentPath?.(data);
        console.log("GEMINI EXTRACTED CONTENT:", content);
        console.log("GEMINI THOUGHTS:", data?.candidates?.[0]?.content?.parts?.filter((part) => part.thought));
        console.log(data?.choices?.[0].finish_reason);
        // const rawContent = data.choices?.[0]?.message?.content ?? data.message?.content ?? "";
        return {
            analysis: content?.trim() ?? "No analysis available.",
            userQuestion: state?.userQuestion,
            finishReason1: data?.choices?.[0]?.finish_reason
        };
    });
};
exports.basicAgentCall = basicAgentCall;
async function contextLoader(state, config) {
    if (new Set(state.userQuestion).size === state.userQuestion.length) {
        console.log("contextLoader, new Set(state.userQuestion).size === state.userQuestion.length. reuseFetch: fetch");
        return {
            userQuestion: state.userQuestion,
            decision: "fetch",
            keysDontMatch: false,
            plannerResponse: {
                ...state.plannerResponse,
                reuseFetch: "fetch",
            },
            analysis: ""
        };
    }
    else {
        console.log("contextLoader,  WHERE THIS IS FALSE new Set(state.userQuestion).size === state.userQuestion.length.  keysDontMatch: false");
        return {
            userQuestion: state.userQuestion,
            decision: state.decision,
            analysis: "",
            keysDontMatch: false
        };
    }
    ;
}
async function writer(state) {
    console.log("state at the beginning of the writer");
    // console.log("WRITER EXECUTION:", Date.now());
    // console.log("WRITER THREAD:", state.userQuestion);
    // console.log(state.statistics)
    // console.log("writer is being run")
    agentData_1.qwen2bObject["messages"] = [(0, agentData_1.writerMessage)(state), { role: "user", content: JSON.stringify(state.statistics) }];
    // qwen2bObject["messages"] = [writerMessage, {role: "user", content: userContent(state)}]; 
    console.log(state);
    // console.log(qwen2bObject)
    if (state.decision === "invalid") {
        const validationReason = state.plannerResponse.jsonWithStatisticsData?.valid === false
            ? state.plannerResponse.jsonWithStatisticsData.reason
            : "";
        const datasetReason = state.plannerResponse.reuseFetch === "invalid" &&
            state.keysDontMatch === true
            ? "keysDontMatch"
            : "";
        console.log("if state decision is invalid in writer");
        // console.log("check writer")
        // console.log("reuseFetch:", state.plannerResponse.reuseFetch);
        console.log("keysDontMatch:", state.keysDontMatch);
        // console.log(validationReason)
        // console.log(datasetReason)
        // console.log(state.plannerResponse.jsonWithStatisticsData.reason)
        const reason = [validationReason, datasetReason].filter(Boolean).join(", ");
        throw reason || "Invalid planner response";
    }
    console.log("agent call in writer");
    const writerResponse = await (0, exports.basicAgentCall)((0, agentData_1.writerMessage)(state), state, agentData_1.qwen2bObject, agentData_1.ollamaContentPath, process.env.ProdGroqEndpoint, process.env.GROQ_API_KEY);
    // console.log(writerResponse)
    console.log("=== Writer Response ===");
    console.log(state.keysDontMatch);
    return {
        analysis: writerResponse.analysis,
        // isQuestionRelevantToStatistics: state.isQuestionRelevantToStatistics,
        userQuestion: state.userQuestion,
        keysDontMatch: state.keysDontMatch
    };
}
//# sourceMappingURL=stateManagement.js.map
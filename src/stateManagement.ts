import {END, StateGraph, StateGraphArgs } from "@langchain/langgraph";
import { httpGateway } from "./httpGateway";
import {qwen2bObject, geminiObject, ollamaContentPath, geminiContentPath, openrouterObject, openrouterContentPath, contextLoaderMessage, writerMessage} from "./agentData"
require('dotenv').config()

export interface GraphState {
    statistics: Array<Record<string, unknown>> | Record<string, unknown> | Record<string, unknown>[][];
    analysis: string;
    userQuestion: string[]
    // isQuestionRelevantToStatistics: "plannerService" | "writer"
    isQuestionRelevantToGraph: boolean
    decision: "reuse" | "fetch"  | "invalid",
    error?: string;
    keysDontMatch: boolean;
    plannerValidator: {}
    plannerResponse: {
    reuseFetch?: "reuse" | "fetch" | "invalid";
    jsonWithStatisticsData: {
        countries?: string[];
        years?: (number | string | number[])[];
        metrics?: string[];
        reason?: string;
        valid?: boolean;
    };
}
}   

export function shouldContinue(state: GraphState) {
    console.log("Routing decision value in shouldContinue :", state.decision);
    return state.decision 
}


export const graphStateChannelsChannels: StateGraphArgs<GraphState>["channels"] = {
    statistics: {
     value: (currentStatistics, newStatistics) => newStatistics ?? currentStatistics,
  default: () => []
},
  analysis: {
    reducer: (_, newAnalysis) => newAnalysis,
    default: () => ""
},
userQuestion: {
    reducer: (currentQuestions, newQuestion) =>
        typeof newQuestion === "string"
            ? [...(currentQuestions ?? []), newQuestion].slice(-2)
            : currentQuestions ?? [],
    default: () => []
},
   isQuestionRelevantToGraph: {
    reducer: (_, newIsQuestionRelevantToGraph: boolean) => newIsQuestionRelevantToGraph,
    default: () => false
},
decision: {
    reducer: (_, newDecision: "reuse" | "fetch" | "invalid") => newDecision,
    default: () => "fetch"
},
plannerResponse: {
    reducer: (_, newPlannerResponse: any) => newPlannerResponse,
    default: () => ({
        jsonWithStatisticsData: {}
    })
},
error: {
    reducer: (_, newError: string) => newError,
    default: () => ""   
},
keysDontMatch: {
    reducer: (_, newKeysDontMatch: boolean) => newKeysDontMatch,
    default: () => false
},
plannerValidator: {
    reducer: (_, newPlannerValidator: any) => newPlannerValidator,
    default: () => ({}) 
}
}
export const basicAgentCall = async (agentMessage: any, state?: Partial<GraphState>, agentObject?: any, contentPath?: (data: any) => string | Promise<string>, agentProdEndpoint?: string, apiKey?: string) => {
   
    // console.log(agentProdEndpoint)
    // console.log(agentObject)

    if (!agentProdEndpoint) {
        throw new Error("Missing agentProdEndpoint in basicAgentCall");
    }

    const endpoint = agentProdEndpoint;
    const agentResponse = await httpGateway.fetchData(
      endpoint,
      "POST",
      agentObject,
      { "x-goog-api-key": apiKey },
      apiKey
    );
        console.log("agentResponse after  httpGateway.fetchDatain state Management")
        return agentResponse.json().then(async (data: any) => {
            console.log("GEMINI RAW DATA:");
            console.dir(data, { depth: null });
            const content = await contentPath?.(data);
            console.log("GEMINI EXTRACTED CONTENT:", content);
            console.log(
  "GEMINI THOUGHTS:",
  data?.candidates?.[0]?.content?.parts?.filter((part: any) => part.thought)
);
            console.log(data?.choices?.[0].finish_reason)

            // const rawContent = data.choices?.[0]?.message?.content ?? data.message?.content ?? "";
            return {
                analysis: content?.trim() ?? "No analysis available.",
                userQuestion: state?.userQuestion,  
                finishReason1: data?.choices?.[0]?.finish_reason
    }
})
}

export async function contextLoader(state: GraphState, config: any){
 
        if (new Set(state.userQuestion).size === state.userQuestion.length) {  
            console.log("contextLoader, new Set(state.userQuestion).size === state.userQuestion.length. reuseFetch: fetch")
        return {
        userQuestion: state.userQuestion,
        decision: "fetch",
        keysDontMatch: false,
        plannerResponse: {
            ...state.plannerResponse,
            reuseFetch: "fetch",
        },
        analysis: ""
    }
}
        else {
             console.log("contextLoader,  WHERE THIS IS FALSE new Set(state.userQuestion).size === state.userQuestion.length.  keysDontMatch: false")
            return {
                 userQuestion: state.userQuestion,
        decision: state.decision,
        analysis: "",
        keysDontMatch: false
        }
    };
}

export async function writer(state: GraphState) {
    console.log("state at the beginning of the writer")
    // console.log("WRITER EXECUTION:", Date.now());
    // console.log("WRITER THREAD:", state.userQuestion);
    // console.log(state.statistics)
    // console.log("writer is being run")
    qwen2bObject["messages"] = [writerMessage(state), {role: "user", content: JSON.stringify(state.statistics)}];
    // qwen2bObject["messages"] = [writerMessage, {role: "user", content: userContent(state)}]; 
    console.log(state)
    // console.log(qwen2bObject)
    if (state.decision === "invalid") {
    const validationReason =
        state.plannerResponse.jsonWithStatisticsData?.valid === false
            ? state.plannerResponse.jsonWithStatisticsData.reason
            : "";

  const datasetReason =
    state.plannerResponse.reuseFetch === "invalid" &&
    state.keysDontMatch === true
        ? "keysDontMatch"
        : "";

        console.log("if state decision is invalid in writer")    
    // console.log("check writer")
    // console.log("reuseFetch:", state.plannerResponse.reuseFetch);
    console.log("keysDontMatch:", state.keysDontMatch);
    // console.log(validationReason)
    // console.log(datasetReason)
    // console.log(state.plannerResponse.jsonWithStatisticsData.reason)

    const reason = [validationReason, datasetReason].filter(Boolean).join(", ");
    

    throw reason || "Invalid planner response";
}
    console.log("agent call in writer")
    const writerResponse = await basicAgentCall(writerMessage(state), state, qwen2bObject, ollamaContentPath, process.env.ProdGroqEndpoint, process.env.GROQ_API_KEY);    
    // console.log(writerResponse)
    console.log("=== Writer Response ===");
    console.log(state.keysDontMatch)
    return {
        analysis: writerResponse.analysis,
        // isQuestionRelevantToStatistics: state.isQuestionRelevantToStatistics,
        userQuestion: state.userQuestion,
        keysDontMatch: state.keysDontMatch
    }
}
    




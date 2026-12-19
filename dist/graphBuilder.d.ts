import { StateGraph } from "@langchain/langgraph";
export declare const graphBuilder: StateGraph<unknown, import("./stateManagement").GraphState, Partial<import("./stateManagement").GraphState>, "__start__" | "writer" | "contextLoader" | "plannerService" | "plannerDecision" | "plannerServiceWithValidation" | "validationCheckerInitial" | "validationCheckerFinal", import("@langchain/langgraph").StateDefinition, import("@langchain/langgraph").StateDefinition, import("@langchain/langgraph").StateDefinition, {
    contextLoader: Partial<import("./stateManagement").GraphState>;
    writer: {
        analysis: any;
        userQuestion: string[];
        keysDontMatch: boolean;
    };
    plannerService: Partial<import("./stateManagement").GraphState>;
    plannerDecision: Partial<import("./stateManagement").GraphState>;
    plannerServiceWithValidation: Partial<import("./stateManagement").GraphState>;
    validationCheckerInitial: {
        plannerResponse: {
            reuseFetch?: "reuse" | "fetch" | "invalid";
            jsonWithStatisticsData: {
                countries?: string[];
                years?: (number | string | number[])[];
                metrics?: string[];
                reason?: string;
                valid?: boolean;
            };
        };
        plannerValidator: {};
        decision: "reuse" | "fetch" | "invalid";
    };
    validationCheckerFinal: {
        plannerResponse: {
            reuseFetch?: "reuse" | "fetch" | "invalid";
            jsonWithStatisticsData: {
                countries?: string[];
                years?: (number | string | number[])[];
                metrics?: string[];
                reason?: string;
                valid?: boolean;
            };
        };
        plannerValidator: {};
        decision: "reuse" | "fetch" | "invalid";
    };
}, unknown, unknown>;
export declare const intelligenceGraph: import("@langchain/langgraph").CompiledStateGraph<{
    statistics: Array<Record<string, unknown>> | Record<string, unknown> | Record<string, unknown>[][];
    analysis: string;
    userQuestion: string[];
    isQuestionRelevantToGraph: boolean;
    decision: "reuse" | "fetch" | "invalid";
    error?: string;
    keysDontMatch: boolean;
    plannerValidator: {};
    plannerResponse: {
        reuseFetch?: "reuse" | "fetch" | "invalid";
        jsonWithStatisticsData: {
            countries?: string[];
            years?: (number | string | number[])[];
            metrics?: string[];
            reason?: string;
            valid?: boolean;
        };
    };
}, {
    statistics?: Array<Record<string, unknown>> | Record<string, unknown> | Record<string, unknown>[][];
    analysis?: string;
    userQuestion?: string[];
    isQuestionRelevantToGraph?: boolean;
    decision?: "reuse" | "fetch" | "invalid";
    error?: string;
    keysDontMatch?: boolean;
    plannerValidator?: {};
    plannerResponse?: {
        reuseFetch?: "reuse" | "fetch" | "invalid";
        jsonWithStatisticsData: {
            countries?: string[];
            years?: (number | string | number[])[];
            metrics?: string[];
            reason?: string;
            valid?: boolean;
        };
    };
}, "__start__" | "writer" | "contextLoader" | "plannerService" | "plannerDecision" | "plannerServiceWithValidation" | "validationCheckerInitial" | "validationCheckerFinal", import("@langchain/langgraph").StateDefinition, import("@langchain/langgraph").StateDefinition, import("@langchain/langgraph").StateDefinition, {
    contextLoader: Partial<import("./stateManagement").GraphState>;
    writer: {
        analysis: any;
        userQuestion: string[];
        keysDontMatch: boolean;
    };
    plannerService: Partial<import("./stateManagement").GraphState>;
    plannerDecision: Partial<import("./stateManagement").GraphState>;
    plannerServiceWithValidation: Partial<import("./stateManagement").GraphState>;
    validationCheckerInitial: {
        plannerResponse: {
            reuseFetch?: "reuse" | "fetch" | "invalid";
            jsonWithStatisticsData: {
                countries?: string[];
                years?: (number | string | number[])[];
                metrics?: string[];
                reason?: string;
                valid?: boolean;
            };
        };
        plannerValidator: {};
        decision: "reuse" | "fetch" | "invalid";
    };
    validationCheckerFinal: {
        plannerResponse: {
            reuseFetch?: "reuse" | "fetch" | "invalid";
            jsonWithStatisticsData: {
                countries?: string[];
                years?: (number | string | number[])[];
                metrics?: string[];
                reason?: string;
                valid?: boolean;
            };
        };
        plannerValidator: {};
        decision: "reuse" | "fetch" | "invalid";
    };
}, unknown, unknown, []>;
//# sourceMappingURL=graphBuilder.d.ts.map
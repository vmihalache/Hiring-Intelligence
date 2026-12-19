import { GraphState } from "../stateManagement";
export declare const plannerDecision: (state: GraphState) => Promise<{
    userQuestion: string[];
    statistics: never[];
    decision: string;
    analysis: string;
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
    keysDontMatch: boolean;
} | {
    statistics: Record<string, unknown>[] | Record<string, unknown>[][];
    userQuestion: string[];
    decision: "reuse";
    analysis: string;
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
    keysDontMatch: boolean;
} | {
    statistics: Record<string, unknown> | Record<string, unknown>[] | Record<string, unknown>[][];
    analysis: string;
    userQuestion: string[];
    decision: "fetch";
    keysDontMatch: boolean;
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
} | {
    userQuestion: string[];
    statistics: Record<string, unknown> | Record<string, unknown>[] | Record<string, unknown>[][];
    decision: "invalid";
    analysis: string;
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
    keysDontMatch: boolean;
}>;
//# sourceMappingURL=plannerDecision.d.ts.map
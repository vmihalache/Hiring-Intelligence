import { GraphState } from "../stateManagement";
export declare const plannerDecision: (state: GraphState) => Promise<{
    statistics: never[];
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
} | {
    decision: "fetch";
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
    statistics?: never;
} | {
    statistics: Record<string, unknown>[] | Record<string, unknown>[][];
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
}>;
//# sourceMappingURL=plannerDecision.d.ts.map
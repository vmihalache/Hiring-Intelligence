import type { GraphState } from '../stateManagement';
export declare const plannerService: (state: GraphState) => Promise<{
    plannerValidator: {
        numberOfCountries: boolean;
        minimumYear: boolean;
        metricExists: boolean;
        keysDontMatch: boolean;
    };
    plannerResponse: {
        reuseFetch: "reuse" | "fetch" | "invalid" | undefined;
        jsonWithStatisticsData: {
            countries?: string[];
            years?: (number | string | number[])[];
            metrics?: string[];
            reason?: string;
            valid?: boolean;
        };
    };
    decision: "reuse" | "fetch" | "invalid";
}>;
//# sourceMappingURL=plannerValidator.d.ts.map
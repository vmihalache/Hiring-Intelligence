import { GraphState } from '../stateManagement';
export declare const plannerServiceWithValidation: (state: GraphState) => Promise<{
    keysDontMatch: boolean;
    statistics?: never;
    userQuestion?: never;
    decision?: never;
    plannerValidator?: never;
    plannerResponse?: never;
} | {
    statistics: {
        [country: string]: string | {
            [labelorYears: string]: number;
        };
        intent?: string;
        description?: string;
        time?: string;
    }[][];
    userQuestion: string[];
    decision: "fetch" | "invalid";
    plannerValidator: {};
    plannerResponse: {
        reuseFetch: string;
        jsonWithStatisticsData: {
            countries?: string[];
            years?: (number | string | number[])[];
            metrics?: string[];
            reason?: string;
            valid?: boolean;
        };
    };
    keysDontMatch?: never;
} | {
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
    decision: "fetch" | "invalid";
    plannerValidator: {
        keysDontMatch: boolean;
    };
    keysDontMatch?: never;
    statistics?: never;
    userQuestion?: never;
}>;
//# sourceMappingURL=plannerIEuroStatIntegration.d.ts.map
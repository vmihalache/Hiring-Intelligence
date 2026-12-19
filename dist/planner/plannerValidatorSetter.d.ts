import { GraphState } from "../stateManagement";
export declare const validationChecker: (state: GraphState) => {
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
//# sourceMappingURL=plannerValidatorSetter.d.ts.map
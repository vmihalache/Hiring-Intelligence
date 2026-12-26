import { GraphState } from "../stateManagement";

export const plannerDecision = async (state: GraphState) => {
    console.log("=== Planner Decision At the beginning ===");
    console.log("Current decision:", state.decision);
    console.log("Keys don't match:", state.keysDontMatch);
    console.log("Planner validator:", state.plannerValidator);

    // 1. Override fetch if the requested metric is unsupported
    // 1. Reject invalid requests
    if (
        state.plannerResponse.reuseFetch === "invalid" ||
        !state.plannerResponse.jsonWithStatisticsData?.valid
    ) {
        return {
            statistics: [],
            decision: "invalid" as const,
            analysis: state.analysis,
            plannerResponse: state.plannerResponse,
            keysDontMatch: state.keysDontMatch
        };
    }

    // 2. Respect the latest fetch decision
    if (state.plannerResponse.reuseFetch === "fetch") {
        return {
            decision: "fetch" as const,
            analysis: "",
            plannerResponse: state.plannerResponse,
            keysDontMatch: state.keysDontMatch
        };
    }

    // 3. Reuse only when the agent explicitly requests it
    if (
        state.plannerResponse.reuseFetch === "reuse" &&
        Array.isArray(state.statistics) &&
        state.statistics.length > 0
    ) {
        return {
            statistics: state.statistics,
            decision: "reuse" as const,
            analysis: state.analysis,
            plannerResponse: state.plannerResponse,
            keysDontMatch: state.keysDontMatch
        };
    }

    // 4. No usable existing statistics
    return {
        decision: "fetch" as const,
        analysis: "",
        plannerResponse: state.plannerResponse,
        keysDontMatch: state.keysDontMatch
    };
};
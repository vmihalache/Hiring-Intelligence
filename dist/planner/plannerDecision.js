"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.plannerDecision = void 0;
const plannerDecision = async (state) => {
    console.log("=== Planner Decision At the beginning ===");
    console.log("Current decision:", state.decision);
    console.log("Keys don't match:", state.keysDontMatch);
    console.log("Planner validator:", state.plannerValidator);
    // 1. Override fetch if the requested metric is unsupported
    // 1. Reject invalid requests
    if (state.plannerResponse.reuseFetch === "invalid" ||
        !state.plannerResponse.jsonWithStatisticsData?.valid) {
        return {
            statistics: [],
            decision: "invalid",
            analysis: state.analysis,
            plannerResponse: state.plannerResponse,
            keysDontMatch: state.keysDontMatch
        };
    }
    // 2. Respect the latest fetch decision
    if (state.plannerResponse.reuseFetch === "fetch") {
        return {
            decision: "fetch",
            analysis: "",
            plannerResponse: state.plannerResponse,
            keysDontMatch: state.keysDontMatch
        };
    }
    // 3. Reuse only when the agent explicitly requests it
    if (state.plannerResponse.reuseFetch === "reuse" &&
        Array.isArray(state.statistics) &&
        state.statistics.length > 0) {
        return {
            statistics: state.statistics,
            decision: "reuse",
            analysis: state.analysis,
            plannerResponse: state.plannerResponse,
            keysDontMatch: state.keysDontMatch
        };
    }
    // 4. No usable existing statistics
    return {
        decision: "fetch",
        analysis: "",
        plannerResponse: state.plannerResponse,
        keysDontMatch: state.keysDontMatch
    };
};
exports.plannerDecision = plannerDecision;
//# sourceMappingURL=plannerDecision.js.map
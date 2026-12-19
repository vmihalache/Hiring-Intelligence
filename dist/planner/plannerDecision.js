"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.plannerDecision = void 0;
const plannerDecision = async (state) => {
    console.log("PLANNER DECISION EXECUTED:", Date.now());
    console.log("=== Planner Decision2 ===");
    console.log(state.decision);
    console.log(state.keysDontMatch);
    console.log(state.plannerValidator);
    if (state?.keysDontMatch) {
        console.log("=== Planner Decision4 ===");
        // state.plannerResponse.reason = ` ${state.plannerResponse.reason} ,keysDontMatch`
        state.decision = "invalid";
        console.log("=== Planner Decision3 ===");
        console.log(state.plannerResponse);
        return {
            userQuestion: state.userQuestion,
            statistics: [],
            decision: "invalid",
            analysis: state.analysis,
            plannerResponse: state.plannerResponse,
            keysDontMatch: true
        };
    }
    else {
        // console.log("CURRENT QUESTION:", state.userQuestion);
        // console.log("CURRENT DECISION:", state.decision);
        // console.log("EXISTING STATISTICS:",state.statistics.length);
        console.log("=== Planner Decision Valid===");
        console.log(state.plannerResponse.jsonWithStatisticsData?.valid);
        if (state.plannerResponse.jsonWithStatisticsData?.valid && state.plannerResponse.reuseFetch !== "invalid") {
            console.log("decision:", state.decision);
            console.log("statistics is array:", Array.isArray(state.statistics));
            console.log("statistics length:", state.statistics?.length);
            const checkBool = state.decision !== "fetch" && Array.isArray(state.statistics) && state.statistics.length > 0;
            console.log(checkBool);
            if (state.decision !== "fetch" && Array.isArray(state.statistics) && state.statistics.length > 0) {
                console.log("will this appear");
                // const plannerValidation = await plannerServiceWithValidation(jsonReturnedByAgent, state);
                // console.log("PLANNER VALIDATION RESULT:", JSON.stringify(plannerValidation, null, 2));
                // console.log(plannerValidation)
                state.decision = "reuse";
                console.log("keysDontMatchBottom:", state.keysDontMatch);
                console.log(state.plannerResponse);
                return {
                    statistics: state.statistics,
                    userQuestion: state.userQuestion,
                    decision: state.decision,
                    analysis: state.analysis,
                    plannerResponse: state.plannerResponse,
                    keysDontMatch: state.keysDontMatch
                };
            }
            else {
                state.decision = "fetch";
                console.log("DECISION BEFORE FETCH/REUSE:", state.decision);
                console.log("PLANNER COUNTRIES:", state.plannerResponse.jsonWithStatisticsData?.countries);
                console.log("EXISTING STATISTICS:", JSON.stringify(state.statistics));
                return {
                    statistics: state.statistics,
                    analysis: state.analysis,
                    userQuestion: state.userQuestion,
                    decision: state.decision,
                    keysDontMatch: state.keysDontMatch,
                    plannerResponse: state.plannerResponse,
                };
            }
        }
        else {
            state.decision = "invalid";
            console.log("DECISION BEFORE FETCH/REUSE IN INVALID:", state.decision);
            return {
                userQuestion: state.userQuestion,
                statistics: state.statistics,
                decision: state.decision,
                analysis: state.analysis,
                plannerResponse: state.plannerResponse,
                keysDontMatch: state.keysDontMatch
            };
        }
    }
};
exports.plannerDecision = plannerDecision;
//# sourceMappingURL=plannerDecision.js.map
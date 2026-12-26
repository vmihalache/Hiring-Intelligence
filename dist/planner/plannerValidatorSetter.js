"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validationChecker = void 0;
const validationChecker = (state) => {
    console.log("keysDontMatch At the beginning of validationChecker:", state.keysDontMatch);
    //     console.log("VALIDATION CHECKER EXECUTED:", Date.now());
    //     console.log("=== Planner Validator Checker ===");
    //     console.log(state.plannerValidator)
    //     Object.entries(state.plannerValidator).filter(([rule, passed]) => {
    //     console.log(`Rule: ${rule}, Passed: ${passed}`);
    // })
    const failedRules = Object.entries(state.plannerValidator).filter(([_, passed]) => !passed);
    if (state.keysDontMatch === true &&
        (state.plannerResponse.jsonWithStatisticsData?.metrics?.length ?? 0) > 0) {
        failedRules.push(["keysDontMatch", true]);
    }
    console.log("=== Failed Rules ===", failedRules);
    if (failedRules.length > 0) {
        state.plannerResponse.jsonWithStatisticsData.valid = false;
        console.log("=== Reason for failed rules ===", "Invalid plannerValidator: " + failedRules.map(([rule]) => rule).join(", "));
        state.plannerResponse.jsonWithStatisticsData.reason = "Invalid plannerValidator: " + failedRules.map(([rule]) => rule).join(", ");
    }
    else {
        state.plannerResponse.jsonWithStatisticsData.valid = true;
        state.plannerResponse.jsonWithStatisticsData.reason = "Valid plannerValidator";
    }
    console.log("=== Planner Validator Results ===");
    console.log(state.decision);
    // console.log("reason")
    console.log(state.plannerValidator);
    console.log(state.keysDontMatch);
    // console.log("plannerResponse exists:", state.plannerResponse !== undefined);
    // console.log("plannerResponse raw:", JSON.stringify(state.plannerResponse));
    return {
        plannerResponse: state.plannerResponse,
        plannerValidator: state.plannerValidator,
        decision: state.decision
    };
};
exports.validationChecker = validationChecker;
//# sourceMappingURL=plannerValidatorSetter.js.map
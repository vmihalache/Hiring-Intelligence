"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.plannerService = void 0;
const agentCall_1 = require("./agentCall");
const words_to_numbers_1 = __importDefault(require("words-to-numbers"));
// import { plannerServiceWithValidation } from "./plannerIEuroStatIntegration";
const plannerService = async (state) => {
    console.log("keysDontMat At the beginning of plannerService:", state.keysDontMatch);
    const MaximumCountriesSpecification = {
        check: (jsonReturnedByAgent) => {
            const count = jsonReturnedByAgent?.jsonWithStatisticsData?.countries?.length ?? 0;
            // console.log("=== Countries from Agent Response ===");
            // console.log(count)
            return count < 3;
        }
    };
    const MinimumYearSpecification = {
        check: (jsonReturnedByAgent) => {
            const rawYears = jsonReturnedByAgent?.jsonWithStatisticsData?.years ?? [];
            // console.log("=== Years from Agent Response ===");
            // console.log(rawYears);
            function isNumberArray(yearsProp) {
                return yearsProp.every(item => typeof item === 'number' && !Number.isNaN(item));
            }
            if (!isNumberArray(rawYears) || rawYears.length === 0)
                return false;
            return Math.min(...rawYears) > 2024;
        }
    };
    const MetricExistsSpecification = {
        check: (jsonReturnedByAgent) => {
            return (jsonReturnedByAgent?.jsonWithStatisticsData?.metrics?.length ?? 0) > 0;
        }
    };
    const jsonReturnedByAgent = await (0, agentCall_1.checkResponseMethod)(state) ?? {
        countries: [],
        years: [],
        metrics: [],
        valid: false,
        reason: "No valid response from agent."
    };
    const jsonNormalizer = (jsonToUse) => {
        jsonToUse.jsonWithStatisticsData?.years?.forEach((val, index, arr) => {
            if (typeof val === "string" && (val.includes("last") || val.includes("previous")
                || val.includes("past"))) {
                console.log(val);
                let convertedVal = String((0, words_to_numbers_1.default)(val));
                const match = convertedVal.match(/\d+/);
                console.log("match");
                console.log(typeof convertedVal);
                console.log(match);
                console.log(convertedVal);
                if (match) {
                    console.log(2026 - Number(match[0]));
                    console.log(Array.from({ length: Number(match[0]) }, (_, index) => index + (2026 - Number(match[0]))));
                    let modifiedYearArray = Array.from({ length: Number(match[0]) }, (_, index) => index + (2026 - Number(match[0]) + 1));
                    arr.splice(index, 1, ...modifiedYearArray);
                    console.log(arr);
                }
            }
            else {
                arr[index] = Number(val);
            }
            if (typeof val === "string" && (val.includes("current"))) {
                arr[0] = 2026;
            }
            if (typeof val === "string" && val.includes("ago")) {
                console.log("ago");
                let agoYear = String((0, words_to_numbers_1.default)(val)).match(/\d+/);
                if (agoYear) {
                    // console.log(agoYear)
                    arr[0] = 2026 - Number(agoYear[0]);
                }
            }
            else {
                return arr;
            }
        });
    };
    // console.log("Years after normalization:", jsonReturnedByAgent.jsonWithStatisticsData?.years);
    // console.log("jsonReturnedByAgent")
    // console.log(jsonReturnedByAgent)
    //     console.log("Years before normalization:", jsonReturnedByAgent.jsonWithStatisticsData?.years);
    jsonNormalizer(jsonReturnedByAgent);
    // console.log("Years after normalization:", jsonReturnedByAgent.jsonWithStatisticsData?.years);
    const plannerValidator = {
        "numberOfCountries": MaximumCountriesSpecification.check(jsonReturnedByAgent),
        "minimumYear": MinimumYearSpecification.check(jsonReturnedByAgent),
        "metricExists": MetricExistsSpecification.check(jsonReturnedByAgent),
        // "keysDontMatch": state.keysDontMatch === true
    };
    console.log("=== Planner Validator with state.keysDontMatch === true");
    console.log(plannerValidator);
    return {
        plannerValidator,
        plannerResponse: {
            ...jsonReturnedByAgent,
            reuseFetch: state.plannerResponse.reuseFetch === "reuse" && new Set(state.userQuestion).size === state.userQuestion.length
                ? "reuse"
                : jsonReturnedByAgent.reuseFetch,
        },
        decision: state.plannerResponse.reuseFetch === "reuse"
            ? "reuse"
            : state.decision
    };
};
exports.plannerService = plannerService;
//# sourceMappingURL=plannerValidator.js.map
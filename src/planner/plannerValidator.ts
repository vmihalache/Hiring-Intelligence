import {checkResponseMethod } from "./agentCall";
import { parse } from 'numbers-from-words';
import wordsToNumbers from 'words-to-numbers';
import type { GraphState } from '../stateManagement';
// import { plannerServiceWithValidation } from "./plannerIEuroStatIntegration";

export const plannerService = async (state: GraphState) => {
    console.log("keysDontMat At the beginning of plannerService:", state.keysDontMatch);
    const MaximumCountriesSpecification = {
    check: (jsonReturnedByAgent:typeof state.plannerResponse | undefined) => {
        const count = jsonReturnedByAgent?.jsonWithStatisticsData?.countries?.length ?? 0;
        // console.log("=== Countries from Agent Response ===");
        // console.log(count)
        return count < 3;
    }
};

const MinimumYearSpecification = {
      check: (jsonReturnedByAgent: typeof state.plannerResponse | undefined) => {
        const rawYears = jsonReturnedByAgent?.jsonWithStatisticsData?.years ?? [];
        // console.log("=== Years from Agent Response ===");
        // console.log(rawYears);

        function isNumberArray(yearsProp: unknown[]): yearsProp is number[] {
            return yearsProp.every(item => typeof item === 'number' && !Number.isNaN(item));
        }
        if (!isNumberArray(rawYears) || rawYears.length === 0) return false;
        return Math.min(...rawYears) > 2024;
}
};

const MetricExistsSpecification = {
    check: (jsonReturnedByAgent: typeof state.plannerResponse | undefined) => {
        return (jsonReturnedByAgent?.jsonWithStatisticsData?.metrics?.length ?? 0) > 0;
    }
};

    const jsonReturnedByAgent: typeof state.plannerResponse = await checkResponseMethod(state) ?? {
        countries: [],
        years: [],
        metrics: [],
        valid: false,
        reason: "No valid response from agent."
    };
    const jsonNormalizer = (jsonToUse: typeof state.plannerResponse) => {
        jsonToUse.jsonWithStatisticsData?.years?.forEach((val, index, arr) => {
            if (typeof val === "string" && (val.includes("last") || val.includes("previous")
            || val.includes("past") )) {
            console.log(val)
                let convertedVal = String(wordsToNumbers(val))
                const match = convertedVal.match(/\d+/) 
                console.log("match")
                console.log(typeof convertedVal)
                console.log(match)
                console.log(convertedVal)
                if (match) {
                    console.log(2026 - Number(match[0]))
                    console.log(Array.from({ length: Number(match[0]) }, (_, index) => index + (2026  - Number(match[0]))))
                    let modifiedYearArray = Array.from({ length: Number(match[0]) }, (_, index) => index + (2026  - Number(match[0])+1))
                    arr.splice(index, 1, ...modifiedYearArray);
                    console.log(arr)
                }
            }
            else {
                    arr[index] = Number(val)
                }
            if (typeof val === "string" && (val.includes("current"))) {
                arr[0] = 2026
            }

            if (typeof val === "string" && val.includes("ago")) {
                console.log("ago")
                let agoYear = String(wordsToNumbers(val)).match(/\d+/)
                if (agoYear) {
                // console.log(agoYear)
                arr[0] = 2026 - Number(agoYear[0])
            }
        }
            else {
            return arr
            }
        });
    }
    // console.log("Years after normalization:", jsonReturnedByAgent.jsonWithStatisticsData?.years);
    // console.log("jsonReturnedByAgent")
    // console.log(jsonReturnedByAgent)
    //     console.log("Years before normalization:", jsonReturnedByAgent.jsonWithStatisticsData?.years);
    jsonNormalizer(jsonReturnedByAgent)
    // console.log("Years after normalization:", jsonReturnedByAgent.jsonWithStatisticsData?.years);

    const plannerValidator = {
    "numberOfCountries": MaximumCountriesSpecification.check(jsonReturnedByAgent), 
    "minimumYear": MinimumYearSpecification.check(jsonReturnedByAgent), 
    "metricExists": MetricExistsSpecification.check(jsonReturnedByAgent),
    // "keysDontMatch": state.keysDontMatch === true
}
    console.log("=== Planner Validator with state.keysDontMatch === true");
    console.log(plannerValidator)
return {
    plannerValidator,
    plannerResponse: {
        ...jsonReturnedByAgent,
        reuseFetch: state.plannerResponse.reuseFetch === "reuse" && new Set(state.userQuestion).size === state.userQuestion.length
            ? "reuse"
            : jsonReturnedByAgent.reuseFetch,
    },
     decision: state.plannerResponse.reuseFetch === "reuse"
     ?  "reuse"
        : state.decision
};
}

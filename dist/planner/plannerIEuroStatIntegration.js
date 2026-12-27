"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.plannerServiceWithValidation = void 0;
const eurostatAPI_1 = require("../euroStatAPI/eurostatAPI");
const euroStatAPIDataSets_1 = require("../euroStatAPI/euroStatAPIDataSets");
const country_to_iso_1 = require("country-to-iso");
const plannerServiceWithValidation = async (state) => {
    console.log("keysDontMatch At the beginning of PlannerServiceValidation:", state.keysDontMatch);
    console.log(state.keysDontMatch);
    // console.log("KEYWORDS CURRENT STATE:", JSON.stringify(empliymentDataSets.keywords));
    const metricsArray = state.plannerResponse.jsonWithStatisticsData?.metrics;
    // JSON.stringify(empliymentDataSets.keywords).split(",").map(el => {
    //     console.log(el.trim().toLowerCase())
    // })
    const matchingMetricKeywords = (dataSetObject) => {
        return metricsArray?.filter((a1) => dataSetObject.keywords?.[0]?.split(",").some((a2) => a1.trim().toLowerCase().includes(a2.trim().toLowerCase())) ?? false);
    };
    //    const matchingMetricKeywords = metricsArray?.filter((a1: string) => 
    //    JSON.stringify(empliymentDataSets.keywords).split(",").some(a2 => a1.trim().toLowerCase() == a2.trim().toLowerCase())
    // );
    let euroStatParamaters = state.plannerResponse.jsonWithStatisticsData?.countries?.map((country) => `&geo=${(0, country_to_iso_1.countryToAlpha2)(country)}`) ?? [];
    let euroStatYears = state.plannerResponse.jsonWithStatisticsData?.years?.map((year) => `&time=${year}`) ?? [];
    euroStatParamaters = [...euroStatParamaters, ...euroStatYears];
    //    console.log(euroStatParamaters.join(""))
    //    console.log("matchingMetricKeywords", matchingMetricKeywords)
    const euroStatResult = [];
    const getEuRoStatData = async (dataset) => {
        const shuffleArray = Object.keys(dataset).filter((keyFilter) => keyFilter != "keywords").sort(() => Math.random() - 0.5);
        const euroStatResult = Array.from(shuffleArray.slice(0, 2)).map(key => {
            let euroStatParamatersLocal = euroStatParamaters.slice();
            const splitKey = key.split("");
            if (splitKey[splitKey.length - 1] === "Q") {
                splitKey.splice(-2);
                euroStatParamatersLocal[euroStatParamatersLocal.length - 1] += "-Q1";
                console.log("euroStatParamaters1", euroStatParamatersLocal);
                // console.log("whatToRemove",  euroStatParamatersLocal?[euroStatParamatersLocal.length - 1].split("-")[0])
                console.log("euroStatParamaters2", euroStatParamatersLocal);
            }
            const euroStatAPI = new eurostatAPI_1.EuroStatAPI(euroStatParamatersLocal, splitKey.join(""));
            return euroStatAPI.euroStatApiResponse();
        });
        return await Promise.all(euroStatResult);
    };
    const getDataResult = [];
    const employmentMatches = matchingMetricKeywords(euroStatAPIDataSets_1.empliymentDataSets) ?? [];
    const itMatches = matchingMetricKeywords(euroStatAPIDataSets_1.itDataSets) ?? [];
    if (state.decision == "reuse") {
        console.log(" in PlannerServiceValidation if decision is reuse we return keysDontMatch: state.keysDontMatch ");
        return {
            keysDontMatch: state.keysDontMatch
        };
    }
    if (employmentMatches.length > 0 && state.decision === "fetch") {
        getDataResult.push(getEuRoStatData(euroStatAPIDataSets_1.empliymentDataSets));
    }
    if (itMatches.length > 0 && state.decision === "fetch") {
        getDataResult.push(getEuRoStatData(euroStatAPIDataSets_1.itDataSets));
    }
    // console.log("getDataResult", getDataResult)
    // console.log(state.plannerResponse.jsonWithStatisticsData?.metrics)
    // console.log("employmentMatches", employmentMatches)
    // console.log("itMatches", itMatches)
    console.log("plannserResponse in PlannerServiceValidation after  getDataResult.push");
    console.log(state.plannerResponse);
    if (getDataResult.length > 0) {
        const dataGatheringResults = await Promise.all(getDataResult);
        // console.log("numberOfTimesRun")
        // console.log("euroStatResult length before return:", euroStatResult.length);
        // console.log("euroStatResult2", getDataResult)
        console.log("euroStatResult2", JSON.stringify(dataGatheringResults, null, 2));
        //  qwen2bObject["messages"] = [writerMessage, {role: "user", content: JSON.stringify(euroStatResult)}];
        console.log("return in PlannerServiceValidation after  getDataResult has data. reuseFetch: reuse");
        return {
            statistics: dataGatheringResults,
            userQuestion: state.userQuestion,
            decision: state.decision,
            keysDontMatch: state.keysDontMatch,
            plannerValidator: {
                ...state.plannerValidator,
            },
            plannerResponse: {
                ...state.plannerResponse,
                reuseFetch: "reuse"
            }
        };
    }
    else {
        const keysDontMatch = employmentMatches.length === 0 && itMatches.length === 0;
        console.log("return in PlannerServiceValidation when getDataResult has no data");
        console.log("keysDontMatch:", keysDontMatch);
        return {
            plannerResponse: state.plannerResponse,
            decision: state.decision,
            keysDontMatch,
            plannerValidator: {
                ...state.plannerValidator,
            }
        };
    }
};
exports.plannerServiceWithValidation = plannerServiceWithValidation;
//# sourceMappingURL=plannerIEuroStatIntegration.js.map
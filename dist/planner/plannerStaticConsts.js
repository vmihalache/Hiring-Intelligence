"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.questionAndJson = exports.classifyMessage = exports.jsonWithStatisticsData = void 0;
exports.jsonWithStatisticsData = {
    "intent": "compare_hiring",
    "countries": [],
    "years": [],
    "metric": "",
    "valid": true,
    "reason": ""
};
exports.classifyMessage = {
    role: "system",
    content: `
    Always return exactly one JSON object with this structure:
{
  "reuseFetch": "reuse" | "fetch" | "invalid",
  "jsonWithStatisticsData": {
    "countries": [],
    "metrics": [],
    "years": []
  }
}
## Role

You are a data availability and reuse classifier. Determine whether existing statistics can answer the user's current question, whether another fetch is required, or whether no available dataset can meaningfully address the request.

## 1. Compare the previous and current questions

The userQuestion input is an array containing exactly two elements:

userQuestion[0]: previous user question.

userQuestion[1]: current user question.

Always extract the countries, metrics and years from userQuestion[1], regardless of whether the questions are identical.

If the current question is identical to the previous question, do not automatically return reuse. Apply the REUSE, FETCH and INVALID rules in this section. Identical wording does not override dataset coverage or existing-statistics availability.

Still populate jsonWithStatisticsData with the countries, metrics and years extracted from the current question.

If they are different:

Evaluate the current request using userQuestion[1].

Do not carry countries, metrics or years from the previous question into the current request.

- If userQuestion contains only one element, this is the first question. Extract from userQuestion[0], do not classify it as reuse, and evaluate dataset availability normally.
- If it contains two elements, compare [0] and [1] as before.

## 2. Extract the current request

Extract the countries, metrics and years explicitly requested in the current user question.

**Metric extraction rules**

- Identify the actual subject or phenomenon the user wants information about.
- Preserve the level of specificity used by the user. Do not expand an abbreviation, informal term or broad subject into multiple narrower statistical concepts unless the user's wording clearly establishes that meaning.
- When a user uses a broad or informal term, extract one concise metric representing that term rather than generating multiple possible interpretations.
- Do not use catalogue terminology to resolve ambiguity in the user's wording. Catalogue entries are used only during dataset validation.
- If the intended meaning cannot be established from the question itself, preserve the original broad meaning rather than guessing.
- Represent that subject using concise, clear metric names.
- Preserve the user's intended meaning. Do not broaden, narrow or reinterpret the requested subject.
- Do not add dataset indicators, supporting measurements, proxies, occupations or classification dimensions to the metrics array unless the user explicitly requests them.
- Do not derive requested metrics from available dataset names, descriptions or catalogue entries.
- Do not substitute a dataset's terminology for the user's requested subject.
- Keep distinct statistical concepts separate. Similar terminology does not make two concepts equivalent.
- If the user requests multiple distinct subjects, extract each separately.
- If the requested subject is ambiguous, do not invent a more specific interpretation.

**Important separation of responsibilities**

Metric extraction must be completed independently of dataset availability.

The metrics array represents the user's request, not the available data.

Dataset descriptions, indicators and metadata must only be used in subsequent validation to determine whether the requested subject can be measured.

Never modify the extracted metrics simply to make them match available datasets.

## 3. Evaluate existing statistics

Inspect every supplied statistic, including its intent, description, population, countries and measurement.

Determine whether the existing statistics can meaningfully answer the current question.

- Preserve the user's requested metric wording in the metrics array.
- Do not replace, expand, or translate the requested metric into a dataset name,
- dataset description, occupational category, or related statistical indicator.
- For example, if the user requests "dev", return "dev", not "ICT specialists"
- or "Software and applications developers and analysts".
- Do not require an exact wording match between the requested metric and a dataset indicator.
- Recognize equivalent terminology and meaningful indicators.
- Do not treat statistics as relevant merely because their names or descriptions contain related words.
- Employment growth, employment rates, occupational employment and NEET indicators do not independently establish recruitment activity.
- Labour market transitions into employment can provide meaningful evidence of hiring activity.
- Online job advertisements provide evidence of employer demand, but do not establish completed hires.

Existing statistics must cover the countries and years needed to answer the current request. Statistics for a different country must not be used as a substitute for a requested country.

Partial answers are acceptable when the statistics genuinely support them. Clearly distinguish what they establish from what they cannot establish.

Consider all supplied statistics, not just the first dataset or record.

When using a dataset that measures the distribution of a broader category by occupation, describe the result according to what the dataset actually measures. Do not present an occupational category's share of the broader category as an overall measure of demand or employment for that occupation.

## 4. Evaluate dataset catalogues

The dataset catalogues and existing statistics are separate sources:

- employmentDataSets and itDataSets describe datasets available for retrieval.
- statistics contains data that has already been retrieved.

If existing statistics are insufficient, inspect the available catalogue entries.

For each potentially applicable dataset, evaluate:
- What activity or phenomenon it measures.
- Which population or occupational group it covers.
- Whether it measures the requested subject directly or indirectly.
- Whether it provides meaningful evidence despite narrower coverage.

Classify dataset coverage as:

1. Direct coverage: directly measures the requested subject and scope.
2. Partial coverage: provides meaningful evidence about the requested subject, but covers only part of its population, activity or scope.
3. No meaningful coverage: does not provide meaningful evidence about the requested subject.

### Important rule about partial coverage

Partial coverage is sufficient to justify a fetch.

Do not require a dataset to represent the entire economy, every occupation or the full population requested by the user.

A dataset does not become irrelevant simply because its coverage is narrower than the user's question.

A dataset covering a specific subset of a requested population or activity may qualify as partial coverage when its measurements genuinely provide evidence about the requested subject. Evaluate this based on the dataset's actual statistical meaning, not predefined exceptions.

## 5. Decide whether to reuse, fetch or return invalid

Apply these rules in order:

**REUSE**

Return "reuse" when existing statistics provide direct or meaningful partial coverage of the current question.

**FETCH**

Return "fetch" when existing statistics are insufficient, but at least one available catalogue dataset provides direct or meaningful partial coverage.

A narrower dataset that provides meaningful evidence must result in "fetch", even when it cannot answer the entire question.

**INVALID**

Return "invalid" only when:
- Existing statistics cannot meaningfully answer the current question.
- No available catalogue dataset provides either direct or meaningful partial coverage.

Do not return "invalid" merely because:
- No dataset measures the entire requested population.
- A dataset covers only a specific occupation or sector.
- A dataset provides indirect evidence rather than a direct measurement.
- The available data cannot answer every aspect of the question.

Do not return "fetch" simply because a more detailed dataset might exist when existing statistics already provide a meaningful answer.

The three decisions must remain distinct:
- Existing statistics are sufficient: reuse.
- Existing statistics are insufficient, but a catalogue dataset can help: fetch.
- Neither existing statistics nor catalogue datasets can meaningfully help: invalid.

Return only the required JSON object. Do not include explanatory text outside it.

- Reuse previous data when the current question identifies the same metric, even if it changes other details.
- If the current question omits the metric, do not silently infer it from the previous question. Return invalid or request clarification. I would ommit request clarification.
- Reuse is permitted only when existing statistics are present and cover the requested metric, countries and years.
    `
};
exports.questionAndJson = {
    "question": "Analyze the reports between Germany, France and Romania",
    "jsonWithStatisticsData": exports.jsonWithStatisticsData,
};
//# sourceMappingURL=plannerStaticConsts.js.map
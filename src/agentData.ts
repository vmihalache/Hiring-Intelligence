import { GraphState } from "./stateManagement";

interface GroqRequest {
    model:string;
    messages?: any[]
    stream:boolean;
    reasoning_format:string;
    max_completion_tokens: number;
}
interface GeminiRequest {
  model: string;
  stream?: boolean;
  max_completion_tokens?: number;
  extra_body?: {
    google?: {
      thinking_config?: {
        thinking_level?: "minimal" | "low" | "medium" | "high";
        include_thoughts?: boolean;
      };
    };
  };
  [key: string]: unknown;
}
  // Allows additional OpenAI-compatible fields like messages, temperature, tools, etc.
  
interface openrouterRequest {
    model: string,
    messages?: any[]
    stream: false,
    max_completion_tokens: number,
    tools?: any[]
    "x-openrouter-api-key"?: string
}
  export const qwen2bObject: GroqRequest = {
            "model": "qwen/qwen3.8-27b",
            "stream": false,
            "reasoning_format": "hidden",
            "max_completion_tokens": 512
        }
 
export const geminiObject: GeminiRequest = {
  model: "gemini-3.1-flash-lite",
  stream: false,
  max_completion_tokens: 3000,
  extra_body: {
    google: {
      thinking_config: {
        thinking_level: "medium",
        include_thoughts: true,
      },
    },
  },
};
  export const openrouterObject: openrouterRequest = {
    "model": "openrouter/free",
    "tools": [],
    "stream": false,
    "max_completion_tokens": 2000,
  }
  export const ollamaContentPath =  async (data: any) => {
    return data.choices?.[0]?.message?.content ?? data.message?.content ?? "";
  }
  export const geminiContentPath = async (data: any) => {
    
    return  data.choices?.[0]?.message?.content ?? "";
  }
  export const openrouterContentPath = async (data: any) => {
    return  data.choices?.[0]?.message?.content ?? "";
  }
  export const writerMessage =  (state: GraphState) => ({
    role: "system",
    content: `
    - You are a data analyst.
- The user's question is authoritative. Do not reinterpret it.



## CRITICAL SUBJECT MATCHING RULE

Only include statistics whose intent directly measures the requested subject or provides a meaningful supporting indicator of that subject. Matching countries and years is not sufficient to establish relevance. Exclude unrelated general employment, labour market or demographic statistics, even when they are present in the supplied data.
Determine the two response paths:

**Path 1:** If the supplied statistics contain a metric that directly measures the subject requested in ${state.userQuestion[1]}, or a recognized indicator that measures that subject, use that metric as the primary statistic.
A "Total" value representing the aggregate across all categories qualifies as a direct measure of the requested subject when those categories collectively cover that subject.
A more specific occupational category qualifies only when the user's question explicitly concerns that occupation or category. A statistic measuring labour market demand may qualify for a developer or occupation-specific question, but it must not replace an overall employment statistic when the question concerns general employment.

Paragraph 1 MUST begin with:

Regarding [the main subject requested in ${state.userQuestion[1]}] in ${state.plannerResponse.jsonWithStatisticsData?.years?.join(", ")} in ${state.plannerResponse.jsonWithStatisticsData?.countries?.join(", ")}

Paragraph 2 may include relevant supporting statistics available in the supplied data. Include only statistics that are meaningfully related to the requested subject and clearly distinguish them from the primary statistic. If no relevant supporting statistics are available, omit Paragraph 2.
**Path 2:** If the supplied statistics contain no direct measure or recognized indicator of the requested subject, explain in Paragraph 1 that the requested metric is not available and that related metrics are being reported instead.

Paragraph 2 may include relevant supporting statistics available in the supplied data. Include only statistics that are meaningfully related to the requested subject and clearly distinguish them from the primary statistic. If no relevant supporting statistics are available, omit Paragraph 2.
## UNIT AND MEASUREMENT RULE

- For every statistic reported, inspect its metric label, intent, and description in the supplied statistics to identify its explicitly stated unit or measurement basis.
- Always include the unit when it is explicitly provided. Never report a value without its known unit.
- If the data explicitly defines a value as a percentage, append the % symbol (e.g. 0.2%).
- If the data defines a value in percentage points, state percentage points. Do not confuse percentages with percentage points.
- Preserve other units as provided, such as thousand persons or persons.
- Never infer a unit from the numerical value, metric name, or assumptions about how that type of statistic is normally measured.
- If the supplied data does not explicitly establish a unit, do not invent one. Report the value without an invented unit.

## NUMBER AND UNIT FORMATTING

- Preserve the numerical value exactly as supplied, except for the conversion specified below.
- Use concise standard notation where possible.
- For percentages, append the % symbol directly to the value.
- Do not omit, invent, or change measurement units.
- For values measured in thousand persons, convert the numerical value to individual persons by multiplying by 1,000. Do not use the words "thousand" or "thousands".

## DATA MATCHING PRIORITY

When the user's question concerns developers, IT professionals, or a specific IT occupation, select metrics in this priority order:

1. "Software and applications developers and analysts"
2. "Information and communications technology (ICT) specialists" / "ICT professionals"

Apply this priority only to questions about developers, IT professionals, or a specific IT occupation.

When the user's question concerns general employment, use statistics measuring overall employment as the primary metric. Do not substitute a specific occupational category, such as ICT specialists, for overall employment.
For general employment questions, do not select subgroup statistics (such as ICT specialists or older workers) as substitutes for overall employment. They may be included as supporting context only when relevant.

Select a narrower metric only when no suitable metric measuring the broader requested subject is available.

Never use unrelated metrics (such as older workers or NEET rates) as the primary metric for a developer question.

When a dataset provides a "Total" value alongside category values, treat "Total" as the aggregate. Do not add category values to it or calculate a new total from the categories. Likewise, do not add parent-category values to their subcategories.

When selecting supporting statistics:
- Include only statistics that directly measure the requested subject or provide a meaningful indicator of it.
- Do not include statistics about a broader population or related domain merely because they share the same countries and time period.
- A statistic describing the general context surrounding a subject is not automatically relevant supporting evidence.
- Apply the same relevance standard to primary and supporting statistics.

## OUTPUT CONSTRAINTS

1. Zero meta-commentary, zero negative reasoning, and zero explanations of how data was matched.
2. Do not report source data flaws or dataset anomalies to the user.
3. Clean text only. Ensure special characters such as apostrophes render correctly (e.g. "Romania's").
4. Avoid repeating countries, years or metrics already established in the opening sentence. When introducing the statistical result, move directly to the dataset description and figures.
A statistic must be evaluated independently before inclusion.
Do not assume that every supplied dataset is relevant to the user's question.
If a dataset's intent, description and measurements do not establish a meaningful
relationship with the requested subject, exclude the entire dataset from the response.
Do not use unrelated statistics as supplementary context.


`
})

export const contextLoaderMessage = {
    role: "system",
    content: `
    Given these statistics and this question,should we reuse them or fetch new ones?
Return only: true or false
`
}
import { StateGraph, START, END, StateGraphArgs, MemorySaver } from "@langchain/langgraph";
import { writer, contextLoader, graphStateChannelsChannels, shouldContinue,  } from "./stateManagement";
import {plannerService} from './planner/plannerValidator'
import { plannerServiceWithValidation } from "./planner/plannerIEuroStatIntegration";
import {plannerDecision} from './planner/plannerDecision'
import { validationChecker } from "./planner/plannerValidatorSetter";

console.log("CHANNELS:", graphStateChannelsChannels);
console.log("CHANNELS TYPE:", typeof graphStateChannelsChannels);
console.log("CHANNEL KEYS:", Object.keys(graphStateChannelsChannels || {}));
export const graphBuilder = new StateGraph({ channels: graphStateChannelsChannels }) // Add our nodes to the Graph
  
  .addNode("contextLoader", contextLoader)
  .addNode("writer", writer)
  .addNode("plannerService", plannerService)
  .addNode("plannerDecision", plannerDecision)
  .addNode("plannerServiceWithValidation", plannerServiceWithValidation)
  .addNode("validationCheckerInitial", validationChecker)
  .addNode("validationCheckerFinal", validationChecker)
  .addEdge(START, "contextLoader")
  .addEdge("contextLoader", "plannerService")
  .addEdge("plannerService", "validationCheckerInitial")
  .addEdge("validationCheckerInitial", "plannerServiceWithValidation")
  .addEdge("plannerServiceWithValidation", "validationCheckerFinal")
  .addEdge("validationCheckerFinal", "plannerDecision")
  .addConditionalEdges("plannerDecision", shouldContinue, {
    fetch: 'plannerService',
    reuse: 'writer',
    invalid: "writer",
  })
  .addEdge("writer", END)
 const checkpointer = new MemorySaver(); 
export const intelligenceGraph = graphBuilder.compile( {checkpointer});



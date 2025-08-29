/**
 * Simple LangGraph.js agent2 for monorepo testing
 */
import { StateGraph } from "@langchain/langgraph";
import { RunnableConfig } from "@langchain/core/runnables";
import { StateAnnotation } from "./state.js";
import { getDummyMessage, getSharedTimestamp } from "@isaac-js-graph/shared";

/**
 * Simple node that uses the shared library (with different behavior than agent1)
 */
const callModel = async (
  _state: typeof StateAnnotation.State,
  _config: RunnableConfig,
): Promise<typeof StateAnnotation.Update> => {
  // Use functions from the shared library
  const dummyMessage = getDummyMessage();
  const timestamp = getSharedTimestamp();

  return {
    messages: [
      {
        role: "assistant",
        content: `Agent2 responds: ${dummyMessage.toUpperCase()} [${timestamp}]`,
      },
    ],
  };
};

/**
 * Simple routing function
 */
export const route = (
  state: typeof StateAnnotation.State,
): "__end__" | "callModel" => {
  if (state.messages.length > 0) {
    return "__end__";
  }
  return "callModel";
};

// Create the graph
const builder = new StateGraph(StateAnnotation)
  .addNode("callModel", callModel)
  .addEdge("__start__", "callModel")
  .addConditionalEdges("callModel", route);

export const graph = builder.compile();
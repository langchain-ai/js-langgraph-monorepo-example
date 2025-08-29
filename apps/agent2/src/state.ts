/**
 * State definition for agent2
 */
import { Annotation } from "@langchain/langgraph";

export const StateAnnotation = Annotation.Root({
  messages: Annotation<Array<{ role: string; content: string }>>({
    reducer: (currentState, updateValue) => currentState.concat(updateValue),
    default: () => [],
  }),
});
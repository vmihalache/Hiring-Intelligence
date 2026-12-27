import express, { Request, Response } from "express";
import { trend, contradictory } from "./mockedResponses/mockedResponses";

import { intelligenceGraph } from "./graphBuilder";

const app = express();
app.use(express.json());
const port = Number(process.env.PORT) || 3008;

app.listen(port, "0.0.0.0", () => {
  console.log(`Server is running on port ${port}`);
});

const messages: Record<string, string> = {
  numberOfCountries: "Please compare no more than two countries at a time.",
  metricExists: "I couldn't identify a valid metric to compare. Please try a different metric.",
  minimumYear: "The requested years are invalid. Please try again with valid years. The minimum is 2025.",
  keysDontMatch: "The metrics you requested do not match the available keywords in our datasets. Please try keyword related to IT or employment",
};

app.post("/userQuestion", async (req: Request, res: Response) => {
  // console.log("Received request body:");
  // console.log(req.body);
  // console.log(Object.keys(req.body));

  let result;
  const accumulatedReasons: string[] = [];

  try {
    const incomingThreadId = req.headers["threadid"] || req.headers["thread_id"];
    console.log("INCOMING THREAD ID:", incomingThreadId);
    console.log("REQUEST ID:", req.headers["x-request-id"]);
    console.log("INVOKING GRAPH");

    result = await intelligenceGraph.invoke(
      { userQuestion: req.body.userQuestion },
      { configurable: { thread_id: incomingThreadId } }
    );

    console.log("\n=====START======");
    console.log("Graph result: ", result);
    console.log("\n=====END======");
  } catch (error) {
    const details = error instanceof Error ? error.message : String(error);
    console.log("RAW ERROR:", details);
    console.log("RAW ERROR2:", error);

    // Only the catch block builds the list of reasons.
    const reason = details.replace("Invalid plannerValidator: ", "");
    reason.split(/[,\s]+/).forEach((rule) => {
      const message = messages[rule];
      if (message && !accumulatedReasons.includes(message)) {
        accumulatedReasons.push(message);
      }
    });

    // Hide keysDontMatch only when there is another reason to show.
   if (accumulatedReasons.includes(messages.metricExists ?? "")) {
    const index = accumulatedReasons.indexOf(messages.keysDontMatch ?? "");
    if (index !== -1) {
        accumulatedReasons.splice(index, 1);
    }
}
    console.log("accumulatedReasons", accumulatedReasons);
  }

  // The response is sent here, after try/catch, so the success path also replies.
  if (accumulatedReasons.length > 0) {
    return res.status(500).json({ error: accumulatedReasons });
  }
  if (result !== undefined) {
    return res.json(result);
  }
  return res
    .status(500)
    .json({ error: ["I couldn't process your request. Please try again."] });
});
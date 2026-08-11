// src/inngest/functions.ts
import {generateText} from "ai";
import { inngest } from "./client";
import {google} from "@ai-sdk/google";

export const demoGenerate = inngest.createFunction(
  { id: "demo-generate", triggers: { event: "demo/generate" } },
  async ({ event, step }) => {
    // 1. Add "return" here so the Inngest dashboard gets the final output
    return await step.run("generate-text", async () => {
      
      // 2. Destructure { text } to avoid serialization errors
      const { text } = await generateText({
        model: google('gemini-3.6-flash'),
        prompt: 'Write a vegetarian lasagna recipe for 4 people.',
      });

      // 3. Return just the serializable text from the step
      return text;
    });
  }
);
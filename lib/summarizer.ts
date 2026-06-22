import { pipeline } from "@huggingface/transformers";

let summarizer: any;

export async function summarize(text: string) {
  if (!summarizer) {
    summarizer = await pipeline(
      "summarization",
      "Xenova/distilbart-cnn-6-6"
    );
  }

  return await summarizer(text);
}
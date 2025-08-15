"use server";

import { generateVowInspiration, VowInspirationInput, VowInspirationOutput } from "@/ai/flows/vow-assistant";

export async function generateVowInspirationAction(
  input: VowInspirationInput
): Promise<VowInspirationOutput> {
  return await generateVowInspiration(input);
}

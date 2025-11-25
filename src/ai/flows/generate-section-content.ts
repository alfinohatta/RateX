'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating unique content for different sections of the RateX 3D website.
 *
 * - generateSectionContent - A function that generates content for a given section.
 * - GenerateSectionContentInput - The input type for the generateSectionContent function.
 * - GenerateSectionContentOutput - The return type for the generateSectionContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSectionContentInputSchema = z.object({
  sectionName: z
    .string()
    .describe('The name of the website section to generate content for (e.g., Home, About, Services).'),
});
export type GenerateSectionContentInput = z.infer<typeof GenerateSectionContentInputSchema>;

const GenerateSectionContentOutputSchema = z.object({
  content: z
    .string()
    .describe('The generated content for the specified website section.'),
});
export type GenerateSectionContentOutput = z.infer<typeof GenerateSectionContentOutputSchema>;

export async function generateSectionContent(input: GenerateSectionContentInput): Promise<GenerateSectionContentOutput> {
  return generateSectionContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSectionContentPrompt',
  input: {schema: GenerateSectionContentInputSchema},
  output: {schema: GenerateSectionContentOutputSchema},
  prompt: `You are a content creation expert for the RateX 3D website, a platform for leveraged synthetic asset trading.
  Generate unique and engaging content for the {{sectionName}} section of the website.
  The content should be informative, relevant, and tailored to the specific section.
  Focus on explaining key aspects related to RateX, such as leveraged trading, synthetic assets, risk management, and the benefits of the platform.
  Make use of bright and light CMYK-friendly colors in the design palette by selecting web-safe HEX colors.
  Ensure the content is easily understandable for both novice and experienced traders. Incorporate keywords related to blockchain technology, decentralized finance (DeFi), and yield optimization.
  The content should be SEO-friendly and optimized for search engines.
  Keep the tone professional, innovative, and engaging to capture the attention of the target audience.
  Do not include any introductory or concluding sentences. Just the content.
  Do not exceed 300 words.
  `,
});

const generateSectionContentFlow = ai.defineFlow(
  {
    name: 'generateSectionContentFlow',
    inputSchema: GenerateSectionContentInputSchema,
    outputSchema: GenerateSectionContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

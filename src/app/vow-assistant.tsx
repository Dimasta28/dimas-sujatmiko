"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { VowInspirationInput } from "@/ai/flows/vow-assistant";
import { generateVowInspirationAction } from "./actions";
import { z } from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Heart, Loader2, Sparkles } from "lucide-react";

const formSchema = z.object({
  coupleDetails: z.string().min(20, "Please share a bit more about your story."),
  tone: z.enum(["romantic", "humorous", "heartfelt"]),
  length: z.enum(["short", "medium", "long"]),
});

type VowInspirationOutput = {
  inspirationalPhrases: string[];
  advice: string;
};

export default function VowAssistant() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VowInspirationOutput | null>(null);

  const form = useForm<VowInspirationInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      coupleDetails: "",
      tone: "romantic",
      length: "medium",
    },
  });

  async function onSubmit(values: VowInspirationInput) {
    setLoading(true);
    setResult(null);
    try {
      const res = await generateVowInspirationAction(values);
      setResult(res);
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Failed to generate vow inspiration. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-lg">
      <CardHeader className="flex flex-row items-center gap-4 bg-card-foreground/5 p-4">
        <Heart className="h-6 w-6 text-primary" />
        <CardTitle className="font-headline text-2xl">Vow Assistant</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <CardDescription className="mb-6">
          Feeling stuck? Let our AI assistant help you craft the perfect vows.
          Share some details about your relationship, and we'll provide some
          inspiration.
        </CardDescription>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="coupleDetails"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>About The Couple</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us about your journey, what you love about each other, special memories..."
                      rows={5}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="tone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Desired Tone</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a tone" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="romantic">Romantic</SelectItem>
                        <SelectItem value="humorous">Humorous</SelectItem>
                        <SelectItem value="heartfelt">Heartfelt</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="length"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Desired Length</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a length" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="short">Short</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="long">Long</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Generate Inspiration
            </Button>
          </form>
        </Form>
        {loading && (
          <div className="mt-8 text-center text-muted-foreground">
            <Loader2 className="mx-auto h-8 w-8 animate-spin" />
            <p className="mt-2">Crafting your inspiration...</p>
          </div>
        )}
        {result && (
          <div className="mt-8 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-xl">Inspirational Phrases</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2">
                  {result.inspirationalPhrases.map((phrase, index) => (
                    <li key={index}>{phrase}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-xl">Expert Advice</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-wrap">{result.advice}</p>
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

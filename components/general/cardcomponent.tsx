"use client";

import { useForm } from "react-hook-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Separator } from "../ui/separator";
import { z } from "zod";
import { fileSchema } from "@/utils/zodschema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { UploadDropzone } from "@/utils/uploadthing";
import Image from "next/image";
import { Button } from "../ui/button";
import { Loader2, XIcon } from "lucide-react";
import { useState } from "react";
import pdfImg from "@/public/pdf.png";
import { AddToDB } from "@/utils/mutation-logic";

export function CardComponent({
  setSummary,
  setLoading,
}: {
  setSummary: (v: string) => void;
  setLoading: (v: boolean) => void;
}) {
  // const [summary, setSummary] = useState<string>("");
  const [isSummarizing, setIsSummarizing] = useState(false);

  const [pending, setPending] = useState(false);

  const form = useForm<z.infer<typeof fileSchema>>({
    resolver: zodResolver(fileSchema),
    defaultValues: { file: "" },
  });

  async function onSubmit(data: z.infer<typeof fileSchema>) {
    try {
      setPending(true);
      setLoading(true);

      // 1️⃣ Save file to DB
      await AddToDB(data);

      // 2️⃣ Summarize
      setIsSummarizing(true);
      const r = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileUrl: data.file }),
      });
      const response = await r.json();
      setSummary(response.summary);
    } catch (error) {
      console.log("something went wrong", error);
    } finally {
      setLoading(false);
      setIsSummarizing(false);
      setPending(false);
    }
  }

  return (
    <div className="max-w-sm w-full shadow-lg">
      <Card>
        <CardHeader className="gap-4">
          <CardTitle className="text-3xl font-bold text-center">
            Analyze your <span className="text-primary">lab report</span>
          </CardTitle>
          <CardDescription className="text-sm text-center text-muted-foreground">
            Know about your health report in seconds
          </CardDescription>
        </CardHeader>

        <Separator />

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                name="file"
                control={form.control}
                render={({ field }) => (
                  <FormItem className="space-y-4">
                    <FormLabel className="font-semibold">
                      Upload The PDF
                    </FormLabel>
                    <FormControl>
                      <div className="w-full overflow-hidden">
                        {field.value ? (
                          <div className="relative w-fit">
                            <Image
                              src={pdfImg}
                              alt="your file"
                              width={80}
                              height={100}
                              className="rounded-lg"
                            />
                            <Button
                              className="absolute top-0 right-0 bg-red-700 text-white hover:bg-red-900"
                              type="button"
                              size={"icon"}
                              onClick={() => {
                                field.onChange("");
                                setSummary("");
                              }}
                            >
                              <XIcon className="size-4" />
                            </Button>
                          </div>
                        ) : (
                          <UploadDropzone
                            endpoint={"uploadFiles"}
                            onClientUploadComplete={async (res) => {
                              const fileUrl = res[0].ufsUrl;
                              field.onChange(fileUrl);

                              // await submitFile({ file: fileUrl });

                              // setIsSummarizing(true);
                              // const r = await fetch("/api/summarize", {
                              //   method: "POST",
                              //   headers: {
                              //     "Content-Type": "application/json",
                              //   },
                              //   body: JSON.stringify({ fileUrl }),
                              // });
                              // const data = await r.json();
                              // setSummary(data.summary);
                              // setIsSummarizing(false);
                            }}
                            onUploadError={() => console.log("Upload failed")}
                            className="w-full max-w-full ut-button:bg-primary  ut-button:text-white 
                                 ut-button:hover:bg-primary/90 
                                 ut-label:text-muted-foreground 
                                  ut-allowed-content:text-muted-foreground 
                                   border-solid border-primary"
                          />
                        )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                className="w-full"
                disabled={pending || isSummarizing}
              >
                {isSummarizing ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> Summarizing...
                  </>
                ) : pending ? (
                  "Saving..."
                ) : (
                  "Submit"
                )}
              </Button>
            </form>
          </Form>

          {/* {(isSummarizing || summary) && (
            <div className="mt-6 p-4 bg-muted rounded-lg border border-gray-200">
              <h3 className="font-semibold text-lg mb-2">Summary</h3>
              {isSummarizing ? (
                <p className="text-sm flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="size-3 animate-spin" /> Summarizing PDF...
                </p>
              ) : (
                <p className="text-sm whitespace-pre-wrap text-muted-foreground">
                  {summary}
                </p>
              )}
            </div>
          )} */}
        </CardContent>
      </Card>
    </div>
  );
}

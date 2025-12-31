import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { FileText } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Separator } from "../ui/separator";

export function SummaryBox({
  summary,
  loading,
}: {
  summary: string;
  loading: boolean;
}) {
  return (
    <Card className="py-4 px-2 bg-muted border rounded-lg shadow-lg">
      <CardHeader>
        <CardTitle>
          <div className="flex items-center gap-2 ">
            <FileText className="text-primary" size={26} />
            <span className="text-3xl font-bold text-primary">
              Medical Report Overview
            </span>
          </div>
        </CardTitle>
        <CardDescription className="font-semibold text-muted-foreground tracking-tight">
          A clear explanation of your uploaded medical report
        </CardDescription>
      </CardHeader>
      <Separator />
      <CardContent>
        {loading ? (
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <span className="animate-spin border-2 border-gray-300 border-t-transparent rounded-full w-4 h-4 inline-block" />
            Processing your report — please wait... This may take some time
          </p>
        ) : !summary ? (
          <p>Upload your file & click submit </p>
        ) : (
          <div className="max-h-[75vh] overflow-y-auto pr-3">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => (
                  <h1 className="text-3xl font-bold text-primary mb-4">
                    {children}
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2 className="text-2xl font-bold  mb-3">{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p className="text-[15px] leading-relaxed  mb-3">
                    {children}
                  </p>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc ml-6 space-y-2 text-[15px]">
                    {children}
                  </ul>
                ),
                li: ({ children }) => (
                  <li className="leading-relaxed text-[15px]">{children}</li>
                ),
                hr: () => <Separator className="my-6" />,
                strong: ({ children }) => (
                  <strong className="font-semibold ">{children}</strong>
                ),
              }}
            >
              {summary}
            </ReactMarkdown>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

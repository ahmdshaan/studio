import { SummaryTool } from './components/summary-tool';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function DifficultiesSummaryPage() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Difficulties Summary Tool</h1>
        <p className="text-muted-foreground">
          Use AI to summarize and categorize reported difficulties from daily patrols.
        </p>
      </div>
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Analyze Difficulties</CardTitle>
          <CardDescription>
            Add one or more reported problems and their solutions, then click "Generate Summary" to get an AI-powered analysis.
          </CardDescription>
        </CardHeader>
        <SummaryTool />
      </Card>
    </div>
  );
}

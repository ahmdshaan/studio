
import { SummaryTool } from './components/summary-tool';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function AdvancedDifficultiesSummaryPage() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Advanced Reports: Difficulties Summary</h1>
        <p className="text-muted-foreground">
          Automatically load all difficulties from daily reports and use AI to generate a summary.
        </p>
      </div>
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Analyze All Reported Difficulties</CardTitle>
          <CardDescription>
            This tool loads all difficulties from your saved daily reports. Click "Generate Summary" to get an AI-powered analysis of all combined issues.
          </CardDescription>
        </CardHeader>
        <SummaryTool />
      </Card>
    </div>
  );
}

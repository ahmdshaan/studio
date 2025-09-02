import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Shield, Ticket, FileText } from "lucide-react";
import Image from 'next/image';

export default function DashboardPage() {
  const stats = [
    { title: "Total Organizations", value: "12", icon: Users, change: "+2 from last month" },
    { title: "Active Rangers", value: "8", icon: Shield, change: "All active" },
    { title: "Reports this Month", value: "152", icon: FileText, change: "+15.2% from last month" },
    { title: "Tokens Available", value: "1,204", icon: Ticket, change: "-8.5% from last week" },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-4xl font-headline font-bold text-gray-800">Welcome to Hanifaru Observer</h1>
        <p className="text-muted-foreground mt-1">Your central hub for monitoring and reporting at Hanifaru Bay.</p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium font-body">{stat.title}</CardTitle>lie
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline">Recent Sightings</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="w-full h-80 relative">
                 <Image src="https://storage.googleapis.com/studio-hosting-assets/410d9e75-3e4b-4835-a6e5-1c3905a305b8" layout="fill" objectFit="cover" alt="Aerial view of manta rays swimming in turquoise water" data-ai-hint="manta rays" className="rounded-lg" />
            </div>
            <p className="text-muted-foreground mt-4">A magnificent manta ray gracefully gliding through the turquoise waters of Hanifaru Bay.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <button className="w-full text-left p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
              <h3 className="font-semibold text-secondary-foreground">New Daily Report</h3>
              <p className="text-sm text-muted-foreground">Submit a new observation report for today.</p>
            </button>
            <button className="w-full text-left p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
              <h3 className="font-semibold text-secondary-foreground">Add Organization</h3>
              <p className="text-sm text-muted-foreground">Register a new resort, guesthouse, or safari.</p>
            </button>
             <button className="w-full text-left p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
              <h3 className="font-semibold text-secondary-foreground">Generate Report</h3>
              <p className="text-sm text-muted-foreground">Create a visitor or token sales report.</p>
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Dashboard() {
  const stats = [
    { title: "Total Users", value: "1,234", change: "+12% from last month" },
    { title: "Revenue", value: "$45,678", change: "+8.2% from last month" },
    { title: "Active Sessions", value: "567", change: "+23% from last week" },
    { title: "Conversion Rate", value: "3.24%", change: "+0.5% from last month" },
  ];

  const recentActivity = [
    { id: 1, action: "New user registration", user: "john@example.com", time: "2 minutes ago" },
    { id: 2, action: "Payment received", user: "jane@example.com", time: "15 minutes ago" },
    { id: 3, action: "Report generated", user: "admin@example.com", time: "1 hour ago" },
    { id: 4, action: "Settings updated", user: "team@example.com", time: "3 hours ago" },
    { id: 5, action: "New order placed", user: "customer@example.com", time: "5 hours ago" },
  ];

  return (
    <div className="min-h-screen bg-muted/30 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Overview of your project metrics and recent activity.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.change}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {activity.action}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {activity.user}
                    </p>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {activity.time}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
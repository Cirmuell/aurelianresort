import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Users,
  TrendingUp,
  Calendar,
  CheckCircle2,
  Clock,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Activity,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { Lead, Task, Interaction, LEAD_STATUS_CONFIG } from "./types";

const CRMDashboard = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [leadsRes, tasksRes, interactionsRes] = await Promise.all([
      supabase.from("leads").select("*").order("created_at", { ascending: false }),
      supabase.from("tasks").select("*").order("due_date", { ascending: true }),
      supabase.from("interactions").select("*").order("created_at", { ascending: false }).limit(10),
    ]);

    setLeads(leadsRes.data || []);
    setTasks(tasksRes.data || []);
    setInteractions(interactionsRes.data || []);
    setLoading(false);
  };

  // Calculate metrics
  const totalLeads = leads.length;
  const newLeadsThisMonth = leads.filter((l) => {
    const date = new Date(l.created_at);
    const now = new Date();
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
  }).length;

  const activeLeads = leads.filter((l) => !["lost", "moved_in"].includes(l.status)).length;
  const convertedLeads = leads.filter((l) => l.status === "moved_in").length;
  const lostLeads = leads.filter((l) => l.status === "lost").length;
  const conversionRate = totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : 0;

  const pendingTasks = tasks.filter((t) => !t.completed).length;
  const overdueTasks = tasks.filter((t) => {
    if (t.completed || !t.due_date) return false;
    return new Date(t.due_date) < new Date();
  }).length;

  const totalPipelineValue = leads
    .filter((l) => !["lost", "moved_in"].includes(l.status))
    .reduce((sum, l) => sum + (l.budget_max || l.budget_min || 0), 0);

  const recentInteractionsCount = interactions.length;

  // Lead status distribution
  const statusDistribution = Object.keys(LEAD_STATUS_CONFIG).map((status) => ({
    status,
    count: leads.filter((l) => l.status === status).length,
    config: LEAD_STATUS_CONFIG[status as keyof typeof LEAD_STATUS_CONFIG],
  }));

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl lg:text-3xl font-medium text-foreground">
          Guest Relations
        </h2>
        <p className="text-muted-foreground">Overview of guest inquiries and booking pipeline</p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Inquiries</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalLeads}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-500 inline-flex items-center">
                  <ArrowUpRight size={12} />
                  {newLeadsThisMonth}
                </span>{" "}
                new this month
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Booking Rate</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{conversionRate}%</div>
              <p className="text-xs text-muted-foreground">
                {convertedLeads} booked, {lostLeads} cancelled
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue Potential</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${totalPipelineValue.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                {activeLeads} active inquiries
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingTasks}</div>
              <p className="text-xs text-muted-foreground">
                {overdueTasks > 0 ? (
                  <span className="text-destructive inline-flex items-center">
                    <Clock size={12} className="mr-1" />
                    {overdueTasks} overdue
                  </span>
                ) : (
                  "All on track"
                )}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Lead Status Distribution & Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Inquiry Status Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {statusDistribution
                  .filter((s) => s.count > 0)
                  .map((item, index) => (
                    <div key={item.status} className="flex items-center gap-4">
                      <Badge className={item.config.color}>{item.config.label}</Badge>
                      <div className="flex-1">
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-primary"
                            initial={{ width: 0 }}
                            animate={{
                              width: `${(item.count / totalLeads) * 100}%`,
                            }}
                            transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                          />
                        </div>
                      </div>
                      <span className="text-sm font-medium w-8 text-right">
                        {item.count}
                      </span>
                    </div>
                  ))}
                {statusDistribution.every((s) => s.count === 0) && (
                  <p className="text-muted-foreground text-center py-4">No inquiries yet</p>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity size={18} />
                Quick Stats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm text-muted-foreground">Viewings Scheduled</span>
                  <span className="font-bold">
                    {leads.filter((l) => l.status === "viewing_scheduled").length}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm text-muted-foreground">Pending Confirmations</span>
                  <span className="font-bold">
                    {leads.filter((l) => l.status === "application_submitted").length}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm text-muted-foreground">Recent Interactions</span>
                  <span className="font-bold">{recentInteractionsCount}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <span className="text-sm text-muted-foreground">Tasks Due Today</span>
                  <span className="font-bold">
                    {tasks.filter((t) => {
                      if (t.completed || !t.due_date) return false;
                      return new Date(t.due_date).toDateString() === new Date().toDateString();
                    }).length}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Leads Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Guest Inquiries</CardTitle>
          </CardHeader>
          <CardContent>
            {leads.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">No guest inquiries yet</p>
            ) : (
              <div className="space-y-3">
                {leads.slice(0, 5).map((lead) => (
                  <div
                    key={lead.id}
                    className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-xs font-medium text-primary">
                          {lead.full_name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">{lead.full_name}</p>
                        <p className="text-xs text-muted-foreground">{lead.email || lead.phone}</p>
                      </div>
                    </div>
                    <Badge className={LEAD_STATUS_CONFIG[lead.status].color}>
                      {LEAD_STATUS_CONFIG[lead.status].label}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default CRMDashboard;

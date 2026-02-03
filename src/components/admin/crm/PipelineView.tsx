import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Phone, Mail, Building2, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { Lead, LeadStatus, LEAD_STATUS_CONFIG } from "./types";

const PIPELINE_STAGES: LeadStatus[] = [
  "new",
  "contacted",
  "viewing_scheduled",
  "viewing_completed",
  "application_submitted",
  "approved",
  "moved_in",
];

const PipelineView = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeads();

    const channel = supabase
      .channel("pipeline-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "leads" },
        () => fetchLeads()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchLeads = async () => {
    const { data, error } = await supabase
      .from("leads")
      .select(`*, apartments:interested_in (title, location)`)
      .neq("status", "lost")
      .order("updated_at", { ascending: false });

    if (error) {
      toast({ title: "Error", description: "Failed to fetch leads", variant: "destructive" });
    } else {
      setLeads(data || []);
    }
    setLoading(false);
  };

  const updateLeadStatus = async (leadId: string, newStatus: LeadStatus) => {
    const { error } = await supabase
      .from("leads")
      .update({ status: newStatus })
      .eq("id", leadId);

    if (error) {
      toast({ title: "Error", description: "Failed to update lead", variant: "destructive" });
    } else {
      toast({ title: "Success", description: `Lead moved to ${LEAD_STATUS_CONFIG[newStatus].label}` });
    }
  };

  const getLeadsByStatus = (status: LeadStatus) => {
    return leads.filter((lead) => lead.status === status);
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const calculatePipelineValue = (status: LeadStatus) => {
    const stageLeads = getLeadsByStatus(status);
    const total = stageLeads.reduce((sum, lead) => {
      return sum + (lead.budget_max || lead.budget_min || 0);
    }, 0);
    return total;
  };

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
          Sales Pipeline
        </h2>
        <p className="text-muted-foreground">Visual overview of leads through stages</p>
      </div>

      {/* Pipeline Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Users size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{leads.length}</p>
                <p className="text-xs text-muted-foreground">Active Leads</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center">
                <Building2 size={20} className="text-yellow-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {getLeadsByStatus("viewing_scheduled").length + getLeadsByStatus("viewing_completed").length}
                </p>
                <p className="text-xs text-muted-foreground">In Viewings</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                <ChevronRight size={20} className="text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{getLeadsByStatus("approved").length}</p>
                <p className="text-xs text-muted-foreground">Approved</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <Building2 size={20} className="text-emerald-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{getLeadsByStatus("moved_in").length}</p>
                <p className="text-xs text-muted-foreground">Moved In</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Kanban Pipeline */}
      <ScrollArea className="w-full">
        <div className="flex gap-4 pb-4 min-w-max">
          {PIPELINE_STAGES.map((stage) => {
            const stageLeads = getLeadsByStatus(stage);
            const stageValue = calculatePipelineValue(stage);
            const config = LEAD_STATUS_CONFIG[stage];

            return (
              <div key={stage} className="w-72 flex-shrink-0">
                <Card className="h-full">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <Badge className={config.color}>{config.label}</Badge>
                        <span className="text-muted-foreground font-normal">
                          ({stageLeads.length})
                        </span>
                      </CardTitle>
                    </div>
                    {stageValue > 0 && (
                      <p className="text-xs text-muted-foreground">
                        Est. ${stageValue.toLocaleString()}/mo
                      </p>
                    )}
                  </CardHeader>
                  <CardContent className="space-y-2 max-h-[60vh] overflow-y-auto">
                    <AnimatePresence mode="popLayout">
                      {stageLeads.map((lead) => (
                        <motion.div
                          key={lead.id}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="p-3 bg-muted/50 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer"
                        >
                          <div className="flex items-start gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                {getInitials(lead.full_name)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm text-foreground truncate">
                                {lead.full_name}
                              </p>
                              {lead.apartments && (
                                <p className="text-xs text-muted-foreground truncate">
                                  {lead.apartments.title}
                                </p>
                              )}
                              <div className="flex items-center gap-2 mt-2">
                                {lead.email && (
                                  <Mail size={12} className="text-muted-foreground" />
                                )}
                                {lead.phone && (
                                  <Phone size={12} className="text-muted-foreground" />
                                )}
                                {lead.budget_max && (
                                  <span className="text-xs text-muted-foreground">
                                    ${lead.budget_max.toLocaleString()}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          {/* Quick Move */}
                          <div className="mt-2 pt-2 border-t border-border">
                            <Select
                              value={lead.status}
                              onValueChange={(value: LeadStatus) =>
                                updateLeadStatus(lead.id, value)
                              }
                            >
                              <SelectTrigger className="h-7 text-xs">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {PIPELINE_STAGES.map((s) => (
                                  <SelectItem key={s} value={s}>
                                    {LEAD_STATUS_CONFIG[s].label}
                                  </SelectItem>
                                ))}
                                <SelectItem value="lost">Lost</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                    {stageLeads.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground text-sm">
                        No leads
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
};

export default PipelineView;

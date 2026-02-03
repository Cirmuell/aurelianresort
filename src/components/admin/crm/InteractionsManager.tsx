import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  Users,
  Home,
  FileText,
  MessageSquare,
  Plus,
  Search,
  Clock,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { Interaction, InteractionType, INTERACTION_TYPE_CONFIG } from "./types";

interface LeadOption {
  id: string;
  full_name: string;
}

const ICON_MAP = {
  Phone,
  Mail,
  Users,
  Home,
  FileText,
  MessageSquare,
};

const InteractionsManager = () => {
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [leads, setLeads] = useState<LeadOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    lead_id: "",
    type: "note" as InteractionType,
    subject: "",
    content: "",
    outcome: "",
  });

  useEffect(() => {
    fetchInteractions();
    fetchLeads();

    const channel = supabase
      .channel("interactions-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "interactions" },
        () => fetchInteractions()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchInteractions = async () => {
    const { data, error } = await supabase
      .from("interactions")
      .select(`*, leads:lead_id (full_name)`)
      .order("created_at", { ascending: false });

    if (error) {
      toast({ title: "Error", description: "Failed to fetch interactions", variant: "destructive" });
    } else {
      setInteractions(data || []);
    }
    setLoading(false);
  };

  const fetchLeads = async () => {
    const { data } = await supabase
      .from("leads")
      .select("id, full_name")
      .order("full_name");
    setLeads(data || []);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.lead_id) {
      toast({ title: "Error", description: "Please select a lead", variant: "destructive" });
      return;
    }

    const { error } = await supabase.from("interactions").insert({
      lead_id: formData.lead_id,
      type: formData.type,
      subject: formData.subject || null,
      content: formData.content || null,
      outcome: formData.outcome || null,
    });

    if (error) {
      toast({ title: "Error", description: "Failed to log interaction", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Interaction logged" });
      setIsDialogOpen(false);
      setFormData({
        lead_id: "",
        type: "note",
        subject: "",
        content: "",
        outcome: "",
      });
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("interactions").delete().eq("id", id);
    if (error) {
      toast({ title: "Error", description: "Failed to delete", variant: "destructive" });
    } else {
      toast({ title: "Success", description: "Interaction deleted" });
    }
  };

  const filteredInteractions = interactions.filter((interaction) => {
    const matchesSearch =
      interaction.subject?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      interaction.content?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      interaction.leads?.full_name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === "all" || interaction.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const getIcon = (type: InteractionType) => {
    const iconName = INTERACTION_TYPE_CONFIG[type].icon as keyof typeof ICON_MAP;
    const IconComponent = ICON_MAP[iconName];
    return IconComponent ? <IconComponent size={16} /> : <FileText size={16} />;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } else if (days === 1) {
      return "Yesterday";
    } else if (days < 7) {
      return `${days} days ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-serif text-2xl lg:text-3xl font-medium text-foreground">
            Interactions
          </h2>
          <p className="text-muted-foreground">Track all customer touchpoints</p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)}>
          <Plus size={18} className="mr-2" />
          Log Interaction
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search interactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            {Object.entries(INTERACTION_TYPE_CONFIG).map(([value, config]) => (
              <SelectItem key={value} value={value}>
                {config.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Interactions Timeline */}
      {loading ? (
        <div className="text-center py-12 text-muted-foreground">Loading...</div>
      ) : filteredInteractions.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">No interactions found</div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredInteractions.map((interaction, index) => (
              <motion.div
                key={interaction.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        {getIcon(interaction.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <Badge variant="outline">
                                {INTERACTION_TYPE_CONFIG[interaction.type].label}
                              </Badge>
                              {interaction.leads && (
                                <span className="text-sm text-muted-foreground">
                                  with{" "}
                                  <span className="font-medium text-foreground">
                                    {interaction.leads.full_name}
                                  </span>
                                </span>
                              )}
                            </div>
                            {interaction.subject && (
                              <p className="font-medium text-foreground mt-1">
                                {interaction.subject}
                              </p>
                            )}
                            {interaction.content && (
                              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                {interaction.content}
                              </p>
                            )}
                            {interaction.outcome && (
                              <div className="mt-2 p-2 bg-muted rounded text-sm">
                                <span className="font-medium">Outcome:</span> {interaction.outcome}
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock size={12} />
                              {formatDate(interaction.created_at)}
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-destructive"
                              onClick={() => handleDelete(interaction.id)}
                            >
                              <Trash2 size={14} />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Log Interaction Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Log Interaction</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="lead">Lead *</Label>
              <Select
                value={formData.lead_id}
                onValueChange={(value) => setFormData({ ...formData, lead_id: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a lead" />
                </SelectTrigger>
                <SelectContent>
                  {leads.map((lead) => (
                    <SelectItem key={lead.id} value={lead.id}>
                      {lead.full_name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value: InteractionType) =>
                  setFormData({ ...formData, type: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(INTERACTION_TYPE_CONFIG).map(([value, config]) => (
                    <SelectItem key={value} value={value}>
                      {config.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="content">Details</Label>
              <Textarea
                id="content"
                rows={3}
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="outcome">Outcome</Label>
              <Input
                id="outcome"
                placeholder="e.g., Scheduled viewing for next week"
                value={formData.outcome}
                onChange={(e) => setFormData({ ...formData, outcome: e.target.value })}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Log Interaction</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default InteractionsManager;

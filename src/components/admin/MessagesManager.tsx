import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Calendar,
  Utensils,
  Sparkles,
  MessageSquare,
  Clock,
  CheckCircle,
  Trash2,
  Eye,
  X,
  Phone,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface Message {
  id: string;
  type: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  arrival_date: string | null;
  departure_date: string | null;
  guests: number | null;
  treatment: string | null;
  party_size: number | null;
  preferred_time: string | null;
  occasion: string | null;
  budget: string | null;
  message: string | null;
  status: string;
  created_at: string;
}

const typeConfig: Record<string, { label: string; icon: any; color: string }> = {
  inquiry: { label: "General Inquiry", icon: MessageSquare, color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400" },
  room_reservation: { label: "Room Reservation", icon: Calendar, color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" },
  spa_booking: { label: "Spa Booking", icon: Sparkles, color: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400" },
  dining_reservation: { label: "Dining Reservation", icon: Utensils, color: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400" },
  private_dining: { label: "Private Dining", icon: Utensils, color: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400" },
  consultation: { label: "Consultation", icon: Users, color: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400" },
};

const MessagesManager = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [activeType, setActiveType] = useState("all");

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching messages:", error);
      toast({
        title: "Error",
        description: "Failed to load messages.",
        variant: "destructive",
      });
    } else {
      setMessages(data || []);
    }
    setLoading(false);
  };

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase
      .from("messages")
      .update({ status })
      .eq("id", id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update status.",
        variant: "destructive",
      });
    } else {
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status } : m))
      );
      toast({ title: "Status Updated" });
    }
  };

  const deleteMessage = async (id: string) => {
    const { error } = await supabase.from("messages").delete().eq("id", id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to delete message.",
        variant: "destructive",
      });
    } else {
      setMessages((prev) => prev.filter((m) => m.id !== id));
      setSelectedMessage(null);
      toast({ title: "Message Deleted" });
    }
  };

  const filteredMessages =
    activeType === "all"
      ? messages
      : messages.filter((m) => m.type === activeType);

  const unreadCount = (type?: string) =>
    messages.filter((m) => m.status === "unread" && (!type || m.type === type)).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl lg:text-3xl font-medium text-foreground">
            Messages
          </h2>
          <p className="text-muted-foreground">
            Manage guest inquiries and booking requests
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{messages.length} total</Badge>
          {unreadCount() > 0 && (
            <Badge variant="destructive">{unreadCount()} unread</Badge>
          )}
        </div>
      </div>

      <Tabs value={activeType} onValueChange={setActiveType} className="w-full">
        <TabsList className="flex flex-wrap gap-1 h-auto p-1">
          <TabsTrigger value="all" className="text-xs sm:text-sm">
            All ({messages.length})
          </TabsTrigger>
          {Object.entries(typeConfig).map(([key, config]) => {
            const count = messages.filter((m) => m.type === key).length;
            if (count === 0) return null;
            return (
              <TabsTrigger key={key} value={key} className="text-xs sm:text-sm gap-1">
                <config.icon size={14} />
                <span className="hidden sm:inline">{config.label}</span>
                ({count})
              </TabsTrigger>
            );
          })}
        </TabsList>

        <TabsContent value={activeType} className="mt-6">
          {filteredMessages.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Mail size={48} className="mx-auto mb-4 opacity-50" />
              <p>No messages yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredMessages.map((message, index) => {
                const config = typeConfig[message.type] || typeConfig.inquiry;
                const Icon = config.icon;
                
                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`bg-card border border-border rounded-lg p-4 ${
                      message.status === "unread" ? "border-l-4 border-l-accent" : ""
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                          <Icon size={16} className="text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-medium text-foreground">
                              {message.first_name} {message.last_name}
                            </h4>
                            <Badge className={config.color}>{config.label}</Badge>
                            {message.status === "unread" && (
                              <span className="w-2 h-2 rounded-full bg-accent" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground truncate">
                            {message.email}
                          </p>
                          {message.message && (
                            <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                              {message.message}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                            <Clock size={12} />
                            {new Date(message.created_at).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              hour: "numeric",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedMessage(message);
                            if (message.status === "unread") {
                              updateStatus(message.id, "read");
                            }
                          }}
                        >
                          <Eye size={14} className="mr-1" />
                          View
                        </Button>
                        {message.status !== "replied" && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateStatus(message.id, "replied")}
                          >
                            <CheckCircle size={14} />
                          </Button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Message Detail Dialog */}
      <Dialog open={!!selectedMessage} onOpenChange={() => setSelectedMessage(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedMessage && (
            <>
              <DialogHeader>
                <div className="flex items-center justify-between">
                  <DialogTitle className="font-serif text-xl">
                    {selectedMessage.first_name} {selectedMessage.last_name}
                  </DialogTitle>
                  <Badge className={typeConfig[selectedMessage.type]?.color || typeConfig.inquiry.color}>
                    {typeConfig[selectedMessage.type]?.label || "Inquiry"}
                  </Badge>
                </div>
              </DialogHeader>

              <div className="space-y-4 mt-4">
                {/* Contact Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <Mail size={14} className="text-muted-foreground" />
                    <a href={`mailto:${selectedMessage.email}`} className="text-sm hover:underline">
                      {selectedMessage.email}
                    </a>
                  </div>
                  {selectedMessage.phone && (
                    <div className="flex items-center gap-2">
                      <Phone size={14} className="text-muted-foreground" />
                      <a href={`tel:${selectedMessage.phone}`} className="text-sm hover:underline">
                        {selectedMessage.phone}
                      </a>
                    </div>
                  )}
                </div>

                {/* Details based on type */}
                <div className="grid grid-cols-2 gap-4">
                  {selectedMessage.arrival_date && (
                    <div>
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">
                        {selectedMessage.type === "room_reservation" ? "Check-in" : "Date"}
                      </p>
                      <p className="font-medium">
                        {new Date(selectedMessage.arrival_date).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                  {selectedMessage.departure_date && (
                    <div>
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">Check-out</p>
                      <p className="font-medium">
                        {new Date(selectedMessage.departure_date).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                  {selectedMessage.guests && (
                    <div>
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">Guests</p>
                      <p className="font-medium">{selectedMessage.guests}</p>
                    </div>
                  )}
                  {selectedMessage.party_size && (
                    <div>
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">Party Size</p>
                      <p className="font-medium">{selectedMessage.party_size}</p>
                    </div>
                  )}
                  {selectedMessage.treatment && (
                    <div>
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">Treatment</p>
                      <p className="font-medium">{selectedMessage.treatment}</p>
                    </div>
                  )}
                  {selectedMessage.preferred_time && (
                    <div>
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">Preferred Time</p>
                      <p className="font-medium">{selectedMessage.preferred_time}</p>
                    </div>
                  )}
                  {selectedMessage.occasion && (
                    <div>
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">Occasion</p>
                      <p className="font-medium">{selectedMessage.occasion}</p>
                    </div>
                  )}
                  {selectedMessage.budget && (
                    <div>
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">Budget</p>
                      <p className="font-medium">{selectedMessage.budget}</p>
                    </div>
                  )}
                </div>

                {/* Message */}
                {selectedMessage.message && (
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground mb-2">Message</p>
                    <p className="text-foreground whitespace-pre-wrap bg-muted/30 p-4 rounded-lg">
                      {selectedMessage.message}
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-wrap gap-2 pt-4 border-t">
                  <Button
                    onClick={() => window.location.href = `mailto:${selectedMessage.email}`}
                  >
                    <Mail size={14} className="mr-2" />
                    Reply via Email
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => updateStatus(selectedMessage.id, "replied")}
                  >
                    <CheckCircle size={14} className="mr-2" />
                    Mark as Replied
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => deleteMessage(selectedMessage.id)}
                  >
                    <Trash2 size={14} className="mr-2" />
                    Delete
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MessagesManager;

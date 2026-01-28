import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface BookingFormProps {
  apartmentId: string;
  apartmentTitle: string;
}

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
];

const messageSchema = z.string().max(500, "Message must be less than 500 characters");

const BookingForm = ({ apartmentId, apartmentTitle }: BookingFormProps) => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState<string>("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);
    };

    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to schedule a viewing.",
      });
      navigate("/auth");
      return;
    }

    if (!date || !time) {
      toast({
        title: "Missing information",
        description: "Please select a date and time for your viewing.",
        variant: "destructive",
      });
      return;
    }

    try {
      messageSchema.parse(message);
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Invalid message",
          description: error.errors[0].message,
          variant: "destructive",
        });
        return;
      }
    }

    setLoading(true);

    const { error } = await supabase.from("viewing_requests").insert({
      user_id: user.id,
      apartment_id: apartmentId,
      preferred_date: format(date, "yyyy-MM-dd"),
      preferred_time: time,
      message: message.trim() || null,
    });

    if (error) {
      console.error("Error creating viewing request:", error);
      toast({
        title: "Error",
        description: "Failed to schedule viewing. Please try again.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Viewing Requested!",
        description: `Your viewing for ${apartmentTitle} has been scheduled for ${format(date, "MMMM d, yyyy")} at ${time}.`,
      });
      setDate(undefined);
      setTime("");
      setMessage("");
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="font-serif text-lg font-medium text-foreground mb-4">
        Schedule a Viewing
      </h3>

      {/* Date Picker */}
      <div className="space-y-2">
        <Label>Preferred Date</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-full justify-start text-left font-normal",
                !date && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date ? format(date, "PPP") : "Select a date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0 bg-popover" align="start">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              disabled={(date) =>
                date < new Date() || date < new Date("1900-01-01")
              }
              initialFocus
              className="pointer-events-auto"
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Time Picker */}
      <div className="space-y-2">
        <Label>Preferred Time</Label>
        <Select value={time} onValueChange={setTime}>
          <SelectTrigger>
            <SelectValue placeholder="Select a time" />
          </SelectTrigger>
          <SelectContent>
            {timeSlots.map((slot) => (
              <SelectItem key={slot} value={slot}>
                {slot}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Message */}
      <div className="space-y-2">
        <Label>Message (Optional)</Label>
        <Textarea
          placeholder="Any questions or special requests?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          maxLength={500}
        />
      </div>

      <Button
        type="submit"
        className="w-full rounded-full"
        disabled={loading}
      >
        {loading ? "Submitting..." : "Request Viewing"}
      </Button>

      {!user && (
        <p className="text-xs text-muted-foreground text-center">
          You'll need to{" "}
          <button
            type="button"
            onClick={() => navigate("/auth")}
            className="text-accent hover:underline"
          >
            sign in
          </button>{" "}
          to complete your request.
        </p>
      )}
    </form>
  );
};

export default BookingForm;

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarIcon, Users } from "lucide-react";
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

const messageSchema = z.string().max(500, "Message must be less than 500 characters");

const BookingForm = ({ apartmentId, apartmentTitle }: BookingFormProps) => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState<string>("2");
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
        description: "Please sign in to make a reservation.",
      });
      navigate("/auth");
      return;
    }

    if (!checkIn) {
      toast({
        title: "Missing information",
        description: "Please select a check-in date for your reservation.",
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
      preferred_date: format(checkIn, "yyyy-MM-dd"),
      preferred_time: `${guests} Guests${checkOut ? ` - Checkout: ${format(checkOut, "MMM d")}` : ""}`,
      message: message.trim() || null,
    });

    if (error) {
      console.error("Error creating reservation:", error);
      toast({
        title: "Error",
        description: "Failed to submit reservation. Please try again.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Reservation Requested!",
        description: `Your reservation for ${apartmentTitle} starting ${format(checkIn, "MMMM d, yyyy")} has been submitted. Our concierge will contact you shortly.`,
      });
      setCheckIn(undefined);
      setCheckOut(undefined);
      setGuests("2");
      setMessage("");
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Check In */}
      <div className="space-y-2">
        <Label className="text-xs uppercase tracking-luxury text-muted-foreground">
          Check In
        </Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-full justify-start text-left font-light border-0 border-b border-border rounded-none bg-transparent hover:bg-transparent px-0",
                !checkIn && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4 text-accent" />
              {checkIn ? format(checkIn, "PPP") : "Select date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0 bg-popover" align="start">
            <Calendar
              mode="single"
              selected={checkIn}
              onSelect={setCheckIn}
              disabled={(date) =>
                date < new Date() || date < new Date("1900-01-01")
              }
              initialFocus
              className="pointer-events-auto"
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Check Out */}
      <div className="space-y-2">
        <Label className="text-xs uppercase tracking-luxury text-muted-foreground">
          Check Out
        </Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-full justify-start text-left font-light border-0 border-b border-border rounded-none bg-transparent hover:bg-transparent px-0",
                !checkOut && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4 text-accent" />
              {checkOut ? format(checkOut, "PPP") : "Select date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0 bg-popover" align="start">
            <Calendar
              mode="single"
              selected={checkOut}
              onSelect={setCheckOut}
              disabled={(date) =>
                date < new Date() || (checkIn && date <= checkIn)
              }
              initialFocus
              className="pointer-events-auto"
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Guests */}
      <div className="space-y-2">
        <Label className="text-xs uppercase tracking-luxury text-muted-foreground">
          Guests
        </Label>
        <Select value={guests} onValueChange={setGuests}>
          <SelectTrigger className="border-0 border-b border-border rounded-none bg-transparent px-0 font-light">
            <div className="flex items-center">
              <Users size={16} className="mr-2 text-accent" />
              <SelectValue placeholder="Select guests" />
            </div>
          </SelectTrigger>
          <SelectContent>
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <SelectItem key={num} value={num.toString()}>
                {num} {num === 1 ? "Guest" : "Guests"}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Special Requests */}
      <div className="space-y-2">
        <Label className="text-xs uppercase tracking-luxury text-muted-foreground">
          Special Requests
        </Label>
        <Textarea
          placeholder="Dietary requirements, celebrations, special arrangements..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          maxLength={500}
          className="border-0 border-b border-border rounded-none bg-transparent resize-none font-light focus-visible:ring-0 focus-visible:border-accent"
        />
      </div>

      <Button
        type="submit"
        className="w-full py-6 bg-accent text-accent-foreground hover:bg-accent/90 text-xs font-medium uppercase tracking-luxury rounded-none"
        disabled={loading}
      >
        {loading ? "Submitting..." : "Reserve Now"}
      </Button>

      {!user && (
        <p className="text-xs text-muted-foreground text-center font-light">
          You'll need to{" "}
          <button
            type="button"
            onClick={() => navigate("/auth")}
            className="text-accent hover:underline"
          >
            sign in
          </button>{" "}
          to complete your reservation.
        </p>
      )}

      <p className="text-xs text-muted-foreground text-center font-light">
        No payment required. Our concierge will confirm availability.
      </p>
    </form>
  );
};

export default BookingForm;

import { useState } from "react";
import { CreditCard, Lock, CheckCircle, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { motion, AnimatePresence } from "framer-motion";

interface PaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  apartmentTitle: string;
  amount: number;
  onPaymentComplete: () => void;
}

type PaymentStep = "details" | "processing" | "success";

const PaymentDialog = ({
  open,
  onOpenChange,
  apartmentTitle,
  amount,
  onPaymentComplete,
}: PaymentDialogProps) => {
  const [step, setStep] = useState<PaymentStep>("details");
  const [progress, setProgress] = useState(0);
  const [form, setForm] = useState({
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return digits;
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    const cardDigits = form.cardNumber.replace(/\s/g, "");
    if (cardDigits.length < 16) newErrors.cardNumber = "Enter a valid 16-digit card number";
    if (!form.cardName.trim()) newErrors.cardName = "Cardholder name is required";
    if (form.expiry.length < 5) newErrors.expiry = "Enter a valid expiry (MM/YY)";
    if (form.cvv.length < 3) newErrors.cvv = "Enter a valid CVV";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    setStep("processing");
    setProgress(0);

    // Simulate payment processing
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setStep("success");
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 300);
  };

  const handleClose = () => {
    if (step === "success") {
      onPaymentComplete();
    }
    onOpenChange(false);
    // Reset after close animation
    setTimeout(() => {
      setStep("details");
      setProgress(0);
      setForm({ cardNumber: "", cardName: "", expiry: "", cvv: "" });
      setErrors({});
    }, 300);
  };

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <AnimatePresence mode="wait">
          {step === "details" && (
            <motion.div
              key="details"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <CreditCard size={20} />
                  Payment Details
                </DialogTitle>
                <DialogDescription>
                  Complete payment for <span className="font-medium text-foreground">{apartmentTitle}</span>
                </DialogDescription>
              </DialogHeader>

              <div className="mt-4 p-3 bg-secondary rounded-lg flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Monthly Rent</span>
                <span className="text-lg font-semibold text-foreground">{formatPrice(amount)}</span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={form.cardNumber}
                    onChange={(e) =>
                      setForm({ ...form, cardNumber: formatCardNumber(e.target.value) })
                    }
                    maxLength={19}
                  />
                  {errors.cardNumber && (
                    <p className="text-xs text-destructive">{errors.cardNumber}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cardName">Cardholder Name</Label>
                  <Input
                    id="cardName"
                    placeholder="John Doe"
                    value={form.cardName}
                    onChange={(e) => setForm({ ...form, cardName: e.target.value })}
                  />
                  {errors.cardName && (
                    <p className="text-xs text-destructive">{errors.cardName}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input
                      id="expiry"
                      placeholder="MM/YY"
                      value={form.expiry}
                      onChange={(e) =>
                        setForm({ ...form, expiry: formatExpiry(e.target.value) })
                      }
                      maxLength={5}
                    />
                    {errors.expiry && (
                      <p className="text-xs text-destructive">{errors.expiry}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      type="password"
                      value={form.cvv}
                      onChange={(e) =>
                        setForm({ ...form, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })
                      }
                      maxLength={4}
                    />
                    {errors.cvv && (
                      <p className="text-xs text-destructive">{errors.cvv}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <Button onClick={handleSubmit} className="w-full" size="lg">
                  <Lock size={16} className="mr-2" />
                  Pay {formatPrice(amount)}
                </Button>
                <p className="text-xs text-center text-muted-foreground flex items-center justify-center gap-1">
                  <Lock size={12} />
                  Secure mock payment — no real charges
                </p>
              </div>
            </motion.div>
          )}

          {step === "processing" && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="py-8 text-center"
            >
              <Loader2 size={48} className="mx-auto text-primary animate-spin mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Processing Payment</h3>
              <p className="text-sm text-muted-foreground mb-6">Please wait while we verify your payment...</p>
              <Progress value={Math.min(progress, 100)} className="w-full" />
            </motion.div>
          )}

          {step === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
              >
                <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
              </motion.div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Payment Successful!</h3>
              <p className="text-sm text-muted-foreground mb-2">
                Your payment of {formatPrice(amount)} has been processed.
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                A confirmation has been sent to your email.
              </p>
              <Button onClick={handleClose} className="w-full">
                Done
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentDialog;

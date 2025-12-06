import { useState } from "react";
import { Wallet, CreditCard, Send, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface WalletManagerProps {
  balance: number;
  onBalanceChange: (newBalance: number) => void;
}

interface TransactionModalProps {
  title: string;
  actionLabel: string;
  icon: typeof CreditCard;
  isWithdraw?: boolean;
  currentBalance: number;
  onClose: () => void;
  onSubmit: (amount: number) => Promise<void>;
}

const TransactionModal = ({
  title,
  actionLabel,
  icon: Icon,
  isWithdraw = false,
  currentBalance,
  onClose,
  onSubmit,
}: TransactionModalProps) => {
  const [amount, setAmount] = useState("100.00");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const numAmount = parseFloat(amount);
    if (numAmount <= 0) {
      setError("Please enter a positive amount.");
      return;
    }

    if (isWithdraw && numAmount > currentBalance) {
      setError(`Insufficient funds. Max withdrawal is $${currentBalance.toFixed(2)}.`);
      return;
    }

    setIsProcessing(true);
    try {
      await onSubmit(numAmount);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Transaction failed");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-sm p-4">
      <div className="bg-card rounded-xl shadow-2xl w-full max-w-md animate-scale-in">
        <div className="flex justify-between items-center p-5 border-b border-border">
          <h3 className="text-xl font-bold text-card-foreground">{title}</h3>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X size={20} />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <p className="text-sm text-muted-foreground">
            Your available balance:{" "}
            <span className="font-bold text-lg text-accent">
              ${currentBalance.toFixed(2)}
            </span>
          </p>

          <div>
            <Label htmlFor="amount">Amount ($)</Label>
            <Input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0.01"
              step="0.01"
              required
              className="mt-1.5 text-xl font-bold"
            />
          </div>

          {isWithdraw && (
            <div className="text-xs text-muted-foreground p-3 bg-destructive/5 rounded-lg border border-destructive/20">
              A 2% processing fee may apply. Withdrawal will be sent to your
              registered payment method.
            </div>
          )}

          {error && (
            <p className="text-destructive text-sm font-medium">{error}</p>
          )}

          <Button
            type="submit"
            disabled={isProcessing}
            variant={isWithdraw ? "destructive" : "success"}
            size="lg"
            className="w-full"
          >
            {isProcessing ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <Icon size={20} />
            )}
            {isProcessing ? "Processing..." : actionLabel}
          </Button>
        </form>
      </div>
    </div>
  );
};

export const WalletManager = ({ balance, onBalanceChange }: WalletManagerProps) => {
  const [showTopUp, setShowTopUp] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);

  const handleTopUp = async (amount: number) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    onBalanceChange(balance + amount);
    toast({
      title: "Funds Added",
      description: `$${amount.toFixed(2)} added to your wallet successfully!`,
    });
  };

  const handleWithdraw = async (amount: number) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    onBalanceChange(balance - amount);
    toast({
      title: "Withdrawal Initiated",
      description: `$${amount.toFixed(2)} will be sent to your payment method in 1-3 days.`,
    });
  };

  return (
    <>
      <div className="bg-card p-6 rounded-xl shadow-card border border-accent/20 animate-fade-in">
        <h2 className="text-2xl font-extrabold text-accent mb-6 flex items-center">
          <Wallet className="mr-3" size={24} />
          Wallet Balance
        </h2>

        <div className="bg-accent/5 p-6 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border border-accent/20">
          <div>
            <p className="text-sm font-medium text-accent uppercase tracking-wide">
              Available Funds
            </p>
            <p className="text-4xl font-extrabold text-card-foreground mt-1">
              ${balance.toFixed(2)}
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="success" onClick={() => setShowTopUp(true)}>
              <CreditCard size={18} />
              Top Up
            </Button>
            <Button variant="destructive" onClick={() => setShowWithdraw(true)}>
              <Send size={18} />
              Withdraw
            </Button>
          </div>
        </div>
      </div>

      {showTopUp && (
        <TransactionModal
          title="Top Up Wallet"
          actionLabel="Add Funds"
          icon={CreditCard}
          currentBalance={balance}
          onClose={() => setShowTopUp(false)}
          onSubmit={handleTopUp}
        />
      )}

      {showWithdraw && (
        <TransactionModal
          title="Withdraw Funds"
          actionLabel="Withdraw"
          icon={Send}
          isWithdraw
          currentBalance={balance}
          onClose={() => setShowWithdraw(false)}
          onSubmit={handleWithdraw}
        />
      )}
    </>
  );
};

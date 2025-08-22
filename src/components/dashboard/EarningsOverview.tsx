import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { DollarSign, TrendingUp, Calendar, CreditCard, Wallet, Plus, ArrowUpRight, ArrowDownRight, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface EarningsData {
  month: string;
  tutoring: number;
  documents: number;
  total: number;
}

interface Transaction {
  id: number;
  type: "earning" | "withdrawal";
  source: "tutoring" | "documents" | "referral";
  amount: number;
  date: string;
  status: "completed" | "pending" | "processing";
  description: string;
}

const EarningsOverview = () => {
  const [withdrawalOpen, setWithdrawalOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [withdrawalAmount, setWithdrawalAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState({
    type: "",
    details: ""
  });
  const { toast } = useToast();

  const earningsData: EarningsData[] = [
    { month: "January", tutoring: 890, documents: 360, total: 1250 },
    { month: "February", tutoring: 1200, documents: 690, total: 1890 },
    { month: "March", tutoring: 1350, documents: 800, total: 2150 },
    { month: "April", tutoring: 1180, documents: 800, total: 1980 },
    { month: "May", tutoring: 1450, documents: 920, total: 2370 },
    { month: "June", tutoring: 1620, documents: 730, total: 2350 }
  ];

  const transactions: Transaction[] = [
    {
      id: 1,
      type: "earning",
      source: "tutoring",
      amount: 45.00,
      date: "2024-01-22",
      status: "completed",
      description: "Calculus tutoring session - Emily Johnson"
    },
    {
      id: 2,
      type: "earning",
      source: "documents",
      amount: 15.99,
      date: "2024-01-22",
      status: "completed",
      description: "Advanced Calculus Study Guide - Download"
    },
    {
      id: 3,
      type: "withdrawal",
      source: "tutoring",
      amount: -500.00,
      date: "2024-01-20",
      status: "processing",
      description: "Withdrawal to Bank Account"
    },
    {
      id: 4,
      type: "earning",
      source: "tutoring",
      amount: 60.00,
      date: "2024-01-19",
      status: "completed",
      description: "Physics tutoring session - Michael Chen"
    },
    {
      id: 5,
      type: "earning",
      source: "referral",
      amount: 25.00,
      date: "2024-01-18",
      status: "completed",
      description: "Referral bonus - New tutor signup"
    }
  ];

  const currentBalance = 1847.50;
  const pendingEarnings = 234.80;
  const totalEarningsThisMonth = earningsData[earningsData.length - 1]?.total || 0;
  const lastMonthEarnings = earningsData[earningsData.length - 2]?.total || 0;
  const growthPercentage = ((totalEarningsThisMonth - lastMonthEarnings) / lastMonthEarnings * 100).toFixed(1);

  const handleWithdrawal = (e: React.FormEvent) => {
    e.preventDefault();
    
    const amount = parseFloat(withdrawalAmount);
    if (!amount || amount <= 0 || amount > currentBalance) {
      toast({
        title: "Error",
        description: "Please enter a valid withdrawal amount",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Withdrawal Requested",
      description: `$${amount} withdrawal has been requested. Processing time: 3-5 business days.`,
    });
    
    setWithdrawalOpen(false);
    setWithdrawalAmount("");
  };

  const handlePaymentMethod = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!paymentMethod.type || !paymentMethod.details) {
      toast({
        title: "Error",
        description: "Please fill in all payment method details",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Payment Method Updated",
      description: "Your payment information has been saved successfully.",
    });
    
    setPaymentOpen(false);
    setPaymentMethod({ type: "", details: "" });
  };

  const getTransactionIcon = (transaction: Transaction) => {
    if (transaction.type === "earning") {
      return <ArrowUpRight className="h-4 w-4 text-green-600" />;
    }
    return <ArrowDownRight className="h-4 w-4 text-red-600" />;
  };

  const getSourceColor = (source: string) => {
    switch (source) {
      case 'tutoring': return 'bg-academic-blue/10 text-academic-blue';
      case 'documents': return 'bg-green-100 text-green-800';
      case 'referral': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-card shadow-card-academic">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Balance</CardTitle>
            <Wallet className="h-4 w-4 text-academic-blue" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-academic-blue">${currentBalance.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Ready for withdrawal</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card shadow-card-academic">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Earnings</CardTitle>
            <Clock className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-600">${pendingEarnings.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Processing in 2-3 days</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-card shadow-card-academic">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">${totalEarningsThisMonth.toFixed(2)}</div>
            <p className="text-xs text-green-600">+{growthPercentage}% from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Earnings Chart */}
        <Card className="shadow-card-academic">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Monthly Earnings Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {earningsData.slice(-6).map((earning) => (
                <div key={earning.month} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{earning.month}</span>
                    <span className="font-bold text-academic-blue">${earning.total}</span>
                  </div>
                  <div className="flex gap-2 text-sm">
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 bg-academic-blue rounded-full"></div>
                      <span>Tutoring: ${earning.tutoring}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span>Documents: ${earning.documents}</span>
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-academic-blue h-2 rounded-full" 
                      style={{ width: `${(earning.tutoring / earning.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Payment Settings */}
        <Card className="shadow-card-academic">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Payment Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Bank Account</span>
                  <Badge variant="outline" className="text-green-600 border-green-600">Active</Badge>
                </div>
                <p className="text-sm text-muted-foreground">****1234 - Wells Fargo</p>
              </div>
              
              <div className="p-4 border rounded-lg border-dashed">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">PayPal</span>
                  <Badge variant="outline">Not Connected</Badge>
                </div>
                <p className="text-sm text-muted-foreground">Connect PayPal for instant withdrawals</p>
              </div>
            </div>

            <div className="flex gap-2">
              <Dialog open={withdrawalOpen} onOpenChange={setWithdrawalOpen}>
                <DialogTrigger asChild>
                  <Button className="flex-1 bg-academic-blue hover:bg-academic-blue/90 text-white">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Withdraw Funds
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Withdraw Earnings</DialogTitle>
                  </DialogHeader>
                  
                  <form onSubmit={handleWithdrawal} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="amount">Withdrawal Amount</Label>
                      <Input
                        id="amount"
                        type="number"
                        step="0.01"
                        max={currentBalance}
                        placeholder="0.00"
                        value={withdrawalAmount}
                        onChange={(e) => setWithdrawalAmount(e.target.value)}
                        required
                      />
                      <p className="text-sm text-muted-foreground">
                        Available: ${currentBalance.toFixed(2)}
                      </p>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h4 className="font-medium mb-2">Withdrawal Details</h4>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex justify-between">
                          <span>Processing time:</span>
                          <span>3-5 business days</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Fee:</span>
                          <span>$0.00</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <Button type="submit" className="flex-1 bg-academic-blue hover:bg-academic-blue/90 text-white">
                        Request Withdrawal
                      </Button>
                      <Button type="button" variant="outline" onClick={() => setWithdrawalOpen(false)}>
                        Cancel
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>

              <Dialog open={paymentOpen} onOpenChange={setPaymentOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Method
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add Payment Method</DialogTitle>
                  </DialogHeader>
                  
                  <form onSubmit={handlePaymentMethod} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="method-type">Payment Method</Label>
                      <Select value={paymentMethod.type} onValueChange={(value) => setPaymentMethod(prev => ({ ...prev, type: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select method" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bank">Bank Account</SelectItem>
                          <SelectItem value="paypal">PayPal</SelectItem>
                          <SelectItem value="venmo">Venmo</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="method-details">Account Details</Label>
                      <Input
                        id="method-details"
                        placeholder="Enter account information"
                        value={paymentMethod.details}
                        onChange={(e) => setPaymentMethod(prev => ({ ...prev, details: e.target.value }))}
                        required
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <Button type="submit" className="flex-1 bg-academic-blue hover:bg-academic-blue/90 text-white">
                        Add Payment Method
                      </Button>
                      <Button type="button" variant="outline" onClick={() => setPaymentOpen(false)}>
                        Cancel
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card className="shadow-card-academic">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between py-3 border-b last:border-0">
                <div className="flex items-center gap-3">
                  {getTransactionIcon(transaction)}
                  <div>
                    <p className="font-medium">{transaction.description}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Badge variant="outline" className={getSourceColor(transaction.source)}>
                        {transaction.source}
                      </Badge>
                      <span>{new Date(transaction.date).toLocaleDateString()}</span>
                      <Badge variant={transaction.status === 'completed' ? 'default' : 'secondary'}>
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className={`font-bold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {transaction.amount > 0 ? '+' : ''}${transaction.amount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EarningsOverview;
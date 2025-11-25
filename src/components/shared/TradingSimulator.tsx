'use client';

import { useState, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import {
  ChartContainer,
  ChartConfig,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { TrendingUp, TrendingDown, Info } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const generateChartData = () => {
  let price = 100;
  const data = [];
  for (let i = 0; i < 30; i++) {
    price += (Math.random() - 0.5) * 5;
    data.push({ day: `Day ${i + 1}`, price: Math.max(price, 80) });
  }
  return data;
};

const chartData = generateChartData();

const chartConfig = {
  price: {
    label: 'Price',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export default function TradingSimulator() {
  const [asset, setAsset] = useState('sYIELD');
  const [leverage, setLeverage] = useState([5]);
  const [amount, setAmount] = useState(1000);
  const [position, setPosition] = useState<'long' | 'short' | null>(null);
  const { toast } = useToast();

  const handleTrade = (type: 'long' | 'short') => {
    setPosition(type);
    toast({
      title: 'Position Opened',
      description: `Opened a ${type.toUpperCase()} position on ${asset} for $${amount} with ${leverage}x leverage.`,
    });
  };

  const potentialProfit = useMemo(() => (amount * leverage[0] * 0.15).toFixed(2), [amount, leverage]);
  const potentialLoss = useMemo(() => (amount * leverage[0] * 0.1).toFixed(2), [amount, leverage]);

  return (
    <Card className="w-full max-w-5xl mx-auto shadow-2xl overflow-hidden">
      <CardHeader>
        <CardTitle className="text-2xl flex items-center gap-2">
          <Info className="text-primary" /> Leveraged Trading Simulation
        </CardTitle>
        <CardDescription>
          Experience the power of leveraged trading in a risk-free environment.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <Label className="text-lg font-medium">{asset} Price Chart</Label>
          <div className="h-[300px] mt-4">
            <ChartContainer config={chartConfig} className="w-full h-full">
              <AreaChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(value) => `$${value}`}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <defs>
                  <linearGradient id="fillPrice" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <Area
                  dataKey="price"
                  type="natural"
                  fill="url(#fillPrice)"
                  stroke="hsl(var(--primary))"
                  stackId="a"
                />
              </AreaChart>
            </ChartContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <Label htmlFor="asset">Synthetic Asset</Label>
            <Select value={asset} onValueChange={setAsset}>
              <SelectTrigger id="asset">
                <SelectValue placeholder="Select Asset" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sYIELD">sYIELD</SelectItem>
                <SelectItem value="sDEFI">sDEFI</SelectItem>
                <SelectItem value="sBTC">sBTC</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="amount">Amount (USD)</Label>
            <Input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
            />
          </div>

          <div>
            <Label>Leverage: {leverage[0]}x</Label>
            <Slider
              value={leverage}
              onValueChange={setLeverage}
              max={20}
              min={1}
              step={1}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button onClick={() => handleTrade('long')} className="bg-green-500 hover:bg-green-600 text-white">
              <TrendingUp className="mr-2 h-4 w-4" /> Long
            </Button>
            <Button onClick={() => handleTrade('short')} className="bg-red-500 hover:bg-red-600 text-white">
              <TrendingDown className="mr-2 h-4 w-4" /> Short
            </Button>
          </div>
        </div>
      </CardContent>
      <CardFooter className="bg-secondary/50 p-6 flex flex-wrap gap-6 justify-between">
        <div className="text-sm">
          <p className="font-semibold text-foreground">Position Size</p>
          <p className="text-lg font-bold text-primary">${(amount * leverage[0]).toLocaleString()}</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-foreground">Potential Profit (15% move)</p>
          <p className="text-lg font-bold text-green-500">+${potentialProfit}</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-foreground">Potential Loss (10% move)</p>
          <p className="text-lg font-bold text-red-500">-${potentialLoss}</p>
        </div>
        {position && (
          <div className="text-sm">
            <p className="font-semibold text-foreground">Current Position</p>
            <p className={`text-lg font-bold ${position === 'long' ? 'text-green-500' : 'text-red-500'}`}>
              {position.toUpperCase()}
            </p>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}

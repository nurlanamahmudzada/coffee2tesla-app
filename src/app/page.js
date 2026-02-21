"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast, Toaster } from "sonner";
import { Trash2, Coffee, Share2, Brain, Flame, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

const PERSONAS = ["Aggressive Uncle", "Sarcastic Uncle", "Zen Master"];

const ROASTS = {
  "Aggressive Uncle": [
    "ARE YOU KIDDING ME?! That money could've bought you a REAL investment! Delete your wallet app!",
    "I didn't survive a recession so you could blow money on THIS! Get it together!",
    "You call this budgeting?! My blood pressure is through the ROOF right now!",
    "THAT'S IT. I'm calling your mother. She needs to know about this financial disaster!",
    "Back in MY day we walked 10 miles to save a PENNY. And you just torched THAT?!",
    "You're burning money faster than a dumpster fire! I can't even LOOK at you right now!",
    "THIS is why you'll never own a Tesla! You're basically FUNDING someone else's!",
  ],
  "Sarcastic Uncle": [
    "Oh wow, what a totally necessary purchase. Your future self is SO proud right now.",
    "Sure, who needs retirement when you've got THAT? Brilliant financial strategy.",
    "Ah yes, the classic 'I deserve this' move. Your bank account deserves better, though.",
    "Incredible. You just speed-ran your way further from a Tesla. New personal record!",
    "Let me write that down in the 'Things That Definitely Won't Haunt You Later' journal.",
    "Oh look, another essential purchase. Jeff Bezos is shaking in his boots at your spending prowess.",
    "Congratulations, you just bought yourself approximately 0.00001% of a Tesla. Progress!",
  ],
  "Zen Master": [
    "The river of spending flows endlessly... but your wallet, like the river, will one day run dry.",
    "Breathe in abundance, breathe out... that purchase. Let the regret wash over you like a gentle wave.",
    "Every dollar spent is a lesson. You, my child, are becoming VERY educated.",
    "The universe provides, but it also keeps receipts. Meditate on that.",
    "Money is energy, and you just released a LOT of energy into the void. Namaste.",
    "The path to enlightenment is free. Everything else, apparently, you're buying.",
    "Be like water — but perhaps stop flowing so freely toward the cash register.",
  ],
};

const WISDOMS = [
  "A Tesla is just 14,000 lattes away. You got this... eventually.",
  "Warren Buffett eats McDonald's breakfast. Be more like Warren.",
  "Your credit card company sends you a holiday card because you're their favorite customer.",
  "Compound interest is the 8th wonder of the world. Your spending habits are the 9th.",
  "The stock market has historically returned 10% annually. Your impulse buys return 0%.",
  "Every millionaire started somewhere. Most of them started by NOT buying that thing you just bought.",
  "Financial freedom is just one fewer subscription away. Probably.",
  "Your future Tesla is crying in a showroom somewhere, waiting for you to get your act together.",
];

const SHAME_EMOJIS = ["🤡", "💸", "😱", "📉"];

const DEFAULT_EXPENSES = [
  { id: "default-1", name: "Overpriced Avocado Toast", amount: 22 },
  { id: "default-2", name: "Subscription I Forgot", amount: 15 },
  { id: "default-3", name: "Third Coffee Today", amount: 6 },
];

function safeGetItem(key) {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? val : null;
  } catch {
    return null;
  }
}

function safeParse(raw, fallback) {
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [view, setView] = useState("login");
  const [name, setName] = useState("");
  const [monthlyBudget, setMonthlyBudget] = useState("");
  const [persona, setPersona] = useState("Aggressive Uncle");
  const [expenses, setExpenses] = useState([]);
  const [itemName, setItemName] = useState("");
  const [itemAmount, setItemAmount] = useState("");
  const [wisdom, setWisdom] = useState("");

  useEffect(() => {
    const storedName = safeGetItem("c2t_name");
    const storedBudget = safeGetItem("c2t_budget");
    const storedPersona = safeGetItem("c2t_persona");
    const storedExpenses = safeGetItem("c2t_expenses");

    if (storedName) setName(storedName);
    if (storedBudget) setMonthlyBudget(storedBudget);
    if (storedPersona && PERSONAS.includes(storedPersona)) setPersona(storedPersona);

    const parsed = storedExpenses ? safeParse(storedExpenses, null) : null;
    if (Array.isArray(parsed) && parsed.length > 0) {
      setExpenses(parsed);
    } else {
      setExpenses(DEFAULT_EXPENSES);
    }

    if (storedName && storedBudget) {
      setView("dashboard");
    }

    setWisdom(WISDOMS[Math.floor(Math.random() * WISDOMS.length)]);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem("c2t_name", name);
    } catch {}
  }, [name, mounted]);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem("c2t_budget", monthlyBudget);
    } catch {}
  }, [monthlyBudget, mounted]);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem("c2t_persona", persona);
    } catch {}
  }, [persona, mounted]);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem("c2t_expenses", JSON.stringify(expenses));
    } catch {}
  }, [expenses, mounted]);

  const budget = Number(monthlyBudget) || 0;
  const totalExpenses = expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
  const remainingAmount = Math.max(0, budget - totalExpenses);
  const percentageSpent = budget > 0 ? Math.min(100, (totalExpenses / budget) * 100) : 0;
  const disciplineScore = Math.max(0, Math.min(100, Math.round(100 - percentageSpent)));

  const progressColor =
    percentageSpent <= 50
      ? "bg-green-500"
      : percentageSpent <= 80
        ? "bg-amber-500"
        : "bg-red-500";

  const scoreColor =
    disciplineScore >= 50
      ? "text-green-400"
      : disciplineScore >= 20
        ? "text-amber-400"
        : "text-red-400";

  function handleStartSaving() {
    if (!name.trim()) {
      toast.error("Enter your name first!");
      return;
    }
    if (!monthlyBudget || Number(monthlyBudget) < 1) {
      toast.error("Set a real budget (minimum $1)!");
      return;
    }
    setView("dashboard");
    toast.success(`Welcome, ${name.trim()}! Let the roasting begin.`);
  }

  function handleAddExpense() {
    if (!itemName.trim()) {
      toast.error("What did you waste money on?");
      return;
    }
    if (!itemAmount || Number(itemAmount) < 1) {
      toast.error("Enter a real amount!");
      return;
    }
    const newExpense = {
      id: Date.now().toString(),
      name: itemName.trim(),
      amount: Number(itemAmount),
    };
    setExpenses((prev) => [newExpense, ...prev]);
    setItemName("");
    setItemAmount("");

    const roastList = ROASTS[persona] || ROASTS["Aggressive Uncle"];
    const roast = roastList[Math.floor(Math.random() * roastList.length)];
    toast(roast, { icon: "🔥", duration: 5000 });
  }

  function handleDeleteExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
    toast("Expense deleted. Small wins.", { icon: "🗑️" });
  }

  function handleShare() {
    const summary = [
      `☕ Coffee2Tesla - Wall of Shame ☕`,
      `Name: ${name}`,
      `Budget: $${budget}`,
      `Spent: $${totalExpenses.toFixed(2)}`,
      `Remaining: $${remainingAmount.toFixed(2)}`,
      `AI Discipline Score: ${disciplineScore}/100`,
      `---`,
      ...expenses.map((e) => `• ${e.name}: $${Number(e.amount).toFixed(2)}`),
      `---`,
      `I'm ${percentageSpent.toFixed(0)}% through my budget. Send help.`,
    ].join("\n");

    navigator.clipboard.writeText(summary).then(
      () => toast.success("Copied to clipboard! Share your shame with the world."),
      () => toast.error("Couldn't copy. Your shame stays private... for now.")
    );
  }

  function handleLogout() {
    try {
      localStorage.removeItem("c2t_name");
      localStorage.removeItem("c2t_budget");
      localStorage.removeItem("c2t_persona");
      localStorage.removeItem("c2t_expenses");
    } catch {}
    setName("");
    setMonthlyBudget("");
    setPersona("Aggressive Uncle");
    setExpenses(DEFAULT_EXPENSES);
    setView("login");
  }

  if (!mounted) {
    return (
      <div className="dark">
        <div className="min-h-screen bg-zinc-950" />
      </div>
    );
  }

  return (
    <div className="dark">
      <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col items-center font-sans">
        <Toaster theme="dark" richColors position="top-center" />
        <div className="w-full max-w-[450px] px-4 py-6 overflow-hidden">
          <AnimatePresence mode="wait">
            {view === "login" ? (
              <motion.div
                key="login"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center justify-center min-h-[90vh]"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.4 }}
                  className="mb-8 text-center"
                >
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Coffee className="size-8 text-amber-500" />
                    <Zap className="size-6 text-amber-400" />
                  </div>
                  <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                    Coffee2Tesla
                  </h1>
                  <p className="text-zinc-400 text-sm mt-1">
                    Turn your guilty spending into financial enlightenment
                  </p>
                </motion.div>

                <Card className="w-full bg-zinc-900 border-zinc-800">
                  <CardHeader>
                    <CardTitle className="text-zinc-100 text-lg">
                      Begin Your Journey
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                      <Label className="text-zinc-300">Your Name</Label>
                      <Input
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="bg-zinc-800 border-zinc-700 text-zinc-100 placeholder:text-zinc-500"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <Label className="text-zinc-300">Monthly Budget ($)</Label>
                      <Input
                        type="number"
                        min="1"
                        placeholder="e.g. 2000"
                        value={monthlyBudget}
                        onChange={(e) => setMonthlyBudget(e.target.value)}
                        className="bg-zinc-800 border-zinc-700 text-zinc-100 placeholder:text-zinc-500"
                      />
                    </div>

                    <div className="flex flex-col gap-3">
                      <Label className="text-zinc-300">Choose Your Roast Master</Label>
                      <div className="flex flex-col gap-2">
                        {PERSONAS.map((p) => (
                          <motion.button
                            key={p}
                            whileTap={{ scale: 0.95 }}
                            whileHover={{ scale: 1.02 }}
                            onClick={() => setPersona(p)}
                            className={`flex items-center gap-3 w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                              persona === p
                                ? "border-amber-500 bg-amber-500/10 text-amber-400"
                                : "border-zinc-700 bg-zinc-800/50 text-zinc-300 hover:border-zinc-600"
                            }`}
                          >
                            <div
                              className={`size-4 rounded-full border-2 flex items-center justify-center ${
                                persona === p
                                  ? "border-amber-500"
                                  : "border-zinc-600"
                              }`}
                            >
                              {persona === p && (
                                <div className="size-2 rounded-full bg-amber-500" />
                              )}
                            </div>
                            <span>
                              {p === "Aggressive Uncle" && "😤 "}
                              {p === "Sarcastic Uncle" && "😏 "}
                              {p === "Zen Master" && "🧘 "}
                              {p}
                            </span>
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    <motion.div
                      whileTap={{ scale: 0.95 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <Button
                        onClick={handleStartSaving}
                        className="w-full bg-amber-500 hover:bg-amber-600 text-zinc-950 font-semibold h-11 text-base cursor-pointer"
                      >
                        <Flame className="size-4" />
                        Start Saving
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-4"
              >
                <div className="sticky top-0 z-10 bg-zinc-950/95 backdrop-blur-sm pb-4 -mx-4 px-4 pt-2">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Coffee className="size-5 text-amber-500" />
                      <span className="text-sm font-bold tracking-tight bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                        Coffee2Tesla
                      </span>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      whileHover={{ scale: 1.02 }}
                      onClick={handleLogout}
                      className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
                    >
                      Logout
                    </motion.button>
                  </div>

                  <p className="text-sm text-zinc-300 mb-3">
                    Hey{" "}
                    <span className="font-semibold text-amber-400">{name}</span>,
                    you have{" "}
                    <span className={`font-bold ${remainingAmount <= 0 ? "text-red-400" : "text-green-400"}`}>
                      ${remainingAmount.toFixed(2)}
                    </span>{" "}
                    left before you start eating grass.
                  </p>

                  <div className="flex items-center justify-between text-xs text-zinc-500 mb-1.5">
                    <span>${totalExpenses.toFixed(2)} spent</span>
                    <span>${budget.toFixed(2)} budget</span>
                  </div>
                  <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${progressColor}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(percentageSpent, 100)}%` }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                  </div>
                  <p className="text-xs text-zinc-500 mt-1 text-right">
                    {percentageSpent.toFixed(0)}% spent
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Card className="bg-zinc-900 border-zinc-800 py-4 overflow-hidden">
                    <CardContent className="flex flex-col items-center gap-1 px-3">
                      <Brain className="size-5 text-amber-500 mb-1" />
                      <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-medium">
                        AI Discipline Score
                      </p>
                      <motion.span
                        key={disciplineScore}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className={`text-3xl font-bold tabular-nums ${scoreColor}`}
                      >
                        {disciplineScore}
                      </motion.span>
                      <p className="text-[10px] text-zinc-600">/100</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-zinc-900 border-zinc-800 py-4">
                    <CardContent className="flex flex-col items-center gap-1 px-3">
                      <Zap className="size-5 text-amber-500 mb-1" />
                      <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-medium">
                        Daily Wisdom
                      </p>
                      <p className="text-[11px] text-zinc-400 text-center leading-relaxed mt-1">
                        {wisdom}
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-zinc-900 border-zinc-800">
                  <CardContent className="pt-5 flex flex-col gap-3">
                    <div className="flex flex-col gap-2">
                      <Label className="text-zinc-400 text-xs">What did you buy?</Label>
                      <Input
                        placeholder="e.g. Artisanal Kombucha"
                        value={itemName}
                        onChange={(e) => setItemName(e.target.value)}
                        className="bg-zinc-800 border-zinc-700 text-zinc-100 placeholder:text-zinc-500 h-10"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label className="text-zinc-400 text-xs">How much? ($)</Label>
                      <Input
                        type="number"
                        min="1"
                        placeholder="0.00"
                        value={itemAmount}
                        onChange={(e) => setItemAmount(e.target.value)}
                        className="bg-zinc-800 border-zinc-700 text-zinc-100 placeholder:text-zinc-500 h-10"
                      />
                    </div>
                    <motion.div
                      whileTap={{ scale: 0.95 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <Button
                        onClick={handleAddExpense}
                        className="w-full bg-amber-500 hover:bg-amber-600 text-zinc-950 font-semibold h-10 cursor-pointer"
                      >
                        <Flame className="size-4" />
                        Roast Me
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>

                {expenses.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <h2 className="text-sm font-semibold text-zinc-300">
                        Wall of Shame
                      </h2>
                      <Badge
                        variant="outline"
                        className="text-[10px] border-zinc-700 text-zinc-500"
                      >
                        {expenses.length} regret{expenses.length !== 1 ? "s" : ""}
                      </Badge>
                    </div>
                    <div className="flex flex-col gap-2 max-h-[40vh] overflow-y-auto overflow-x-hidden pr-1 scrollbar-thin">
                      <AnimatePresence initial={false}>
                        {expenses.map((expense) => (
                          <motion.div
                            key={expense.id}
                            layout
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            <div className="flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3">
                              <div className="flex items-center gap-3">
                                <span className="text-lg">
                                  {SHAME_EMOJIS[Math.abs(expense.id.toString().charCodeAt(0)) % SHAME_EMOJIS.length]}
                                </span>
                                <div>
                                  <p className="text-sm font-medium text-zinc-200">
                                    {expense.name}
                                  </p>
                                  <p className="text-xs text-zinc-500">
                                    ${Number(expense.amount).toFixed(2)}
                                  </p>
                                </div>
                              </div>
                              <motion.button
                                whileTap={{ scale: 0.95 }}
                                whileHover={{ scale: 1.02 }}
                                onClick={() => handleDeleteExpense(expense.id)}
                                className="text-zinc-600 hover:text-red-400 transition-colors p-1"
                              >
                                <Trash2 className="size-4" />
                              </motion.button>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>
                )}

                <motion.div
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.02 }}
                  className="mt-2 mb-8"
                >
                  <Button
                    variant="outline"
                    onClick={handleShare}
                    className="w-full border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100 h-10 cursor-pointer"
                  >
                    <Share2 className="size-4" />
                    Share My Shame
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

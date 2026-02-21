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

const CATEGORIES = [
  {
    key: "coffee",
    emoji: "☕",
    label: "Coffee",
    color: "text-amber-600",
    border: "border-amber-600",
    keywords: ["coffee", "kahve", "latte", "starbucks", "espresso", "tea", "çay", "nespresso", "brew", "mocha", "cappuccino", "macchiato"],
  },
  {
    key: "dining",
    emoji: "🍗",
    label: "Dining",
    color: "text-orange-500",
    border: "border-orange-500",
    keywords: ["yemek", "dinner", "burger", "pizza", "et", "tavuk", "restaurant", "kebap", "döner", "sushi", "lunch", "brunch", "food", "eat", "meal", "taco", "ramen", "toast", "avocado"],
  },
  {
    key: "entertainment",
    emoji: "🎡",
    label: "Entertainment",
    color: "text-pink-500",
    border: "border-pink-500",
    keywords: ["sinema", "cinema", "game", "oyun", "konser", "party", "eğlence", "netflix", "spotify", "ticket", "bilet", "steam", "movie", "concert", "hulu", "disney", "subscribe", "subscription"],
  },
  {
    key: "shopping",
    emoji: "🛍️",
    label: "Shopping",
    color: "text-purple-500",
    border: "border-purple-500",
    keywords: ["amazon", "trendyol", "clothes", "elbise", "ayakkabı", "shoes", "shop", "zara", "nike", "kargo", "adidas", "shein", "jacket", "hoodie", "sneakers"],
  },
];

const MISC_CATEGORY = {
  key: "misc",
  emoji: "📦",
  label: "Misc Waste",
  color: "text-zinc-400",
  border: "border-zinc-400",
};

function classifyExpense(itemName) {
  const lower = itemName.toLowerCase();
  for (const cat of CATEGORIES) {
    if (cat.keywords.some((kw) => lower.includes(kw))) return cat;
  }
  return MISC_CATEGORY;
}

const CATEGORY_ROASTS = {
  "Aggressive Uncle": {
    coffee: [
      "Another latte?! Your heart is RACING but your bank account is FLATLINING! Buy a kettle, you failure!",
      "You've spent more on coffee this month than most people spend on RENT! Are you INSANE?!",
      "Starbucks should name a drink after you — 'The Financially Irresponsible Venti'! WAKE UP!",
      "I can HEAR your wallet crying from here! That coffee better grant you SUPERPOWERS!",
      "At this rate, your blood is 90% caffeine and 0% financial sense! CUT IT OUT!",
    ],
    dining: [
      "Eating out AGAIN?! Your kitchen is gathering DUST and your wallet is gathering DEBT!",
      "I didn't raise you to throw money at restaurants! Learn to COOK, for crying out loud!",
      "That meal costs more than my WEEKLY groceries! You're a walking financial DISASTER!",
      "Gordon Ramsay would slap that plate out of your hand if he saw the PRICE! Absolutely SHAMEFUL!",
      "Your fridge is FULL of food rotting away while you eat out! This is CRIMINAL behavior!",
    ],
    entertainment: [
      "Another subscription?! You're collecting streaming services like they're POKEMON! STOP IT!",
      "You're PAYING to rot your brain?! At least read a BOOK about investing — those are FREE at the library!",
      "Entertainment budget?! Your ENTIRE LIFE is entertainment at this spending rate! Get SERIOUS!",
      "That ticket money could've been INVESTED! But no, you chose temporary joy over PERMANENT wealth!",
      "You've got more subscriptions than brain cells dedicated to SAVING! Cancel something NOW!",
    ],
    shopping: [
      "MORE shopping?! Your closet is BURSTING and your bank account is WEEPING! Enough!",
      "You don't need new clothes, you need a new FINANCIAL ADVISOR! This is INSANITY!",
      "Amazon should send you a THANK YOU card — you're single-handedly funding Bezos's next rocket!",
      "That package at the door isn't a delivery, it's a TOMBSTONE for your savings! WAKE UP!",
      "Fast fashion, fast spending, fast track to BROKE! Return it NOW!",
    ],
    misc: [
      "I don't even know WHAT that is, but I KNOW you can't afford it! Another way to stay BROKE!",
      "What even IS this purchase?! Are you just INVENTING new ways to waste money now?!",
      "If I can't categorize it, you DEFINITELY didn't need it! Financial DISASTER!",
      "Mystery spending is the WORST kind! At least with coffee I can understand the addiction!",
      "Unidentifiable expenses?! Your budget looks like a CRIME SCENE! Get it TOGETHER!",
    ],
  },
  "Sarcastic Uncle": {
    coffee: [
      "Oh look, another coffee. At this point just have them direct-deposit your paycheck to Starbucks.",
      "You know what's cheaper than a latte? Tap water. But sure, treat yourself to bankruptcy.",
      "Your caffeine addiction is the most committed relationship you've ever had. Sadly, it's one-sided.",
      "Fun fact: you could retire 3 years earlier if you stopped buying fancy coffee. But sure, oat milk it is.",
      "Another day, another overpriced bean water. Your barista knows your name but your financial advisor doesn't.",
    ],
    dining: [
      "Eating out again? Your kitchen must be the cleanest room in the house since you never use it.",
      "Ah yes, paying someone $25 to assemble ingredients you already have at home. Peak intelligence.",
      "Your DoorDash driver sees you more than your family does. That's not a flex, by the way.",
      "Restaurant math: $15 meal + $5 tip + $8 delivery + the crushing weight of poor choices = your dinner.",
      "Gordon Ramsay would be disappointed. Not in the food — in your financial decisions.",
    ],
    entertainment: [
      "The screen flickers, joy fades, but the monthly charge? That's forever. Wise investment.",
      "Another streaming service? You're building the Netflix of debt. Coming soon: 'Broke and Bingeing.'",
      "You spend more on entertainment than most countries spend on education. Priorities, am I right?",
      "That ticket could've been a stock. But sure, temporary dopamine over long-term wealth. Classic you.",
      "Your subscription list is longer than your resume. Maybe prioritize differently?",
    ],
    shopping: [
      "New clothes for someone who works from home. The fashion show for your couch must be spectacular.",
      "Another package? At this point, your mailman deserves a holiday bonus. From YOU.",
      "Retail therapy implies you're getting better. Your bank statement says otherwise.",
      "You're not supporting the economy, you're single-handedly CARRYING it. Heroic, really.",
      "That shopping cart total would make a grown accountant weep. But you clicked 'Place Order' anyway.",
    ],
    misc: [
      "I don't even know what that is, but I know you can't afford it. Congratulations on creative bankruptcy.",
      "Mystery purchase? Even your spending habits have given up on making sense. Impressive commitment.",
      "Unclassifiable spending — like your financial strategy. Both: chaotic and terrifying.",
      "When even AI can't figure out what you bought, you know you've reached peak financial chaos.",
      "A purchase so random even the algorithm is confused. Your unpredictability is your only consistent trait.",
    ],
  },
  "Zen Master": {
    coffee: [
      "The bean water calls to you again... but inner peace requires no caffeine, only discipline.",
      "Each sip is a fleeting moment. Each dollar spent is a permanent departure. Reflect on this.",
      "The coffee warms your hands but cools your savings. Find warmth within, not within a cup.",
      "A true master brews their own path — and their own coffee. The Keurig awaits at home.",
      "The latte art is beautiful, yet impermanent. Like your bank balance after this purchase.",
    ],
    dining: [
      "The plate empties, the stomach fills, but the wallet... the wallet knows only loss. Be still.",
      "To dine out is to outsource your nourishment. To cook is to nourish your soul AND your savings.",
      "The restaurant feeds the body. Home cooking feeds the spirit. Which hunger do you truly feel?",
      "A meal shared is a joy doubled. A meal expensed is a balance halved. Choose wisely, grasshopper.",
      "The chopsticks rise and fall, as does your account balance. Seek harmony in the kitchen.",
    ],
    entertainment: [
      "The screen flickers and joy fades, but the debt remains eternal. Seek wealth in silence.",
      "Entertainment distracts the mind from what matters. Your bank statement is trying to tell you something.",
      "The ticket buys a memory. The memory fades. The charge persists. Such is the cycle of spending.",
      "A thousand streams of content, yet inner peace requires none. Unsubscribe from desire.",
      "The wise person finds entertainment in a sunset. It costs nothing and returns everything.",
    ],
    shopping: [
      "You acquire things, yet the void within grows larger. Possessions cannot fill what only savings can.",
      "The package arrives, dopamine rises, then falls. Only your credit card statement remains elevated.",
      "To shop is to seek externally what already exists internally. Look inward. Save outward.",
      "The cart overflows, but the spirit remains empty. True abundance is a full savings account.",
      "Each purchase weighs down the soul. Travel light, spend less, arrive at financial freedom sooner.",
    ],
    misc: [
      "A purchase beyond classification... much like your financial strategy. The universe weeps gently.",
      "Even the cosmos cannot identify this expense. Perhaps it was not meant to be spent.",
      "The unknowable purchase — a mystery to all, including your future self reviewing this statement.",
      "When spending transcends category, it achieves a new form: pure, unfiltered financial chaos. Breathe.",
      "This expense exists beyond labels. Unfortunately, your bank labels it very clearly: minus.",
    ],
  },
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

const DEFAULT_EXPENSES = [
  { id: "default-1", name: "Overpriced Avocado Toast", amount: 22, category: "dining", emoji: "🍗", categoryLabel: "Dining", categoryColor: "text-orange-500" },
  { id: "default-2", name: "Subscription I Forgot", amount: 15, category: "entertainment", emoji: "🎡", categoryLabel: "Entertainment", categoryColor: "text-pink-500" },
  { id: "default-3", name: "Third Coffee Today", amount: 6, category: "coffee", emoji: "☕", categoryLabel: "Coffee", categoryColor: "text-amber-600" },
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
  const [inputFlash, setInputFlash] = useState(null);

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
    const cat = classifyExpense(itemName.trim());
    const newExpense = {
      id: Date.now().toString(),
      name: itemName.trim(),
      amount: Number(itemAmount),
      category: cat.key,
      emoji: cat.emoji,
      categoryLabel: cat.label,
      categoryColor: cat.color,
    };
    setExpenses((prev) => [newExpense, ...prev]);

    setInputFlash(cat.border);
    setTimeout(() => setInputFlash(null), 600);

    const personaRoasts = CATEGORY_ROASTS[persona] || CATEGORY_ROASTS["Aggressive Uncle"];
    const roastList = personaRoasts[cat.key] || personaRoasts["misc"];
    const roast = roastList[Math.floor(Math.random() * roastList.length)];
    toast(roast, { icon: cat.emoji, duration: 5000 });

    setItemName("");
    setItemAmount("");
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
      ...expenses.map((e) => `${e.emoji || "📦"} ${e.name} (${e.categoryLabel || "Misc"}): $${Number(e.amount).toFixed(2)}`),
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
      <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col items-center font-sans overflow-x-hidden">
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
                        className={`bg-zinc-800 text-zinc-100 placeholder:text-zinc-500 h-10 transition-colors duration-300 ${inputFlash ? inputFlash : "border-zinc-700"}`}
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
                        className={`bg-zinc-800 text-zinc-100 placeholder:text-zinc-500 h-10 transition-colors duration-300 ${inputFlash ? inputFlash : "border-zinc-700"}`}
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
                    <div className="max-h-[320px] overflow-y-auto overflow-x-hidden no-scrollbar scrollbar-shame">
                      <div className="relative flex flex-col gap-2">
                        <AnimatePresence initial={false}>
                          {expenses.map((expense) => (
                            <motion.div
                              key={expense.id}
                              layout
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{
                                opacity: 0,
                                height: 0,
                                position: "absolute",
                                width: "100%",
                              }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <div className="flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3">
                                <div className="flex items-center gap-3">
                                  <span className="text-lg">{expense.emoji || "📦"}</span>
                                  <div>
                                    <p className="text-sm font-medium text-zinc-200">
                                      {expense.name}
                                    </p>
                                    <div className="flex items-center gap-2">
                                      <p className="text-xs text-zinc-500">
                                        ${Number(expense.amount).toFixed(2)}
                                      </p>
                                      <span className={`text-[10px] font-medium ${expense.categoryColor || "text-zinc-400"}`}>
                                        {expense.categoryLabel || "Misc"}
                                      </span>
                                    </div>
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

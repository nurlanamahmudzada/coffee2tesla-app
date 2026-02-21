"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast, Toaster } from "sonner";
import { Trash2, Coffee, BarChart3, Brain, Flame, Zap, X } from "lucide-react";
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

const TESLA_PRICE = 37000;

const PERSONAS = ["Aggressive Uncle", "Sarcastic Uncle", "Zen Master"];

const CATEGORIES = [
  {
    key: "necessary",
    emoji: "🏠",
    label: "Necessary (Allegedly)",
    color: "text-emerald-500",
    border: "border-emerald-500",
    keywords: ["kira", "rent", "fatura", "bill", "su", "water", "elektrik", "electric", "internet", "aidat", "gas", "doğalgaz", "eczane", "pharmacy", "hastane", "hospital", "mortgage", "insurance", "sigorta", "utility", "sağlık", "health"],
  },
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

const SPENDING_CATEGORY = {
  key: "spending",
  emoji: "💳",
  label: "Spending",
  color: "text-zinc-400",
  border: "border-zinc-400",
};

function classifyExpense(itemName) {
  const lower = itemName.toLowerCase();
  for (const cat of CATEGORIES) {
    if (cat.keywords.some((kw) => lower.includes(kw))) return cat;
  }
  return SPENDING_CATEGORY;
}

const CATEGORY_ROASTS = {
  "Aggressive Uncle": {
    necessary: [
      "Fine. You need a roof over your head. I'll allow it. Just don't get used to spending freely.",
      "Alright, alright — bills are bills. At least you're being responsible about SOMETHING.",
      "Okay, this one gets a pass. Keeping the lights on is non-negotiable. Back to saving after this!",
      "I respect it. You're handling your responsibilities. NOW can we talk about those coffee expenses?",
      "A real expense for a real need. Good. This is what adulting looks like. More of this, less nonsense.",
    ],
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
    spending: [
      "I don't even know WHAT that is, but I KNOW you can't afford it! Another way to stay BROKE!",
      "What even IS this purchase?! Are you just INVENTING new ways to waste money now?!",
      "If I can't categorize it, you DEFINITELY didn't need it! Financial DISASTER!",
      "Mystery spending is the WORST kind! At least with coffee I can understand the addiction!",
      "Unidentifiable expenses?! Your budget looks like a CRIME SCENE! Get it TOGETHER!",
    ],
  },
  "Sarcastic Uncle": {
    necessary: [
      "A responsible adult paying bills. How rare. Let's get back to the fun part where you waste money.",
      "Look at you, handling obligations like a grown-up. I'm almost impressed. Almost.",
      "Bills paid on time? Careful, you might actually become financially literate at this rate.",
      "Alright, this one's legit. Even I can't roast you for keeping the lights on. Carry on.",
      "Necessary spending — the only kind I won't judge you for. Don't let it go to your head.",
    ],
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
    spending: [
      "I don't even know what that is, but I know you can't afford it. Congratulations on creative bankruptcy.",
      "Mystery purchase? Even your spending habits have given up on making sense. Impressive commitment.",
      "Unclassifiable spending — like your financial strategy. Both: chaotic and terrifying.",
      "When even AI can't figure out what you bought, you know you've reached peak financial chaos.",
      "A purchase so random even the algorithm is confused. Your unpredictability is your only consistent trait.",
    ],
  },
  "Zen Master": {
    necessary: [
      "A necessary foundation for your earthly vessel. This expense is balanced.",
      "The shelter stands, the bills are paid, and the path ahead is clear. This is responsible energy.",
      "To honor your obligations is to honor yourself. This spending carries no shame.",
      "The roof protects, the water flows, the light shines. These are the roots of a stable life.",
      "Essential needs met with mindfulness — this is the way. Your wallet nods in quiet approval.",
    ],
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
    spending: [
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
  const [activeFilter, setActiveFilter] = useState("all");
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [displayedLines, setDisplayedLines] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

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
    percentageSpent <= 80
      ? "bg-[#fd665a]"
      : "bg-red-500";

  const scoreColor =
    disciplineScore >= 20
      ? "text-green-400"
      : "text-red-400";

  const activeCategories = useMemo(() => {
    const seen = new Map();
    for (const e of expenses) {
      const key = e.category || "spending";
      if (!seen.has(key)) {
        seen.set(key, {
          key,
          emoji: e.emoji || "💳",
          label: e.categoryLabel || "Spending",
        });
      }
    }
    return Array.from(seen.values());
  }, [expenses]);

  const filteredExpenses = useMemo(() => {
    if (activeFilter === "all") return expenses;
    return expenses.filter((e) => (e.category || "spending") === activeFilter);
  }, [expenses, activeFilter]);

  useEffect(() => {
    if (activeFilter === "all") return;
    const stillExists = expenses.some((e) => (e.category || "spending") === activeFilter);
    if (!stillExists) setActiveFilter("all");
  }, [expenses, activeFilter]);

  const monthlySavings = budget - totalExpenses;
  const monthsToTesla = monthlySavings > 0 ? Math.ceil(TESLA_PRICE / monthlySavings) : Infinity;
  const teslaSavedPct = monthlySavings > 0 ? Math.min(100, (monthlySavings / TESLA_PRICE) * 100) : 0;
  const isTeslaCritical = monthlySavings <= 0 && totalExpenses > 0;

  const analysisData = useMemo(() => {
    if (expenses.length === 0) return null;

    const catTotals = {};
    let necessaryTotal = 0;
    let luxuryTotal = 0;

    for (const e of expenses) {
      const key = e.category || "spending";
      const amt = Number(e.amount) || 0;
      catTotals[key] = (catTotals[key] || 0) + amt;
      if (key === "necessary") {
        necessaryTotal += amt;
      } else {
        luxuryTotal += amt;
      }
    }

    const sorted = Object.entries(catTotals)
      .filter(([k]) => k !== "necessary")
      .sort((a, b) => b[1] - a[1]);

    const dominantKey = sorted.length > 0 ? sorted[0][0] : null;
    const dominantAmount = sorted.length > 0 ? sorted[0][1] : 0;
    const dominantPct = totalExpenses > 0 ? Math.round((dominantAmount / totalExpenses) * 100) : 0;

    const allCats = [...CATEGORIES, SPENDING_CATEGORY];
    const dominantCat = allCats.find((c) => c.key === dominantKey);
    const dominantLabel = dominantCat ? dominantCat.label : "Spending";
    const dominantEmoji = dominantCat ? dominantCat.emoji : "💳";

    const necessaryPct = totalExpenses > 0 ? Math.round((necessaryTotal / totalExpenses) * 100) : 0;
    const luxuryPct = totalExpenses > 0 ? Math.round((luxuryTotal / totalExpenses) * 100) : 0;

    const savingsThisMonth = budget - (necessaryTotal + luxuryTotal);
    const daysDelayed = savingsThisMonth > 0 ? Math.round((luxuryTotal / savingsThisMonth) * 30) : 0;
    const mToTesla = savingsThisMonth > 0 ? Math.ceil(TESLA_PRICE / savingsThisMonth) : Infinity;
    const critical = savingsThisMonth <= 0;
    const onlyNecessary = luxuryTotal === 0 && necessaryTotal > 0;

    return {
      catTotals,
      sorted,
      dominantKey,
      dominantAmount,
      dominantPct,
      dominantLabel,
      dominantEmoji,
      necessaryTotal,
      luxuryTotal,
      necessaryPct,
      luxuryPct,
      daysDelayed,
      monthsToTesla: mToTesla,
      critical,
      onlyNecessary,
    };
  }, [expenses, totalExpenses, budget]);

  const generateAnalysisLines = useCallback(() => {
    if (!analysisData) return [];
    const d = analysisData;

    if (d.onlyNecessary) {
      const mts = d.monthsToTesla === Infinity ? "∞" : d.monthsToTesla;
      const safe = {
        "Aggressive Uncle": [
          `I've audited your finances and... I'm speechless. In a GOOD way for once.`,
          `100% necessary spending. No lattes, no impulse buys, nothing stupid.`,
          d.monthsToTesla !== Infinity
            ? `At this savings rate, your Tesla is ${mts} months away. That's actually ACHIEVABLE!`
            : `Save more and that Tesla gets closer. You're on the right track, don't blow it.`,
          `Keep this up, ${name}. Don't make me regret saying something nice.`,
        ],
        "Sarcastic Uncle": [
          `Well, well, well. I ran the numbers expecting a disaster and got... responsibility?`,
          `100% necessary spending. Zero frivolous purchases. Who are you and what did you do with ${name}?`,
          d.monthsToTesla !== Infinity
            ? `Your Tesla is ${mts} months away. Statistically, you're an anomaly. Enjoy it.`
            : `Start saving and that Tesla might actually happen. Shocking concept, I know.`,
          `I genuinely have nothing sarcastic to say. This is unsettling.`,
        ],
        "Zen Master": [
          `The audit reveals... harmony. Your spending aligns with your needs, not your desires.`,
          `100% necessary. The path to your Tesla is clear and unobstructed.`,
          d.monthsToTesla !== Infinity
            ? `${mts} months — that is the length of your journey to the Tesla. Walk it with patience.`
            : `The Tesla awaits beyond the horizon. Begin saving, and the path will reveal itself.`,
          `Continue walking this path, ${name}. Enlightenment and a Tesla await.`,
        ],
      };
      return safe[persona] || safe["Aggressive Uncle"];
    }

    if (d.critical) {
      const critical = {
        "Aggressive Uncle": [
          `🚨 CRITICAL ERROR, ${name}! You are SPENDING MORE than you EARN!`,
          `Monthly savings: NEGATIVE. Tesla timeline: NEVER. You will NEVER afford a Tesla at this rate!`,
          `Your ${d.dominantEmoji} ${d.dominantLabel} addiction alone is $${d.dominantAmount.toFixed(2)} — that's ${d.dominantPct}% of your TOTAL destruction!`,
          `${d.luxuryPct}% luxury vs ${d.necessaryPct}% necessary. You're not surviving, you're SINKING!`,
          `Budget: $${budget}. Spent: $${totalExpenses.toFixed(2)}. You are LOSING MONEY! Fix this NOW or forget those vegan leather seats FOREVER!`,
        ],
        "Sarcastic Uncle": [
          `🚨 Oh dear, ${name}. Your monthly savings are... negative. That's not a savings plan, that's a spending spree.`,
          `Tesla timeline: mathematically impossible. Infinity months. The heat death of the universe arrives first.`,
          `Your top expense? ${d.dominantEmoji} ${d.dominantLabel} at ${d.dominantPct}% — $${d.dominantAmount.toFixed(2)}. At least you're consistent at being broke.`,
          `The ratio: ${d.luxuryPct}% luxury, ${d.necessaryPct}% necessities. Your budget called — it wants a divorce.`,
          `Budget: $${budget}. Damage: $${totalExpenses.toFixed(2)}. You're not in the red — you've invented a new color.`,
        ],
        "Zen Master": [
          `🚨 ${name}... the numbers reveal a great imbalance. You are spending beyond your vessel's capacity.`,
          `Monthly savings: none. The Tesla remains a distant mirage on an infinite road.`,
          `${d.dominantEmoji} ${d.dominantLabel} absorbs ${d.dominantPct}% of your energy — $${d.dominantAmount.toFixed(2)} lost to the void.`,
          `${d.luxuryPct}% flows toward desire, ${d.necessaryPct}% toward need. Neither flows toward your Tesla.`,
          `You must find balance, or the road ahead leads only to debt. Breathe. Then budget. $${budget} was the limit — $${totalExpenses.toFixed(2)} has crossed it.`,
        ],
      };
      return critical[persona] || critical["Aggressive Uncle"];
    }

    const mts = d.monthsToTesla === Infinity ? "∞" : d.monthsToTesla;
    const dd = d.daysDelayed;

    const commentary = {
      "Aggressive Uncle": {
        opener: `I've looked at your numbers and it's a DISASTER, ${name}.`,
        dominant: `Your ${d.dominantEmoji} ${d.dominantLabel} addiction is ${d.dominantPct}% of your total misery — $${d.dominantAmount.toFixed(2)} WASTED!`,
        ratio: `You're ${d.luxuryPct}% luxury, ${d.necessaryPct}% surviving. That ratio is EMBARRASSING!`,
        tesla: `At this rate, you'll get your Tesla in ${mts} months. That's assuming you don't die of old age first!${dd > 0 ? ` This month's waste delayed it by ${dd} day${dd !== 1 ? "s" : ""}!` : ""} Stop eating out if you ever want to sit in those vegan leather seats!`,
        closer: `Get your act together! Budget: $${budget}. Spent: $${totalExpenses.toFixed(2)}. Saving: $${Math.max(0, monthlySavings).toFixed(2)}/mo. UNACCEPTABLE!`,
      },
      "Sarcastic Uncle": {
        opener: `Statistically speaking, ${name}, you're the main reason several corporations reported record profits this quarter.`,
        dominant: `Your top money pit? ${d.dominantEmoji} ${d.dominantLabel} at ${d.dominantPct}% of all spending — $${d.dominantAmount.toFixed(2)}. Impressive commitment to poor decisions.`,
        ratio: `The ratio is ${d.luxuryPct}% "treat yourself" vs ${d.necessaryPct}% actual adulting. Your priorities are... creative.`,
        tesla: `Great news! You're only ${mts} months away from your Tesla. Bad news: every luxury purchase adds more days.${dd > 0 ? ` This month alone? +${dd} day${dd !== 1 ? "s" : ""}. Hope that latte tastes like a $${TESLA_PRICE.toLocaleString()} car.` : ""}`,
        closer: `Budget: $${budget}. Damage: $${totalExpenses.toFixed(2)}. Monthly savings: $${Math.max(0, monthlySavings).toFixed(2)}. The spreadsheet doesn't lie.`,
      },
      "Zen Master": {
        opener: `${name}, I have meditated upon your spending. The numbers whisper truths you may not wish to hear.`,
        dominant: `${d.dominantEmoji} ${d.dominantLabel} consumes ${d.dominantPct}% of your resources — $${d.dominantAmount.toFixed(2)} flowing away like a river with no dam.`,
        ratio: `Balance is lost: ${d.luxuryPct}% desire, ${d.necessaryPct}% necessity. The scales tip toward impermanence.`,
        tesla: `The road to your Tesla is long — ${mts} months long. Each worldly desire you satisfy stretches the road further.${dd > 0 ? ` This month's indulgence added ${dd} day${dd !== 1 ? "s" : ""} to your journey.` : ""} Find peace in walking.`,
        closer: `Reflect: $${budget} was the container, $${totalExpenses.toFixed(2)} has poured out. $${Math.max(0, monthlySavings).toFixed(2)} remains to flow toward your Tesla.`,
      },
    };

    const c = commentary[persona] || commentary["Aggressive Uncle"];
    return [c.opener, c.dominant, c.ratio, c.tesla, c.closer];
  }, [analysisData, persona, name, budget, totalExpenses, monthlySavings]);

  function handleAnalyze() {
    const lines = generateAnalysisLines();
    if (lines.length === 0) {
      toast.error("Add some expenses first!");
      return;
    }
    setDisplayedLines([]);
    setIsTyping(true);
    setShowAnalysis(true);

    let i = 0;
    const interval = setInterval(() => {
      if (i < lines.length) {
        setDisplayedLines((prev) => [...prev, lines[i]]);
        i++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 700);
  }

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
    const roastList = personaRoasts[cat.key] || personaRoasts["spending"];
    const roast = roastList[Math.floor(Math.random() * roastList.length)];
    if (cat.key === "necessary") {
      toast.success(roast, { icon: "🏠", duration: 4000 });
    } else {
      toast(roast, { icon: cat.emoji, duration: 5000 });
    }

    setItemName("");
    setItemAmount("");
  }

  function handleDeleteExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
    toast("Expense deleted. Small wins.", { icon: "🗑️" });
  }

  function handleShareAnalysis() {
    const lines = generateAnalysisLines();
    if (lines.length === 0) return;
    const summary = [
      `☕ Coffee2Tesla - AI Expense Audit ☕`,
      `Analyst: ${persona}`,
      `---`,
      ...lines,
      `---`,
      `Score: ${disciplineScore}/100 | Budget: $${budget} | Spent: $${totalExpenses.toFixed(2)}`,
    ].join("\n");
    navigator.clipboard.writeText(summary).then(
      () => toast.success("Analysis copied to clipboard!"),
      () => toast.error("Couldn't copy. Try again.")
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
      <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col items-center font-sans overflow-x-hidden selection:bg-[#fd665a] selection:text-white">
        <Toaster theme="dark" richColors position="top-center" />
        <div className="w-full max-w-[450px] px-4 py-6 pt-3 overflow-hidden">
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
                    <Coffee className="size-8 text-[#fd665a]" />
                    <Zap className="size-6 text-[#fd665a]" />
                  </div>
                  <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-[#fd665a] to-[#e5534d] bg-clip-text text-transparent">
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
                                ? "border-[#fd665a] bg-[#fd665a]/10 text-[#fd665a]"
                                : "border-zinc-700 bg-zinc-800/50 text-zinc-300 hover:border-zinc-600"
                            }`}
                          >
                            <div
                              className={`size-4 rounded-full border-2 flex items-center justify-center ${
                                persona === p
                                  ? "border-[#fd665a]"
                                  : "border-zinc-600"
                              }`}
                            >
                              {persona === p && (
                                <div className="size-2 rounded-full bg-[#fd665a]" />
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
                        className="w-full bg-[#fd665a] hover:bg-[#e5534d] text-white font-semibold h-11 text-base shadow-lg shadow-[#fd665a]/20 cursor-pointer"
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
                <div className="sticky top-0 z-10 bg-zinc-950/95 backdrop-blur-sm -mx-4 px-4 pt-2">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Coffee className="size-5 text-[#fd665a]" />
                      <span className="text-sm font-bold tracking-tight bg-gradient-to-r from-[#fd665a] to-[#e5534d] bg-clip-text text-transparent">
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
                    <span className="font-semibold text-[#fd665a]">{name}</span>,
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
                      <Brain className="size-5 text-green-400 mb-1" />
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
                      <Zap className="size-5 text-[#fd665a] mb-1" />
                      <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-medium">
                        Daily Wisdom
                      </p>
                      <p className="text-[11px] text-zinc-400 text-center leading-relaxed mt-1">
                        {wisdom}
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-zinc-900 border-zinc-800 py-4">
                  <CardContent className="flex flex-col gap-2 px-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm">🚗</span>
                        <p className="text-[11px] font-semibold text-zinc-300">Tesla Goal</p>
                      </div>
                      <p className="text-[11px] text-zinc-500 tabular-nums">
                        ${TESLA_PRICE.toLocaleString()}
                      </p>
                    </div>
                    <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${isTeslaCritical ? "bg-red-500" : "bg-emerald-500"}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(teslaSavedPct, 100)}%` }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className={isTeslaCritical ? "text-red-400 font-medium" : "text-emerald-400"}>
                        {isTeslaCritical
                          ? "⚠ Over budget — no savings"
                          : `$${monthlySavings.toFixed(0)}/mo saved`}
                      </span>
                      <span className="text-zinc-500 tabular-nums">
                        {isTeslaCritical
                          ? "∞ months"
                          : monthsToTesla === Infinity
                            ? "∞ months"
                            : `~${monthsToTesla} mo`}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-zinc-900 border-zinc-800">
                  <CardContent className="pt-1 flex flex-col gap-3">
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
                        className="w-full bg-[#fd665a] hover:bg-[#e5534d] text-white font-semibold h-10 cursor-pointer shadow-lg shadow-[#fd665a]/20"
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
                        Wall Of Expenses
                      </h2>
                      <Badge
                        variant="outline"
                        className="text-[10px] border-zinc-700 text-zinc-500"
                      >
                        {filteredExpenses.length} expenses{filteredExpenses.length !== 1 ? "s" : ""}
                      </Badge>
                    </div>

                    <div className="flex gap-2 overflow-x-auto overflow-y-hidden no-scrollbar mb-3">
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        whileHover={{ scale: 1.05 }}
                        onClick={() => setActiveFilter("all")}
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                          activeFilter === "all"
                            ? "bg-[#fd665a] text-white font-bold"
                            : "bg-zinc-900 text-zinc-500 border border-zinc-800"
                        }`}
                      >
                        All
                      </motion.button>
                      {activeCategories.map((cat) => (
                        <motion.button
                          key={cat.key}
                          whileTap={{ scale: 0.95 }}
                          whileHover={{ scale: 1.05 }}
                          onClick={() => setActiveFilter(cat.key)}
                          className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                            activeFilter === cat.key
                              ? "bg-[#fd665a] text-white font-bold"
                              : "bg-zinc-900 text-zinc-500 border border-zinc-800"
                          }`}
                        >
                          {cat.emoji} {cat.label}
                        </motion.button>
                      ))}
                    </div>

                    <div className="max-h-[360px] overflow-x-hidden scrollbar-brand">
                      <div className="relative flex flex-col gap-2">
                        <AnimatePresence mode="popLayout" initial={false}>
                          {filteredExpenses.map((expense) => (
                            <motion.div
                              key={expense.id}
                              layout
                              initial={{ opacity: 0, scale: 0.96 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.96 }}
                              transition={{ duration: 0.2, layout: { duration: 0.25 } }}
                            >
                              <div className="flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3">
                                <div className="flex items-center gap-3">
                                  <span className="text-lg">{expense.emoji || "💳"}</span>
                                  <div>
                                    <p className="text-sm font-medium text-zinc-200">
                                      {expense.name}
                                    </p>
                                    <div className="flex items-center gap-2">
                                      <p className="text-xs text-zinc-500">
                                        ${Number(expense.amount).toFixed(2)}
                                      </p>
                                      <span className={`text-[10px] font-medium ${expense.categoryColor || "text-zinc-400"}`}>
                                        {expense.categoryLabel || "Spending"}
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
                  className="mt-2"
                >
                  <Button
                    onClick={handleAnalyze}
                    className="w-full bg-[#fd665a] hover:bg-[#e5534d] text-white font-semibold h-10 cursor-pointer shadow-lg shadow-[#fd665a]/20"
                  >
                    <BarChart3 className="size-4" />
                    Analyze My Spending
                  </Button>
                </motion.div>

                <AnimatePresence>
                  {showAnalysis && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm px-4 pb-4"
                      onClick={() => { if (!isTyping) setShowAnalysis(false); }}
                    >
                      <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 40 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="w-full max-w-[430px] bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center justify-between px-5 pt-5 pb-3">
                          <div className="flex items-center gap-2">
                            <BarChart3 className="size-4 text-[#fd665a]" />
                            <h3 className="text-sm font-bold text-zinc-100">
                              {persona}&apos;s Audit
                            </h3>
                          </div>
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            whileHover={{ scale: 1.02 }}
                            onClick={() => setShowAnalysis(false)}
                            className="text-zinc-500 hover:text-zinc-300 transition-colors p-1"
                            disabled={isTyping}
                          >
                            <X className="size-4" />
                          </motion.button>
                        </div>

                        <div className="px-5 pb-5 flex flex-col gap-3 max-h-[60vh] overflow-y-auto no-scrollbar">
                          {analysisData && !analysisData.onlyNecessary && (
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <div className="flex-1 rounded-lg bg-zinc-800/60 px-2 py-2 text-center">
                                <p className="text-zinc-500 mb-0.5">Necessary</p>
                                <p className="text-emerald-400 font-bold text-base tabular-nums">{analysisData.necessaryPct}%</p>
                              </div>
                              <div className="flex-1 rounded-lg bg-zinc-800/60 px-2 py-2 text-center">
                                <p className="text-zinc-500 mb-0.5">Luxury</p>
                                <p className="text-red-400 font-bold text-base tabular-nums">{analysisData.luxuryPct}%</p>
                              </div>
                              <div className="flex-1 rounded-lg bg-zinc-800/60 px-2 py-2 text-center">
                                <p className="text-zinc-500 mb-0.5">Tesla ETA</p>
                                <p className={`font-bold text-base tabular-nums ${analysisData.critical ? "text-red-400" : "text-[#fd665a]"}`}>
                                  {analysisData.critical ? "∞" : `${analysisData.monthsToTesla}mo`}
                                </p>
                              </div>
                            </div>
                          )}

                          <div className="flex flex-col gap-2.5 min-h-[120px]">
                            <AnimatePresence initial={false}>
                              {displayedLines.map((line, i) => (
                                <motion.p
                                  key={i}
                                  initial={{ opacity: 0, y: 8 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ duration: 0.35 }}
                                  className="text-[13px] leading-relaxed text-zinc-300"
                                >
                                  {line}
                                </motion.p>
                              ))}
                            </AnimatePresence>
                            {isTyping && (
                              <motion.div
                                animate={{ opacity: [0.3, 1, 0.3] }}
                                transition={{ repeat: Infinity, duration: 1.2 }}
                                className="flex items-center gap-1 text-[#fd665a]"
                              >
                                <span className="size-1.5 rounded-full bg-[#fd665a]" />
                                <span className="size-1.5 rounded-full bg-[#fd665a]" />
                                <span className="size-1.5 rounded-full bg-[#fd665a]" />
                              </motion.div>
                            )}
                          </div>

                          {!isTyping && displayedLines.length > 0 && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.2 }}
                            >
                              <motion.button
                                whileTap={{ scale: 0.95 }}
                                whileHover={{ scale: 1.02 }}
                                onClick={handleShareAnalysis}
                                className="w-full rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-300 hover:bg-zinc-700 text-xs font-medium py-2.5 transition-colors"
                              >
                                Copy Analysis to Clipboard
                              </motion.button>
                            </motion.div>
                          )}
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mb-8" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LuSun,
  LuMoon,
  LuChevronDown,
  LuArrowRight,
  LuX,
  LuInfinity,
  LuGift,
  LuHeart,
  LuSmile,
  LuShield,
} from "react-icons/lu";
import {
  PiFolder,
  PiPencilLine,
  PiCopy,
  PiLayout,
  PiLightning,
  PiStar,
  PiChatCircle,
  PiGlobe,
  PiCalendarBlank,
} from "react-icons/pi";

/* ------------------------------------------------------------------ */
/*  TYPES                                                              */
/* ------------------------------------------------------------------ */
type BillingPeriod = "quarterly" | "annually" | "lifetime";

interface PricingPlan {
  name: string;
  description: string;
  prices: Record<BillingPeriod, { amount: string; label: string }>;
  cta: { text: string; variant: "outline" | "primary" | "ultra" };
  features: FeatureItem[];
}

interface FeatureItem {
  icon: React.ReactNode;
  text: string;
  available: boolean;
  badge?: string;
}

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */
const iconClass = "w-4 h-4 shrink-0";

const plans: PricingPlan[] = [
  {
    name: "Free",
    description: "Just enough to get rolling",
    prices: {
      quarterly: { amount: "$0", label: "" },
      annually: { amount: "$0", label: "" },
      lifetime: { amount: "$0", label: "" },
    },
    cta: { text: "Try it for free", variant: "outline" },
    features: [
      {
        icon: <PiFolder className={iconClass} />,
        text: "Limited Webflow, Figma & Framer Sections Library",
        available: true,
      },
      {
        icon: <PiPencilLine className={iconClass} />,
        text: "Limited Skeletons Wireframes Library",
        available: true,
      },
      {
        icon: <LuInfinity className={iconClass} />,
        text: "Unlimited use — no attribution",
        available: true,
      },
      {
        icon: <PiLayout className={iconClass} />,
        text: "Webflow & Figma ready",
        available: true,
      },
      {
        icon: <PiLightning className={iconClass} />,
        text: "Works instantly — just copy and paste.",
        available: true,
      },
      {
        icon: <LuX className={iconClass} />,
        text: "Full access to Webflow, Figma & Framer Sections",
        available: false,
      },
      {
        icon: <LuX className={iconClass} />,
        text: "Full access to Skeletons Wireframes",
        available: false,
      },
      {
        icon: <LuX className={iconClass} />,
        text: "Priority support",
        available: false,
      },
      {
        icon: <LuX className={iconClass} />,
        text: "1 random template every month",
        available: false,
      },
      {
        icon: <LuX className={iconClass} />,
        text: "No template credits",
        available: false,
      },
    ],
  },
  {
    name: "Pro",
    description: "Sections, Skeletons, Icons, Templates",
    prices: {
      quarterly: { amount: "$20", label: "/month · billed quarterly" },
      annually: { amount: "$16", label: "/month · billed annually" },
      lifetime: { amount: "$359", label: "Full access forever" },
    },
    cta: { text: "Start with Pro", variant: "primary" },
    features: [
      {
        icon: <PiFolder className={iconClass} />,
        text: "1600+ Webflow & Figma Sections Library",
        available: true,
      },
      {
        icon: <PiFolder className={iconClass} />,
        text: "240+ Framer Sections Library",
        available: true,
      },
      {
        icon: <PiPencilLine className={iconClass} />,
        text: "Full Skeletons Wireframes Library",
        available: true,
      },
      {
        icon: <PiCopy className={iconClass} />,
        text: "New Sections & Skeletons weekly",
        available: true,
      },
      {
        icon: <LuInfinity className={iconClass} />,
        text: "Unlimited use — no attribution",
        available: true,
      },
      {
        icon: <PiChatCircle className={iconClass} />,
        text: "Private Slack access for questions",
        available: true,
      },
      {
        icon: <PiGlobe className={iconClass} />,
        text: "Chrome extension",
        available: true,
      },
      {
        icon: <PiCalendarBlank className={iconClass} />,
        text: "1 random template gift every month",
        available: true,
      },
      {
        icon: <LuX className={iconClass} />,
        text: "No template credits",
        available: false,
      },
    ],
  },
  {
    name: "Ultra",
    description: "Everything from Pro + 3 templates bundle",
    prices: {
      quarterly: { amount: "$59", label: "/month · billed quarterly" },
      annually: { amount: "$47", label: "/month · billed annually" },
      lifetime: { amount: "$2,299", label: "Full access forever" },
    },
    cta: { text: "Go Ultra", variant: "ultra" },
    features: [
      {
        icon: <PiFolder className={iconClass} />,
        text: "1600+ Webflow & Figma Sections Library",
        available: true,
      },
      {
        icon: <PiFolder className={iconClass} />,
        text: "240+ Framer Sections Library",
        available: true,
      },
      {
        icon: <PiPencilLine className={iconClass} />,
        text: "Full Skeletons Wireframes Library",
        available: true,
      },
      {
        icon: <PiCopy className={iconClass} />,
        text: "New Sections & Skeletons weekly",
        available: true,
      },
      {
        icon: <LuInfinity className={iconClass} />,
        text: "Unlimited use — no attribution",
        available: true,
      },
      {
        icon: <PiChatCircle className={iconClass} />,
        text: "Private Slack access for questions",
        available: true,
      },
      {
        icon: <PiGlobe className={iconClass} />,
        text: "Chrome extension",
        available: true,
      },
      {
        icon: <PiCalendarBlank className={iconClass} />,
        text: "1 random template gift every month",
        available: true,
      },
      {
        icon: <PiStar className={iconClass} />,
        text: "3 template credits (credits renew every quarter)",
        available: true,
        badge: "ONLY ON ULTRA",
      },
      {
        icon: <LuHeart className={iconClass} />,
        text: "Discount on additional template credits",
        available: true,
        badge: "ONLY ON ULTRA",
      },
      {
        icon: <LuSmile className={iconClass} />,
        text: "Lifetime access to any templates you request",
        available: true,
        badge: "ONLY ON ULTRA",
      },
      {
        icon: <LuShield className={iconClass} />,
        text: "Priority support",
        available: true,
        badge: "ONLY ON ULTRA",
      },
    ],
  },
];

const lifetimeUltraDescription = "Everything from Pro + 140 templates bundle";

/* ------------------------------------------------------------------ */
/*  NAVBAR                                                             */
/* ------------------------------------------------------------------ */
function Navbar({
  isDark,
  onToggleTheme,
}: {
  isDark: boolean;
  onToggleTheme: () => void;
}) {
  const [productsOpen, setProductsOpen] = useState(false);

  return (
    <nav
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between w-[calc(100%-2rem)] max-w-[1400px] py-2"
    >
      {/* Left side – Logo + nav links in one container */}
      <div
        className="flex items-center gap-1 px-4 py-2 rounded-xl"
        style={{
          backgroundColor: "var(--navbar-bg)",
          border: "1px solid var(--navbar-border)",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
        }}
      >
        {/* BYQ Logo */}
        <a href="/" className="flex items-center gap-2 mr-3 group">
          <div className="flex items-center justify-center">
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="14" cy="14" r="14" fill="var(--foreground)" />
              <path
                d="M8 8 L14 14 M14 14 L20 8 M14 14 L8 20 M14 14 L20 20 M14 8 L14 20 M8 14 L20 14"
                stroke="var(--background)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span
            className="text-lg font-bold tracking-tight"
            style={{ color: "var(--navbar-text)" }}
          >
            BYQ
          </span>
        </a>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-0.5">
          <button
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium hover:opacity-70 cursor-pointer"
            style={{ color: "var(--navbar-text)" }}
            onClick={() => setProductsOpen(!productsOpen)}
          >
            Products
            <LuChevronDown className="w-3.5 h-3.5" />
          </button>
          {["Pricing", "Learn", "Updates", "About us"].map((item) => (
            <a
              key={item}
              href="#"
              className="px-3 py-1.5 rounded-lg text-sm font-medium hover:opacity-70"
              style={{ color: "var(--navbar-text)" }}
            >
              {item}
            </a>
          ))}
        </div>
      </div>

      {/* Right side – Actions */}
      <div className="flex items-center gap-2">
        <a
          href="#"
          className="hidden sm:flex px-4 py-1.5 rounded-lg text-sm font-medium hover:opacity-80"
          style={{
            color: "var(--login-btn-text)",
            border: "1px solid var(--login-btn-border)",
          }}
        >
          Log In
        </a>
        <a
          href="#"
          className="px-4 py-1.5 rounded-lg text-sm font-medium hover:opacity-80"
          style={{
            backgroundColor: "var(--explore-btn-bg)",
            color: "var(--explore-btn-text)",
          }}
        >
          Explore
        </a>
        <button
          onClick={onToggleTheme}
          className="flex items-center justify-center w-8 h-8 rounded-lg hover:opacity-70 cursor-pointer"
          style={{ color: "var(--theme-toggle-text)" }}
          aria-label="Toggle theme"
        >
          <AnimatePresence mode="wait">
            {isDark ? (
              <motion.div
                key="moon"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <LuMoon className="w-4.5 h-4.5" />
              </motion.div>
            ) : (
              <motion.div
                key="sun"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <LuSun className="w-4.5 h-4.5" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/*  BILLING TOGGLE                                                     */
/* ------------------------------------------------------------------ */
function BillingToggle({
  billing,
  onChange,
}: {
  billing: BillingPeriod;
  onChange: (b: BillingPeriod) => void;
}) {
  const options: { key: BillingPeriod; label: string; sub?: string }[] = [
    { key: "quarterly", label: "Billed quarterly" },
    { key: "annually", label: "Billed annually", sub: "(save 20%)" },
    { key: "lifetime", label: "Lifetime" },
  ];

  return (
    <div
      className="inline-flex items-center rounded-full p-1 gap-0.5"
      style={{ backgroundColor: "var(--toggle-bg)" }}
    >
      {options.map(({ key, label, sub }) => {
        const isActive = billing === key;
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            className="relative px-5 py-2 rounded-full text-sm font-medium cursor-pointer whitespace-nowrap"
            style={{
              color: isActive
                ? "var(--toggle-active-text)"
                : "var(--toggle-inactive-text)",
              backgroundColor: isActive
                ? "var(--toggle-active-bg)"
                : "transparent",
            }}
          >
            {label}
            {sub && (
              <span className="ml-1 text-xs opacity-70">{sub}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  PRICING CARD                                                       */
/* ------------------------------------------------------------------ */
function PricingCard({
  plan,
  billing,
  index,
}: {
  plan: PricingPlan;
  billing: BillingPeriod;
  index: number;
}) {
  const price = plan.prices[billing];
  const isUltra = plan.name === "Ultra";
  const dynamicDescription =
    isUltra && billing === "lifetime" ? lifetimeUltraDescription : plan.description;

  const ctaStyles: Record<string, React.CSSProperties> = {
    outline: {
      border: "1px solid var(--btn-secondary-border)",
      color: "var(--btn-secondary-text)",
      backgroundColor: "var(--btn-secondary-bg)",
    },
    primary: {
      backgroundColor: "var(--btn-primary-bg)",
      color: "var(--btn-primary-text)",
    },
    ultra: {
      backgroundColor: "var(--btn-ultra-bg)",
      color: "var(--btn-ultra-text)",
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col rounded-2xl p-6 h-full"
      style={{
        backgroundColor: "var(--card-bg)",
        border: isUltra
          ? "1.5px solid var(--ultra-card-border)"
          : "1px solid var(--card-border)",
      }}
    >
      {/* Plan name & description */}
      <div>
        <h3
          className="text-xl font-semibold"
          style={{ color: "var(--foreground)" }}
        >
          {plan.name}
        </h3>
        <p
          className="mt-1 text-sm"
          style={{ color: "var(--muted-text)" }}
        >
          {dynamicDescription}
        </p>
      </div>

      {/* Price */}
      <div className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${plan.name}-${billing}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <span
              className="text-4xl font-bold tracking-tight"
              style={{ color: "var(--price-text)" }}
            >
              {price.amount}
            </span>
            {price.label && (
              <span
                className="ml-2 text-sm"
                style={{ color: "var(--sub-price-text)" }}
              >
                {price.label}
              </span>
            )}
          </motion.div>
        </AnimatePresence>
        {plan.name === "Free" && (
          <p
            className="mt-1 text-sm"
            style={{ color: "var(--muted-text)" }}
          >
            No card. Start in seconds.
          </p>
        )}
        {plan.name !== "Free" && billing !== "lifetime" && (
          <p
            className="mt-1 text-sm"
            style={{ color: "var(--muted-text)" }}
          >
            Cancel anytime
          </p>
        )}
        {plan.name !== "Free" && billing === "lifetime" && (
          <p
            className="mt-1 text-sm"
            style={{ color: "var(--muted-text)" }}
          >
            Full access forever
          </p>
        )}
      </div>

      {/* CTA */}
      <button
        className="mt-6 w-full py-3 rounded-full text-sm font-medium flex items-center justify-center gap-2 cursor-pointer hover:opacity-90 active:scale-[0.98]"
        style={ctaStyles[plan.cta.variant]}
      >
        {plan.cta.text}
        <LuArrowRight className="w-4 h-4" />
      </button>

      {/* Divider */}
      <div
        className="mt-6 mb-4 h-px"
        style={{ backgroundColor: "var(--card-border)" }}
      />

      {/* Features */}
      <div>
        <p
          className="text-[11px] font-semibold tracking-[0.15em] uppercase mb-4"
          style={{ color: "var(--section-label)" }}
        >
          You&apos;ll get
        </p>
        <ul className="space-y-3">
          {plan.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                style={{
                  color: feature.available
                    ? "var(--feature-icon)"
                    : "var(--feature-icon)",
                  opacity: feature.available ? 1 : 0.5,
                }}
                className="mt-0.5"
              >
                {feature.icon}
              </span>
              <div className="flex flex-col gap-1">
                <span
                  className="text-sm leading-snug"
                  style={{
                    color: feature.available
                      ? "var(--feature-text)"
                      : "var(--feature-icon)",
                    opacity: feature.available ? 1 : 0.6,
                  }}
                >
                  {feature.text}
                  {feature.badge && (
                    <span
                      className="ml-2 inline-flex px-2 py-0.5 rounded text-[10px] font-bold tracking-[0.1em] uppercase align-middle"
                      style={{
                        backgroundColor: "var(--ultra-badge-bg)",
                        color: "var(--ultra-badge-text)",
                      }}
                    >
                      {feature.badge}
                    </span>
                  )}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */
export default function PricingPage() {
  const [billing, setBilling] = useState<BillingPeriod>("quarterly");
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("byq-theme");
    if (stored === "dark") {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    } else if (stored === "light") {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      setIsDark(prefersDark);
      if (prefersDark) document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("byq-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("byq-theme", "light");
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <div
      className="flex flex-col min-h-screen"
      style={{ backgroundColor: "var(--background)" }}
    >
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center pt-32 pb-20 px-4 sm:px-6">
        {/* Pricing badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span
            className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold tracking-[0.1em] uppercase"
            style={{
              backgroundColor: "var(--badge-bg)",
              color: "var(--badge-text)",
            }}
          >
            Pricing
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 text-center text-5xl sm:text-6xl md:text-7xl font-medium leading-[1.1] tracking-tight"
        >
          <span
            style={{ color: "var(--heading-gradient-start)" }}
          >
            Copy everything.
          </span>
          <br />
          <span
            style={{ color: "var(--heading-gradient-end)" }}
          >
            Build anything.
          </span>
        </motion.h1>

        {/* Billing toggle */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10"
        >
          <BillingToggle billing={billing} onChange={setBilling} />
        </motion.div>

        {/* Pricing cards */}
        <div className="mt-12 w-full max-w-[1080px] grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((plan, i) => (
            <PricingCard
              key={plan.name}
              plan={plan}
              billing={billing}
              index={i}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

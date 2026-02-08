.import { Telegraf, Markup } from "telegraf";
import admin from "firebase-admin";

/* =====================
   ENV & FIREBASE CONFIGURATION
===================== */
const BOT_TOKEN = process.env.BOT_TOKEN;
const ADMIN_ID = Number(process.env.ADMIN_ID);

// Firebase Initialization
if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert({
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey: process.env.FIREBASE_PRIVATE_KEY ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n') : undefined,
        }),
        databaseURL: process.env.FIREBASE_DATABASE_URL
    });
}

const db = admin.database();

if (!BOT_TOKEN || !ADMIN_ID) throw new Error("BOT_TOKEN or ADMIN_ID missing");

const bot = new Telegraf(BOT_TOKEN);

bot.on("photo", async (ctx) => {
  if (ctx.from.id !== ADMIN_ID) return;
  const photo = ctx.message.photo.pop();
  console.log("PHOTO FILE_ID:", photo.file_id);
  await ctx.reply("Photo Saved ✔️ Check Vercel Logs");
});

bot.on("video", async (ctx) => {
  if (ctx.from.id !== ADMIN_ID) return;
  console.log("VIDEO FILE_ID:", ctx.message.video.file_id);
  await ctx.reply("Video Saved ✔️ Check Vercel Logs");
});

bot.on("animation", async (ctx) => {
  if (ctx.from.id !== ADMIN_ID) return;
  console.log("GIF FILE_ID:", ctx.message.animation.file_id);
  await ctx.reply("GIF Saved ✔️ Check Vercel Logs");
});

/* =====================
   CONSTANTS & IMAGES
===================== */
const IMAGES = {
en: {
    START: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    WELCOME: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    MENU: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    BONUS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    VOUCHER: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    SUPPORT: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    PREDICTORS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    SPINS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASHBACK: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASH_AGENT: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASH_WITH: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    QR_CODE: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png"
},
  hi: {
    START: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    WELCOME: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    MENU: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    BONUS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    VOUCHER: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    SUPPORT: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    PREDICTORS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    SPINS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASHBACK: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASH_AGENT: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASH_WITH: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    QR_CODE: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png"
  },
  bn: {
    START: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    WELCOME: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    MENU: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    BONUS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    VOUCHER: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    SUPPORT: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    PREDICTORS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    SPINS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASHBACK: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASH_AGENT: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASH_WITH: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    QR_CODE: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png"
  },
  ur: {
    START: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    WELCOME: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    MENU: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    BONUS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    VOUCHER: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    SUPPORT: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    PREDICTORS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    SPINS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASHBACK: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASH_AGENT: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASH_WITH: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    QR_CODE: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png"
  },
  ru: {
    START: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    WELCOME: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    MENU: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    BONUS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    VOUCHER: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    SUPPORT: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    PREDICTORS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    SPINS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASHBACK: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASH_AGENT: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASH_WITH: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    QR_CODE: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png"
  },
  ne: {
    START: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    WELCOME: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    MENU: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    BONUS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    VOUCHER: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    SUPPORT: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    PREDICTORS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    SPINS: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASHBACK: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASH_AGENT: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    CASH_WITH: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
    QR_CODE: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png"
  }
};

const PLAYER_ID_VIDEO = {
  en: {
    PLAYER_ID_VIDEO: "https://ik.imagekit.io/kdyvr75if/InShot_20251227_132830892.mp4";
  },
  hi: {
    PLAYER_ID_VIDEO: "https://ik.imagekit.io/kdyvr75if/InShot_20251227_132830892.mp4";
  },
  bn: {
    PLAYER_ID_VIDEO: "https://ik.imagekit.io/kdyvr75if/InShot_20251227_132830892.mp4";
  },
  ur: {
    PLAYER_ID_VIDEO: "https://ik.imagekit.io/kdyvr75if/InShot_20251227_132830892.mp4";
  },
  ru: {
    PLAYER_ID_VIDEO: "https://ik.imagekit.io/kdyvr75if/InShot_20251227_132830892.mp4";
  },
  ne: {
    PLAYER_ID_VIDEO: "https://ik.imagekit.io/kdyvr75if/InShot_20251227_132830892.mp4";
  }
};

const CASH_AGENT_DETAILS = {
    depositTitle: "💳 *CASH AGENT DEPOSIT - INSTANT & SECURE*",
    depositMethods: [
        { name: "💳 Razorpay / UPI / Card", id: "razorpay", minAmount: 150, currency: "INR", details: "https://razorpay.me/@nexusplay", note: "⚠️ Rules:\n• Min Deposit: ₹150\n• Click Pay Now button.\n• Submit exact UTR/Transaction ID." },
        { name: "₮ Crypto (TRC20)", id: "crypto", minAmount: 2, currency: "USD", details: "👛 USDT TRC20 Address:\nTNUKgaa47VZPk6Zp9iQ7EwD4EhAg8YgHUe\n\n🕸 Network: TRC20 (Tron Only)", note: "⚠️ Rules:\n• Min Deposit: $2.00\n• Send only USDT on TRC20 Network.\n• Submit Transaction Hash." }
    ],
    withdrawalTitle: "💸 CASH AGENT WITHDRAWAL",
    withdrawalMethods: [
        { name: "🇮🇳 UPI Withdrawal", id: "upi", details: "Provide your UPI ID for instant transfer.", note: "• Minimum: ₹500\n• Time: 2-5 Minutes" },
        { name: "₮ Crypto Withdrawal", id: "crypto", details: "Provide your TRC20 Wallet Address.", note: "• Minimum: $10\n• Time: 5-10 Minutes" }
    ],
    cashAgentBenefits: "🚀 *WHY CHOOSE CASH AGENT?*\n\n✅ *Instant Processing* - 24/7 Automated Service\n🔒 *Secure* - 100% Encrypted Transactions\n💰 *No Limits* - Deposit/Withdraw Any Amount\n📞 *Premium Support* - Priority Assistance",
    afterPayment: "📋 *VERIFICATION STEPS:*\n\n1️⃣ Take a *CLEAR SCREENSHOT* of payment.\n2️⃣ Ensure *UTR / TX ID* is visible.\n3️⃣ Send the screenshot below.\n4️⃣ Funds added instantly after verification!"
};

/* =====================
   MULTI-LANGUAGE SUPPORT SYSTEM
===================== */

// Language configuration
const LANGUAGES = {
    en: {
        flag: "🇺🇸",
        name: "English",
        code: "en",
        image: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
        buttons: {
            continue: "▶️ CONTINUE",
            back: "⬅️ BACK",
            menu: "🤖 MAIN MENU",
            deposit: "💰 (CA) DEPOSIT",
            withdraw: "💸 (CA) WITHDRAW",
            bonus: "🎁 BONUS",
            games: "🎮 TOP GAMES",
            spins: "🎰 SPINS",
            cashback: "💸 CASHBACK",
            predictors: "🤖 PREDICTOR BOTS",
            support: "👨‍💻 LIVE SUPPORT",
            channel: "📢 OFFICIAL CHANNEL",
            admin: "🛡️ ADMIN PANEL",
            payNow: "💸 PAY NOW (Razorpay)",
            claimBonus: "🎁 CLAIM BONUS",
            topGames: "🎮 TOP GAMES",
            freeSpins: "🎰 FREE SPINS",
            getCashback: "💸 CASHBACK",
            razorpayMethod: "💳 Razorpay / UPI / Card",
            cryptoMethod: "₮ Crypto (TRC20)",
            upiWithdraw: "🇮🇳 UPI Withdrawal",
            cryptoWithdraw: "₮ Crypto Withdrawal",
            appealStart: "🆘 Appeal Request",
            closeTicket: "❌ CLOSE TICKET",
            closeSupport: "❌ CLOSE TICKET",
            backToMenu: "⬅️ BACK TO MENU",
            changeLanguage: "🌍 Change Language"
        }
    },
    hi: {
        flag: "🇮🇳",
        name: "हिन्दी",
        code: "hi",
        image: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
        buttons: {
            continue: "▶️ जारी रखें",
            back: "⬅️ वापस",
            menu: "🤖 मुख्य मेनू",
            deposit: "💰 (CA) जमा",
            withdraw: "💸 (CA) निकासी",
            bonus: "🎁 बोनस",
            games: "🎮 टॉप गेम्स",
            spins: "🎰 स्पिन्स",
            cashback: "💸 कैशबैक",
            predictors: "🤖 प्रेडिक्टर बॉट्स",
            support: "👨‍💻 लाइव सपोर्ट",
            channel: "📢 ऑफिसियल चैनल",
            admin: "🛡️ एडमिन पैनल",
            payNow: "💸 अभी भुगतान करें (रजॉरपे)",
            claimBonus: "🎁 बोनस प्राप्त करें",
            topGames: "🎮 टॉप गेम्स",
            freeSpins: "🎰 फ्री स्पिन्स",
            getCashback: "💸 कैशबैक",
            razorpayMethod: "💳 रजॉरपे / UPI / कार्ड",
            cryptoMethod: "₮ क्रिप्टो (TRC20)",
            upiWithdraw: "🇮🇳 UPI निकासी",
            cryptoWithdraw: "₮ क्रिप्टो निकासी",
            appealStart: "🆘 अपील अनुरोध",
            closeTicket: "❌ टिकट बंद करें",
            closeSupport: "❌ सपोर्ट बंद करें",
            backToMenu: "⬅️ मेनू पर वापस",
            changeLanguage: "🌍 भाषा बदलें"
        }
    },
    bn: {
        flag: "🇧🇩",
        name: "বাংলা",
        code: "bn",
        image: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
        buttons: {
            continue: "▶️ চালিয়ে যান",
            back: "⬅️ ফিরে যান",
            menu: "🤖 প্রধান মেনু",
            deposit: "💰 (CA) ডিপোজিট",
            withdraw: "💸 (CA) উত্তোলন",
            bonus: "🎁 বোনাস",
            games: "🎮 শীর্ষ গেমস",
            spins: "🎰 স্পিনস",
            cashback: "💸 ক্যাশব্যাক",
            predictors: "🤖 প্রেডিক্টর বটস",
            support: "👨‍💻 লাইভ সাপোর্ট",
            channel: "📢 অফিসিয়াল চ্যানেল",
            admin: "🛡️ অ্যাডমিন প্যানেল",
            payNow: "💸 এখনই পে করুন (Razorpay)",
            claimBonus: "🎁 বোনাস নিন",
            topGames: "🎮 শীর্ষ গেমস",
            freeSpins: "🎰 ফ্রি স্পিনস",
            getCashback: "💸 ক্যাশব্যাক",
            razorpayMethod: "💳 রেজরপে / ইউপিআই / কার্ড",
            cryptoMethod: "₮ ক্রিপ্টো (TRC20)",
            upiWithdraw: "🇮🇳 ইউপিআই উত্তোলন",
            cryptoWithdraw: "₮ ক্রিপ্টো উত্তোলন",
            appealStart: "🆘 আপিল অনুরোধ",
            closeTicket: "❌ টিকেট বন্ধ করুন",
            closeSupport: "❌ সাপোর্ট বন্ধ করুন",
            backToMenu: "⬅️ মেনুতে ফিরে যান",
            changeLanguage: "🌍 ভাষা পরিবর্তন করুন"
        }
    },
    ur: {
        flag: "🇵🇰",
        name: "اردو",
        code: "ur",
        image: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
        buttons: {
            continue: "▶️ جاری رکھیں",
            back: "⬅️ واپس",
            menu: "🤖 مینو",
            deposit: "💰 (CA) ڈپازٹ",
            withdraw: "💸 (CA) واپسی",
            bonus: "🎁 بونس",
            games: "🎮 ٹاپ گیمز",
            spins: "🎰 سپنز",
            cashback: "💸 کش بیک",
            predictors: "🤖 پیشن گوئی بوٹس",
            support: "👨‍💻 لائیو سپورٹ",
            channel: "📢 سرکاری چینل",
            admin: "🛡️ ایڈمن پینل",
            payNow: "💸 ابھی ادا کریں (Razorpay)",
            claimBonus: "🎁 بونس حاصل کریں",
            topGames: "🎮 ٹاپ گیمز",
            freeSpins: "🎰 مفت سپنز",
            getCashback: "💸 کش بیک",
            razorpayMethod: "💳 ریزروے / UPI / کارڈ",
            cryptoMethod: "₮ کرپٹو (TRC20)",
            upiWithdraw: "🇮🇳 UPI واپسی",
            cryptoWithdraw: "₮ کرپٹو واپسی",
            appealStart: "🆘 اپیل درخواست",
            closeTicket: "❌ ٹکٹ بند کریں",
            closeSupport: "❌ سپورٹ بند کریں",
            backToMenu: "⬅️ مینو پر واپس",
            changeLanguage: "🌍 زبان تبدیل کریں"
        }
    },
    ru: {
        flag: "🇷🇺",
        name: "Русский",
        code: "ru",
        image: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
        buttons: {
            continue: "▶️ ПРОДОЛЖИТЬ",
            back: "⬅️ НАЗАД",
            menu: "🤖 ГЛАВНОЕ МЕНЮ",
            deposit: "💰 (CA) ДЕПОЗИТ",
            withdraw: "💸 (CA) ВЫВОД",
            bonus: "🎁 БОНУС",
            games: "🎮 ТОП ИГРЫ",
            spins: "🎰 СПИНЫ",
            cashback: "💸 КЭШБЭК",
            predictors: "🤖 БОТЫ-ПРЕДСКАЗАТЕЛИ",
            support: "👨‍💻 ЖИВАЯ ПОДДЕРЖКА",
            channel: "📢 ОФИЦИАЛЬНЫЙ КАНАЛ",
            admin: "🛡️ АДМИН ПАНЕЛЬ",
            payNow: "💸 ОПЛАТИТЬ СЕЙЧАС (Razorpay)",
            claimBonus: "🎁 ПОЛУЧИТЬ БОНУС",
            topGames: "🎮 ТОП ИГРЫ",
            freeSpins: "🎰 БЕСПЛАТНЫЕ СПИНЫ",
            getCashback: "💸 КЭШБЭК",
            razorpayMethod: "💳 Razorpay / UPI / Карта",
            cryptoMethod: "₮ Крипто (TRC20)",
            upiWithdraw: "🇮🇳 Вывод UPI",
            cryptoWithdraw: "₮ Крипто вывод",
            appealStart: "🆘 Запрос апелляции",
            closeTicket: "❌ ЗАКРЫТЬ ТИКЕТ",
            closeSupport: "❌ ЗАКРЫТЬ ПОДДЕРЖКУ",
            backToMenu: "⬅️ В МЕНЮ",
            changeLanguage: "🌍 СМЕНИТЬ ЯЗЫК"
        }
    },
    ne: {
        flag: "🇳🇵",
        name: "नेपाली",
        code: "ne",
        image: "https://ik.imagekit.io/kdyvr75if/Picsart_25-12-26_14-31-15-558.png",
        buttons: {
            continue: "▶️ जारी राख्नुहोस्",
            back: "⬅️ फर्कनुहोस्",
            menu: "🤖 मुख्य मेनु",
            deposit: "💰 (CA) जम्मा",
            withdraw: "💸 (CA) निकासी",
            bonus: "🎁 बोनस",
            games: "🎮 शीर्ष खेलहरू",
            spins: "🎰 स्पिनहरू",
            cashback: "💸 क्यासब्याक",
            predictors: "🤖 प्रेडिक्टर बोटहरू",
            support: "👨‍💻 लाइव समर्थन",
            channel: "📢 आधिकारिक च्यानल",
            admin: "🛡️ एडमिन प्यानल",
            payNow: "💸 अहिले तिर्नुहोस् (रजरपे)",
            claimBonus: "🎁 बोनस प्राप्त गर्नुहोस्",
            topGames: "🎮 शीर्ष खेलहरू",
            freeSpins: "🎰 नि:शुल्क स्पिनहरू",
            getCashback: "💸 क्यासब्याक",
            razorpayMethod: "💳 रजरपे / UPI / कार्ड",
            cryptoMethod: "₮ क्रिप्टो (TRC20)",
            upiWithdraw: "🇮🇳 UPI निकासी",
            cryptoWithdraw: "₮ क्रिप्टो निकासी",
            appealStart: "🆘 अपील अनुरोध",
            closeTicket: "❌ टिकेट बन्द गर्नुहोस्",
            closeSupport: "❌ समर्थन बन्द गर्नुहोस्",
            backToMenu: "⬅️ मेनुमा फर्कनुहोस्",
            changeLanguage: "🌍 भाषा परिवर्तन गर्नुहोस्"
        }
    }
};

// Complete Text Translations for ALL languages
const TEXTS = {
    en: {
        selectLanguage: "🌍 *Select Your Language*\n\nPlease choose your preferred language:",
        welcome: (firstName) => `👋 *WELCOME, ${firstName}!*\n\nYou have successfully connected to *MOSTBET SUPPORT* 🤖‎\n\n┏━━━━━━━━━━━━━━━━━┓\n📢 *https://t.me/+_AzxswGzUJE0MTE9*\n┗━━━━━━━━━━━━━━━━━┛\n\nWe provide official support, deposits, withdrawals, and exclusive hacks.\n\n👇 *Click CONTINUE to access the main menu.*`,
        menu: "🤖 *MAIN MENU*\n\nPlease select a service below to proceed.",
        cashAgentDeposit: "💳 *CASH AGENT DEPOSIT*\n\n🚀 *WHY CHOOSE CASH AGENT?*\n\n✅ *Instant Processing* - 24/7 Automated Service\n🔒 *Secure* - 100% Encrypted Transactions\n💰 *No Limits* - Deposit/Withdraw Any Amount\n📞 *Premium Support* - Priority Assistance\n\n👇 Select payment method:",
        cashAgentWithdraw: "💸 *CASH AGENT WITHDRAWAL*\n\n🚀 *WHY CHOOSE CASH AGENT?*\n\n✅ *Instant Processing* - 24/7 Automated Service\n🔒 *Secure* - 100% Encrypted Transactions\n💰 *No Limits* - Deposit/Withdraw Any Amount\n📞 *Premium Support* - Priority Assistance\n\n👇 Select method:",
        enterAmount: (method, minAmount, currency) => `💰 *ENTER DEPOSIT AMOUNT*\n\nMethod: ${method}\n\n⚠️ *Minimum:* ${currency === 'INR' ? '₹' : '$'}${minAmount}\n\n👇 *Please reply with the amount you want to deposit.*\n_(Example: 500)_`,
        enterPlayerId: (amount, currency) => `🎮 *ENTER GAME PLAYER ID*\n\nPlease enter the Game ID (Player ID) where you want to receive the *${currency === 'INR' ? '₹' : '$'}${amount}* deposit.\n\n📌 *How to find Player ID:*\n• Open the Mostbet app\n• Go to Profile / Account\n• Copy Player ID exactly\n• Paste it here!\n\n⚠️ *Wrong Player ID = Funds Loss*`,
        razorpayDetails: (amount, playerId, minAmount, details, currency) => {
            const sym = currency === 'INR' ? '₹' : '$';
            return `💳 *CASH AGENT DEPOSIT - INSTANT & SECURE*\n\n💸 *Razorpay / UPI / Card*\n\n💰 *Amount:* ${sym}${amount}\n🎮 *Player ID:* \`${playerId}\`\n\n🔗 *Payment Link:* [*Click Here to Pay*](${details})\n\n⚠️ *Rules:*\n• Min Deposit: ${sym}${minAmount}\n• Click the button below to pay via Razorpay\n• Submit exact UTR / Transaction ID\n\n📌 *Send exact deposit amount*\n• Include UTR in screenshot\n\n📋 *VERIFICATION STEPS:*\n1️⃣ Click *PAY NOW* and complete payment\n2️⃣ Take *CLEAR SCREENSHOT* of successful payment\n3️⃣ Include *UTR* in screenshot\n4️⃣ Send screenshot here\n5️⃣ Funds will be added *instantly!*\n\n⚠️ *IMPORTANT:*\n• Screenshot must show *Amount, Date, UTR*\n• *Fake screenshots* will lead to *permanent ban*\n• Contact support if not credited within *10 minutes*\n\n👇 *Click Pay Now & Send Screenshot*`;
        },
        cryptoDetails: (amount, playerId, minAmount, details, currency) => {
            const sym = currency === 'INR' ? '₹' : '$';
            const walletAddress = details.match(/Address:\n(.+)/)?.[1] || 'TNUKgaa47VZPk6Zp9iQ7EwD4EhAg8YgHUe';
            return `💳 *CASH AGENT DEPOSIT - INSTANT & 100% SAFE*\n\n₿ *Crypto Payment (TRC20)*\n\n💰 *Amount:* ${sym}${amount}\n🎮 *Player ID:* \`${playerId}\`\n\n👛 *Wallet Address:*\n\`${walletAddress}\`\n\n🌐 *Network:* *TRC20 (Tron)*\n\n⚠️ *Rules:*\n• Min Deposit: ${sym}${minAmount}\n• Send *USDT only* on TRC20 network\n• Wrong network = *Funds lost*\n• Include *TX Hash* in screenshot\n\n📌 *Send exact deposit amount*\n• Include TX Hash in screenshot\n\n📋 *AFTER PAYMENT STEPS:*\n1️⃣ Take *CLEAR SCREENSHOT* of successful payment\n2️⃣ Include *TX Hash* in screenshot\n3️⃣ Send screenshot here\n4️⃣ Wait for confirmation *(2–5 minutes)*\n5️⃣ Funds will be added *instantly!*\n\n⚠️ *IMPORTANT:*\n• Screenshot must show *Amount, Date, TX Hash*\n• *Fake screenshots* will lead to *permanent ban*\n• Contact support if not credited within *10 minutes*\n\n👇 *Send Screenshot & TX Hash Now*`;
        },
        enterUTR: "🔢 *ALMOST DONE!*\n\nPlease type the *UTR / Transaction ID* manually.",
        enterWithdrawDetails: (method) => method === 'upi' 
            ? "🇮🇳 *PROVIDE UPI ID*\n\n_Please reply with your UPI ID to receive funds securely._\n*Example:* `username@oksbi`" 
            : "₮ *PROVIDE TRC20 ADDRESS*\n\n_Reply with your USDT TRC20 Wallet Address._\n\n*Example:* `TNUKgaa47VZPk6Zp9iQ7EwD4EhAg8YgHUe`",
        enterWithdrawAmount: (min) => `💰 *ENTER WITHDRAWAL AMOUNT*\n\n⚠️ *Minimum:* ${min}\n\nReply with amount to withdraw.`,
        requestSubmitted: (type, amount, reqId, currency) => `✅ *REQUEST SUBMITTED*\n\nYour *${type}* request for *${currency === 'INR' ? '₹' : '$'}${amount}* is under review.\n\n🆔 *Reference:* ${reqId}\n\n_You will receive a notification once processed._`,
        bonus: "🎁 *EXCLUSIVE MOSTBET BONUS OFFER*\n\nGet up to *635% Deposit Bonus* using the special *Mostbet Promocode:* `FSS23`\n\nPlus enjoy *550+ FREE SPINS* on your *first deposit*.\n\n💰 Boost your bankroll instantly\n🎰 Play more with extra free spins\n⚡ Limited-time promotional offer\n\n👇 *Click \"CLAIM BONUS\" to proceed and activate your rewards now.*",
        voucher: "🎮 *TOP MOSTBET GAMES*\n\nPlay the most popular games like *Mines, Aviator, Chicken Road, Chicken Run* and many more — only on *Mostbet*.\n\n🔥 Fast gameplay\n🎯 High winning chances\n⚡ Trusted & secure platform\n\n👇 *Click \"TOP GAMES\" to proceed and start playing now.*",
        spins: "🎰 *EXCLUSIVE FREE SPINS OFFER*\n\nGet up to *250+ FREE SPINS* using the special *VIP Mostbet Promocode:* `FSS23`\n\n🎁 Enjoy extra spins on your favorite slots\n⚡ Limited-time promotional offer\n\n👇 *Click \"FREE SPINS\" to proceed and claim your rewards now.*",
        cashback: "💸 *WEEKLY CASHBACK OFFER*\n\nGet up to *30% CASHBACK* every week on your *loss amount* — exclusively on *Mostbet*.\n\n💰 Reduce your losses\n🔁 Play again with cashback\n⚡ Weekly automatic rewards\n\n👇 *Click \"CASHBACK\" to check eligibility and proceed.*",
        predictors: "🤖 *BOOST YOUR EARNINGS*\n\n*Boost your earnings by using the Predictor & Hack bots below and increase your winning chances.*",
        support: "👨‍💻 *LIVE SUPPORT IS NOW OPEN*\n\nYou can send your message below.\nSupported formats: *Text, Photo, Video.*\n\n━━━━━━━━━━━━━━━━━━\n📌 *WHAT HAPPENS NEXT*\n━━━━━━━━━━━━━━━━━━\n• Your message is received by our support system\n• A support agent will review your request\n• You will receive a reply as soon as possible\n\nTo end this session, click *CLOSE TICKET*.",
        closeSupport: "✅ *YOUR SUPPORT TICKET HAS BEEN CLOSED.*\n\nYou can open a new ticket anytime from the menu if you need further assistance.",
        messageSent: "✅ *Message sent successfully.*\n\nPlease wait for the support team to reply.",
        sessionExpired: "🤖 Session expired. Please /start again from the menu.",
        invalidInput: "⚠️ *Invalid input.*\nPlease enter a numeric amount.",
        minAmount: (sym, min) => `⚠️ *Minimum deposit is ${sym}${min}.*\nPlease enter a higher amount.`,
        minWithdraw: (sym, min) => `⚠️ *Minimum withdrawal is ${sym}${min}.*\nPlease enter a higher amount.`,
        bannedPermanent: `🚫 *PERMANENTLY BANNED*\n\nYou have been permanently banned from our services.\n\n_You cannot use this bot lifetime._`,
        bannedTemporary: (reason, date, usedAppeals, remaining) => `🚫 *ACCOUNT BANNED*\n\nYour account has been banned from using this bot.\n\n📜 *Reason:* ${reason}\n⌚ *Date:* ${date}\n\n_If you believe this is a mistake, please appeal request (${remaining} attempts remaining)._`,
        appealSent: "✅ Appeal sent to support team. Wait for review.",
        appealLimit: "❌ Appeal limit reached (2/2)",
        appealSupport: "📝 *APPEAL SUPPORT*\n\nPlease write your message or send a photo/video explaining why you should be unbanned.",
        adminPanel: (users, tickets, banned, pending, appeals, approved, rejected) => `🛡️ *ADMIN CONTROL PANEL*\n\n👥 *Total Users:* ${users}\n📞 *Active Tickets:* ${tickets}\n🚫 *Banned Users:* ${banned}\n⏳ *Pending Requests:* ${pending}\n📝 *Appeal Requests:* ${appeals}\n✅ *Approved:* ${approved}\n❌ *Rejected:* ${rejected}`
    },
    hi: {
        selectLanguage: "🌍 *अपनी भाषा चुनें*\n\nकृपया अपनी पसंदीदा भाषा चुनें:",
        welcome: (firstName) => `👋 *स्वागत है, ${firstName}!*\n\nआपने सफलतापूर्वक *MOSTBET SUPPORT* 🤖‎ से जुड़ गए हैं\n\n┏━━━━━━━━━━━━━━━━━┓\n📢 *https://t.me/+_AzxswGzUJE0MTE9*\n┗━━━━━━━━━━━━━━━━━┛\n\nहम आधिकारिक समर्थन, जमा, निकासी और विशेष हैक्स प्रदान करते हैं।\n\n👇 *मुख्य मेनू तक पहुंचने के लिए जारी रखें पर क्लिक करें।*`,
        menu: "🤖 *मुख्य मेनू*\n\nआगे बढ़ने के लिए कृपया नीचे एक सेवा चुनें।",
        cashAgentDeposit: "💳 *कैश एजेंट जमा*\n\n🚀 *कैश एजेंट क्यों चुनें?*\n\n✅ *तुरंत प्रसंस्करण* - 24/7 स्वचालित सेवा\n🔒 *सुरक्षित* - 100% एन्क्रिप्टेड लेनदेन\n💰 *कोई सीमा नहीं* - कोई भी राशि जमा/निकालें\n📞 *प्रीमियम समर्थन* - प्राथमिकता सहायता\n\n👇 भुगतान विधि चुनें:",
        cashAgentWithdraw: "💸 *कैश एजेंट निकासी*\n\n🚀 *कैश एजेंट क्यों चुनें?*\n\n✅ *तुरंत प्रसंस्करण* - 24/7 स्वचालित सेवा\n🔒 *सुरक्षित* - 100% एन्क्रिप्टेड लेनदेन\n💰 *कोई सीमा नहीं* - कोई भी राशि जमा/निकालें\n📞 *प्रीमियम समर्थन* - प्राथमिकता सहायता\n\n👇 विधि चुनें:",
        enterAmount: (method, minAmount, currency) => `💰 *जमा राशि दर्ज करें*\n\nविधि: ${method}\n\n⚠️ *न्यूनतम:* ${currency === 'INR' ? '₹' : '$'}${minAmount}\n\n👇 *कृपया उस राशि के साथ उत्तर दें जो आप जमा करना चाहते हैं।*\n_(उदाहरण: 500)_`,
        enterPlayerId: (amount, currency) => `🎮 *गेम प्लेयर आईडी दर्ज करें*\n\nकृपया गेम आईडी (प्लेयर आईडी) दर्ज करें जहां आप *${currency === 'INR' ? '₹' : '$'}${amount}* जमा प्राप्त करना चाहते हैं।\n\n📌 *प्लेयर आईडी कैसे खोजें:*\n• Mostbet ऐप खोलें\n• प्रोफाइल / खाता पर जाएं\n• प्लेयर आईडी को ठीक से कॉपी करें\n• यहां पेस्ट करें!\n\n⚠️ *गलत प्लेयर आईडी = फंड हानि*`,
        razorpayDetails: (amount, playerId, minAmount, details, currency) => {
            const sym = currency === 'INR' ? '₹' : '$';
            return `💳 *कैश एजेंट जमा - तत्काल और सुरक्षित*\n\n💸 *रजॉरपे / UPI / कार्ड*\n\n💰 *राशि:* ${sym}${amount}\n🎮 *प्लेयर आईडी:* \`${playerId}\`\n\n🔗 *भुगतान लिंक:* [*भुगतान करने के लिए यहां क्लिक करें*](${details})\n\n⚠️ *नियम:*\n• न्यूनतम जमा: ${sym}${minAmount}\n• रजॉरपे के माध्यम से भुगतान करने के लिए नीचे दिए गए बटन पर क्लिक करें\n• सटीक UTR / लेनदेन आईडी सबमिट करें\n\n📌 *सटीक जमा राशि भेजें*\n• स्क्रीनशॉट में UTR शामिल करें\n\n📋 *सत्यापन चरण:*\n1️⃣ *अभी भुगतान करें* पर क्लिक करें और भुगतान पूरा करें\n2️⃣ सफल भुगतान का *स्पष्ट स्क्रीनशॉट* लें\n3️⃣ स्क्रीनशॉट में *UTR* शामिल करें\n4️⃣ स्क्रीनशॉट यहां भेजें\n5️⃣ फंड *तुरंत* जोड़ दिए जाएंगे!\n\n⚠️ *महत्वपूर्ण:*\n• स्क्रीनशॉट में *राशि, तारीख, UTR* दिखाना चाहिए\n• *नकली स्क्रीनशॉट* से *स्थायी प्रतिबंध* लगेगा\n• *10 मिनट* के भीतर जमा न होने पर समर्थन से संपर्क करें\n\n👇 *अभी भुगतान करें और स्क्रीनशॉट भेजें*`;
        },
        cryptoDetails: (amount, playerId, minAmount, details, currency) => {
            const sym = currency === 'INR' ? '₹' : '$';
            const walletAddress = details.match(/Address:\n(.+)/)?.[1] || 'TNUKgaa47VZPk6Zp9iQ7EwD4EhAg8YgHUe';
            return `💳 *कैश एजेंट जमा - तत्काल और 100% सुरक्षित*\n\n₿ *क्रिप्टो भुगतान (TRC20)*\n\n💰 *राशि:* ${sym}${amount}\n🎮 *प्लेयर आईडी:* \`${playerId}\`\n\n👛 *वॉलेट पता:*\n\`${walletAddress}\`\n\n🌐 *नेटवर्क:* *TRC20 (ट्रॉन)*\n\n⚠️ *नियम:*\n• न्यूनतम जमा: ${sym}${minAmount}\n• केवल TRC20 नेटवर्क पर *USDT* भेजें\n• गलत नेटवर्क = *फंड खो गया*\n• स्क्रीनशॉट में *TX हैश* शामिल करें\n\n📌 *सटीक जमा राशि भेजें*\n• स्क्रीनशॉट में TX हैश शामिल करें\n\n📋 *भुगतान के बाद के चरण:*\n1️⃣ सफल भुगतान का *स्पष्ट स्क्रीनशॉट* लें\n2️⃣ स्क्रीनशॉट में *TX हैश* शामिल करें\n3️⃣ स्क्रीनशॉट यहां भेजें\n4️⃣ पुष्टि के लिए प्रतीक्षा करें *(2-5 मिनट)*\n5️⃣ फंड *तुरंत* जोड़ दिए जाएंगे!\n\n⚠️ *महत्वपूर्ण:*\n• स्क्रीनशॉट में *राशि, तारीख, TX हैश* दिखाना चाहिए\n• *नकली स्क्रीनशॉट* से *स्थायी प्रतिबंध* लगेगा\n• *10 मिनट* के भीतर जमा न होने पर समर्थन से संपर्क करें\n\n👇 *अभी स्क्रीनशॉट और TX हैश भेजें*`;
        },
        enterUTR: "🔢 *लगभग पूरा!*\n\nकृपया *UTR / लेनदेन आईडी* मैन्युअल रूप से टाइप करें।",
        enterWithdrawDetails: (method) => method === 'upi' 
            ? "🇮🇳 *UPI आईडी प्रदान करें*\n\n_कृपया सुरक्षित रूप से फंड प्राप्त करने के लिए अपनी UPI आईडी के साथ उत्तर दें।_\n*उदाहरण:* `username@oksbi`" 
            : "₮ *TRC20 पता प्रदान करें*\n\n_अपने USDT TRC20 वॉलेट पते के साथ उत्तर दें।_\n\n*उदाहरण:* `TNUKgaa47VZPk6Zp9iQ7EwD4EhAg8YgHUe`",
        enterWithdrawAmount: (min) => `💰 *निकासी राशि दर्ज करें*\n\n⚠️ *न्यूनतम:* ${min}\n\nनिकालने के लिए राशि के साथ उत्तर दें।`,
        requestSubmitted: (type, amount, reqId, currency) => `✅ *अनुरोध सबमिट किया गया*\n\nआपका *${type}* अनुरोध *${currency === 'INR' ? '₹' : '$'}${amount}* के लिए समीक्षाधीन है।\n\n🆔 *संदर्भ:* ${reqId}\n\n_प्रसंस्कृत होने के बाद आपको एक सूचना प्राप्त होगी।_`,
        bonus: "🎁 *विशेष MOSTBET बोनस ऑफर*\n\nविशेष *Mostbet प्रोमोकोड:* `FSS23` का उपयोग करके *635% जमा बोनस* तक प्राप्त करें\n\nइसके अलावा अपनी *पहली जमा* पर *550+ मुफ्त स्पिन* का आनंद लें।\n\n💰 तुरंत अपने बैंकरोल को बढ़ाएं\n🎰 अतिरिक्त मुफ्त स्पिन के साथ अधिक खेलें\n⚡ सीमित समय का प्रचारक ऑफर\n\n👇 *\"बोनस प्राप्त करें\" पर क्लिक करें और अभी अपने पुरस्कार सक्रिय करें।*",
        voucher: "🎮 *शीर्ष MOSTBET गेम्स*\n\n*Mines, Aviator, Chicken Road, Chicken Run* जैसे सबसे लोकप्रिय गेम खेलें — केवल *Mostbet* पर।\n\n🔥 तेज गेमप्ले\n🎯 उच्च जीतने की संभावना\n⚡ विश्वसनीय और सुरक्षित प्लेटफॉर्म\n\n👇 *\"शीर्ष गेम्स\" पर क्लिक करें और अभी खेलना शुरू करें।*",
        spins: "🎰 *विशेष मुफ्त स्पिन ऑफर*\n\nविशेष *VIP Mostbet प्रोमोकोड:* `FSS23` का उपयोग करके *250+ मुफ्त स्पिन* तक प्राप्त करें\n\n🎁 अपने पसंदीदा स्लॉट पर अतिरिक्त स्पिन का आनंद लें\n⚡ सीमित समय का प्रचारक ऑफर\n\n👇 *\"मुफ्त स्पिन\" पर क्लिक करें और अभी अपने पुरस्कार प्राप्त करें।*",
        cashback: "💸 *साप्ताहिक कैशबैक ऑफर*\n\nप्रति सप्ताह अपनी *हानि राशि* पर *30% कैशबैक* तक प्राप्त करें — विशेष रूप से *Mostbet* पर।\n\n💰 अपनी हानियां कम करें\n🔁 कैशबैक के साथ फिर से खेलें\n⚡ साप्ताहिक स्वचालित पुरस्कार\n\n👇 *\"कैशबैक\" पर क्लिक करें पात्रता जांचें और आगे बढ़ें।*",
        predictors: "🤖 *अपनी कमाई बढ़ाएं*\n\n*नीचे दिए गए प्रेडिक्टर और हैक बॉट्स का उपयोग करके अपनी कमाई बढ़ाएं और अपनी जीतने की संभावना बढ़ाएं।*",
        support: "👨‍💻 *लाइव समर्थन अब खुला है*\n\nआप नीचे अपना संदेश भेज सकते हैं।\nसमर्थित प्रारूप: *पाठ, फोटो, वीडियो।*\n\n━━━━━━━━━━━━━━━━━━\n📌 *आगे क्या होगा*\n━━━━━━━━━━━━━━━━━━\n• आपका संदेश हमारी समर्थन प्रणाली द्वारा प्राप्त किया जाता है\n• एक समर्थन एजेंट आपके अनुरोध की समीक्षा करेगा\n• आपको जल्द से जल्द उत्तर प्राप्त होगा\n\nइस सत्र को समाप्त करने के लिए, *टिकट बंद करें* पर क्लिक करें।",
        closeSupport: "✅ *आपका समर्थन टिकट बंद कर दिया गया है।*\n\nयदि आपको और सहायता चाहिए तो आप कभी भी मेनू से एक नया टिकट खोल सकते हैं।",
        messageSent: "✅ *संदेश सफलतापूर्वक भेजा गया।*\n\nकृपया समर्थन टीम के उत्तर की प्रतीक्षा करें।",
        sessionExpired: "🤖 सत्र समाप्त हो गया। कृपया /start से फिर से शुरू करें।",
        invalidInput: "⚠️ *अमान्य इनपुट।*\nकृपया एक संख्यात्मक राशि दर्ज करें।",
        minAmount: (sym, min) => `⚠️ *न्यूनतम जमा ${sym}${min} है।*\nकृपया एक उच्च राशि दर्ज करें।`,
        minWithdraw: (sym, min) => `⚠️ *न्यूनतम निकासी ${sym}${min} है।*\nकृपया एक उच्च राशि दर्ज करें।`,
        bannedPermanent: `🚫 *स्थायी रूप से प्रतिबंधित*\n\nआपको हमारी सेवाओं से स्थायी रूप से प्रतिबंधित कर दिया गया है।\n\n_आप इस बॉट को जीवन भर उपयोग नहीं कर सकते।_`,
        bannedTemporary: (reason, date, usedAppeals, remaining) => `🚫 *खाता प्रतिबंधित*\n\nआपका खाता इस बॉट का उपयोग करने से प्रतिबंधित कर दिया गया है।\n\n📜 *कारण:* ${reason}\n⌚ *तारीख:* ${date}\n\n_यदि आपको लगता है कि यह एक गलती है, तो कृपया अपील अनुरोध करें (${remaining} प्रयास शेष)।_`,
        appealSent: "✅ अपील समर्थन टीम को भेजी गई। समीक्षा की प्रतीक्षा करें।",
        appealLimit: "❌ अपील सीमा पूरी हो गई (2/2)",
        appealSupport: "📝 *अपील समर्थन*\n\nकृपया अपना संदेश लिखें या कोई फोटो/वीडियो भेजें जिसमें बताएं कि आपको अनबैन क्यों किया जाना चाहिए।",
        adminPanel: (users, tickets, banned, pending, appeals, approved, rejected) => `🛡️ *एडमिन नियंत्रण पैनल*\n\n👥 *कुल उपयोगकर्ता:* ${users}\n📞 *सक्रिय टिकट:* ${tickets}\n🚫 *प्रतिबंधित उपयोगकर्ता:* ${banned}\n⏳ *लंबित अनुरोध:* ${pending}\n📝 *अपील अनुरोध:* ${appeals}\n✅ *अनुमोदित:* ${approved}\n❌ *अस्वीकृत:* ${rejected}`
    },
    bn: {
        selectLanguage: "🌍 *আপনার ভাষা নির্বাচন করুন*\n\nঅনুগ্রহ করে আপনার পছন্দের ভাষা নির্বাচন করুন:",
        welcome: (firstName) => `👋 *স্বাগতম, ${firstName}!*\n\nআপনি সফলভাবে *MOSTBET SUPPORT* 🤖‎ এর সাথে সংযুক্ত হয়েছেন\n\n┏━━━━━━━━━━━━━━━━━┓\n📢 *https://t.me/+_AzxswGzUJE0MTE9*\n┗━━━━━━━━━━━━━━━━━┛\n\nআমরা অফিসিয়াল সহায়তা, ডিপোজিট, উত্তোলন এবং এক্সক্লুসিভ হ্যাকস প্রদান করি।\n\n👇 *মেনুতে অ্যাক্সেস করতে কন্টিনিউ ক্লিক করুন।*`,
        menu: "🤖 *প্রধান মেনু*\n\nঅগ্রসর হতে নিচের একটি পরিষেবা নির্বাচন করুন।",
        cashAgentDeposit: "💳 *ক্যাশ এজেন্ট ডিপোজিট*\n\n🚀 *ক্যাশ এজেন্ট কেন নির্বাচন করবেন?*\n\n✅ *তাত্ক্ষণিক প্রক্রিয়াকরণ* - 24/7 স্বয়ংক্রিয় পরিষেবা\n🔒 *সুরক্ষিত* - 100% এনক্রিপ্টেড লেনদেন\n💰 *কোন সীমা নেই* - যেকোনো পরিমাণ ডিপোজিট/উত্তোলন করুন\n📞 *প্রিমিয়াম সমর্থন* - অগ্রাধিকার সহায়তা\n\n👇 পেমেন্ট পদ্ধতি নির্বাচন করুন:",
        cashAgentWithdraw: "💸 *ক্যাশ এজেন্ট উত্তোলন*\n\n🚀 *ক্যাশ এজেন্ট কেন নির্বাচন করবেন?*\n\n✅ *তাত্ক্ষণিক প্রক্রিয়াকরণ* - 24/7 স্বয়ংক্রিয় পরিষেবা\n🔒 *সুরক্ষিত* - 100% এনক্রিপ্টেড লেনদেন\n💰 *কোন সীমা নেই* - যেকোনো পরিমাণ ডিপোজিট/উত্তোলন করুন\n📞 *প্রিমিয়াম সমর্থন* - অগ্রাধিকার সহায়তা\n\n👇 পদ্ধতি নির্বাচন করুন:",
        enterAmount: (method, minAmount, currency) => `💰 *ডিপোজিট পরিমাণ লিখুন*\n\nপদ্ধতি: ${method}\n\n⚠️ *সর্বনিম্ন:* ${currency === 'INR' ? '₹' : '$'}${minAmount}\n\n👇 *আপনি যে পরিমাণ ডিপোজিট করতে চান দয়া করে উত্তর দিন।*\n_(উদাহরণ: 500)_`,
        enterPlayerId: (amount, currency) => `🎮 *গেম প্লেয়ার আইডি লিখুন*\n\nঅনুগ্রহ করে গেম আইডি (প্লেয়ার আইডি) লিখুন যেখানে আপনি *${currency === 'INR' ? '₹' : '$'}${amount}* ডিপোজিট পেতে চান।\n\n📌 *প্লেয়ার আইডি কীভাবে খুঁজে পাবেন:*\n• Mostbet অ্যাপ খুলুন\n• প্রোফাইল / অ্যাকাউন্টে যান\n• প্লেয়ার আইডি সঠিকভাবে কপি করুন\n• এখানে পেস্ট করুন!\n\n⚠️ *ভুল প্লেয়ার আইডি = তহবিল ক্ষতি*`,
        razorpayDetails: (amount, playerId, minAmount, details, currency) => {
            const sym = currency === 'INR' ? '₹' : '$';
            return `💳 *ক্যাশ এজেন্ট ডিপোজিট - তাত্ক্ষণিক এবং সুরক্ষিত*\n\n💸 *রেজরপে / ইউপিআই / কার্ড*\n\n💰 *পরিমাণ:* ${sym}${amount}\n🎮 *প্লেয়ার আইডি:* \`${playerId}\`\n\n🔗 *পেমেন্ট লিঙ্ক:* [*পেমেন্ট করতে এখানে ক্লিক করুন*](${details})\n\n⚠️ *নিয়ম:*\n• সর্বনিম্ন ডিপোজিট: ${sym}${minAmount}\n• রেজরপের মাধ্যমে পেমেন্ট করতে নীচের বাটনে ক্লিক করুন\n• সঠিক ইউটিআর / লেনদেন আইডি জমা দিন\n\n📌 *সঠিক ডিপোজিট পরিমাণ পাঠান*\n• স্ক্রিনশটে ইউটিআর অন্তর্ভুক্ত করুন\n\n📋 *যাচাইকরণ ধাপ:*\n1️⃣ *এখনই পে করুন* ক্লিক করুন এবং পেমেন্ট সম্পন্ন করুন\n2️⃣ সফল পেমেন্টের *পরিষ্কার স্ক্রিনশট* নিন\n3️⃣ স্ক্রিনশটে *ইউটিআর* অন্তর্ভুক্ত করুন\n4️⃣ স্ক্রিনশট এখানে পাঠান\n5️⃣ তহবিল *তাত্ক্ষণিকভাবে* যোগ করা হবে!\n\n⚠️ *গুরুত্বপূর্ণ:*\n• স্ক্রিনশটে *পরিমাণ, তারিখ, ইউটিআর* দেখাতে হবে\n• *জাল স্ক্রিনশট* *স্থায়ী নিষেধাজ্ঞা* এর দিকে নিয়ে যাবে\n• *10 মিনিট* এর মধ্যে ক্রেডিট না হলে সহায়তায় যোগাযোগ করুন\n\n👇 *এখনই পেমেন্ট করুন এবং স্ক্রিনশট পাঠান*`;
        },
        cryptoDetails: (amount, playerId, minAmount, details, currency) => {
            const sym = currency === 'INR' ? '₹' : '$';
            const walletAddress = details.match(/Address:\n(.+)/)?.[1] || 'TNUKgaa47VZPk6Zp9iQ7EwD4EhAg8YgHUe';
            return `💳 *ক্যাশ এজেন্ট ডিপোজিট - তাত্ক্ষণিক এবং 100% নিরাপদ*\n\n₿ *ক্রিপ্টো পেমেন্ট (TRC20)*\n\n💰 *পরিমাণ:* ${sym}${amount}\n🎮 *প্লেয়ার আইডি:* \`${playerId}\`\n\n👛 *ওয়ালেট ঠিকানা:*\n\`${walletAddress}\`\n\n🌐 *নেটওয়ার্ক:* *TRC20 (ট্রন)*\n\n⚠️ *নিয়ম:*\n• সর্বনিম্ন ডিপোজিট: ${sym}${minAmount}\n• শুধুমাত্র TRC20 নেটওয়ার্কে *USDT* পাঠান\n• ভুল নেটওয়ার্ক = *তহবিল হারিয়ে গেছে*\n• স্ক্রিনশটে *TX হ্যাশ* অন্তর্ভুক্ত করুন\n\n📌 *সঠিক ডিপোজিট পরিমাণ পাঠান*\n• স্ক্রিনশটে TX হ্যাশ অন্তর্ভুক্ত করুন\n\n📋 *পেমেন্ট পরবর্তী ধাপ:*\n1️⃣ সফল পেমেন্টের *পরিষ্কার স্ক্রিনশট* নিন\n2️⃣ স্ক্রিনশটে *TX হ্যাশ* অন্তর্ভুক্ত করুন\n3️⃣ স্ক্রিনশট এখানে পাঠান\n4️⃣ নিশ্চিতকরণের জন্য অপেক্ষা করুন *(2-5 মিনিট)*\n5️⃣ তহবিল *তাত্ক্ষণিকভাবে* যোগ করা হবে!\n\n⚠️ *গুরুত্বপূর্ণ:*\n• স্ক্রিনশটে *পরিমাণ, তারিখ, TX হ্যাশ* দেখাতে হবে\n• *জাল স্ক্রিনশট* *স্থায়ী নিষেধাজ্ঞা* এর দিকে নিয়ে যাবে\n• *10 মিনিট* এর মধ্যে ক্রেডিট না হলে সহায়তায় যোগাযোগ করুন\n\n👇 *এখনই স্ক্রিনশট এবং TX হ্যাশ পাঠান*`;
        },
        enterUTR: "🔢 *প্রায় শেষ!*\n\nঅনুগ্রহ করে *UTR / লেনদেন আইডি* ম্যানুয়ালি টাইপ করুন।",
        enterWithdrawDetails: (method) => method === 'upi' 
            ? "🇮🇳 *ইউপিআই আইডি প্রদান করুন*\n\n_সুরক্ষিতভাবে তহবিল পেতে অনুগ্রহ করে আপনার ইউপিআই আইডি দিয়ে উত্তর দিন।_\n*উদাহরণ:* `username@oksbi`" 
            : "₮ *TRC20 ঠিকানা প্রদান করুন*\n\n_আপনার USDT TRC20 ওয়ালেট ঠিকানা দিয়ে উত্তর দিন।_\n\n*উদাহরণ:* `TNUKgaa47VZPk6Zp9iQ7EwD4EhAg8YgHUe`",
        enterWithdrawAmount: (min) => `💰 *উত্তোলন পরিমাণ লিখুন*\n\n⚠️ *সর্বনিম্ন:* ${min}\n\nউত্তোলনের পরিমাণ দিয়ে উত্তর দিন।`,
        requestSubmitted: (type, amount, reqId, currency) => `✅ *অনুরোধ জমা দেওয়া হয়েছে*\n\nআপনার *${type}* অনুরোধ *${currency === 'INR' ? '₹' : '$'}${amount}* এর জন্য পর্যালোচনাাধীন।\n\n🆔 *রেফারেন্স:* ${reqId}\n\n_প্রক্রিয়া করা হলে আপনাকে একটি বিজ্ঞপ্তি প্রাপ্ত হবে।_`,
        bonus: "🎁 *এক্সক্লুসিভ MOSTBET বোনাস অফার*\n\nবিশেষ *Mostbet প্রোমোকোড:* `FSS23` ব্যবহার করে *635% ডিপোজিট বোনাস* পর্যন্ত পান\n\nএর পাশাপাশি আপনার *প্রথম ডিপোজিট* এ *550+ ফ্রি স্পিন* উপভোগ করুন।\n\n💰 তাত্ক্ষণিকভাবে আপনার ব্যাঙ্করোল বাড়ান\n🎰 অতিরিক্ত ফ্রি স্পিন দিয়ে আরও খেলুন\n⚡ সীমিত সময়ের প্রচারমূলক অফার\n\n👇 *\"বোনাস পান\" ক্লিক করুন এবং এখনই আপনার পুরস্কার সক্রিয় করুন।*",
        voucher: "🎮 *শীর্ষ MOSTBET গেমস*\n\n*Mines, Aviator, Chicken Road, Chicken Run* এবং আরও অনেক কিছু — শুধুমাত্র *Mostbet* এ খেলুন।\n\n🔥 দ্রুত গেমপ্লে\n🎯 উচ্চ জেতার সম্ভাবনা\n⚡ বিশ্বস্ত এবং নিরাপদ প্ল্যাটফর্ম\n\n👇 *\"শীর্ষ গেমস\" ক্লিক করুন এবং এখনই খেলা শুরু করুন।*",
        spins: "🎰 *এক্সক্লুসিভ ফ্রি স্পিন অফার*\n\nবিশেষ *VIP Mostbet প্রোমোকোড:* `FSS23` ব্যবহার করে *250+ ফ্রি স্পিন* পর্যন্ত পান\n\n🎁 আপনার প্রিয় স্লটে অতিরিক্ত স্পিন উপভোগ করুন\n⚡ সীমিত সময়ের প্রচারমূলক অফার\n\n👇 *\"ফ্রি স্পিন\" ক্লিক করুন এবং এখনই আপনার পুরস্কার পান।*",
        cashback: "💸 *সাপ্তাহিক ক্যাশব্যাক অফার*\n\nপ্রতি সপ্তাহে আপনার *হারানো পরিমাণ* এ *30% ক্যাশব্যাক* পর্যন্ত পান — শুধুমাত্র *Mostbet* এ।\n\n💰 আপনার ক্ষতি কমান\n🔁 ক্যাশব্যাক দিয়ে আবার খেলুন\n⚡ সাপ্তাহিক স্বয়ংক্রিয় পুরস্কার\n\n👇 *\"ক্যাশব্যাক\" ক্লিক করুন যোগ্যতা পরীক্ষা করুন এবং এগিয়ে যান।*",
        predictors: "🤖 *আপনার আয় বাড়ান*\n\n*নীচের প্রেডিক্টর এবং হ্যাক বটগুলি ব্যবহার করে আপনার আয় বাড়ান এবং আপনার জেতার সম্ভাবনা বাড়ান।*",
        support: "👨‍💻 *লাইভ সমর্থন এখন খোলা*\n\nআপনি নীচে আপনার বার্তা পাঠাতে পারেন।\nসমর্থিত ফরম্যাট: *টেক্সট, ফটো, ভিডিও।*\n\n━━━━━━━━━━━━━━━━━━\n📌 *পরবর্তী কী হবে*\n━━━━━━━━━━━━━━━━━━\n• আপনার বার্তা আমাদের সমর্থন সিস্টেম দ্বারা প্রাপ্ত হয়\n• একটি সমর্থন এজেন্ট আপনার অনুরোধ পর্যালোচনা করবে\n• আপনি যত তাড়াতাড়ি সম্ভব একটি উত্তর পাবেন\n\nএই সেশন শেষ করতে, *টিকেট বন্ধ করুন* ক্লিক করুন।",
        closeSupport: "✅ *আপনার সমর্থন টিকেট বন্ধ করা হয়েছে।*\n\nআপনার যদি আরও সহায়তার প্রয়োজন হয় তবে আপনি যে কোনও সময় মেনু থেকে একটি নতুন টিকেট খুলতে পারেন।",
        messageSent: "✅ *বার্তা সফলভাবে পাঠানো হয়েছে।*\n\nঅনুগ্রহ করে সমর্থন দলের উত্তরের জন্য অপেক্ষা করুন।",
        sessionExpired: "🤖 সেশন মেয়াদোত্তীর্ণ হয়েছে। অনুগ্রহ করে /start থেকে আবার শুরু করুন।",
        invalidInput: "⚠️ *অবৈধ ইনপুট।*\nঅনুগ্রহ করে একটি সংখ্যাসূচক পরিমাণ লিখুন।",
        minAmount: (sym, min) => `⚠️ *সর্বনিম্ন ডিপোজিট ${sym}${min}।*\nঅনুগ্রহ করে একটি উচ্চতর পরিমাণ লিখুন।`,
        minWithdraw: (sym, min) => `⚠️ *সর্বনिम্ন উত্তোলন ${sym}${min}।*\nঅনुগ্রহ করে একটি উচ্চতর পরিমাণ লিখুন।`,
        bannedPermanent: `🚫 *স্থায়ীভাবে নিষিদ্ধ*\n\nআপনাকে আমাদের পরিষেবা থেকে স্থায়ীভাবে নিষিদ্ধ করা হয়েছে।\n\n_আপনি এই বটটি জীবনকাল ব্যবহার করতে পারবেন না।_`,
        bannedTemporary: (reason, date, usedAppeals, remaining) => `🚫 *অ্যাকাউন্ট নিষিদ্ধ*\n\nআপনার অ্যাকাউন্ট এই বট ব্যবহার থেকে নিষিদ্ধ করা হয়েছে।\n\n📜 *কারণ:* ${reason}\n⌚ *তারিখ:* ${date}\n\n_যদি আপনি মনে করেন এটি একটি ভুল, অনুগ্রহ করে আপিল অনুরোধ করুন (${remaining} প্রচেষ্টা বাকি)।_`,
        appealSent: "✅ আপিল সমর্থন দলে পাঠানো হয়েছে। পর্যালোচনার জন্য অপেক্ষা করুন।",
        appealLimit: "❌ আপিল সীমা পূর্ণ হয়েছে (2/2)",
        appealSupport: "📝 *আপিল সমর্থন*\n\nঅনুগ্রহ করে আপনার বার্তা লিখুন বা একটি ফটো/ভিডিও পাঠান যা ব্যাখ্যা করে কেন আপনাকে আনব্যান করা উচিত।",
        adminPanel: (users, tickets, banned, pending, appeals, approved, rejected) => `🛡️ *অ্যাডমিন কন্ট্রোল প্যানেল*\n\n👥 *মোট ব্যবহারকারী:* ${users}\n📞 *সক্রিয় টিকেট:* ${tickets}\n🚫 *নিষিদ্ধ ব্যবহারকারী:* ${banned}\n⏳ *মুলতুবি অনুরোধ:* ${pending}\n📝 *আপিল অনুরোধ:* ${appeals}\n✅ *অনুমোদিত:* ${approved}\n❌ *প্রত্যাখ্যান:* ${rejected}`
    },
    ur: {
        selectLanguage: "🌍 *اپنی زبان منتخب کریں*\n\nبراہ کرم اپنی پسندیدہ زبان منتخب کریں:",
        welcome: (firstName) => `👋 *خوش آمدید، ${firstName}!*\n\nآپ کامیابی سے *MOSTBET SUPPORT* 🤖‎ سے جڑ گئے ہیں\n\n┏━━━━━━━━━━━━━━━━━┓\n📢 *https://t.me/+_AzxswGzUJE0MTE9*\n┗━━━━━━━━━━━━━━━━━┛\n\nہم سرکاری سپورٹ، ڈپازٹ، واپسی اور خصوصی ہیکس فراہم کرتے ہیں۔\n\n👇 *مینو تک رسائی کے لیے جاری رکھیں پر کلک کریں۔*`,
        menu: "🤖 *مینو*\n\nآگے بڑھنے کے لیے براہ کرم نیچے دیے گئے سروسز میں سے ایک منتخب کریں۔",
        cashAgentDeposit: "💳 *کیش ایجنٹ ڈپازٹ*\n\n🚀 *کیش ایجنٹ کیوں منتخب کریں؟*\n\n✅ *فوری پراسیسنگ* - 24/7 خودکار سروس\n🔒 *محفوظ* - 100% انکرپٹڈ ٹرانزیکشنز\n💰 *کوئی حد نہیں* - کوئی بھی رقم ڈپازٹ/واپس کریں\n📞 *پریمیم سپورٹ* - ترجیحی امداد\n\n👇 ادائیگی کا طریقہ منتخب کریں:",
        cashAgentWithdraw: "💸 *کیش ایجنٹ واپسی*\n\n🚀 *کیش ایجنٹ کیوں منتخب کریں؟*\n\n✅ *فوری پراسیسنگ* - 24/7 خودکار سروس\n🔒 *محفوظ* - 100% انکرپٹڈ ٹرانزیکشنز\n💰 *کوئی حد نہیں* - کوئی بھی رقم ڈپازٹ/واپس کریں\n📞 *پریمیم سپورٹ* - ترجیحی امداد\n\n👇 طریقہ منتخب کریں:",
        enterAmount: (method, minAmount, currency) => `💰 *ڈپازٹ رقم درج کریں*\n\nطریقہ: ${method}\n\n⚠️ *کم از کم:* ${currency === 'INR' ? '₹' : '$'}${minAmount}\n\n👇 *براہ کرم وہ رقم جواب دیں جو آپ ڈپازٹ کرنا چاہتے ہیں۔*\n_(مثال: 500)_`,
        enterPlayerId: (amount, currency) => `🎮 *گیم پلیئر آئی ڈی درج کریں*\n\nبراہ کرم گیم آئی ڈی (پلیئر آئی ڈی) درج کریں جہاں آپ *${currency === 'INR' ? '₹' : '$'}${amount}* ڈپازٹ وصول کرنا چاہتے ہیں۔\n\n📌 *پلیئر آئی ڈی کیسے تلاش کریں:*\n• Mostbet ایپ کھولیں\n• پروفائل / اکاؤنٹ پر جائیں\n• پلیئر آئی ڈی صحیح طریقے سے کاپی کریں\n• یہاں پیسٹ کریں!\n\n⚠️ *غلط پلیئر آئی ڈی = فنڈز کا نقصان*`,
        razorpayDetails: (amount, playerId, minAmount, details, currency) => {
            const sym = currency === 'INR' ? '₹' : '$';
            return `💳 *کیش ایجنٹ ڈپازٹ - فوری اور محفوظ*\n\n💸 *ریزروے / یوپی آئی / کارڈ*\n\n💰 *رقم:* ${sym}${amount}\n🎮 *پلیئر آئی ڈی:* \`${playerId}\`\n\n🔗 *ادائیگی لنک:* [*ادائیگی کے لیے یہاں کلک کریں*](${details})\n\n⚠️ *قواعد:*\n• کم از کم ڈپازٹ: ${sym}${minAmount}\n• ریزروے کے ذریعے ادائیگی کرنے کے لیے نیچے والے بٹن پر کلک کریں\n• صحیح یو ٹی آر / ٹرانزیکشن آئی ڈی جمع کروائیں\n\n📌 *صحیح ڈپازٹ رقم بھیجیں*\n• اسکرین شاٹ میں یو ٹی آر شامل کریں\n\n📋 *تصدیقی مراحل:*\n1️⃣ *ابھی ادا کریں* پر کلک کریں اور ادائیگی مکمل کریں\n2️⃣ کامیاب ادائیگی کی *صاف اسکرین شاٹ* لیں\n3️⃣ اسکرین شاٹ میں *یو ٹی آر* شامل کریں\n4️⃣ اسکرین شاٹ یہاں بھیجیں\n5️⃣ فنڈز *فوری طور پر* شامل کر دیے جائیں گے!\n\n⚠️ *اہم:*\n• اسکرین شاٹ میں *رقم، تاریخ، یو ٹی آر* دکھانا چاہیے\n• *جعل شدہ اسکرین شاٹس* *مستقل پابندی* کا باعث بنیں گے\n• *10 منٹ* کے اندر کریڈٹ نہ ہونے پر سپورٹ سے رابطہ کریں\n\n👇 *ابھی ادا کریں اور اسکرین شاٹ بھیجیں*`;
        },
        cryptoDetails: (amount, playerId, minAmount, details, currency) => {
            const sym = currency === 'INR' ? '₹' : '$';
            const walletAddress = details.match(/Address:\n(.+)/)?.[1] || 'TNUKgaa47VZPk6Zp9iQ7EwD4EhAg8YgHUe';
            return `💳 *کیش ایجنٹ ڈپازٹ - فوری اور 100% محفوظ*\n\n₿ *کرپٹو ادائیگی (TRC20)*\n\n💰 *رقم:* ${sym}${amount}\n🎮 *پلیئر آئی ڈی:* \`${playerId}\`\n\n👛 *والیٹ پتہ:*\n\`${walletAddress}\`\n\n🌐 *نیٹ ورک:* *TRC20 (ٹرون)*\n\n⚠️ *قواعد:*\n• کم از کم ڈپازٹ: ${sym}${minAmount}\n• صرف TRC20 نیٹ ورک پر *USDT* بھیجیں\n• غلط نیٹ ورک = *فنڈز ضائع ہو گئے*\n• اسکرین شاٹ میں *ٹی ایکس ہیش* شامل کریں\n\n📌 *صحیح ڈپازٹ رقم بھیجیں*\n• اسکرین شاٹ میں ٹی ایکس ہیش شامل کریں\n\n📋 *ادائیگی کے بعد کے مراحل:*\n1️⃣ کامیاب ادائیگی کی *صاف اسکرین شاٹ* لیں\n2️⃣ اسکرین شاٹ میں *ٹی ایکس ہیش* شامل کریں\n3️⃣ اسکرین شاٹ یہاں بھیجیں\n4️⃣ تصدیق کے لیے انتظار کریں *(2-5 منٹ)*\n5️⃣ فنڈز *فوری طور پر* شامل کر دیے جائیں گے!\n\n⚠️ *اہم:*\n• اسکرین شاٹ میں *رقم، تاریخ، ٹی ایکس ہیش* دکھانا چاہیے\n• *جعل شدہ اسکرین شاٹس* *مستقل پابندی* کا باعث بنیں گے\n• *10 منٹ* کے اندر کریڈٹ نہ ہونے پر سپورٹ سے رابطہ کریں\n\n👇 *ابھی اسکرین شاٹ اور ٹی ایکس ہیش بھیجیں*`;
        },
        enterUTR: "🔢 *تقریباً مکمل!*\n\nبراہ کرم *یو ٹی آر / ٹرانزیکشن آئی ڈی* دستی طور پر ٹائپ کریں۔",
        enterWithdrawDetails: (method) => method === 'upi' 
            ? "🇮🇳 *یو پی آئی آئی ڈی فراہم کریں*\n\n_محفوظ طریقے سے فنڈز وصول کرنے کے لیے براہ کرم اپنی یو پی آئی آئی ڈی کے ساتھ جواب دیں۔_\n*مثال:* `username@oksbi`" 
            : "₮ *TRC20 پتہ فراہم کریں*\n\n_اپنے USDT TRC20 والیٹ پتے کے ساتھ جواب دیں۔_\n\n*مثال:* `TNUKgaa47VZPk6Zp9iQ7EwD4EhAg8YgHUe`",
        enterWithdrawAmount: (min) => `💰 *واپسی کی رقم درج کریں*\n\n⚠️ *کم از کم:* ${min}\n\nواپس کرنے کی رقم کے ساتھ جواب دیں۔`,
        requestSubmitted: (type, amount, reqId, currency) => `✅ *درخواست جمع کرائی گئی*\n\nآپ کی *${type}* درخواست *${currency === 'INR' ? '₹' : '$'}${amount}* کے لیے جائزہ لینے کے تحت ہے۔\n\n🆔 *حوالہ:* ${reqId}\n\n_پروسیس ہونے کے بعد آپ کو ایک نوٹیفکیشن موصول ہوگی۔_`,
        bonus: "🎁 *خصوصی MOSTBET بونس آفر*\n\nخصوصی *Mostbet پروموکوڈ:* `FSS23` استعمال کرتے ہوئے *635% ڈپازٹ بونس* تک حاصل کریں\n\nاس کے علاوہ اپنی *پہلی ڈپازٹ* پر *550+ فری اسپنز* سے لطف اندوز ہوں۔\n\n💰 فوری طور پر اپنا بینک رول بڑھائیں\n🎰 اضافی مفت اسپنز کے ساتھ مزید کھیلیں\n⚡ محدود وقت کی پروموشنل آفر\n\n👇 *\"بونس حاصل کریں\" پر کلک کریں اور ابھی اپنے انعامات کو ایکٹیویٹ کریں۔*",
        voucher: "🎮 *ٹاپ MOSTBET گیمز*\n\n*Mines, Aviator, Chicken Road, Chicken Run* اور بہت کچھ صرف *Mostbet* پر کھیلیں۔\n\n🔥 تیز گیم پلے\n🎯 جیتنے کے زیادہ امکانات\n⚡ قابل اعتماد اور محفوظ پلیٹ فارم\n\n👇 *\"ٹاپ گیمز\" پر کلک کریں اور ابھی کھیلنا شروع کریں۔*",
        spins: "🎰 *خصوصی فری اسپنز آفر*\n\nخصوصی *VIP Mostbet پروموکوڈ:* `FSS23` استعمال کرتے ہوئے *250+ فری اسپنز* تک حاصل کریں\n\n🎁 اپنے پسندیدہ سلاٹس پر اضافی اسپنز سے لطف اندوز ہوں\n⚡ محدود وقت کی پروموشنل آفر\n\n👇 *\"فری اسپنز\" پر کلک کریں اور ابھی اپنے انعامات حاصل کریں۔*",
        cashback: "💸 *ہفتہ وار کیش بیک آفر*\n\nہر ہفتے اپنی *نقصان کی رقم* پر *30% کیش بیک* تک حاصل کریں — خصوصی طور پر *Mostbet* پر۔\n\n💰 اپنے نقصانات کم کریں\n🔁 کیش بیک کے ساتھ دوبارہ کھیلیں\n⚡ ہفتہ وار خودکار انعامات\n\n👇 *\"کیش بیک\" پر کلک کریں اہلیت چیک کریں اور آگے بڑھیں۔*",
        predictors: "🤖 *اپنی کمائی کو بڑھائیں*\n\n*نیچے دیے گئے پیشن گوئی اور ہیک بوٹس کا استعمال کرتے ہوئے اپنی کمائی کو بڑھائیں اور اپنی جیتنے کے امکانات میں اضافہ کریں۔*",
        support: "👨‍💻 *لائیو سپورٹ اب کھلا ہے*\n\nآپ نیچے اپنا میسج بھیج سکتے ہیں۔\nسپورٹڈ فارمیٹس: *ٹیکسٹ، فوٹو، ویڈیو۔*\n\n━━━━━━━━━━━━━━━━━━\n📌 *آگے کیا ہوگا*\n━━━━━━━━━━━━━━━━━━\n• آپ کا میسج ہمارے سپورٹ سسٹم کو موصول ہوگا\n• ایک سپورٹ ایجنٹ آپ کی درخواست کا جائزہ لے گا\n• آپ کو جلد از جلد ایک جواب موصول ہوگا\n\nاس سیشن کو ختم کرنے کے لیے، *ٹکٹ بند کریں* پر کلک کریں۔",
        closeSupport: "✅ *آپ کا سپورٹ ٹکٹ بند کر دیا گیا ہے۔*\n\nاگر آپ کو مزید مدد کی ضرورت ہو تو آپ کسی بھی وقت مینو سے نیا ٹکٹ کھول سکتے ہیں۔",
        messageSent: "✅ *میسج کامیابی سے بھیج دیا گیا۔*\n\nبراہ کرم سپورٹ ٹیم کے جواب کا انتظار کریں۔",
        sessionExpired: "🤖 سیشن ختم ہو گیا ہے۔ براہ کرم /start سے دوبارہ شروع کریں۔",
        invalidInput: "⚠️ *غلط ان پٹ۔*\nبراہ کرم ایک عددی رقم درج کریں۔",
        minAmount: (sym, min) => `⚠️ *کم از کم ڈپازٹ ${sym}${min} ہے۔*\nبراہ کرم ایک زیادہ رقم درج کریں۔`,
        minWithdraw: (sym, min) => `⚠️ *کم از کم واپسی ${sym}${min} ہے۔*\nبراہ کرم ایک زیادہ رقم درج کریں۔`,
        bannedPermanent: `🚫 *مستقل طور پر پابندی عائد*\n\nآپ کو ہماری سروسز سے مستقل طور پر پابندی عائد کر دی گئی ہے۔\n\n_آپ اس بوٹ کو زندگی بھر استعمال نہیں کر سکتے۔_`,
        bannedTemporary: (reason, date, usedAppeals, remaining) => `🚫 *اکاؤنٹ پابندی عائد*\n\nآپ کا اکاؤنٹ اس بوٹ کو استعمال کرنے سے پابندی عائد کر دیا گیا ہے۔\n\n📜 *وجہ:* ${reason}\n⌚ *تاریخ:* ${date}\n\n_اگر آپ کو لگتا ہے کہ یہ ایک غلطی ہے، براہ کرم اپیل درخواست کریں (${remaining} کوششیں باقی)۔_`,
        appealSent: "✅ اپیل سپورٹ ٹیم کو بھیج دی گئی۔ جائزے کا انتظار کریں۔",
        appealLimit: "❌ اپیل کی حد پوری ہو گئی (2/2)",
        appealSupport: "📝 *اپیل سپورٹ*\n\nبراہ کرم اپنا میسج لکھیں یا کوئی فوٹو/ویڈیو بھیجیں جو یہ بتائے کہ آپ کو ان بین کیوں کیا جانا چاہیے۔",
        adminPanel: (users, tickets, banned, pending, appeals, approved, rejected) => `🛡️ *ایڈمن کنٹرول پینل*\n\n👥 *کل صارفین:* ${users}\n📞 *فعال ٹکٹس:* ${tickets}\n🚫 *پابند صارفین:* ${banned}\n⏳ *زیر التواء درخواستیں:* ${pending}\n📝 *اپیل درخواستیں:* ${appeals}\n✅ *منظور شدہ:* ${approved}\n❌ *مسترد شدہ:* ${rejected}`
    },
    ru: {
        selectLanguage: "🌍 *Выберите ваш язык*\n\nПожалуйста, выберите предпочитаемый язык:",
        welcome: (firstName) => `👋 *ДОБРО ПОЖАЛОВАТЬ, ${firstName}!*\n\nВы успешно подключились к *MOSTBET SUPPORT* 🤖‎\n\n┏━━━━━━━━━━━━━━━━━┓\n📢 *https://t.me/+_AzxswGzUJE0MTE9*\n┗━━━━━━━━━━━━━━━━━┛\n\nМы предоставляем официальную поддержку, депозиты, вывод средств и эксклюзивные хаки.\n\n👇 *Нажмите ПРОДОЛЖИТЬ, чтобы получить доступ к главному меню.*`,
        menu: "🤖 *ГЛАВНОЕ МЕНЮ*\n\nПожалуйста, выберите сервис ниже, чтобы продолжить.",
        cashAgentDeposit: "💳 *ДЕПОЗИТ КЭШ-АГЕНТА*\n\n🚀 *ПОЧЕМУ ВЫБРАТЬ КЭШ-АГЕНТА?*\n\n✅ *Мгновенная обработка* - 24/7 Автоматизированный сервис\n🔒 *Безопасно* - 100% Зашифрованные транзакции\n💰 *Без лимитов* - Депозит/Вывод любой суммы\n📞 *Премиум поддержка* - Приоритетная помощь\n\n👇 Выберите способ оплаты:",
        cashAgentWithdraw: "💸 *ВЫВОД КЭШ-АГЕНТА*\n\n🚀 *ПОЧЕМУ ВЫБРАТЬ КЭШ-АГЕНТА?*\n\n✅ *Мгновенная обработка* - 24/7 Автоматизированный сервис\n🔒 *Безопасно* - 100% Зашифрованные транзакции\n💰 *Без лимитов* - Депозит/Вывод любой суммы\n📞 *Премиум поддержка* - Приоритетная помощь\n\n👇 Выберите метод:",
        enterAmount: (method, minAmount, currency) => `💰 *ВВЕДИТЕ СУММУ ДЕПОЗИТА*\n\nМетод: ${method}\n\n⚠️ *Минимум:* ${currency === 'INR' ? '₹' : '$'}${minAmount}\n\n👇 *Пожалуйста, ответьте с суммой, которую хотите внести.*\n_(Пример: 500)_`,
        enterPlayerId: (amount, currency) => `🎮 *ВВЕДИТЕ ID ИГРОКА*\n\nПожалуйста, введите ID игры (ID игрока), куда вы хотите получить депозит *${currency === 'INR' ? '₹' : '$'}${amount}*.\n\n📌 *Как найти ID игрока:*\n• Откройте приложение Mostbet\n• Перейдите в Профиль / Аккаунт\n• Скопируйте ID игрока точно\n• Вставьте его здесь!\n\n⚠️ *Неправильный ID игрока = Потеря средств*`,
        razorpayDetails: (amount, playerId, minAmount, details, currency) => {
            const sym = currency === 'INR' ? '₹' : '$';
            return `💳 *ДЕПОЗИТ КЭШ-АГЕНТА - МГНОВЕННО И БЕЗОПАСНО*\n\n💸 *Razorpay / UPI / Карта*\n\n💰 *Сумма:* ${sym}${amount}\n🎮 *ID игрока:* \`${playerId}\`\n\n🔗 *Ссылка для оплаты:* [*Нажмите здесь для оплаты*](${details})\n\n⚠️ *Правила:*\n• Мин. депозит: ${sym}${minAmount}\n• Нажмите кнопку ниже для оплаты через Razorpay\n• Предоставьте точный UTR / ID транзакции\n\n📌 *Отправьте точную сумму депозита*\n• Включите UTR в скриншот\n\n📋 *ШАГИ ПРОВЕРКИ:*\n1️⃣ Нажмите *ОПЛАТИТЬ СЕЙЧАС* и завершите платеж\n2️⃣ Сделайте *ЧЕТКИЙ СКРИНШОТ* успешного платежа\n3️⃣ Включите *UTR* в скриншот\n4️⃣ Отправьте скриншот здесь\n5️⃣ Средства будут добавлены *мгновенно!*\n\n⚠️ *ВАЖНО:*\n• Скриншот должен показывать *Сумму, Дату, UTR*\n• *Фальшивые скриншоты* приведут к *постоянному бану*\n• Обратитесь в поддержку, если не зачислено в течение *10 минут*\n\n👇 *Нажмите Оплатить сейчас и Отправьте скриншот*`;
        },
        cryptoDetails: (amount, playerId, minAmount, details, currency) => {
            const sym = currency === 'INR' ? '₹' : '$';
            const walletAddress = details.match(/Address:\n(.+)/)?.[1] || 'TNUKgaa47VZPk6Zp9iQ7EwD4EhAg8YgHUe';
            return `💳 *ДЕПОЗИТ КЭШ-АГЕНТА - МГНОВЕННО И 100% БЕЗОПАСНО*\n\n₿ *Крипто платеж (TRC20)*\n\n💰 *Сумма:* ${sym}${amount}\n🎮 *ID игрока:* \`${playerId}\`\n\n👛 *Адрес кошелька:*\n\`${walletAddress}\`\n\n🌐 *Сеть:* *TRC20 (Tron)*\n\n⚠️ *Правила:*\n• Мин. депозит: ${sym}${minAmount}\n• Отправляйте *только USDT* в сети TRC20\n• Неправильная сеть = *Средства потеряны*\n• Включите *TX Hash* в скриншот\n\n📌 *Отправьте точную сумму депозита*\n• Включите TX Hash в скриншот\n\n📋 *ШАГИ ПОСЛЕ ОПЛАТЫ:*\n1️⃣ Сделайте *ЧЕТКИЙ СКРИНШОТ* успешного платежа\n2️⃣ Включите *TX Hash* в скриншот\n3️⃣ Отправьте скриншот здесь\n4️⃣ Ожидайте подтверждения *(2-5 минут)*\n5️⃣ Средства будут добавлены *мгновенно!*\n\n⚠️ *ВАЖНО:*\n• Скриншот должен показывать *Сумму, Дату, TX Hash*\n• *Фальшивые скриншоты* приведут к *постоянному бану*\n• Обратитесь в поддержку, если не зачислено в течение *10 минут*\n\n👇 *Отправьте скриншот и TX Hash сейчас*`;
        },
        enterUTR: "🔢 *ПОЧТИ ГОТОВО!*\n\nПожалуйста, введите *UTR / ID транзакции* вручную.",
        enterWithdrawDetails: (method) => method === 'upi' 
            ? "🇮🇳 *ПРЕДОСТАВЬТЕ UPI ID*\n\n_Пожалуйста, ответьте с вашим UPI ID для безопасного получения средств._\n*Пример:* `username@oksbi`" 
            : "₮ *ПРЕДОСТАВЬТЕ TRC20 АДРЕС*\n\n_Ответьте с вашим USDT TRC20 адресом кошелька._\n\n*Пример:* `TNUKgaa47VZPk6Zp9iQ7EwD4EhAg8YgHUe`",
        enterWithdrawAmount: (min) => `💰 *ВВЕДИТЕ СУММУ ВЫВОДА*\n\n⚠️ *Минимум:* ${min}\n\nОтветьте с суммой для вывода.`,
        requestSubmitted: (type, amount, reqId, currency) => `✅ *ЗАПРОС ОТПРАВЛЕН*\n\nВаш *${type}* запрос на *${currency === 'INR' ? '₹' : '$'}${amount}* находится на рассмотрении.\n\n🆔 *Референс:* ${reqId}\n\n_Вы получите уведомление после обработки._`,
        bonus: "🎁 *ЭКСКЛЮЗИВНОЕ ПРЕДЛОЖЕНИЕ MOSTBET БОНУС*\n\nПолучите до *635% Бонуса на депозит* с использованием специального *Mostbet промокода:* `FSS23`\n\nКроме того, наслаждайтесь *550+ БЕСПЛАТНЫМИ СПИНАМИ* при *первом депозите*.\n\n💰 Увеличьте свой банкролл мгновенно\n🎰 Играйте больше с дополнительными бесплатными спинами\n⚡ Ограниченное по времени рекламное предложение\n\n👇 *Нажмите \"ПОЛУЧИТЬ БОНУС\", чтобы продолжить и активировать ваши награды сейчас.*",
        voucher: "🎮 *ТОП ИГРЫ MOSTBET*\n\nИграйте в самые популярные игры, такие как *Mines, Aviator, Chicken Road, Chicken Run* и многие другие — только на *Mostbet*.\n\n🔥 Быстрый геймплей\n🎯 Высокие шансы на выигрыш\n⚡ Надежная и безопасная платформа\n\n👇 *Нажмите \"ТОП ИГРЫ\", чтобы продолжить и начать играть сейчас.*",
        spins: "🎰 *ЭКСКЛЮЗИВНОЕ ПРЕДЛОЖЕНИЕ БЕСПЛАТНЫХ СПИНОВ*\n\nПолучите до *250+ БЕСПЛАТНЫХ СПИНОВ* с использованием специального *VIP Mostbet промокода:* `FSS23`\n\n🎁 Наслаждайтесь дополнительными спинами на ваших любимых слотах\n⚡ Ограниченное по времени рекламное предложение\n\n👇 *Нажмите \"БЕСПЛАТНЫЕ СПИНЫ\", чтобы продолжить и получить ваши награды сейчас.*",
        cashback: "💸 *ЕЖЕНЕДЕЛЬНОЕ ПРЕДЛОЖЕНИЕ КЭШБЭКА*\n\nПолучайте до *30% КЭШБЭКА* каждую неделю от вашей *суммы проигрыша* — эксклюзивно на *Mostbet*.\n\n💰 Уменьшите свои потери\n🔁 Играйте снова с кэшбэком\n⚡ Еженедельные автоматические награды\n\n👇 *Нажмите \"КЭШБЭК\", чтобы проверить право на участие и продолжить.*",
        predictors: "🤖 *УВЕЛИЧЬТЕ СВОЙ ДОХОД*\n\n*Увеличьте свой доход, используя боты-предсказатели и хаки ниже, и повысьте свои шансы на выигрыш.*",
        support: "👨‍💻 *ЖИВАЯ ПОДДЕРЖКА ТЕПЕРЬ ОТКРЫТА*\n\nВы можете отправить свое сообщение ниже.\nПоддерживаемые форматы: *Текст, Фото, Видео.*\n\n━━━━━━━━━━━━━━━━━━\n📌 *ЧТО БУДЕТ ДАЛЬШЕ*\n━━━━━━━━━━━━━━━━━━\n• Ваше сообщение получено нашей системой поддержки\n• Агент поддержки рассмотрит ваш запрос\n• Вы получите ответ как можно скорее\n\nЧтобы завершить этот сеанс, нажмите *ЗАКРЫТЬ ТИКЕТ*.",
        closeSupport: "✅ *ВАШ ТИКЕТ ПОДДЕРЖКИ ЗАКРЫТ.*\n\nВы можете открыть новый тикет в любое время из меню, если вам потребуется дополнительная помощь.",
        messageSent: "✅ *Сообщение успешно отправлено.*\n\nПожалуйста, подождите ответа команды поддержки.",
        sessionExpired: "🤖 Сессия истекла. Пожалуйста, /start снова из меню.",
        invalidInput: "⚠️ *Неверный ввод.*\nПожалуйста, введите числовую сумму.",
        minAmount: (sym, min) => `⚠️ *Минимальный депозит составляет ${sym}${min}.*\nПожалуйста, введите большую сумму.`,
        minWithdraw: (sym, min) => `⚠️ *Минимальный вывод составляет ${sym}${min}.*\nПожалуйста, введите большую сумму.`,
        bannedPermanent: `🚫 *ПОСТОЯННО ЗАБАНЕН*\n\nВы были постоянно забанены в наших сервисах.\n\n_Вы не можете использовать этого бота пожизненно._`,
        bannedTemporary: (reason, date, usedAppeals, remaining) => `🚫 *АККАУНТ ЗАБАНЕН*\n\nВаш аккаунт забанен от использования этого бота.\n\n📜 *Причина:* ${reason}\n⌚ *Дата:* ${date}\n\n_Если вы считаете, что это ошибка, пожалуйста, подайте апелляцию (осталось ${remaining} попыток)._`,
        appealSent: "✅ Апелляция отправлена в службу поддержки. Ожидайте рассмотрения.",
        appealLimit: "❌ Лимит апелляций исчерпан (2/2)",
        appealSupport: "📝 *ПОДДЕРЖКА ПО АПЕЛЛЯЦИЯМ*\n\nПожалуйста, напишите свое сообщение или отправьте фото/видео с объяснением, почему вас следует разбанить.",
        adminPanel: (users, tickets, banned, pending, appeals, approved, rejected) => `🛡️ *ПАНЕЛЬ АДМИНИСТРАТОРА*\n\n👥 *Всего пользователей:* ${users}\n📞 *Активные тикеты:* ${tickets}\n🚫 *Забаненные пользователи:* ${banned}\n⏳ *Ожидающие запросы:* ${pending}\n📝 *Запросы на апелляцию:* ${appeals}\n✅ *Одобрено:* ${approved}\n❌ *Отклонено:* ${rejected}`
    },
    ne: {
        selectLanguage: "🌍 *आफ्नो भाषा चयन गर्नुहोस्*\n\nकृपया आफ्नो मनपर्ने भाषा चयन गर्नुहोस्:",
        welcome: (firstName) => `👋 *स्वागत छ, ${firstName}!*\n\nतपाईंले सफलतापूर्वक *MOSTBET SUPPORT* 🤖‎ मा जोडिएको छ\n\n┏━━━━━━━━━━━━━━━━━┓\n📢 *https://t.me/+_AzxswGzUJE0MTE9*\n┗━━━━━━━━━━━━━━━━━┛\n\nहामी आधिकारिक समर्थन, जम्मा, निकासी र विशेष ह्याक्स प्रदान गर्छौं।\n\n👇 *मुख्य मेनुमा पहुँच प्राप्त गर्न जारी राख्नुहोस् क्लिक गर्नुहोस्।*`,
        menu: "🤖 *मुख्य मेनु*\n\nकृपया अगाडि बढ्न तलको सेवा चयन गर्नुहोस्।",
        cashAgentDeposit: "💳 *क्यास एजेन्ट जम्मा*\n\n🚀 *क्यास एजेन्ट किन चयन गर्ने?*\n\n✅ *तत्काल प्रशोधन* - 24/7 स्वचालित सेवा\n🔒 *सुरक्षित* - 100% इन्क्रिप्ट गरिएको लेनदेन\n💰 *कुनै सीमा छैन* - कुनै पनि रकम जम्मा/निकासी गर्नुहोस्\n📞 *प्रिमियम समर्थन* - प्राथमिकता सहयोग\n\n👇 भुक्तानी विधि चयन गर्नुहोस्:",
        cashAgentWithdraw: "💸 *क्यास एजेन्ट निकासी*\n\n🚀 *क्यास एजेन्ट किन चयन गर्ने?*\n\n✅ *तत्काल प्रशोधन* - 24/7 स्वचालित सेवा\n🔒 *सुरक्षित* - 100% इन्क्रिप्ट गरिएको लेनदेन\n💰 *कुनै सीमा छैन* - कुनै पनि रकम जम्मा/निकासी गर्नुहोस्\n📞 *प्रिमियम समर्थन* - प्राथमिकता सहयोग\n\n👇 विधि चयन गर्नुहोस्:",
        enterAmount: (method, minAmount, currency) => `💰 *जम्मा रकम प्रविष्ट गर्नुहोस्*\n\nविधि: ${method}\n\n⚠️ *न्यूनतम:* ${currency === 'INR' ? '₹' : '$'}${minAmount}\n\n👇 *कृपया तपाईंले जम्मा गर्न चाहनुभएको रकमसँग जवाफ दिनुहोस्।*\n_(उदाहरण: 500)_`,
        enterPlayerId: (amount, currency) => `🎮 *खेल खेलाडी आईडी प्रविष्ट गर्नुहोस्*\n\nकृपया खेल आईडी (खेलाडी आईडी) प्रविष्ट गर्नुहोस् जहाँ तपाईं *${currency === 'INR' ? '₹' : '$'}${amount}* जम्मा प्राप्त गर्न चाहनुहुन्छ।\n\n📌 *खेलाडी आईडी कसरी पत्ता लगाउने:*\n• Mostbet अनुप्रयोग खोल्नुहोस्\n• प्रोफाइल / खातामा जानुहोस्\n• खेलाडी आईडी ठिक्कसँग कपी गर्नुहोस्\n• यहाँ पेस्ट गर्नुहोस्!\n\n⚠️ *गलत खेलाडी आईडी = रकम हानि*`,
        razorpayDetails: (amount, playerId, minAmount, details, currency) => {
            const sym = currency === 'INR' ? '₹' : '$';
            return `💳 *क्यास एजेन्ट जम्मा - तत्काल र सुरक्षित*\n\n💸 *रजरपे / यूपीआई / कार्ड*\n\n💰 *रकम:* ${sym}${amount}\n🎮 *खेलाडी आईडी:* \`${playerId}\`\n\n🔗 *भुक्तानी लिङ्क:* [*भुक्तानी गर्न यहाँ क्लिक गर्नुहोस्*](${details})\n\n⚠️ *नियमहरू:*\n• न्यूनतम जम्मा: ${sym}${minAmount}\n• रजरपे मार्फत भुक्तानी गर्न तलको बटनमा क्लिक गर्नुहोस्\n• सही यूटीआर / लेनदेन आईडी पेश गर्नुहोस्\n\n📌 *सही जम्मा रकम पठाउनुहोस्*\n• स्क्रिनसटमा यूटीआर समावेश गर्नुहोस्\n\n📋 *प्रमाणीकरण चरणहरू:*\n1️⃣ *अहिले भुक्तान गर्नुहोस्* मा क्लिक गर्नुहोस् र भुक्तानी पूरा गर्नुहोस्\n2️⃣ सफल भुक्तानीको *स्पष्ट स्क्रिनसट* लिनुहोस्\n3️⃣ स्क्रिनसटमा *यूटीआर* समावेश गर्नुहोस्\n4️⃣ स्क्रिनसट यहाँ पठाउनुहोस्\n5️⃣ रकम *तत्कालै* थपिनेछ!\n\n⚠️ *महत्वपूर्ण:*\n• स्क्रिनसटले *रकम, मिति, यूटीआर* देखाउनुपर्छ\n• *नक्कली स्क्रिनसट* ले *स्थायी प्रतिबन्ध* मा लग्नेछ\n• *१० मिनेट* भित्र क्रेडिट नभएमा समर्थनमा सम्पर्क गर्नुहोस्\n\n👇 *अहिले भुक्तान गर्नुहोस् र स्क्रिनसट पठाउनुहोस्*`;
        },
        cryptoDetails: (amount, playerId, minAmount, details, currency) => {
            const sym = currency === 'INR' ? '₹' : '$';
            const walletAddress = details.match(/Address:\n(.+)/)?.[1] || 'TNUKgaa47VZPk6Zp9iQ7EwD4EhAg8YgHUe';
            return `💳 *क्यास एजेन्ट जम्मा - तत्काल र 100% सुरक्षित*\n\n₿ *क्रिप्टो भुक्तानी (TRC20)*\n\n💰 *रकम:* ${sym}${amount}\n🎮 *खेलाडी आईडी:* \`${playerId}\`\n\n👛 *वालेट ठेगाना:*\n\`${walletAddress}\`\n\n🌐 *नेटवर्क:* *TRC20 (ट्रोन)*\n\n⚠️ *नियमहरू:*\n• न्यूनतम जम्मा: ${sym}${minAmount}\n• TRC20 नेटवर्कमा *USDT मात्र* पठाउनुहोस्\n• गलत नेटवर्क = *रकम हराइरहनेछ*\n• स्क्रिनसटमा *TX ह्याश* समावेश गर्नुहोस्\n\n📌 *सही जम्मा रकम पठाउनुहोस्*\n• स्क्रिनसटमा TX ह्याश समावेश गर्नुहोस्\n\n📋 *भुक्तानी पछिका चरणहरू:*\n1️⃣ सफल भुक्तानीको *स्पष्ट स्क्रिनसट* लिनुहोस्\n2️⃣ स्क्रिनसटमा *TX ह्याश* समावेश गर्नुहोस्\n3️⃣ स्क्रिनसट यहाँ पठाउनुहोस्\n4️⃣ प्रमाणीकरणको लागि प्रतीक्षा गर्नुहोस् *(2-5 मिनेट)*\n5️⃣ रकम *तत्कालै* थपिनेछ!\n\n⚠️ *महत्वपूर्ण:*\n• स्क्रिनसटले *रकम, मिति, TX ह्याश* देखाउनुपर्छ\n• *नक्कली स्क्रिनसट* ले *स्थायी प्रतिबन्ध* मा लग्नेछ\n• *१० मिनेट* भित्र क्रेडिट नभएमा समर्थनमा सम्पर्क गर्नुहोस्\n\n👇 *अहिले स्क्रिनसट र TX ह्याश पठाउनुहोस्*`;
        },
        enterUTR: "🔢 *लगभग सम्पन्न!*\n\nकृपया *यूटीआर / लेनदेन आईडी* म्यानुअली टाइप गर्नुहोस्।",
        enterWithdrawDetails: (method) => method === 'upi' 
            ? "🇮🇳 *यूपीआई आईडी प्रदान गर्नुहोस्*\n\n_सुरक्षित रूपमा रकम प्राप्त गर्न कृपया आफ्नो यूपीआई आईडीसँग जवाफ दिनुहोस्।_\n*उदाहरण:* `username@oksbi`" 
            : "₮ *TRC20 ठेगाना प्रदान गर्नुहोस्*\n\n_आफ्नो USDT TRC20 वालेट ठेगानासँग जवाफ दिनुहोस्।_\n\n*उदाहरण:* `TNUKgaa47VZPk6Zp9iQ7EwD4EhAg8YgHUe`",
        enterWithdrawAmount: (min) => `💰 *निकासी रकम प्रविष्ट गर्नुहोस्*\n\n⚠️ *न्यूनतम:* ${min}\n\nनिकासी गर्न रकमसँग जवाफ दिनुहोस्।`,
        requestSubmitted: (type, amount, reqId, currency) => `✅ *अनुरोध पेश गरियो*\n\nतपाईंको *${type}* अनुरोध *${currency === 'INR' ? '₹' : '$'}${amount}* को लागि समीक्षा अन्तर्गत छ।\n\n🆔 *सन्दर्भ:* ${reqId}\n\n_प्रशोधन हुनासाथ तपाईंलाई सूचना प्राप्त हुनेछ।_`,
        bonus: "🎁 *विशेष MOSTBET बोनस प्रस्ताव*\n\nविशेष *Mostbet प्रोमोकोड:* `FSS23` प्रयोग गरेर *635% जम्मा बोनस* सम्म प्राप्त गर्नुहोस्\n\nयसका साथै आफ्नो *पहिलो जम्मा* मा *550+ नि: शुल्क स्पिनहरू* को मज्जा लिनुहोस्।\n\n💰 तत्काल आफ्नो बैंकरोल बढाउनुहोस्\n🎰 थप नि: शुल्क स्पिनहरूसँग थप खेल्नुहोस्\n⚡ सीमित समयको प्रचार प्रस्ताव\n\n👇 *\"बोनस प्राप्त गर्नुहोस्\" क्लिक गर्नुहोस् र अहिले नै आफ्नो पुरस्कारहरू सक्रिय गर्नुहोस्।*",
        voucher: "🎮 *शीर्ष MOSTBET खेलहरू*\n\n*Mines, Aviator, Chicken Road, Chicken Run* जस्ता सबैभन्दा लोकप्रिय खेलहरू खेल्नुहोस् — केवल *Mostbet* मा।\n\n🔥 छिटो गेमप्ले\n🎯 उच्च जित्ने सम्भावना\n⚡ विश्वसनीय र सुरक्षित प्लेटफर्म\n\n👇 *\"शीर्ष खेलहरू\" क्लिक गर्नुहोस् र अहिले खेल्न सुरु गर्नुहोस्।*",
        spins: "🎰 *विशेष नि: शुल्क स्पिन प्रस्ताव*\n\nविशेष *VIP Mostbet प्रोमोकोड:* `FSS23` प्रयोग गरेर *250+ नि: शुल्क स्पिनहरू* सम्म प्राप्त गर्नुहोस्\n\n🎁 आफ्ना मनपर्ने स्लटहरूमा थप स्पिनहरूको मज्जा लिनुहोस्\n⚡ सीमित समयको प्रचार प्रस्ताव\n\n👇 *\"नि: शुल्क स्पिनहरू\" क्लिक गर्नुहोस् र अहिले नै आफ्नो पुरस्कारहरू प्राप्त गर्नुहोस्।*",
        cashback: "💸 *साप्ताहिक क्यासब्याक प्रस्ताव*\n\nप्रत्येक हप्ता आफ्नो *हानि रकम* मा *30% क्यासब्याक* सम्म प्राप्त गर्नुहोस् — विशेष रूपमा *Mostbet* मा।\n\n💰 आफ्नो हानिहरू कम गर्नुहोस्\n🔁 क्यासब्याकसँग फेरि खेल्नुहोस्\n⚡ साप्ताहिक स्वचालित पुरस्कारहरू\n\n👇 *\"क्यासब्याक\" क्लिक गर्नुहोस् योग्यता जाँच गर्नुहोस् र अगाडि बढ्नुहोस्।*",
        predictors: "🤖 *आफ्नो आम्दानी बढाउनुहोस्*\n\n*तलका भविष्यवक्ता र ह्याक बोटहरू प्रयोग गरेर आफ्नो आम्दानी बढाउनुहोस् र आफ्नो जित्ने सम्भावना बढाउनुहोस्।*",
        support: "👨‍💻 *लाइव समर्थन अब खुल्ला छ*\n\nतपाईंले तल आफ्नो सन्देश पठाउन सक्नुहुन्छ।\nसमर्थित ढाँचाहरू: *पाठ, फोटो, भिडियो।*\n\n━━━━━━━━━━━━━━━━━━\n📌 *अर्को के हुनेछ*\n━━━━━━━━━━━━━━━━━━\n• तपाईंको सन्देश हाम्रो समर्थन प्रणालीद्वारा प्राप्त गरिन्छ\n• एउटा समर्थन एजेन्टले तपाईंको अनुरोधको समीक्षा गर्नेछ\n• तपाईंले चाँडै नै जवाफ प्राप्त गर्नुहुनेछ\n\nयो सत्र समाप्त गर्न, *टिकेट बन्द गर्नुहोस्* क्लिक गर्नुहोस्।",
        closeSupport: "✅ *तपाईंको समर्थन टिकेट बन्द गरिएको छ।*\n\nयदि तपाईंलाई थप सहयोग चाहिन्छ भने तपाईंले कुनै पनि समयमा मेनुबाट नयाँ टिकेट खोल्न सक्नुहुन्छ।",
        messageSent: "✅ *सन्देश सफलतापूर्वक पठाइयो।*\n\nकृपया समर्थन टोलीको जवाफको प्रतीक्षा गर्नुहोस्।",
        sessionExpired: "🤖 सत्र समाप्त भयो। कृपया /start बाट फेरि मेनुबाट सुरु गर्नुहोस्।",
        invalidInput: "⚠️ *अमान्य इनपुट।*\nकृपया संख्यात्मक रकम प्रविष्ट गर्नुहोस्।",
        minAmount: (sym, min) => `⚠️ *न्यूनतम जम्मा ${sym}${min} हो।*\nकृपया उच्च रकम प्रविष्ट गर्नुहोस्।`,
        minWithdraw: (sym, min) => `⚠️ *न्यूनतम निकासी ${sym}${min} हो।*\nकृपया उच्च रकम प्रविष्ट गर्नुहोस्।`,
        bannedPermanent: `🚫 *स्थायी रूपमा प्रतिबन्धित*\n\nतपाईंलाई हाम्रो सेवाहरूबाट स्थायी रूपमा प्रतिबन्धित गरिएको छ।\n\n_तपाईंले यो बोट जीवनभर प्रयोग गर्न सक्नुहुन्न।_`,
        bannedTemporary: (reason, date, usedAppeals, remaining) => `🚫 *खाता प्रतिबन्धित*\n\nतपाईंको खाता यो बोट प्रयोग गर्नबाट प्रतिबन्धित गरिएको छ।\n\n📜 *कारण:* ${reason}\n⌚ *मिति:* ${date}\n\n_यदि तपाईंलाई लाग्छ यो गलती हो भने, कृपया अपील अनुरोध गर्नुहोस् (${remaining} प्रयास बाँकी)।_`,
        appealSent: "✅ अपील समर्थन टोलीमा पठाइयो। समीक्षाको प्रतीक्षा गर्नुहोस्।",
        appealLimit: "❌ अपील सीमा पूर्ण भयो (2/2)",
        appealSupport: "📝 *अपील समर्थन*\n\nकृपया आफ्नो सन्देश लेख्नुहोस् वा किन तपाईंलाई अनब्यान गर्नुपर्छ भन्ने कुरा व्याख्या गर्न फोटो/भिडियो पठाउनुहोस्।",
        adminPanel: (users, tickets, banned, pending, appeals, approved, rejected) => `🛡️ *एडमिन नियन्त्रण प्यानल*\n\n👥 *कुल प्रयोगकर्ताहरू:* ${users}\n📞 *सक्रिय टिकेटहरू:* ${tickets}\n🚫 *प्रतिबन्धित प्रयोगकर्ताहरू:* ${banned}\n⏳ *बाकी अनुरोधहरू:* ${pending}\n📝 *अपील अनुरोधहरू:* ${appeals}\n✅ *स्वीकृत:* ${approved}\n❌ *अस्वीकृत:* ${rejected}`
    }
};

// Helper function to get text in user's language
async function getText(userId, key, variables = {}) {
    const user = await getUser(userId);
    const lang = user?.language || 'en';
    const text = TEXTS[lang]?.[key] || TEXTS.en[key];
    
    if (typeof text === 'function') {
        return text(...Object.values(variables));
    }
    return text;
}

// Helper function to get button text in user's language
async function getButton(userId, buttonKey) {
    const user = await getUser(userId);
    const lang = user?.language || 'en';
    return LANGUAGES[lang]?.buttons?.[buttonKey] || LANGUAGES.en.buttons[buttonKey];
}

// Helper function to get user's language image (returns MENU image)
async function getLanguageImage(userId) {
    const user = await getUser(userId);
    const lang = user?.language || 'en';
    return IMAGES[lang]?.MENU || IMAGES.en.MENU;
}

// Helper function to get START image based on language
async function getStartImage(userId) {
    const user = await getUser(userId);
    const lang = user?.language || 'en';
    return IMAGES[lang]?.START || IMAGES.en.START;
}

// Helper function to get WELCOME image based on language
async function getWelcomeImage(userId) {
    const user = await getUser(userId);
    const lang = user?.language || 'en';
    return IMAGES[lang]?.WELCOME || IMAGES.en.WELCOME;
}

/* =====================
   DB HELPERS
===================== */
async function saveUser(ctx) {
    if (!ctx.from) return;
    const u = ctx.from;
    const ref = db.ref(`users/${u.id}`);
    const snap = await ref.once('value');
    if (!snap.exists()) {
        await ref.set({ 
            id: u.id, 
            firstName: u.first_name || "User", 
            lastName: u.last_name || "", 
            username: u.username || "N/A",
            language: 'en', // Default language English
            isBanned: false, 
            banType: null,
            appealCount: 0,
            isPermanentlyBanned: false,
            isAppealing: false,
            appealMessage1: null,
            appealTime1: null,
            appealMessage2: null,
            appealTime2: null,
            appealMessageSent: false
        });
    } else {
        await ref.update({ 
            firstName: u.first_name || "User", 
            lastName: u.last_name || "",
            username: u.username || "N/A"
        });
    }
}

// Update user language
async function updateUserLanguage(userId, language) {
    await db.ref(`users/${userId}`).update({ language });
}
// Update user's appeal count
async function updateAppealCount(userId) {
    const ref = db.ref(`users/${userId}`);
    const snap = await ref.once('value');
    const user = snap.val();
    
    const currentCount = user.appealCount || 0;
    const newCount = currentCount + 1;
    
    const updateData = { 
        appealCount: newCount,
        isAppealing: true,
        lastAppealTime: Date.now(),
        appealMessageSent: false  // Reset when starting new appeal
    };
    
    // Store appeal count for tracking which appeal message this is
    if (newCount === 1) {
        updateData.currentAppealNumber = 1;
    } else if (newCount === 2) {
        updateData.currentAppealNumber = 2;
    }
    
    await ref.update(updateData);
    
    return newCount;
}

// Check if user can appeal
async function canUserAppeal(userId) {
    const user = await getUser(userId);
    if (!user || user.isPermanentlyBanned) return false;
    
    const appealCount = user.appealCount || 0;
    return appealCount < 2; // Max 2 appeals allowed
}

// Get remaining appeals
function getRemainingAppeals(user) {
    const appealCount = user.appealCount || 0;
    return Math.max(0, 2 - appealCount);
}

async function getUser(userId) { const s = await db.ref(`users/${userId}`).once('value'); return s.val(); }
async function getAllUsers() { const s = await db.ref('users').once('value'); return s.val() ? Object.values(s.val()) : []; }
async function getAllRequests() { const s = await db.ref('requests').once('value'); return s.val() ? Object.values(s.val()) : []; }
async function getRequest(id) { const s = await db.ref(`requests/${id}`).once('value'); return s.val(); }
async function updateRequest(id, status) { await db.ref(`requests/${id}`).update({ status }); }

// Username display helper with Markdown escaping
function formatUsername(username) {
    if (!username || username === "N/A") return "N/A";
    
    // Remove @ if present at start
    let cleanUsername = username.startsWith('@') ? username.substring(1) : username;
    
    // Escape underscores for Markdown
    cleanUsername = cleanUsername.replace(/_/g, '\\_');
    
    // Add @ back
    return `@${cleanUsername}`;
}

// Method display helper
function formatMethod(method) {
    if (!method) return "N/A";
    if (method === 'upi') return "🇮🇳 UPI PAYMENT";
    if (method === 'crypto') return "₮ CRYPTO (TRC20)";
    if (method === 'qr') return "📱 QR CODE PAYMENT";
    return method.toUpperCase();
}

// Currency symbol helper
function getCurrencySymbol(method) {
    if (!method) return "₹";
    if (method === 'upi') return "₹";
    if (method === 'qr') return "₹";
    if (method === 'crypto') return "$";
    return "₹";
}

// Markdown escape helper for messages
function escapeMarkdown(text) {
    if (!text) return "";
    return text
        .replace(/_/g, '\\_')
        .replace(/\*/g, '\\*')
        .replace(/\[/g, '\\[')
        .replace(/\]/g, '\\]')
        .replace(/\(/g, '\\(')
        .replace(/\)/g, '\\)')
        .replace(/~/g, '\\~')
        .replace(/`/g, '\\`')
        .replace(/>/g, '\\>')
        .replace(/#/g, '\\#')
        .replace(/\+/g, '\\+')
        .replace(/-/g, '\\-')
        .replace(/=/g, '\\=')
        .replace(/\|/g, '\\|')
        .replace(/\{/g, '\\{')
        .replace(/\}/g, '\\}')
        .replace(/\./g, '\\.')
        .replace(/!/g, '\\!');
}

// Session (Critical for Deposit/Withdraw)
async function setSession(userId, data) { await db.ref(`sessions/${userId}`).set(data); }
async function getSession(userId) { const s = await db.ref(`sessions/${userId}`).once('value'); return s.val(); }
async function clearSession(userId) { await db.ref(`sessions/${userId}`).remove(); }

// Admin State for Replies
async function setAdminState(data) { await db.ref('admin_state').set(data); }
async function getAdminState() { const s = await db.ref('admin_state').once('value'); return s.val(); }
async function clearAdminState() { await db.ref('admin_state').remove(); }

// Ban Logic
async function banUser(userId, reason, type = 'temporary') {
    const updateData = {
        isBanned: true,
        bannedReason: reason,
        banType: type,
        bannedAt: new Date().toString(),
        isAppealing: false,
        appealCount: type === 'permanent' ? 2 : 0,
        isPermanentlyBanned: type === 'permanent',
        lastAppealTime: null,  // NEW: Add this
        appealMessageSent: false  // NEW: Add this to track if appeal message sent
    };

    await db.ref(`users/${userId}`).update(updateData);

    const user = await getUser(userId);
    if (!user) return;

    const date = new Date().toLocaleString();

    try {
        if (type === 'permanent') {
            const banMessage = `🚫 *PERMANENTLY BANNED*\n\nYou have been permanently banned from our services.\n\n📜 *Reason:* ${reason}\n⌚ *Date:* ${date}\n\n_You cannot use this bot lifetime._`;

            await bot.telegram.sendMessage(userId, banMessage, {
                parse_mode: "Markdown"
            });
        } else {
            // Get actual appeal count from database
            const currentUser = await getUser(userId);
            const usedAppeals = currentUser.appealCount || 0;
            
            const banMessage = `🚫 *ACCOUNT BANNED*\n\nYour account has been banned from using this bot.\n\n📜 *Reason:* ${reason}\n⌚ *Date:* ${date}\n\n_If you believe this is a mistake, please submit an appeal._`;

            await bot.telegram.sendMessage(userId, banMessage, {
                parse_mode: "Markdown",
                reply_markup: {
                    inline_keyboard: [[
                        {
                            text: `🆘 Appeal Request (${usedAppeals}/2)`,
                            callback_data: "APPEAL_START"
                        }
                    ]]
                }
            });
        }
    } catch (error) {
        console.error(`Failed to send ban notification to user ${userId}:`, error.message);
    }
}
async function unbanUser(userId) {
    await db.ref(`users/${userId}`).update({ 
        isBanned: false, 
        bannedReason: null, 
        banType: null, 
        bannedAt: null, 
        isAppealing: null,
        appealCount: 0, // Reset appeal count
        isPermanentlyBanned: false, // Reset permanent ban flag
        appealMessageSent: null, // NEW: Reset appeal message sent flag
        lastAppealTime: null // NEW: Reset last appeal time
    });
}
async function setAppealState(userId, state) {
    await db.ref(`users/${userId}`).update({ isAppealing: state });
}

// Ticket Management
async function createTicket(userId) {
    await db.ref(`tickets/${userId}`).set({
        createdAt: Date.now(),
        status: 'open',
        lastActivity: Date.now(),
        lastMessage: "", // NEW: Store last message
        lastMessageTime: null // NEW: Store last message time
    });
}
async function closeTicket(userId) {
    await db.ref(`tickets/${userId}`).remove();
}
async function getTicket(userId) {
    const s = await db.ref(`tickets/${userId}`).once('value');
    return s.val();
}
async function getAllTickets() {
    const s = await db.ref('tickets').once('value');
    return s.val() ? Object.entries(s.val()).map(([userId, data]) => ({ userId, ...data })) : [];
}

function formatTime() { return new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }); }
const USERS_PER_PAGE = 5;

/* =====================
   APPEAL REQUEST FUNCTIONS
===================== */
const APPEALS_PER_PAGE = 5;

// Function to show paginated appeal requests
async function showAppealRequestsPage(ctx, page) {
    const users = await getAllUsers();
    // Get only banned users with appeals
    const appealUsers = users.filter(u => u.isBanned && u.appealCount > 0);
    
    if (appealUsers.length === 0) {
        return ctx.editMessageCaption("✅ *NO APPEAL REQUESTS*\n\nThere are no pending appeal requests at the moment.", { 
            parse_mode: "Markdown",
            reply_markup: { inline_keyboard: [[{ text: "⬅️ Back", callback_data: "ADMIN_PANEL" }]] } 
        });
    }
    
    const totalPages = Math.ceil(appealUsers.length / APPEALS_PER_PAGE);
    const start = page * APPEALS_PER_PAGE;
    const end = Math.min(start + APPEALS_PER_PAGE, appealUsers.length);
    const pageUsers = appealUsers.slice(start, end);
    
    let caption = `📋 *APPEAL REQUEST LIST*\n\n`;
    caption += `📄 *Page ${page + 1} of ${totalPages}*\n`;
    caption += `📊 *Total APPEAL:* ${appealUsers.length}\n\n`;
    caption += `📥 *Click on any appeal to view details.*`;
    
    const buttons = pageUsers.map(user => [{ 
        text: `📝 Appeal - ${user.firstName} (${user.appealCount || 0}/2)`, 
        callback_data: `ADMIN_VIEW_APPEAL_${user.id}_PAGE_${page}` 
    }]);
    
    const navButtons = [];
    
    if (page > 0) {
        navButtons.push({ text: "⬅️ Prev", callback_data: `ADMIN_APPEAL_REQUESTS_${page - 1}` });
    }
    
    navButtons.push({ text: "⬅️ Back", callback_data: "ADMIN_PANEL" });
    
    if (end < appealUsers.length) {
        navButtons.push({ text: "Next ➡️", callback_data: `ADMIN_APPEAL_REQUESTS_${page + 1}` });
    }
    
    if (navButtons.length) {
        buttons.push(navButtons);
    }
    
    await ctx.editMessageCaption(caption, { 
        parse_mode: "Markdown", 
        reply_markup: { inline_keyboard: buttons } 
    });
}

// Function to format appeal details
function formatAppealDetails(user) {
    const fullName = `${user.firstName} ${user.lastName || ''}`.trim();
    const username = formatUsername(user.username);
    const banTime = user.bannedAt ? new Date(user.bannedAt).toLocaleString() : "N/A";
    const banReason = user.bannedReason || "N/A";
    
    let caption = `📝 *APPEAL REQUEST*\n\n`;
    caption += `👤 *USER DETAILS*\n\n`;
    caption += `👤: ${fullName}\n`;
    caption += `🆔: \`${user.id}\`\n`;
    caption += `👤: ${username}\n`;
    caption += `⌚ *Ban Time:* ${banTime}\n`;
    caption += `📊 *Status:* ${user.isBanned ? "🚫 Ban" : "✅ Active"}\n`;
    caption += `📕 *Ban Reason:* ${banReason}\n`;
    
    // Appeal Message 1
    if (user.appealMessage1) {
        const appealTime1 = user.appealTime1 ? new Date(user.appealTime1).toLocaleString() : "N/A";
        caption += `\n☑️ *Appeal Msg1:* ${user.appealMessage1}\n`;
        caption += `🆔 *Appeal ID:* APPEAL${user.id}\n`;
        caption += `⌚ *Submit Time:* ${appealTime1}\n`;
    }
    
    // Appeal Message 2
    if (user.appealMessage2) {
        const appealTime2 = user.appealTime2 ? new Date(user.appealTime2).toLocaleString() : "N/A";
        caption += `\n☑️ *Appeal Msg2:* ${user.appealMessage2}\n`;
        caption += `🆔 *Appeal ID:* APPEAL${user.id}\n`;
        caption += `⌚ *Submit Time:* ${appealTime2}\n`;
    }
    
    return caption;
}

/* =====================
   MIDDLEWARE (BAN & ADMIN CHECK)
===================== */
bot.use(async (ctx, next) => {
    const userId = ctx.from?.id;
    if (!userId) return next();
    
    // Always Allow Admin
    if (userId === ADMIN_ID) return next();

    const user = await getUser(userId);
    if (user?.isBanned) {
                // PERMANENT BAN CHECK
        if (user.banType === 'permanent') {
            if (ctx.updateType === 'message' || ctx.updateType === 'callback_query') {
                const msg = await getText(userId, 'bannedPermanent');
                try {
                     if(ctx.callbackQuery) await ctx.answerCbQuery("🚫 Permanent Ban", {show_alert:true});
                     else await ctx.reply(msg, { parse_mode: "Markdown" });
                } catch(e) {}
            }
            return;
        }

        // TEMPORARY BAN + APPEAL LOGIC
if (ctx.callbackQuery && ctx.callbackQuery.data === 'APPEAL_START') {
    const user = await getUser(userId);
    
    // Check if user is permanently banned
    if (user.isPermanentlyBanned) {
        await ctx.answerCbQuery("❌ Permanent ban cannot be appealed", { show_alert: true });
        return;
    }
    
    // Check remaining appeals
    const usedAppeals = user.appealCount || 0;
    const remaining = 2 - usedAppeals;
    
    if (remaining <= 0) {
        await ctx.answerCbQuery("❌ Appeal limit reached (2/2)", { show_alert: true });
        return;
    }
    
    // Update appeal count
    const newCount = await updateAppealCount(userId);
    await ctx.answerCbQuery(`Appeal sent (${newCount}/2)`);
    
    return ctx.reply("📝 *APPEAL SUPPORT*\n\nPlease write your message or send a photo/video explaining why you should be unbanned.", { 
        parse_mode: "Markdown",
        reply_markup: {
            inline_keyboard: [
                [{ text: `🆘 Appeal Request (${newCount}/2)`, callback_data: "APPEAL_INFO" }]
            ]
        }
    });
}
        if (user.isAppealing && ctx.message && !user.appealMessageSent) {
    // Get appeal message text
    let appealText = '';
    if (ctx.message.text) {
        appealText = ctx.message.text;
    } else if (ctx.message.caption) {
        appealText = ctx.message.caption;
    } else if (ctx.message.photo) {
        appealText = "📷 Photo appeal";
    } else if (ctx.message.video) {
        appealText = "🎥 Video appeal";
    } else if (ctx.message.document) {
        appealText = "📄 Document appeal";
    } else {
        appealText = "No message text";
    }
    
    // Forward Appeal to Admin
    const appealMsg = `🚨 *BAN APPEAL RECEIVED*\n\n👤 User: ${user.firstName}\n🆔 ID: \`${userId}\`\n👤 Username: ${formatUsername(user.username)}\n📝 Appeal Number: ${user.appealCount || 1}/2\n\n👇 User Message Below:`;
    await bot.telegram.sendMessage(ADMIN_ID, appealMsg, { parse_mode: "Markdown" });
    await ctx.copyMessage(ADMIN_ID, {
        reply_markup: {
            inline_keyboard: [
            [{ text: "✅ Unban", callback_data: `ADMIN_UNBAN_EXECUTE_${userId}` }],
            [{ text: "✏️ Reply to User", callback_data: `ADMIN_REPLY_${userId}` }],
            [{ text: "🚫 Ban Permanent (End Appeals)", callback_data: `ADMIN_BAN_PERM_${userId}` }]
             ]
         }
    });
    
    // Store appeal message based on appeal count
    const updateData = {
        appealMessageSent: true,
        lastAppealTime: Date.now()
    };
    
    if (user.appealCount === 1) {
        updateData.appealMessage1 = appealText;
        updateData.appealTime1 = Date.now();
    } else if (user.appealCount === 2) {
        updateData.appealMessage2 = appealText;
        updateData.appealTime2 = Date.now();
    }
    
    await db.ref(`users/${userId}`).update(updateData);
    
    return ctx.reply("✅ Appeal sent to support team. Wait for review.");
}

// If appeal message already sent, show waiting message
if (user.isAppealing && ctx.message && user.appealMessageSent) {
    const appealDate = user.lastAppealTime ? new Date(user.lastAppealTime).toLocaleDateString() : "Not submitted";
    const usedAppeals = user.appealCount || 0;
    const remaining = 2 - usedAppeals;
    
    if (remaining > 0) {
        return ctx.reply(
            `🚫 *Access Denied*\n\nYour account has been temporarily restricted from using this bot.\n\n📜 *Ban Reason:* ${user.bannedReason || "Violation"}\n⌚ *Last Appeal Submitted:* ${appealDate}\n📊 *Current Status:* Under Review\n🆔 *Appeal ID:* APPEAL${userId}\n\nIf you believe your appeal has not been reviewed yet or you have additional information to provide, you may submit a new appeal request.\n\nThank you for your patience while our support team completes the review.`,
            {
                parse_mode: "Markdown",
                reply_markup: { 
                    inline_keyboard: [[{ 
                        text: `🆘 Appeal Request (${usedAppeals}/2)`, 
                        callback_data: "APPEAL_START" 
                    }]] 
                }
            }
        );
    } else {
        return ctx.reply(
            `🚫 *Access Denied*\n\nYour account has been permanently restricted from using this bot.\n\n📜 *Reason:* ${user.bannedReason || "Violation"}\n⌚ *Last Appeal Submitted:* ${appealDate}\n📊 *Current Status:* Under Review\n🆔 *Appeal ID:* APPEAL${userId}\n\nPlease be advised that additional appeal submissions are not permitted.\n\nIf your account is found to be in violation of our policies, the ban will remain permanent and access to this bot will be revoked indefinitely.\n\nOnce permanently banned, the account will not be eligible to use this bot again under any circumstances.`,
            {
                parse_mode: "Markdown",
                reply_markup: { 
                    inline_keyboard: [[{ 
                        text: `🆘 Appeal Request (${usedAppeals}/2)`, 
                        callback_data: "APPEAL_START" 
                    }]] 
                }
            }
        );
    }
}

     // Standard Ban Message
    if (ctx.message) {
    const reason = user.bannedReason || "Violation";
    const date = new Date(user.bannedAt).toLocaleString();
    const usedAppeals = user.appealCount || 0;
    const remaining = 2 - usedAppeals;
    
        // Check if permanently banned
    if (user.isPermanentlyBanned) {
        const msg = await getText(userId, 'bannedPermanent');
        await ctx.reply(msg, { parse_mode: "Markdown" });
        return;
    }
    
    // If user has already sent appeal message
    if (user.appealMessageSent) {
        const appealDate = user.lastAppealTime ? new Date(user.lastAppealTime).toLocaleDateString() : "Not submitted";
        
        if (remaining > 0) {
            await ctx.reply(
                `🚫 *Access Denied*\n\nYour account has been temporarily restricted from using this bot.\n\n📜 *Ban Reason:* ${reason}\n⌚ *Last Appeal Submitted:* ${appealDate}\n📊 *Current Status:* Under Review\n🆔 *Appeal ID:* APPEAL${userId}\n\nIf you believe your appeal has not been reviewed yet or you have additional information to provide, you may submit a new appeal request.\n\nThank you for your patience while our support team completes the review.`,
                {
                    parse_mode: "Markdown",
                    reply_markup: { 
                        inline_keyboard: [[{ 
                            text: `🆘 Appeal Request (${usedAppeals}/2)`, 
                            callback_data: "APPEAL_START" 
                        }]] 
                    }
                }
            );
        } else {
            await ctx.reply(
                `🚫 *Access Denied*\n\nYour account has been permanently restricted from using this bot.\n\n📜 *Reason:* ${reason}\n⌚ *Last Appeal Submitted:* ${appealDate}\n📊 *Current Status:* Under Review\n🆔 *Appeal ID:* APPEAL${userId}\n\nPlease be advised that additional appeal submissions are not permitted.\n\nIf your account is found to be in violation of our policies, the ban will remain permanent and access to this bot will be revoked indefinitely.\n\nOnce permanently banned, the account will not be eligible to use this bot again under any circumstances.`,
                {
                    parse_mode: "Markdown",
                    reply_markup: { 
                        inline_keyboard: [[{ 
                            text: `🆘 Appeal Request (${usedAppeals}/2)`, 
                            callback_data: "APPEAL_START" 
                        }]] 
                    }
                }
            );
        }
        return;
    }
    
            // First time ban message
        if (remaining > 0) {
            const msg = await getText(userId, 'bannedTemporary', [reason, date, usedAppeals, remaining]);
            await ctx.reply(msg, {
                parse_mode: "Markdown",
                reply_markup: { 
                    inline_keyboard: [[{ 
                        text: `${await getButton(userId, 'appealStart')} (${usedAppeals}/2)`, 
                        callback_data: "APPEAL_START" 
                    }]] 
                }
            });
        } else {
            const msg = await getText(userId, 'bannedTemporary', [reason, date, usedAppeals, remaining]);
            await ctx.reply(msg, { parse_mode: "Markdown" });
        }
    } else if (ctx.callbackQuery) { 
        // Agar message nahi hai par callback button dabaya hai to ye chalega
        await ctx.answerCbQuery("🚫 You are banned", { show_alert: true }).catch(()=>{});
    }
    return;
}

    return next();
});

/* =====================
   START & MENU
===================== */
/* =====================
   START & LANGUAGE SELECTION
===================== */
bot.start(async (ctx) => {
    await saveUser(ctx);
    const user = await getUser(ctx.from.id);
    
    // If user hasn't selected language, show language selection with START image
    if (!user.language) {
        return ctx.replyWithPhoto(IMAGES.en.START, {  // Use START image
            caption: `🌍 *Please select your preferred language.*\n\nTap below to continue:`,
            parse_mode: "Markdown",
            reply_markup: {
                inline_keyboard: [
                    [{ text: "🇺🇸 English", callback_data: "SET_LANG_en" }],
                    [{ text: "🇮🇳 हिन्दी", callback_data: "SET_LANG_hi" }],
                    [{ text: "🇧🇩 বাংলা", callback_data: "SET_LANG_bn" }],
                    [{ text: "🇵🇰 اردو", callback_data: "SET_LANG_ur" }],
                    [{ text: "🇷🇺 Русский", callback_data: "SET_LANG_ru" }],
                    [{ text: "🇳🇵 नेपाली", callback_data: "SET_LANG_ne" }]
                ]
            }
        });
    }
    
    // If language is already set, show welcome in that language
    const welcomeText = await getText(ctx.from.id, 'welcome', [ctx.from.first_name || "User"]);
    const userImage = await getLanguageImage(ctx.from.id);
    
    await ctx.replyWithPhoto(userImage, {
        caption: welcomeText,
        parse_mode: "Markdown",
        reply_markup: { 
            inline_keyboard: [
                [{ text: await getButton(ctx.from.id, 'continue'), callback_data: "MENU" }], 
                [{ text: await getButton(ctx.from.id, 'channel'), url: "https://t.me/Mostbet_Hacks" }]
            ]
        }
    });
});

// Language selection handler
bot.action(/^SET_LANG_(.+)$/, async (ctx) => {
    const userId = ctx.from.id;
    const language = ctx.match[1];
    
    // Update user's language
    await updateUserLanguage(userId, language);
    
    // Get welcome message in selected language
    const welcomeText = await getText(userId, 'welcome', [ctx.from.first_name || "User"]);
    
    // Get START image for the selected language (not WELCOME image)
    const startImage = IMAGES[language]?.START || IMAGES.en.START;
    
    await ctx.editMessageMedia({
        type: "photo",
        media: startImage,  // Use START image for selected language
        caption: welcomeText,
        parse_mode: "Markdown"
    }, {
        reply_markup: { 
            inline_keyboard: [
                [{ text: await getButton(userId, 'continue'), callback_data: "MENU" }], 
                [{ text: await getButton(userId, 'channel'), url: "https://t.me/Mostbet_Hacks" }]
            ]
        }
    });
});

bot.action("MENU", async (ctx) => {
    await saveUser(ctx);
    const userId = ctx.from.id;
    
    // Get menu text in user's language
    const menuText = await getText(userId, 'menu');
    const userImage = await getLanguageImage(userId);
    
    // Get all button texts in user's language
    let buttons = [
        [
            Markup.button.callback(await getButton(userId, 'deposit'), "CASH_AGENT_DEPOSIT"), 
            Markup.button.callback(await getButton(userId, 'withdraw'), "CASH_AGENT_WITHDRAW")
        ],
        [
            Markup.button.callback(await getButton(userId, 'bonus'), "BONUS"), 
            Markup.button.callback(await getButton(userId, 'games'), "VOUCHER")
        ],
        [
            Markup.button.callback(await getButton(userId, 'spins'), "SPINS"), 
            Markup.button.callback(await getButton(userId, 'cashback'), "LUCKY_SPINS")
        ],
        [
            Markup.button.callback(await getButton(userId, 'predictors'), "PREDICTORS")
        ],
        [
            Markup.button.callback(await getButton(userId, 'support'), "SUPPORT_OPEN")
        ],
        [
            Markup.button.url(await getButton(userId, 'channel'), "https://t.me/Mostbet_Hacks")
        ],
        [
            Markup.button.callback(await getButton(userId, 'changeLanguage'), "CHANGE_LANGUAGE")
        ]
    ];
    
    if (userId === ADMIN_ID) {
        buttons.splice(6, 0, [Markup.button.callback(await getButton(userId, 'admin'), "ADMIN_PANEL")]);
    }
    
    try { 
        await ctx.editMessageMedia({ 
            type: "photo", 
            media: userImage, 
            caption: menuText, 
            parse_mode: "Markdown" 
        }, { 
            ...Markup.inlineKeyboard(buttons) 
        }); 
    } catch (e) { 
        await ctx.replyWithPhoto(userImage, { 
            caption: menuText, 
            parse_mode: "Markdown", 
            reply_markup: Markup.inlineKeyboard(buttons) 
        }); 
    }
});

// Language change handler
bot.action("CHANGE_LANGUAGE", async (ctx) => {
    const userId = ctx.from.id;
    const user = await getUser(userId);
    const currentLang = user?.language || 'en';
    
    // Get START image for current language
    const currentImage = IMAGES[currentLang]?.START || IMAGES.en.START;
    const selectLangText = await getText(userId, 'selectLanguage');
    
    await ctx.editMessageMedia({
        type: "photo",
        media: currentImage,
        caption: selectLangText,
        parse_mode: "Markdown"
    }, {
        reply_markup: {
            inline_keyboard: [
                [{ text: "🇺🇸 English", callback_data: "SET_LANG_en" }],
                [{ text: "🇮🇳 हिन्दी", callback_data: "SET_LANG_hi" }],
                [{ text: "🇧🇩 বাংলা", callback_data: "SET_LANG_bn" }],
                [{ text: "🇵🇰 اردو", callback_data: "SET_LANG_ur" }],
                [{ text: "🇷🇺 Русский", callback_data: "SET_LANG_ru" }],
                [{ text: "🇳🇵 नेपाली", callback_data: "SET_LANG_ne" }],
                [{ text: await getButton(userId, 'back'), callback_data: "MENU" }]
            ]
        }
    });
});

/* =====================
   ADMIN PANEL & LOGIC - ENHANCED WITH TICKET SUPPORT
===================== */
bot.action("ADMIN_PANEL", async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const users = await getAllUsers();
const reqs = await getAllRequests();
const tickets = await getAllTickets();
const pending = reqs.filter(r => r.status === 'pending').length;
const banned = users.filter(u => u.isBanned).length;
// Get users with appeals
const usersWithAppeals = users.filter(u => u.isBanned && u.appealCount > 0);

await ctx.editMessageMedia({
    type: "photo", 
    media: IMAGES.MENU,
    caption: `🛡️ *ADMIN CONTROL PANEL*\n\n👥 *Total Users:* ${users.length}\n📞 *Active Tickets:* ${tickets.length}\n🚫 *Banned Users:* ${banned}\n⏳ *Pending Requests:* ${pending}\n📝 *Appeal Requests:* ${usersWithAppeals.length}\n✅ *Approved:* ${reqs.filter(r=>r.status==='approved').length}\n❌ *Rejected:* ${reqs.filter(r=>r.status==='rejected').length}`,
    parse_mode: "Markdown"
}, {
    reply_markup: {
        inline_keyboard: [
            [{ text: "📋 View Requests", callback_data: "ADMIN_REQUESTS_0" }, { text: "👥 User List", callback_data: "ADMIN_GET_USERS_0" }],
            [{ text: "📞 View Tickets", callback_data: "ADMIN_VIEW_TICKETS" }, { text: "🔍 Search User", callback_data: "ADMIN_SEARCH_USER" }],
            [{ text: "📝 Appeal Requests", callback_data: "ADMIN_APPEAL_REQUESTS_0" }, { text: "🚫 Ban User", callback_data: "ADMIN_BAN_USER" }],
            [{ text: "✅ Unban User", callback_data: "ADMIN_UNBAN_USER" }, { text: "📢 Broadcast", callback_data: "ADMIN_BROADCAST" }],
            [{ text: "⬅️ Back", callback_data: "MENU" }]
           ]
        }
    });
});

// View Active Tickets
bot.action("ADMIN_VIEW_TICKETS", async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const tickets = await getAllTickets();
    
    if (tickets.length === 0) {
        return ctx.editMessageCaption("✅ *NO ACTIVE TICKETS*\n\nThere are no active support tickets.", { 
            parse_mode: "Markdown",
            reply_markup: { inline_keyboard: [[{ text: "⬅️ Back", callback_data: "ADMIN_PANEL" }]] } 
        });
    }
    
    let caption = `📞 *ACTIVE SUPPORT TICKETS*\n\n*Total Active Tickets: ${tickets.length}*\n\n`;
    const buttons = [];
    
    for (const ticket of tickets.slice(0, 10)) {
        const user = await getUser(ticket.userId);
        if (user) {
            const name = `${user.firstName} ${user.lastName || ''}`.trim();
            const truncatedMessage = ticket.lastMessage ? 
                (ticket.lastMessage.length > 15 ? 
                    ticket.lastMessage.substring(0, 15) + '...' : 
                    ticket.lastMessage) : 
                "No message yet";
            
            buttons.push([{ 
                text: `${user.isBanned ? "🚫 " : ""}${name} - "${truncatedMessage}"`, 
                callback_data: `ADMIN_VIEW_TICKET_${ticket.userId}` 
            }]);
        }
    }
    
    buttons.push([{ text: "⬅️ Back", callback_data: "ADMIN_PANEL" }]);
    
    await ctx.editMessageCaption(caption, { 
        parse_mode: "Markdown", 
        reply_markup: { inline_keyboard: buttons } 
    });
});

// View Specific Ticket
bot.action(/^ADMIN_VIEW_TICKET_(\d+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const userId = ctx.match[1];
    const user = await getUser(userId);
    const ticket = await getTicket(userId);
    
    if (!user || !ticket) {
        return ctx.answerCbQuery("Ticket not found", { show_alert: true });
    }
    
    const name = `${user.firstName} ${user.lastName || ''}`.trim();
    const username = user.username || "N/A";
    
    // Format time nicely
    const lastMsgTime = ticket.lastMessageTime ? 
        new Date(ticket.lastMessageTime).toLocaleString('en-IN', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true,
            day: 'numeric',
            month: 'short'
        }) : 
        "No messages yet";
    
    // Escape the message for Markdown
    const escapedMessage = escapeMarkdown(ticket.lastMessage || "No message yet");
    
    const caption = `📩 *SUPPORT TICKET*\n\n` +
                   `👤 *User:* ${name}\n` +
                   `🆔 *ID:* ${userId}\n` +
                   `👤 *Username:* ${formatUsername(username)}\n` +
                   `🗨️ *Last Message:* ${escapedMessage}\n` +
                   `⏰ *Time:* ${lastMsgTime}`;
    
    await ctx.editMessageCaption(caption, {
        parse_mode: "Markdown",
        reply_markup: {
            inline_keyboard: [
                [
                    { text: "✏️ Message Reply", callback_data: `ADMIN_REPLY_TICKET_${userId}` },
                    { text: "🚫 Ban User", callback_data: `ADMIN_BAN_VIEW_${userId}` }
                ],
                [
                    { text: "❌ Close Ticket", callback_data: `ADMIN_CLOSE_TICKET_${userId}` }
                ],
                [
                    { text: "⬅️ Back", callback_data: "ADMIN_VIEW_TICKETS" }
                ]
            ]
        }
    });
});

// View Appeal Requests List
bot.action(/^ADMIN_APPEAL_REQUESTS_(\d+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const page = Number(ctx.match[1]);
    await showAppealRequestsPage(ctx, page);
});

// View Specific Appeal Request
bot.action(/^ADMIN_VIEW_APPEAL_(\d+)_PAGE_(\d+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const userId = ctx.match[1];
    const page = Number(ctx.match[2]);
    
    const user = await getUser(userId);
    if (!user || !user.isBanned) {
        return ctx.answerCbQuery("User not found or not banned", { show_alert: true });
    }
    
    if (user.appealCount === 0) {
        return ctx.answerCbQuery("No appeal requests found for this user", { show_alert: true });
    }
    
    const caption = formatAppealDetails(user);
    
    await ctx.editMessageCaption(caption, {
        parse_mode: "Markdown",
        reply_markup: {
            inline_keyboard: [
                [
                    { text: "✅ Unban", callback_data: `ADMIN_UNBAN_EXECUTE_${userId}_PAGE_${page}_APPEAL` },
                    { text: "✏️ Write to User", callback_data: `ADMIN_REPLY_${userId}` }
                ],
                [
                    { text: "🚫 Ban Permanent (End Appeals)", callback_data: `ADMIN_BAN_PERM_${userId}_PAGE_${page}` }
                ],
                [
                    { text: "⬅️ Back", callback_data: `ADMIN_APPEAL_REQUESTS_${page}` }
                ]
            ]
        }
    });
});

// Permanent Ban with page parameter for appeal list
bot.action(/^ADMIN_BAN_PERM_(\d+)_PAGE_(\d+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const uid = ctx.match[1];
    const page = Number(ctx.match[2]);
    
    // Get user info for reason
    const user = await getUser(uid);
    const reason = user.bannedReason || "Permanent Violation";
    
    await banUser(uid, reason, "permanent");

    // Also mark appeal as sent and set appeal count to max
    await db.ref(`users/${uid}`).update({
        appealMessageSent: true,
        appealCount: 2,
        lastAppealTime: Date.now(),
        appealMessage2: user.appealMessage2 || "No second appeal submitted",
        appealTime2: user.appealTime2 || Date.now()
    });
    
    // Go back to appeal requests list
    await ctx.editMessageCaption(`✅ User ${uid} permanently banned. Appeals disabled.`, {
        parse_mode: "Markdown",
        reply_markup: {
            inline_keyboard: [[{ text: "⬅️ Back to Appeal Requests", callback_data: `ADMIN_APPEAL_REQUESTS_${page}` }]]
        }
    });
});

// Special unban for appeal list
bot.action(/^ADMIN_UNBAN_EXECUTE_(\d+)_PAGE_(\d+)_APPEAL$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const uid = ctx.match[1];
    const page = Number(ctx.match[2]);
    
    await unbanUser(uid);
    await bot.telegram.sendMessage(uid, `✅ *ACCOUNT UNBANNED*\n\nYour account has been restored. You can now use the bot again.\n\nWelcome back! /start`, { parse_mode: "Markdown" }).catch(()=>{});
    
    // Go back to appeal requests list
    await ctx.editMessageCaption(`✅ User ${uid} unbanned successfully.`, {
        parse_mode: "Markdown",
        reply_markup: {
            inline_keyboard: [[{ text: "⬅️ Back to Appeal Requests", callback_data: `ADMIN_APPEAL_REQUESTS_${page}` }]]
        }
    });
});

// --- USER LIST (PAGINATION FIX) ---
bot.action(/^ADMIN_GET_USERS_(\d+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const page = Number(ctx.match[1]);
    const users = await getAllUsers();
    
    if (users.length === 0) return ctx.editMessageCaption("👥 No users found.", { reply_markup: { inline_keyboard: [[{ text: "⬅️ Back", callback_data: "ADMIN_PANEL" }]] } });

    const start = page * USERS_PER_PAGE;
    const end = start + USERS_PER_PAGE;
    const pageUsers = users.slice(start, end);
    const totalPages = Math.ceil(users.length / USERS_PER_PAGE);

    let caption = `📋 *USER LIST*\n\n`;
    caption += `📄 *Page ${page + 1} of ${totalPages}*\n`;
    caption += `📊 *Total Users:* ${users.length}\n\n`;
    
    // Add user list with proper numbering
    pageUsers.forEach((u, index) => {
        const userNumber = start + index + 1;
        caption += `${userNumber}. ${u.isBanned ? "🚫" : "✅"} ${u.firstName} \`${u.id}\`\n`;
    });

    const buttons = pageUsers.map(u => [{ 
        text: `${u.firstName} (${u.isBanned ? "🚫" : "✅"})`, 
        callback_data: `ADMIN_VIEW_USER_${u.id}` 
    }]);
    
    const nav = [];
    if (page > 0) nav.push({ text: "⬅️ Prev", callback_data: `ADMIN_GET_USERS_${page-1}` });
    if (end < users.length) nav.push({ text: "Next ➡️", callback_data: `ADMIN_GET_USERS_${page+1}` });
    if (nav.length) buttons.push(nav);
    buttons.push([{ text: "⬅️ Back", callback_data: "ADMIN_PANEL" }]);

    await ctx.editMessageCaption(caption, { parse_mode: "Markdown", reply_markup: { inline_keyboard: buttons } });
});

bot.action(/^ADMIN_VIEW_USER_(\d+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const userId = ctx.match[1];
    const user = await getUser(userId);
    if (!user) return ctx.answerCbQuery("User not found");

    const status = user.isBanned ? "🚫 BANNED" : "✅ ACTIVE";
    const fullName = `${user.firstName} ${user.lastName || ''}`.trim();
    
    // VIEW बटन को टेलीग्राम प्रोफाइल लिंक में बदलें
    let viewButton;
    if (user.username && user.username !== "N/A") {
        const cleanUsername = user.username.startsWith('@') ? user.username.substring(1) : user.username;
        viewButton = { text: "👁️ VIEW", url: `https://t.me/${cleanUsername}` };
    } else {
        viewButton = { text: "👁️ VIEW", url: `tg://user?id=${userId}` };
    }

    const btns = [
        { text: "✏️ MSG", callback_data: `ADMIN_REPLY_${userId}` },
        user.isBanned ? 
            { text: "✅ UNBAN", callback_data: `ADMIN_UNBAN_EXECUTE_${userId}` } : 
            { text: "🚫 BAN", callback_data: `ADMIN_BAN_VIEW_${userId}` },
        viewButton
    ];

    try {
        // Get user profile photos
        const photos = await bot.telegram.getUserProfilePhotos(userId, { limit: 1 });
        
        if (photos.total_count > 0) {
            // Get the biggest photo size
            const photo = photos.photos[0];
            const biggestPhoto = photo[photo.length - 1];
            const photoFileId = biggestPhoto.file_id;
            
            // Edit message with user's profile photo
            await ctx.editMessageMedia({
                type: "photo",
                media: photoFileId,
                caption: `👤 *USER DETAILS*\n\n👤: ${fullName}\n🆔: \`${userId}\`\n👤: ${formatUsername(user.username)}\n*Status*: ${status}\n${user.isBanned ? `*Reason*: ${user.bannedReason}` : ""}`,
                parse_mode: "Markdown"
            }, {
                reply_markup: { 
                    inline_keyboard: [
                        btns,
                        [{ text: "⬅️ Back", callback_data: "ADMIN_GET_USERS_0" }]
                    ] 
                }
            });
        } else {
            // If no profile photo, use default menu image
            await ctx.editMessageMedia({
                type: "photo",
                media: IMAGES.MENU,
                caption: `👤 *USER DETAILS*\n\n👤: ${fullName}\n🆔: \`${userId}\`\n👤: ${formatUsername(user.username)}\n*Status*: ${status}\n${user.isBanned ? `*Reason*: ${user.bannedReason}` : ""}`,
                parse_mode: "Markdown"
            }, {
                reply_markup: { 
                    inline_keyboard: [
                        btns,
                        [{ text: "⬅️ Back", callback_data: "ADMIN_GET_USERS_0" }]
                    ] 
                }
            });
        }
    } catch (error) {
        console.error("Error fetching profile photo:", error);
        // Fallback to text message if photo fails
        await ctx.editMessageCaption(
            `👤 *USER DETAILS*\n\n👤: ${fullName}\n🆔: \`${userId}\`\n👤: ${formatUsername(user.username)}\n*Status*: ${status}\n${user.isBanned ? `*Reason*: ${user.bannedReason}` : ""}`,
            { 
                parse_mode: "Markdown", 
                reply_markup: { 
                    inline_keyboard: [
                        btns,
                        [{ text: "⬅️ Back", callback_data: "ADMIN_GET_USERS_0" }]
                    ] 
                } 
            }
        );
    }
});

// --- REQUESTS (PAGINATED) ---
bot.action(/^ADMIN_REQUESTS_(\d+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const page = Number(ctx.match[1]);
    
    const reqs = await getAllRequests();
    const pending = reqs.filter(r => r.status === 'pending');
    
    if (pending.length === 0) {
        return ctx.editMessageCaption("✅ *NO PENDING REQUESTS*\n\nThere are no pending requests at the moment.", { 
            parse_mode: "Markdown",
            reply_markup: { inline_keyboard: [[{ text: "⬅️ Back", callback_data: "ADMIN_PANEL" }]] } 
        });
    }

    // Pagination settings
    const REQUESTS_PER_PAGE = 5;
    const totalPages = Math.ceil(pending.length / REQUESTS_PER_PAGE);
    
    // Calculate start and end indices
    const start = page * REQUESTS_PER_PAGE;
    const end = Math.min(start + REQUESTS_PER_PAGE, pending.length);
    const pageRequests = pending.slice(start, end);

    // Create caption
    let caption = `📋 *PENDING REQUESTS*\n\n`;
    caption += `📄 *Page ${page + 1} of ${totalPages}*\n`;
    caption += `📊 *Total Pending:* ${pending.length}\n\n`;
    caption += `📥 *Click on any request to view details*`;

    // Create request buttons with correct currency symbol
const buttons = pageRequests.map(r => [{ 
    text: `💰 ${r.type} ${getCurrencySymbol(r.method)}${r.amount} - ${r.userName}`, 
    callback_data: `VIEW_${r.id}_PAGE_${page}` 
}]);

    // Create navigation buttons
    const navButtons = [];
    
    if (page > 0) {
        navButtons.push({ text: "⬅️ Prev", callback_data: `ADMIN_REQUESTS_${page - 1}` });
    }
    
    navButtons.push({ text: "⬅️ Back", callback_data: "ADMIN_PANEL" });
    
    if (end < pending.length) {
        navButtons.push({ text: "Next ➡️", callback_data: `ADMIN_REQUESTS_${page + 1}` });
    }
    
    if (navButtons.length) {
        buttons.push(navButtons);
    }

    await ctx.editMessageCaption(caption, { 
        parse_mode: "Markdown", 
        reply_markup: { inline_keyboard: buttons } 
    });
});

// Keep old ADMIN_REQUESTS for backward compatibility (shows first page)
bot.action("ADMIN_REQUESTS", async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    
    const reqs = await getAllRequests();
    const pending = reqs.filter(r => r.status === 'pending');
    
    if (pending.length === 0) {
        return ctx.editMessageCaption("✅ *NO PENDING REQUESTS*\n\nThere are no pending requests at the moment.", { 
            parse_mode: "Markdown",
            reply_markup: { inline_keyboard: [[{ text: "⬅️ Back", callback_data: "ADMIN_PANEL" }]] } 
        });
    }

    // Show first page (page 0)
    const page = 0;
    const REQUESTS_PER_PAGE = 5;
    const totalPages = Math.ceil(pending.length / REQUESTS_PER_PAGE);
    
    const start = page * REQUESTS_PER_PAGE;
    const end = Math.min(start + REQUESTS_PER_PAGE, pending.length);
    const pageRequests = pending.slice(start, end);

    let caption = `📋 *PENDING REQUESTS*\n\n`;
    caption += `📄 *Page ${page + 1} of ${totalPages}*\n`;
    caption += `📊 *Total Pending:* ${pending.length}\n\n`;
    caption += `📥 *Click on any request to view details*`;

    const buttons = pageRequests.map(r => [{ 
    text: `💰 ${r.type} ${getCurrencySymbol(r.method)}${r.amount} - ${r.userName}`, 
    callback_data: `VIEW_${r.id}_PAGE_${page}` 
}]);

    const navButtons = [];
    navButtons.push({ text: "⬅️ Back", callback_data: "ADMIN_PANEL" });
    
    if (end < pending.length) {
        navButtons.push({ text: "Next ➡️", callback_data: `ADMIN_REQUESTS_${page + 1}` });
    }
    
    if (navButtons.length) {
        buttons.push(navButtons);
    }

    await ctx.editMessageMedia({
    type: "photo",
    media: IMAGES.MENU,
    caption: caption,
    parse_mode: "Markdown"
}, {
    reply_markup: { inline_keyboard: buttons }
});
});

bot.action(/^VIEW_(.+)_PAGE_(\d+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const reqId = ctx.match[1];
    const page = Number(ctx.match[2]);
    
    const r = await getRequest(reqId);
    if(!r) return ctx.answerCbQuery("Expired");
    
    // Get user details for username
    const user = await getUser(r.userId);
    const username = user ? formatUsername(user.username) : "N/A";
    
    // Format method
    const method = formatMethod(r.method);
    
    // Format timestamp
    const time = new Date(r.timestamp);
    const formattedTime = time.toLocaleString('en-IN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    });
    
    let caption = `📄 *REQUEST DETAILS*\n\n`;
    caption += `💸 *Method:* ${method}\n`;
    caption += `📋 *Type:* ${r.type}\n`;

    // Get correct currency symbol based on method
    const symbol = getCurrencySymbol(r.method);

    if (r.type === 'DEPOSIT') {
        // Deposit Request Format
        caption += `💰 *Amount:* ${symbol}${r.amount}\n\n`;
        caption += `👤 *User:* ${r.userName}\n`;
        caption += `🆔 *ID:* \`${r.userId}\`\n`;
        caption += `👤 *Username:* ${username}\n`;
        caption += `🆔 *Request ID:* \`${r.id}\`\n`;
        caption += `🎮 *Player ID:* \`${r.userDetails}\`\n`;
        caption += `🔢 *UTR/Transaction ID:* \`${r.utr}\`\n\n`;
        caption += `⌚ *Time:* ${formattedTime}`;
        
        // Agar photo hai to photo dikhao, nahi to text message show karo
        if (r.photoId) {
            await ctx.editMessageMedia({
                type: "photo",
                media: r.photoId,
                caption: caption,
                parse_mode: "Markdown"
            }, {
                reply_markup: {
                    inline_keyboard: [
                        [{ text: "✅ Approve", callback_data: `APPROVE_${r.id}_PAGE_${page}` }, { text: "❌ Reject", callback_data: `REJECT_${r.id}_PAGE_${page}` }],
                        [{ text: "🚫 Ban User", callback_data: `ADMIN_BAN_VIEW_${r.userId}` }, { text: "✏️ Message", callback_data: `ADMIN_REPLY_${r.userId}` }],
                        [{ text: "⬅️ Back to Requests", callback_data: `ADMIN_REQUESTS_${page}` }]
                    ]
                }
            });
        } else {
            // Agar photo nahi hai to sade text message show karo
            await ctx.editMessageText(
                caption,
                {
                    parse_mode: "Markdown",
                    reply_markup: {
                        inline_keyboard: [
                            [{ text: "✅ Approve", callback_data: `APPROVE_${r.id}_PAGE_${page}` }, { text: "❌ Reject", callback_data: `REJECT_${r.id}_PAGE_${page}` }],
                            [{ text: "🚫 Ban User", callback_data: `ADMIN_BAN_VIEW_${r.userId}` }, { text: "✏️ Message", callback_data: `ADMIN_REPLY_${r.userId}` }],
                            [{ text: "⬅️ Back to Requests", callback_data: `ADMIN_REQUESTS_${page}` }]
                        ]
                    }
                }
            );
        }
    } else if (r.type === 'WITHDRAW') {
        // Withdrawal Request Format - photo nahi hota withdrawal mein
        caption += `💰 *Amount:* ${symbol}${r.amount}\n\n`;
        caption += `👤 *User:* ${r.userName}\n`;
        caption += `🆔 *ID:* \`${r.userId}\`\n`;
        caption += `👤 *Username:* ${username}\n`;
        caption += `🆔 *Request ID:* \`${r.id}\`\n`;
        
        // Show appropriate details based on method
        if (r.method === 'upi') {
            caption += `🆔 *UPI ID:* \`${r.userDetails}\`\n\n`;
        } else if (r.method === 'crypto') {
            caption += `👛 *(TRC20) Wallet:* \`${r.userDetails}\`\n\n`;
        }
        
        caption += `⌚ *Time:* ${formattedTime}`;
        
        // Withdrawal ke liye text message hi show karo
        await ctx.editMessageText(
            caption,
            {
                parse_mode: "Markdown",
                reply_markup: {
                    inline_keyboard: [
                        [{ text: "✅ Approve", callback_data: `APPROVE_${r.id}_PAGE_${page}` }, { text: "❌ Reject", callback_data: `REJECT_${r.id}_PAGE_${page}` }],
                        [{ text: "🚫 Ban User", callback_data: `ADMIN_BAN_VIEW_${r.userId}` }, { text: "✏️ Message", callback_data: `ADMIN_REPLY_${r.userId}` }],
                        [{ text: "⬅️ Back to Requests", callback_data: `ADMIN_REQUESTS_${page}` }]
                    ]
                }
            }
        );
    }
});

// --- APPROVE and REJECT with page parameter ---
bot.action(/^APPROVE_(.+)_PAGE_(\d+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const id = ctx.match[1];
    const page = Number(ctx.match[2]);
    
    const r = await getRequest(id);
    await updateRequest(id, 'approved');
    
    // Get currency symbol
    const symbol = getCurrencySymbol(r.method);
    
    // Send professional notification to user
let userMessage = "";
if (r.type === 'DEPOSIT') {
    userMessage = `✅ *${r.type} APPROVED*\n\n` +
                  `💰 *Amount:* ${symbol}${r.amount}\n` +
                  `🎮 *Players ID:* \`${r.userDetails}\`\n\n` +
                  `📋 *Status:* ✅ Approved\n` +
                  `⏰ *Processed:* Instant\n\n` +
                  `_Your funds have been credited successfully._\n\n` +
                  `Thank you for choosing us! 🎉`;
} else if (r.type === 'WITHDRAW') {
    // For Withdrawal requests
    let detailLine = "";
    if (r.method === 'upi') {
        detailLine = `🆔 *UPI ID:* \`${r.userDetails}\`\n`;
    } else if (r.method === 'crypto') {
        detailLine = `👛 *(TRC20) Wallet:* \`${r.userDetails}\`\n`;
    }
    
    userMessage = `✅ *WITHDRAW APPROVED*\n\n` +
                  `💰 *Amount:* ${symbol}${r.amount}\n` +
                  detailLine +
                  `\n📋 *Status:* ✅ Approved\n` +
                  `🆔 *Reference ID:* \`${r.id}\`\n` +
                  `⏰ *Processed:* Instant\n\n` +
                  `_Your funds have been credited successfully._\n\n` +
                  `Thank you for choosing us! 🎉`;
}
    
    await bot.telegram.sendMessage(r.userId, userMessage, {parse_mode:"Markdown"}).catch(()=>{});
    
    // FIX: Check if message is text or photo and update accordingly
    const message = ctx.callbackQuery.message;
    if (message.photo) {
        // Photo message (Deposit Request)
        await ctx.editMessageCaption(`✅ Request ${id} APPROVED.`, {
            reply_markup: {
                inline_keyboard: [
                    [{ text: "⬅️ Back to Requests", callback_data: `ADMIN_REQUESTS_${page}` }]
                ]
            }
        });
    } else {
        // Text message (Withdrawal Request)
        await ctx.editMessageText(`✅ Request ${id} APPROVED.`, {
            reply_markup: {
                inline_keyboard: [
                    [{ text: "⬅️ Back to Requests", callback_data: `ADMIN_REQUESTS_${page}` }]
                ]
            }
        });
    }
});

bot.action(/^REJECT_(.+)_PAGE_(\d+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const id = ctx.match[1];
    const page = Number(ctx.match[2]);
    
    const r = await getRequest(id);
    await updateRequest(id, 'rejected');
    
    // Get currency symbol
    const symbol = getCurrencySymbol(r.method);
    
    // Send professional notification to user
let userMessage = "";
if (r.type === 'DEPOSIT') {
    userMessage = `❌ *${r.type} REJECTED*\n\n` +
                  `💰 *Amount:* ${symbol}${r.amount}\n` +
                  `🎮 *Players ID:* \`${r.userDetails}\`\n\n` +
                  `📋 *Status:* ❌ Rejected\n` +
                  `📝 *Reason:* Invalid UTR or Payment not received.\n\n` +
                  `⚠️ *Note:* Please ensure your *UTR/Transaction ID* is correct.\n\n` +
                  `_If you believe this is an error, contact support._`;
} else if (r.type === 'WITHDRAW') {
    // For Withdrawal requests
    let detailLine = "";
    if (r.method === 'upi') {
        detailLine = `🆔 *UPI ID:* \`${r.userDetails}\`\n`;
    } else if (r.method === 'crypto') {
        detailLine = `👛 *(TRC20) Wallet:* \`${r.userDetails}\`\n`;
    }
    
    userMessage = `❌ *WITHDRAWAL REJECTED*\n\n` +
                  `💰 *Amount:* ${symbol}${r.amount}\n` +
                  detailLine +
                  `\n📋 *Status:* Rejected\n` +
                  `🆔 *Reference ID:* \`${r.id}\`\n` +
                  `📝 *Reason:* To enable withdrawals via a cash agent, at least one minimum deposit must be made to your Game ID through a cash agent first.\n\n` +
                  `⚠️ *Important Note:*\n` +
                  `Please complete one minimum deposit through a cash agent in your player account. After this, you will be able to continue withdrawals through the cash agent without any issues.\n\n` +
                  `_If you believe this decision is incorrect, please contact customer support for assistance._`;
}
    
    await bot.telegram.sendMessage(r.userId, userMessage, {parse_mode:"Markdown"}).catch(()=>{});
    
    // FIX: Check if message is text or photo and update accordingly
    const message = ctx.callbackQuery.message;
    if (message.photo) {
        // Photo message (Deposit Request)
        await ctx.editMessageCaption(`❌ Request ${id} REJECTED.`, {
            reply_markup: {
                inline_keyboard: [
                    [{ text: "⬅️ Back to Requests", callback_data: `ADMIN_REQUESTS_${page}` }]
                ]
            }
        });
    } else {
        // Text message (Withdrawal Request)
        await ctx.editMessageText(`❌ Request ${id} REJECTED.`, {
            reply_markup: {
                inline_keyboard: [
                    [{ text: "⬅️ Back to Requests", callback_data: `ADMIN_REQUESTS_${page}` }]
                ]
            }
        });
    }
});

// Keep old APPROVE_ and REJECT_ for backward compatibility
bot.action(/^APPROVE_(.+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const id = ctx.match[1];
    const r = await getRequest(id);
    await updateRequest(id, 'approved');
    
    // Get currency symbol
    const symbol = getCurrencySymbol(r.method);
    
    // Send professional notification to user
let userMessage = "";
if (r.type === 'DEPOSIT') {
    userMessage = `✅ *${r.type} APPROVED*\n\n` +
                  `💰 *Amount:* ${symbol}${r.amount}\n` +
                  `🎮 *Players ID:* \`${r.userDetails}\`\n\n` +
                  `📋 *Status:* ✅ Approved\n` +
                  `⏰ *Processed:* Instant\n\n` +
                  `_Your funds have been credited successfully._\n\n` +
                  `Thank you for choosing us! 🎉`;
} else if (r.type === 'WITHDRAW') {
    // For Withdrawal requests
    let detailLine = "";
    if (r.method === 'upi') {
        detailLine = `🆔 *UPI ID:* \`${r.userDetails}\`\n`;
    } else if (r.method === 'crypto') {
        detailLine = `👛 *(TRC20) Wallet:* \`${r.userDetails}\`\n`;
    }
    
    userMessage = `✅ *WITHDRAW APPROVED*\n\n` +
                  `💰 *Amount:* ${symbol}${r.amount}\n` +
                  detailLine +
                  `\n📋 *Status:* ✅ Approved\n` +
                  `🆔 *Reference ID:* \`${r.id}\`\n` +
                  `⏰ *Processed:* Instant\n\n` +
                  `_Your funds have been credited successfully._\n\n` +
                  `Thank you for choosing us! 🎉`;
}
    
    await bot.telegram.sendMessage(r.userId, userMessage, {parse_mode:"Markdown"}).catch(()=>{});
    // FIX: Check if message is text or photo and update accordingly
const message = ctx.callbackQuery.message;
if (message.photo) {
    await ctx.editMessageCaption(`✅ Request ${id} APPROVED.`);
} else {
    await ctx.editMessageText(`✅ Request ${id} APPROVED.`);
}
});

bot.action(/^REJECT_(.+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const id = ctx.match[1];
    const r = await getRequest(id);
    await updateRequest(id, 'rejected');
    
    // Get currency symbol
    const symbol = getCurrencySymbol(r.method);
    
    // Send professional notification to user
let userMessage = "";
if (r.type === 'DEPOSIT') {
    userMessage = `❌ *${r.type} REJECTED*\n\n` +
                  `💰 *Amount:* ${symbol}${r.amount}\n` +
                  `🎮 *Players ID:* \`${r.userDetails}\`\n\n` +
                  `📋 *Status:* ❌ Rejected\n` +
                  `📝 *Reason:* Invalid UTR or Payment not received.\n\n` +
                  `⚠️ *Note:* Please ensure your *UTR/Transaction ID* is correct.\n\n` +
                  `_If you believe this is an error, contact support._`;
} else if (r.type === 'WITHDRAW') {
    // For Withdrawal requests
    let detailLine = "";
    if (r.method === 'upi') {
        detailLine = `🆔 *UPI ID:* \`${r.userDetails}\`\n`;
    } else if (r.method === 'crypto') {
        detailLine = `👛 *(TRC20) Wallet:* \`${r.userDetails}\`\n`;
    }
    
    userMessage = `❌ *WITHDRAWAL REJECTED*\n\n` +
                  `💰 *Amount:* ${symbol}${r.amount}\n` +
                  detailLine +
                  `\n📋 *Status:* Rejected\n` +
                  `🆔 *Reference ID:* \`${r.id}\`\n` +
                  `📝 *Reason:* To enable withdrawals via a cash agent, at least one minimum deposit must be made to your Game ID through a cash agent first.\n\n` +
                  `⚠️ *Important Note:*\n` +
                  `Please complete one minimum deposit through a cash agent in your player account. After this, you will be able to continue withdrawals through the cash agent without any issues.\n\n` +
                  `_If you believe this decision is incorrect, please contact customer support for assistance._`;
}
    
    await bot.telegram.sendMessage(r.userId, userMessage, {parse_mode:"Markdown"}).catch(()=>{});
    // FIX: Check if message is text or photo and update accordingly
const message = ctx.callbackQuery.message;
if (message.photo) {
    await ctx.editMessageCaption(`❌ Request ${id} REJECTED.`);
} else {
    await ctx.editMessageText(`❌ Request ${id} REJECTED.`);
}
});

// --- ADMIN ACTIONS (BAN/MSG) - ENHANCED ---
bot.action(/^ADMIN_BAN_VIEW_(\d+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const uid = ctx.match[1];
    await setAdminState({ action: 'ban_reason', target: uid });
    await ctx.reply(`🚫 Enter reason to BAN User \`${uid}\`:`, { 
        parse_mode: "Markdown", 
        reply_markup: { force_reply: true } 
    });
});

bot.action("ADMIN_BAN_USER", async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    await setAdminState({ action: 'ban_manual' });
    await ctx.editMessageCaption("🔨 *BAN USER*\n\nSend: `UserID Reason`", { 
        parse_mode: "Markdown", 
        reply_markup: { inline_keyboard: [[{ text: "❌ Cancel", callback_data: "ADMIN_PANEL" }]] } 
    });
});

bot.action(/^ADMIN_BAN_PERM_(\d+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const uid = ctx.match[1];
    
    // Get user info for reason
    const user = await getUser(uid);
    const reason = user.bannedReason || "Permanent Violation";
    
    await banUser(uid, reason, "permanent");

   // Also mark appeal as sent and set appeal count to max
await db.ref(`users/${uid}`).update({
    appealMessageSent: true,
    appealCount: 2,
    lastAppealTime: Date.now()
});
    
    // Update the message to show ban is permanent
    if (ctx.callbackQuery.message) {
        await ctx.editMessageReplyMarkup({
            inline_keyboard: [
                [{ text: "✅ Unban", callback_data: `ADMIN_UNBAN_EXECUTE_${uid}` }],
                [{ text: "✏️ Reply to User", callback_data: `ADMIN_REPLY_${uid}` }],
                [{ text: "🚫 PERMANENTLY BANNED", callback_data: "no_action" }]
            ]
        });
    }
    
    await ctx.answerCbQuery(`User ${uid} permanently banned. Appeals disabled.`);
});

// Appeal info handler
bot.action("APPEAL_INFO", async (ctx) => {
    const userId = ctx.from.id;
    const user = await getUser(userId);
    
    if (!user || !user.isBanned) {
        await ctx.answerCbQuery("You are not banned", { show_alert: true });
        return;
    }
    
    const usedAppeals = user.appealCount || 0;
    const remaining = 2 - usedAppeals;
    
    await ctx.answerCbQuery(`Appeals used: ${usedAppeals}/2, Remaining: ${remaining}`, { show_alert: true });
});

bot.action(/^ADMIN_UNBAN_EXECUTE_(\d+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const uid = ctx.match[1];
    await unbanUser(uid);
    await bot.telegram.sendMessage(uid, `✅ *ACCOUNT UNBANNED*\n\nYour account has been restored. You can now use the bot again.\n\nWelcome back! /start`, { parse_mode: "Markdown" }).catch(()=>{});
    
    // Go back to admin panel since we don't have page info
    await ctx.editMessageCaption(`✅ User ${uid} unbanned successfully.`, {
        parse_mode: "Markdown",
        reply_markup: {
            inline_keyboard: [[{ text: "⬅️ Back to Admin Panel", callback_data: "ADMIN_PANEL" }]]
        }
    });
});

// ENHANCED: Ticket Reply Action
bot.action(/^ADMIN_REPLY_TICKET_(\d+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const uid = ctx.match[1];
    await setAdminState({ 
        action: 'message_user_ticket', 
        target: uid 
    });
    await ctx.reply(`✍️ TYPE YOUR REPLY FOR USER ID: ${uid}`, { 
        parse_mode: "Markdown", 
        reply_markup: { force_reply: true } 
    });
});

// ENHANCED: General Message Reply
bot.action(/^ADMIN_REPLY_(\d+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;
    const uid = ctx.match[1];
    await setAdminState({ 
        action: 'message_user', 
        target: uid 
    });
    await ctx.reply(`✍️ TYPE YOUR REPLY FOR USER ID: ${uid}`, { 
        parse_mode: "Markdown", 
        reply_markup: { force_reply: true } 
    });
});

// ENHANCED: Close Ticket Action
bot.action(/^ADMIN_CLOSE_TICKET_(\d+)$/, async (ctx) => {
    if (ctx.from.id !== ADMIN_ID) return;

    const uid = ctx.match[1];

    // Delete Ticket from DB
    await closeTicket(uid);

    // 1. Notify User (Professional Message)
    await bot.telegram.sendMessage(
        uid,
        "🚫 *Your Ticket Close By Support Team*\n\nIf you have more queries, you can open a new ticket from the menu.",
        { parse_mode: "Markdown" }
    ).catch(() => {});

    // 2. Notify Admin (Confirmation)
    await ctx.answerCbQuery("✅ Ticket Closed");
    
    // Send Success Message
    await ctx.reply(
        `✅ *TICKET CLOSED SUCCESSFULLY*\n\nUser ID: ${uid}`,
        { parse_mode: "Markdown" }
    );
});

bot.action("ADMIN_BROADCAST", async (ctx) => {
    if(ctx.from.id !== ADMIN_ID) return;
    await setAdminState({ action: 'broadcast' });
    await ctx.editMessageCaption("📢 *BROADCAST*\n\nSend message to broadcast to ALL users.", {parse_mode:"Markdown", reply_markup:{inline_keyboard:[[{text:"❌ Cancel", callback_data:"ADMIN_PANEL"}]]}});
});

bot.action("ADMIN_SEARCH_USER", async (ctx) => {
    if(ctx.from.id !== ADMIN_ID) return;
    await setAdminState({ action: 'search' });
    await ctx.editMessageCaption("🔍 *SEARCH USER*\n\n*Send:*\n• User ID\n• OR Username", 
        {
            parse_mode: "Markdown",
            reply_markup: { 
                inline_keyboard: [
                    [{text:"❌ Cancel", callback_data:"ADMIN_PANEL"}]
                ] 
            }
        }
    );
});

bot.action("ADMIN_UNBAN_USER", async (ctx) => {
    if(ctx.from.id !== ADMIN_ID) return;
    
    // Get all users and filter banned ones
    const users = await getAllUsers();
    const bannedUsers = users.filter(u => u.isBanned);
    
    if (bannedUsers.length === 0) {
        return ctx.editMessageCaption("✅ *NO BAN USERS*\n\nThere are no active ban users.", { 
            parse_mode: "Markdown",
            reply_markup: { inline_keyboard: [[{ text: "⬅️ Back", callback_data: "ADMIN_PANEL" }]] } 
        });
    }
    
    // Show first page of banned users
    await showBannedUsersPage(ctx, 0, bannedUsers);
});

// Function to show paginated banned users
async function showBannedUsersPage(ctx, page, bannedUsers) {
    const BANNED_PER_PAGE = 5;
    const totalPages = Math.ceil(bannedUsers.length / BANNED_PER_PAGE);
    
    const start = page * BANNED_PER_PAGE;
    const end = Math.min(start + BANNED_PER_PAGE, bannedUsers.length);
    const pageUsers = bannedUsers.slice(start, end);
    
    let caption = `📋 *BAN USERS LIST*\n\n`;
    caption += `📄 *Page ${page + 1} of ${totalPages}*\n`;
    caption += `📊 *Total BAN: ${bannedUsers.length}*\n\n`;
    caption += `📥 *Click on any Unban to view details*.`;
    
    const buttons = pageUsers.map(user => [{ 
        text: `✅ Unban - ${user.firstName}${user.lastName ? ' ' + user.lastName : ''}`, 
        callback_data: `ADMIN_UNBAN_VIEW_${user.id}_PAGE_${page}` 
    }]);
    
    const navButtons = [];
    
    if (page > 0) {
        navButtons.push({ text: "⬅️ Prev", callback_data: `ADMIN_UNBAN_PAGE_${page - 1}` });
    }
    
    navButtons.push({ text: "⬅️ Back", callback_data: "ADMIN_PANEL" });
    
    if (end < bannedUsers.length) {
        navButtons.push({ text: "Next ➡️", callback_data: `ADMIN_UNBAN_PAGE_${page + 1}` });
    }
    
    if (navButtons.length) {
        buttons.push(navButtons);
    }
    
    await ctx.editMessageCaption(caption, { 
        parse_mode: "Markdown", 
        reply_markup: { inline_keyboard: buttons } 
    });
}

// Pagination handler for banned users
bot.action(/^ADMIN_UNBAN_PAGE_(\d+)$/, async (ctx) => {
    if(ctx.from.id !== ADMIN_ID) return;
    const page = Number(ctx.match[1]);
    
    const users = await getAllUsers();
    const bannedUsers = users.filter(u => u.isBanned);
    
    await showBannedUsersPage(ctx, page, bannedUsers);
});

// View banned user details
bot.action(/^ADMIN_UNBAN_VIEW_(\d+)_PAGE_(\d+)$/, async (ctx) => {
    if(ctx.from.id !== ADMIN_ID) return;
    const userId = ctx.match[1];
    const page = Number(ctx.match[2]);
    
    const user = await getUser(userId);
    if(!user || !user.isBanned) {
        return ctx.answerCbQuery("User not found or not banned", { show_alert: true });
    }
    
    const fullName = `${user.firstName} ${user.lastName || ''}`.trim();
    const username = formatUsername(user.username);
    
    // Format ban time
    let banTime = "N/A";
    if(user.bannedAt) {
        const date = new Date(user.bannedAt);
        banTime = date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'numeric',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    }
    
    const caption = `👤 *USER DETAILS*\n\n` +
                   `👤: ${fullName}\n` +
                   `🆔: \`${userId}\`\n` +
                   `👤: ${username}\n` +
                   `⌚ *Time*: ${banTime}\n` +
                   `📊 *Status*: ${user.isBanned ? "🚫 Ban" : "✅ Active"}\n` +
                   `${user.bannedReason ? `📕 *Reason*: ${user.bannedReason}` : ""}`;
    
    await ctx.editMessageCaption(caption, {
        parse_mode: "Markdown",
        reply_markup: {
            inline_keyboard: [
                [{ text: "✅ Unban User", callback_data: `ADMIN_UNBAN_EXECUTE_${userId}_PAGE_${page}` }],
                [{ text: "⬅️ Back", callback_data: `ADMIN_UNBAN_PAGE_${page}` }]
            ]
        }
    });
});

// Enhanced unban execute with page parameter
bot.action(/^ADMIN_UNBAN_EXECUTE_(\d+)_PAGE_(\d+)$/, async (ctx) => {
    if(ctx.from.id !== ADMIN_ID) return;
    const uid = ctx.match[1];
    const page = Number(ctx.match[2]);
    
    // Unban the user
    await unbanUser(uid);
    
    // Send notification to user
    await bot.telegram.sendMessage(uid, `✅ *ACCOUNT UNBANNED*\n\nYour account has been restored. You can now use the bot again.\n\nWelcome back! /start`, { parse_mode: "Markdown" }).catch(()=>{});
    
    // Get updated list
    const users = await getAllUsers();
    const bannedUsers = users.filter(u => u.isBanned);
    
    // If no more banned users, go back to admin panel
    if(bannedUsers.length === 0) {
        await ctx.editMessageCaption(`✅ *User* ${uid} *unbanned successfully*.\n\n*There are no more banned users*.`, {
            parse_mode: "Markdown",
            reply_markup: {
                inline_keyboard: [[{ text: "⬅️ Back to Admin Panel", callback_data: "ADMIN_PANEL" }]]
            }
        });
        return;
    }
    
    // Adjust page if current page is empty
    const BANNED_PER_PAGE = 5;
    const totalPages = Math.ceil(bannedUsers.length / BANNED_PER_PAGE);
    const adjustedPage = page >= totalPages ? totalPages - 1 : page;
    
    // Show updated list
    await showBannedUsersPage(ctx, adjustedPage, bannedUsers);
    
    // Also send confirmation message
    await ctx.answerCbQuery(`✅ User unbanned successfully`);
});

// No action handler for disabled buttons
bot.action("no_action", async (ctx) => {
    await ctx.answerCbQuery("This action is not available", { show_alert: true });
});

/* =====================
   USER FLOWS (DEPOSIT/WITHDRAW)
===================== */
bot.action("CASH_AGENT_DEPOSIT", async (ctx) => {
    const userId = ctx.from.id;
    const depositText = await getText(userId, 'cashAgentDeposit');
    const userImage = await getLanguageImage(userId);
    
    // ERROR FIX: Added Promise.all and async inside map
    const depositMethods = await Promise.all(CASH_AGENT_DETAILS.depositMethods.map(async (m) => {
        const translatedName = m.id === 'razorpay' 
            ? await getButton(userId, 'razorpayMethod')
            : await getButton(userId, 'cryptoMethod');
        return { ...m, translatedName };
    }));
    
    await ctx.editMessageMedia({
        type: "photo", 
        media: userImage, 
        caption: depositText, 
        parse_mode: "Markdown"
    }, {
        reply_markup: {
            inline_keyboard: [
                ...depositMethods.map(m => [{ text: m.translatedName, callback_data: `CA_DEP_${m.id}` }]),
                [{ text: await getButton(userId, 'back'), callback_data: "MENU" }]
            ]
        }
    });
});

bot.action(/^CA_DEP_(.+)$/, async (ctx) => {
    const userId = ctx.from.id;
    const methodId = ctx.match[1];
    const m = CASH_AGENT_DETAILS.depositMethods.find(x => x.id === methodId);
    
    // IMPORTANT: Clear any existing ticket
    await closeTicket(userId);
    
    await setSession(userId, { 
        action: 'deposit', 
        method: m.id, 
        min: m.minAmount, 
        cur: m.currency, 
        step: 'amount' 
    });
    
    const enterAmountText = await getText(userId, 'enterAmount', [m.name, m.minAmount, m.currency]);
    const userImage = await getLanguageImage(userId);
    
    await ctx.editMessageMedia({
        type: "photo",
        media: userImage,
        caption: enterAmountText,
        parse_mode: "Markdown"
    }, {
        reply_markup: {
            inline_keyboard: [[{ text: await getButton(userId, 'back'), callback_data: "CASH_AGENT_DEPOSIT" }]]
        }
    });
});

bot.action("CASH_AGENT_WITHDRAW", async (ctx) => {
    await ctx.editMessageMedia({
        type:"photo", 
        media:IMAGES.CASH_WITH, 
        caption:`💸 *CASH AGENT WITHDRAWAL*\n\n${CASH_AGENT_DETAILS.cashAgentBenefits}\n\n👇 Select method:`, 
        parse_mode:"Markdown"
    }, {
        reply_markup:{inline_keyboard:[
            ...CASH_AGENT_DETAILS.withdrawalMethods.map(m=>[{text:m.name, callback_data:`CA_WIT_${m.id}`}]),
            [{text:"⬅️ BACK", callback_data:"MENU"}]
        ]}
    });
});

bot.action(/^CA_WIT_(.+)$/, async (ctx) => {
    const userId = ctx.from.id;
    const text = ctx.match[1] === 'upi' ? 
        "🇮🇳 *PROVIDE UPI ID*\n\n_Please reply with your UPI ID to receive funds securely._\n*Example:* `username@oksbi`" : 
        "₮ *PROVIDE TRC20 ADDRESS*\n\n_Reply with your USDT TRC20 Wallet Address._\n\n*Example:* `TNUKgaa47VZPk6Zp9iQ7EwD4EhAg8YgHUe`";
    
    // IMPORTANT: Clear any existing ticket
    await closeTicket(userId);
    
    await setSession(userId, { 
        action: 'withdraw', 
        method: ctx.match[1], 
        step: 'details' 
    });
    
    await ctx.editMessageCaption(
        text, 
        {
            parse_mode:"Markdown",
            reply_markup:{inline_keyboard:[[{text:"⬅️ BACK", callback_data:"CASH_AGENT_WITHDRAW"}]]}
        }
    );
});

/* =====================
   MESSAGE HANDLER (THE BRAIN) - FIXED VERSION
===================== */
bot.on("message", async (ctx) => {
    const userId = ctx.from.id;
    const text = ctx.message.text ? ctx.message.text.trim() : '';
    const messageType = ctx.message.photo ? 'photo' : 
                       ctx.message.video ? 'video' : 
                       ctx.message.document ? 'document' : 
                       'text';

    // 1. ADMIN ACTIONS
    if (userId === ADMIN_ID) {
        const state = await getAdminState();
        if (state) {
            if (state.action === 'ban_manual' && text) {
                const [target, ...r] = text.split(" ");
                const reason = r.join(" ") || "No reason";
                await banUser(target, reason);
                await clearAdminState();
                return ctx.reply(`✅ User ${target} Banned.`);
            }
            
            if (state.action === 'ban_reason' && text) {
                await banUser(state.target, text);
                await clearAdminState();
                return ctx.reply(`✅ User ${state.target} Banned for: ${text}`);
            }
            
            if (state.action === 'message_user' && text) {
                try {
                    await bot.telegram.sendMessage(state.target, `🔔 *SUPPORT MESSAGE*\n\n${text}`, { parse_mode: "Markdown" });
                    await ctx.reply("✅ Message sent to user.");
                } catch(e) { 
                    await ctx.reply("❌ Failed to send (User blocked bot?)"); 
                }
                await clearAdminState();
                return;
            }
            
            if (state.action === 'message_user_ticket' && text) {
                try {
                    await bot.telegram.sendMessage(state.target, `🔔 *SUPPORT MESSAGE*\n\n${text}`, { parse_mode: "Markdown" });
                    await ctx.reply("✅ Message sent to user.");
                } catch(e) { 
                    await ctx.reply("❌ Failed to send (User blocked bot?)"); 
                }
                await clearAdminState();
                return;
            }
            
            if (state.action === 'broadcast' && text) {
                const users = await getAllUsers();
                let sent = 0;
                for (let u of users) {
                    if (!u.isBanned) { 
                        try { 
                            await bot.telegram.sendMessage(u.id, `📢 *OFFICIAL UPDATE*\n\n${text}`, { parse_mode: "Markdown" }); 
                            sent++; 
                        } catch(e){}
                    }
                }
                await clearAdminState();
                return ctx.reply(`✅ Broadcast sent to ${sent} users.`);
            }
            
            if (state.action === 'search' && text) {
                let user = await getUser(text);
                if(!user) {
                    const all = await getAllUsers();
                    // Search without @ symbol
                    const searchText = text.toLowerCase().startsWith('@') ? text.toLowerCase().substring(1) : text.toLowerCase();
                    user = all.find(u => {
                        const storedUsername = u.username?.toLowerCase();
                        if (!storedUsername || storedUsername === "n/a") return false;
                        return storedUsername === searchText;
                    });
                }
                await clearAdminState();
                if(!user) return ctx.reply("❌ User not found.");

                // Get user's full name
                const fullName = `${user.firstName} ${user.lastName || ''}`.trim();
                
                // Create buttons
                const msgButton = { text: "✏️ MSG", callback_data: `ADMIN_REPLY_${user.id}` };
                
                const banButton = user.isBanned ? 
                    { text: "✅ UNBAN", callback_data: `ADMIN_UNBAN_EXECUTE_${user.id}` } : 
                    { text: "🚫 BAN", callback_data: `ADMIN_BAN_VIEW_${user.id}` };
                
                // यूजर प्रोफाइल चैट खोलने के लिए URL बटन
                let viewButton;
                if (user.username && user.username !== "N/A") {
                    // @ सिम्बल हटाएं अगर है तो
                const cleanUsername = user.username.startsWith('@') ? user.username.substring(1) : user.username;
                    viewButton = { text: "👁️ VIEW", url: `https://t.me/${cleanUsername}` };
                } else {
                    // अगर यूजरनेम नहीं है तो TG डीप लिंक का उपयोग करें
                    viewButton = { text: "👁️ VIEW", url: `tg://user?id=${user.id}` };
                }
                
                const btns = [msgButton, banButton, viewButton];
                
                return ctx.reply(
                    `🔍 *USER FOUND*\n\n👤: ${fullName}\n🆔: \`${user.id}\`\n👤: ${formatUsername(user.username)}`,
                    {
                        parse_mode: "Markdown",
                        reply_markup: { inline_keyboard: [btns] }
                    }
                );
            }
        }
    }

    // 2. CHECK FOR DEPOSIT/WITHDRAW SESSION FIRST
    const session = await getSession(userId);
    if (session) {
                // --- DEPOSIT FLOW ---
        if (session.action === 'deposit') {
            if (session.step === 'amount') {
                const amt = parseFloat(text);
                const sym = session.cur === 'INR' ? '₹' : '$';
                
                if (isNaN(amt)) {
                    return ctx.reply(await getText(userId, 'invalidInput'), { 
                        parse_mode: "Markdown" 
                    });
                }

                if (amt < session.min) {
                    return ctx.reply(await getText(userId, 'minAmount', [sym, session.min]), { 
                        parse_mode: "Markdown" 
                    });
                }
                
                session.amount = amt;
                session.step = 'player_id';
                await setSession(userId, session);
                
                // Get enter player ID text
                const playerIdText = await getText(userId, 'enterPlayerId', [session.amount, session.cur]);
                
                return ctx.replyWithVideo(PLAYER_ID_VIDEO, {
                    caption: playerIdText,
                    parse_mode: "Markdown"
                });
            }
            
            if (session.step === 'player_id' && text) {
                session.userDetails = text;
                session.step = 'payment';
                await setSession(userId, session);
                const m = CASH_AGENT_DETAILS.depositMethods.find(x => x.id === session.method);
                
                if (session.method === 'razorpay') {
                    const razorpayText = await getText(userId, 'razorpayDetails', [session.amount, session.userDetails, session.min, m.details, session.cur]);
                    return ctx.replyWithPhoto(await getLanguageImage(userId), { 
                        caption: razorpayText,
                        parse_mode: "Markdown",
                        reply_markup: {
                            inline_keyboard: [
                                [{ text: await getButton(userId, 'payNow'), url: m.details }]
                            ]
                        }
                    });
                } else if (session.method === 'crypto') {
                    const cryptoText = await getText(userId, 'cryptoDetails', [session.amount, session.userDetails, session.min, m.details, session.cur]);
                    return ctx.reply(cryptoText, { 
                        parse_mode: "Markdown" 
                    });
                }
            }
            
            if (session.step === 'payment' && ctx.message.photo) {
                const photo = ctx.message.photo[ctx.message.photo.length - 1];
                const utr = ctx.message.caption ? ctx.message.caption.trim() : '';
                
                if (!utr || utr.length < 4) {
                    session.photoId = photo.file_id;
                    session.step = 'utr';
                    await setSession(userId, session);
                    return ctx.reply(await getText(userId, 'enterUTR'), { 
                        parse_mode: "Markdown" 
                    });
                }
                
                await finalizeRequest(ctx, userId, session, photo.file_id, utr);
                return;
            }
            
            if (session.step === 'utr' && text && text.length >= 4) {
                await finalizeRequest(ctx, userId, session, session.photoId, text);
                return;
            }
        }
        
        // --- WITHDRAW FLOW ---
        if (session.action === 'withdraw') {
            if (session.step === 'details' && text) {
                session.userDetails = text;
                session.step = 'amount';
                await setSession(userId, session);
                const min = session.method === 'upi' ? '₹500' : '$10';
                return ctx.reply(`💰 *ENTER WITHDRAWAL AMOUNT*\n\n⚠️ *Minimum:* ${min}\n\nReply with amount to withdraw.`, {
                    parse_mode: "Markdown"
                });
            }
            
            if (session.step === 'amount') {
                const amt = parseFloat(text);
                const min = session.method === 'upi' ? 500 : 10;
                
                if (isNaN(amt)) {
                    return ctx.reply(`⚠️ *Invalid input.*\nPlease enter a numeric amount.`, { 
                        parse_mode: "Markdown" 
                    });
                }

                if (amt < min) {
                    const sym = session.method === 'upi' ? '₹' : '$';
                    return ctx.reply(`⚠️ *Minimum withdrawal is ${sym}${min}.*\nPlease enter a higher amount.`, { 
                        parse_mode: "Markdown" 
                    });
                }
                
                session.amount = amt;
                await finalizeRequest(ctx, userId, session, null, "Withdrawal");
                return;
            }
        }
        
        // If session exists but no condition matched, clear it
        await clearSession(userId);
        return ctx.reply("🤖 Session expired. Please /start again from the menu.", {
            parse_mode: "Markdown"
        });
    }

            // 3. CHECK FOR SUPPORT TICKET (ONLY AFTER SESSION CHECK)
    const ticketSnap = await db.ref(`tickets/${userId}`).once('value');

    if (ticketSnap.exists()) {
        // Store last message in ticket
        let lastMessageText = "";
        if (messageType === 'text' && text) {
            lastMessageText = text;
        } else if (messageType === 'photo') {
            lastMessageText = ctx.message.caption || "📷 Photo";
        } else if (messageType === 'video') {
            lastMessageText = ctx.message.caption || "🎥 Video";
        } else if (messageType === 'document') {
            lastMessageText = ctx.message.caption || "📄 Document";
        }
        
        // Update ticket with last message
        await db.ref(`tickets/${userId}`).update({
            lastActivity: Date.now(),
            lastMessage: lastMessageText,
            lastMessageTime: Date.now()
        });

        // Send confirmation to user FIRST
        await ctx.reply("✅ *Message sent successfully.*\n\nPlease wait for the support team to reply.", { 
            parse_mode: "Markdown" 
        });

        // Get user details
        const user = await getUser(userId);
        const name = `${user.firstName} ${user.lastName || ''}`.trim();
        const username = user.username || "N/A";
        
        // Prepare admin message
        let adminMsg = `🔔 *NEW SUPPORT MESSAGE*\n\n`;
        adminMsg += `👤 ${user.firstName}\n`;
        adminMsg += `🆔 \`${userId}\`\n`;
        adminMsg += `👤 Username: ${formatUsername(username)}\n`;
        
        if (messageType === 'text' && text) {
            adminMsg += `📝 *Message:* ${text}\n`;
        } else if (messageType === 'photo') {
            adminMsg += `📷 *Photo Message*\n`;
            if (ctx.message.caption) adminMsg += `📝 *Caption:* ${ctx.message.caption}\n`;
        } else if (messageType === 'video') {
            adminMsg += `🎥 *Video Message*\n`;
            if (ctx.message.caption) adminMsg += `📝 *Caption:* ${ctx.message.caption}\n`;
        } else if (messageType === 'document') {
            adminMsg += `📄 *Document*\n`;
            if (ctx.message.caption) adminMsg += `📝 *Caption:* ${ctx.message.caption}\n`;
        }
        
        // Add timestamp
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit',
            hour12: true 
        });
        adminMsg += `⏰ ${timeStr}\n`;
        
        // EXACT SAME BUTTONS AS DEPOSIT/WITHDRAW
        const btns = { 
            inline_keyboard: [
                [
                    { text: "✏️ REPLY TO USER", callback_data: `ADMIN_REPLY_TICKET_${userId}` },
                    { text: "🚫 BAN USER", callback_data: `ADMIN_BAN_VIEW_${userId}` }
                ],
                [
                    { text: "❌ CLOSE TICKET", callback_data: `ADMIN_CLOSE_TICKET_${userId}` }
                ]
            ]
        };  
        
        // Send to admin (EXACTLY like finalizeRequest function)
        try {
            if (messageType === 'photo') {
                const photo = ctx.message.photo[ctx.message.photo.length - 1];
                await bot.telegram.sendPhoto(ADMIN_ID, photo.file_id, {
                    caption: adminMsg,
                    parse_mode: "Markdown",
                    reply_markup: btns
                });
            } else if (messageType === 'video') {
                const video = ctx.message.video;
                await bot.telegram.sendVideo(ADMIN_ID, video.file_id, {
                    caption: adminMsg,
                    parse_mode: "Markdown",
                    reply_markup: btns
                });
            } else if (messageType === 'document') {
                const doc = ctx.message.document;
                await bot.telegram.sendDocument(ADMIN_ID, doc.file_id, {
                    caption: adminMsg,
                    parse_mode: "Markdown",
                    reply_markup: btns
                });
            } else {
                await bot.telegram.sendMessage(ADMIN_ID, adminMsg, {
                    parse_mode: "Markdown",
                    reply_markup: btns
                });
            }
            
            console.log(`✅ Support message forwarded to admin from user ${userId}`);
        } catch (error) {
            console.error("❌ Error forwarding support message to admin:", error);
            // NO ERROR MESSAGE TO USER
        }
        
        return;
    }

    // 4. DEFAULT RESPONSE
    if (text && !text.startsWith('/')) {
        await ctx.reply("🤖 Please use the menu buttons.\nType /start to restart.");
    }
});

async function finalizeRequest(ctx, userId, session, photoId, utr) {
    const reqId = `REQ${Math.floor(1000 + Math.random() * 9000)}`;
    const user = await getUser(userId);
    const type = session.action === 'deposit' ? 'DEPOSIT' : 'WITHDRAW';
    const sym = session.action === 'withdraw' ? 
                (session.method === 'upi' ? '₹' : '$') : 
                (session.cur === 'INR' ? '₹' : '$');
    
    await db.ref(`requests/${reqId}`).set({  
        id: reqId, 
        userId, 
        userName: user.firstName, 
        type, 
        amount: session.amount,   
        userDetails: session.userDetails, 
        utr, 
        photoId, 
        status: 'pending', 
        timestamp: Date.now(),
        method: session.method
    });  

    const submittedText = await getText(userId, 'requestSubmitted', [type, session.amount, reqId, session.cur || (session.method === 'upi' ? 'INR' : 'USD')]);
    await ctx.reply(submittedText, { parse_mode: "Markdown" });  
    
    // Clear session
    await clearSession(userId);
    
    // Get method display name
    let methodDisplay = "";
    if (session.method === 'upi') {
        methodDisplay = "🇮🇳 *UPI PAYMENT*";
    } else if (session.method === 'crypto') {
        methodDisplay = "₮ *CRYPTO (TRC20)*";
    } else if (session.method === 'qr') {
        methodDisplay = "📱 *QR CODE PAYMENT*";
    } else {
        methodDisplay = `*${session.method.toUpperCase()}*`;
    }
    
    // Professional Admin Notification
    let adminMsg = "";
    
    if (session.action === 'deposit') {
        adminMsg = `🔔 *NEW DEPOSIT REQUEST*\n\n`;
        adminMsg += `💸 *Method:* ${methodDisplay}\n\n`;
        adminMsg += `👤 *User:* ${user.firstName}\n`;
        adminMsg += `🆔 *ID:* \`${userId}\`\n`;
        adminMsg += `👤 *Username:* ${formatUsername(user.username)}\n`;
        adminMsg += `🆔 *Request ID:* \`${reqId}\`\n`;
        adminMsg += `💰 *Amount:* ${sym}${session.amount}\n`;
        adminMsg += `🎮 *Player ID:* \`${session.userDetails}\`\n`;
        adminMsg += `🔢 *UTR/Transaction ID:* \`${utr}\`\n`;
        adminMsg += `⌚ *Time:* ${new Date().toLocaleString('en-US', { 
        year: 'numeric', 
        month: 'numeric', 
        day: 'numeric', 
        hour: 'numeric', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: true 
    })}`;
    } else if (session.action === 'withdraw') {
        adminMsg = `🔔 *NEW WITHDRAWAL REQUEST*\n\n`;
        adminMsg += `💸 *Method:* ${methodDisplay}\n\n`;
        adminMsg += `👤 *User:* ${user.firstName}\n`;
        adminMsg += `🆔 *ID:* \`${userId}\`\n`;
        adminMsg += `👤 *Username:* ${formatUsername(user.username)}\n`;
        adminMsg += `🆔 *Request ID:* \`${reqId}\`\n`;
        adminMsg += `💰 *Amount:* ${sym}${session.amount}\n`;
        
        // Method-specific details
        if (session.method === 'upi') {
            adminMsg += `🆔 *UPI ID:* \`${session.userDetails}\`\n`;
        } else if (session.method === 'crypto') {
            adminMsg += `👛 *(TRC20) Wallet:* \`${session.userDetails}\`\n`;
        }
        
        adminMsg += `⌚ *Time:* ${new Date().toLocaleString('en-US', { 
            year: 'numeric', 
            month: 'numeric', 
            day: 'numeric', 
            hour: 'numeric', 
            minute: '2-digit', 
            second: '2-digit',
            hour12: true 
        })}`;
    }
    
    const btns = { 
        inline_keyboard: [
            [
                {text:"✅ APPROVE", callback_data:`APPROVE_${reqId}_PAGE_0`}, 
                {text:"❌ REJECT", callback_data:`REJECT_${reqId}_PAGE_0`}
            ],
            [
                {text:"🚫 BAN", callback_data:`ADMIN_BAN_VIEW_${userId}`}, 
                {text:"✏️ MSG", callback_data:`ADMIN_REPLY_${userId}`}
            ]
        ] 
    };    
    
    if(photoId) {
        await bot.telegram.sendPhoto(ADMIN_ID, photoId, {
            caption: adminMsg, 
            parse_mode: "Markdown", 
            reply_markup: btns
        });  
    } else {
        await bot.telegram.sendMessage(ADMIN_ID, adminMsg, {
            parse_mode: "Markdown", 
            reply_markup: btns
        });  
    }
}

/* =====================
   SUPPORT TICKET SYSTEM
===================== */
bot.action("SUPPORT_OPEN", async (ctx) => {
    const userId = ctx.from.id;
    
    // IMPORTANT: Clear any existing session first
    await clearSession(userId);
    
    // Create ticket in database
    await createTicket(userId);
    
    const supportText = await getText(userId, 'support');
    const userImage = await getLanguageImage(userId);
    
    await ctx.editMessageMedia({
        type: "photo", 
        media: userImage, 
        caption: supportText, 
        parse_mode: "Markdown"
    }, {
        reply_markup: {
            inline_keyboard: [
                [{ text: await getButton(userId, 'closeSupport'), callback_data: "SUPPORT_CLOSE" }],
                [{ text: await getButton(userId, 'backToMenu'), callback_data: "MENU" }]
            ]
        }
    });
});

bot.action("SUPPORT_CLOSE", async (ctx) => {
    const userId = ctx.from.id;
    
    // Close ticket
    await closeTicket(userId);
    
    const closeSupportText = await getText(userId, 'closeSupport');
    const userImage = await getLanguageImage(userId);
    
    await ctx.editMessageMedia({
        type: "photo",
        media: userImage,
        caption: closeSupportText, 
        parse_mode: "Markdown"
    }, {
        reply_markup: {
            inline_keyboard: [[{ text: await getButton(userId, 'backToMenu'), callback_data: "MENU" }]]
        }
    });
});

/* =====================
   EXTRAS (UNCHANGED)
===================== */
// BONUS Action
bot.action("BONUS", async (ctx) => {
    const userId = ctx.from.id;
    const bonusText = await getText(userId, 'bonus');
    const userImage = await getLanguageImage(userId);
    
    await ctx.editMessageMedia({
        type: "photo", 
        media: userImage, 
        caption: bonusText, 
        parse_mode: "Markdown"
    }, {
        reply_markup: {
            inline_keyboard: [
                [{ text: await getButton(userId, 'claimBonus'), url: "https://mostbet-king.com/FMmU" }],
                [{ text: await getButton(userId, 'back'), callback_data: "MENU" }]
            ]
        }
    });
});

// VOUCHER Action
bot.action("VOUCHER", async (ctx) => {
    const userId = ctx.from.id;
    const voucherText = await getText(userId, 'voucher');
    const userImage = await getLanguageImage(userId);
    
    await ctx.editMessageMedia({
        type: "photo", 
        media: userImage, 
        caption: voucherText, 
        parse_mode: "Markdown"
    }, {
        reply_markup: {
            inline_keyboard: [
                [{ text: await getButton(userId, 'topGames'), url: "https://beacons.ai/m0stbet" }],
                [{ text: await getButton(userId, 'back'), callback_data: "MENU" }]
            ]
        }
    });
});

// SPINS Action
bot.action("SPINS", async (ctx) => {
    const userId = ctx.from.id;
    const spinsText = await getText(userId, 'spins');
    const userImage = await getLanguageImage(userId);
    
    await ctx.editMessageMedia({
        type: "photo", 
        media: userImage, 
        caption: spinsText, 
        parse_mode: "Markdown"
    }, {
        reply_markup: {
            inline_keyboard: [
                [{ text: await getButton(userId, 'freeSpins'), url: "https://mostbet-king.com/LMmU" }],
                [{ text: await getButton(userId, 'back'), callback_data: "MENU" }]
            ]
        }
    });
});

// CASHBACK Action
bot.action("LUCKY_SPINS", async (ctx) => {
    const userId = ctx.from.id;
    const cashbackText = await getText(userId, 'cashback');
    const userImage = await getLanguageImage(userId);
    
    await ctx.editMessageMedia({
        type: "photo", 
        media: userImage, 
        caption: cashbackText, 
        parse_mode: "Markdown"
    }, {
        reply_markup: {
            inline_keyboard: [
                [{ text: await getButton(userId, 'getCashback'), url: "https://mostbet-king.com/mMmU" }],
                [{ text: await getButton(userId, 'back'), callback_data: "MENU" }]
            ]
        }
    });
});

// PREDICTORS Action
bot.action("PREDICTORS", async (ctx) => {
    const userId = ctx.from.id;
    const predictorsText = await getText(userId, 'predictors');
    const userImage = await getLanguageImage(userId);
    
    await ctx.editMessageMedia({
        type: "photo", 
        media: userImage, 
        caption: predictorsText, 
        parse_mode: "Markdown"
    }, {
        reply_markup: {
            inline_keyboard: [
                [{ text: "🐔 CHICKEN ROAD HACK", url: "https://t.me/CHICKEN" }],
                [{ text: "✈️ AVIATOR HACK", url: "https://t.me/aviatorhack" }],
                [{ text: "🐥 CHICKEN RUN HACK", url: "https://t.me/roadchick" }],
                [{ text: "💣 MINES HACK", url: "https://t.me/moneshavj" }],
                [{ text: await getButton(userId, 'back'), callback_data: "MENU" }]
            ]
        }
    });
});

/* =====================
   VERCEL HANDLER
===================== */
export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(200).send("Running");
    try {
        await bot.handleUpdate(req.body);
        if (!res.headersSent) res.status(200).json({ ok: true });
    } catch (e) {
        console.error(e);
        if (!res.headersSent) res.status(200).json({ ok: false });
    }
}

import { useState, useEffect, useRef, useCallback } from "react";
import {
  Plus, X, Home, Camera, RotateCcw, Download, Flame, Users,
  Heart, Zap, ArrowRight, Minus, Trophy, RefreshCw, Sparkles,
  Wine, Star, FlipHorizontal, SwitchCamera, Image as ImageIcon,
  Crown
} from "lucide-react";

const CARDS_ANY = [
  { n: "2", s: "♦", style: "pink", prompt: "Drink for how many talking stages you've had this year" },
  { n: "3", s: "♣", style: "pink", prompt: "Drink if you don't like someone's partner" },
  { n: "4", s: "♠", style: "pink", prompt: "Take the same amount of sips as your body count" },
  { n: "5", s: "♥", style: "cream", prompt: "Text your ex 'I hope you're well' or down your drink" },
  { n: "6", s: "♦", style: "cream", prompt: "Drink if you've sent a risky text you regret" },
  { n: "7", s: "♥", style: "pink", prompt: "Drink if you've been left on read this week" },
  { n: "8", s: "♦", style: "cream", prompt: "Everyone say the name of the last person you hooked up with, or drink" },
  { n: "9", s: "♠", style: "cream", prompt: "Drink if you've stalked an ex's new partner" },
  { n: "10", s: "♥", style: "white", prompt: "Show us your Instagram archive folder or down your drink" },
  { n: "J", s: "♣", style: "pink", prompt: "Drink if you've ghosted someone in the last 3 months" },
  { n: "Q", s: "♥", style: "cream", prompt: "Drink if you've cried over someone who wasn't your partner" },
  { n: "K", s: "♠", style: "cream", prompt: "If you're in your overdraft, drink" },
  { n: "A", s: "♥", style: "pink", prompt: "Drink if you have dated someone younger than you" },
  { n: "2", s: "♠", style: "cream", prompt: "Drink if you've matched with someone you know in real life" },
  { n: "3", s: "♥", style: "white", prompt: "Drink if you've cancelled plans to stay in bed" },
  { n: "4", s: "♦", style: "pink", prompt: "Drink if you've said 'I'm almost there' when you haven't left yet" },
  { n: "5", s: "♣", style: "cream", prompt: "Person to your left picks someone to drink" },
  { n: "6", s: "♥", style: "pink", prompt: "Drink if you've screenshotted someone's story without meaning to" },
  { n: "7", s: "♦", style: "white", prompt: "Drink if you've been the other person" },
  { n: "8", s: "♣", style: "cream", prompt: "Drink if you've pretended to be busy when you weren't" },
  { n: "9", s: "♥", style: "pink", prompt: "Confess your most unhinged late night purchase or drink" },
  { n: "10", s: "♠", style: "white", prompt: "Drink if you've gone back to an ex" },
  { n: "J", s: "♥", style: "cream", prompt: "Show your most recent photo in your camera roll or drink" },
  { n: "Q", s: "♦", style: "pink", prompt: "Drink for every situationship you're currently in" },
  { n: "K", s: "♥", style: "white", prompt: "Drink if you've liked an old photo while stalking someone" },
  { n: "A", s: "♠", style: "cream", prompt: "Everyone who has sent a drunk text tonight drinks" },
  { n: "2", s: "♣", style: "pink", prompt: "Drink if you have a soft launch on your socials right now" },
  { n: "3", s: "♦", style: "white", prompt: "Read your last Uber Eats order out loud or drink" },
  { n: "4", s: "♣", style: "cream", prompt: "Drink if you've muted someone without unfollowing them" },
  { n: "5", s: "♦", style: "pink", prompt: "Show your screen time or drink" },
  { n: "6", s: "♣", style: "cream", prompt: "Name the person you hate the most in your life. Drink 3 if you won't say it." },
  { n: "7", s: "♣", style: "pink", prompt: "Who in this group do you like the LEAST? Say it or drink 3 sips." },
  { n: "8", s: "♥", style: "red", prompt: "Who in this group do you like the MOST? You have 5 seconds or drink." },
  { n: "9", s: "♦", style: "cream", prompt: "Drink if you've lied about your situationship to your friends" },
  { n: "10", s: "♣", style: "pink", prompt: "Tell us about the most toxic thing you've done in a relationship or drink 4 sips" },
  { n: "J", s: "♦", style: "white", prompt: "Drink if you've ever stayed with someone longer than you should have" },
  { n: "Q", s: "♣", style: "cream", prompt: "Drink if someone has ever broken up with you over text" },
  { n: "K", s: "♦", style: "pink", prompt: "Drink if you've said 'I love you' and not meant it" },
  { n: "A", s: "♣", style: "red", prompt: "Confess something about your last relationship you've never told anyone. Drink 3 if you won't." },
  { n: "A", s: "♦", style: "cream", prompt: "Drink if you have feelings for someone in this room" },
  { n: "2", s: "♥", style: "pink", prompt: "Drink if you've ever cried in a bathroom at a party" },
  { n: "3", s: "♠", style: "white", prompt: "What's the most embarrassing reason you've ended things with someone? Say it or drink 3." },
  { n: "4", s: "♥", style: "cream", prompt: "Drink if you've faked being asleep to avoid a conversation" },
  { n: "5", s: "♠", style: "pink", prompt: "Drink if you've ever sent a risky snap and regretted it immediately" },
  { n: "6", s: "♠", style: "red", prompt: "Tell us the most recent person who slid into your DMs. Drink if you won't." },
  { n: "7", s: "♠", style: "cream", prompt: "Drink if your body count is in double digits" },
  { n: "8", s: "♠", style: "pink", prompt: "Drink if you've been in more than 3 situationships simultaneously" },
  { n: "9", s: "♣", style: "white", prompt: "What's your biggest ick in a partner? Say it honestly or drink 2." },
  { n: "10", s: "♦", style: "cream", prompt: "Drink if you've ever thrown up on a date" },
  { n: "J", s: "♠", style: "pink", prompt: "Drink if you've caught feelings for a friend's ex" },
  { n: "Q", s: "♠", style: "red", prompt: "Read your most embarrassing text in your drafts folder. Drink 4 if you won't." },
  { n: "K", s: "♣", style: "cream", prompt: "Drink if you've blocked someone and then unblocked them within the same week" },
];

const CARDS_DARE = [
  { n: "D", s: "🔥", style: "red", label: "DARE", prompt: "Do your best impression of someone in this group. Drink 3 if you won't." },
  { n: "D", s: "🔥", style: "red", label: "DARE", prompt: "Let the group go through your following list for 30 seconds. Drink 5 if you won't." },
  { n: "D", s: "🔥", style: "red", label: "DARE", prompt: "Show us your last Google search. Drink 4 if you won't." },
  { n: "D", s: "🔥", style: "red", label: "DARE", prompt: "Text your biggest crush 'thinking of you 😏' right now. Drink 5 if you won't." },
  { n: "D", s: "🔥", style: "red", label: "DARE", prompt: "Let someone in the group send ONE message from your phone. Drink 6 if you won't." },
  { n: "D", s: "🔥", style: "red", label: "DARE", prompt: "Call someone you've been avoiding and say 'we need to talk'. Drink 5 if you won't." },
  { n: "D", s: "🔥", style: "red", label: "DARE", prompt: "Show your Spotify Wrapped or most played songs right now. Drink 3 if you won't." },
  { n: "D", s: "🔥", style: "red", label: "DARE", prompt: "Do a dramatic reading of your most cringe old text conversation. Drink 4 if you won't." },
  { n: "D", s: "🔥", style: "red", label: "DARE", prompt: "Post a throwback photo on your story right now. Drink 4 if you won't." },
  { n: "D", s: "🔥", style: "red", label: "DARE", prompt: "Rate everyone's look today out of 10. Drink 5 if you won't." },
];

const CARDS_GROUP = [
  { n: "G", s: "👥", style: "dark", label: "GROUP", prompt: "Everyone who thinks [PLAYER] has a type that's bad for them, drink." },
  { n: "G", s: "👥", style: "dark", label: "GROUP", prompt: "Everyone who has seen [PLAYER] drunk before, drink." },
  { n: "G", s: "👥", style: "dark", label: "GROUP", prompt: "Everyone who knows [PLAYER]'s body count, drink." },
  { n: "G", s: "👥", style: "dark", label: "GROUP", prompt: "Everyone who thinks [PLAYER] is secretly still into their ex, drink." },
  { n: "G", s: "👥", style: "dark", label: "GROUP", prompt: "Everyone who has talked about [PLAYER] behind their back (even once), drink." },
  { n: "G", s: "👥", style: "dark", label: "GROUP", prompt: "Vote: who in this group is most likely to end up alone? Everyone who agrees with the winner, drink." },
  { n: "G", s: "👥", style: "dark", label: "GROUP", prompt: "Everyone who thinks [PLAYER] has had a situationship in this group, drink." },
  { n: "G", s: "👥", style: "dark", label: "GROUP", prompt: "Everyone who would NOT set [PLAYER] up with their single friend, drink." },
  { n: "G", s: "👥", style: "dark", label: "GROUP", prompt: "Group votes: who is the most dramatic person here? That person drinks 3." },
  { n: "G", s: "👥", style: "dark", label: "GROUP", prompt: "Group votes: who is most likely to fall in love first? That person picks someone to drink." },
];

const CARDS_TARGETED = [
  { n: "T", s: "💘", style: "hotpink", label: "HOT SEAT", prompt: "[PLAYER1], do you find [PLAYER2] attractive? Drink if yes. Drink double if you won't answer." },
  { n: "T", s: "💘", style: "hotpink", label: "HOT SEAT", prompt: "[PLAYER1], would you date [PLAYER2] if you were both single? Drink if yes. Drink 2 if no. Drink 4 if you won't answer." },
  { n: "T", s: "💘", style: "hotpink", label: "HOT SEAT", prompt: "[PLAYER1], do you find [PLAYER2] pretty/handsome? Drink if yes. Drink 2 if no. Drink 4 if you refuse." },
  { n: "T", s: "💘", style: "hotpink", label: "HOT SEAT", prompt: "[PLAYER1], would you date [PLAYER2] if they weren't your friend? Drink if yes. Drink 2 if no. Drink 4 if you won't say." },
  { n: "T", s: "💘", style: "hotpink", label: "HOT SEAT", prompt: "[PLAYER1], have you ever thought about [PLAYER2] in a non-platonic way? Drink if yes. Drink 3 if you won't answer." },
  { n: "T", s: "💘", style: "hotpink", label: "HOT SEAT", prompt: "[PLAYER1], do you see yourself dating [PLAYER2] in another life? Drink if yes. Drink 2 if no. Drink 4 if you plead the 5th." },
  { n: "T", s: "💘", style: "hotpink", label: "HOT SEAT", prompt: "[PLAYER1], rate [PLAYER2]'s looks out of 10 out loud. Drink 4 if you won't." },
  { n: "T", s: "💘", style: "hotpink", label: "HOT SEAT", prompt: "[PLAYER1], if [PLAYER2] confessed feelings for you right now, what would you say? Drink 3 if you won't answer." },
  { n: "T", s: "💘", style: "hotpink", label: "HOT SEAT", prompt: "[PLAYER1], on a scale of 1-10 how much do you trust [PLAYER2] with your secrets? Say it out loud or drink 3." },
  { n: "T", s: "💘", style: "hotpink", label: "HOT SEAT", prompt: "[PLAYER1], have you ever been jealous of [PLAYER2]? Drink if yes. Drink 2 if you won't say." },
  { n: "T", s: "💘", style: "hotpink", label: "HOT SEAT", prompt: "[PLAYER1], name one thing you genuinely like about [PLAYER2] that you've never said to their face. Drink 3 if you won't." },
  { n: "T", s: "💘", style: "hotpink", label: "HOT SEAT", prompt: "[PLAYER1], do you think [PLAYER2] is relationship material? Drink if yes. Drink 2 if no." },
];

const CARDS_BOY_GIRL = [
  { n: "💋", s: "", style: "hotpink", label: "BOY & GIRL", bgCombo: "boy-girl", prompt: "[P_MASC], name one thing [P_FEM] does that you find attractive. Drink 3 if you won't." },
  { n: "💋", s: "", style: "hotpink", label: "BOY & GIRL", bgCombo: "boy-girl", prompt: "[P_FEM], have you ever checked [P_MASC] out? Drink if yes. Drink 3 if you won't say." },
  { n: "💋", s: "", style: "hotpink", label: "BOY & GIRL", bgCombo: "boy-girl", prompt: "[P_MASC], what would you do if [P_FEM] asked you out right now? Say it honestly or drink 4." },
  { n: "💋", s: "", style: "hotpink", label: "BOY & GIRL", bgCombo: "boy-girl", prompt: "[P_FEM], would you ever kiss [P_MASC] if you were drunk enough? Drink if yes. Drink 3 if you won't answer." },
  { n: "💋", s: "", style: "hotpink", label: "BOY & GIRL", bgCombo: "boy-girl", prompt: "[P_MASC], on a scale of 1-10 rate [P_FEM]'s vibe. Say it or drink 3." },
  { n: "💋", s: "", style: "hotpink", label: "BOY & GIRL", bgCombo: "boy-girl", prompt: "[P_FEM], has [P_MASC] ever given you butterflies? Drink if yes. Drink 2 if no." },
  { n: "💋", s: "", style: "hotpink", label: "BOY & GIRL", bgCombo: "boy-girl", prompt: "[P_MASC], if [P_FEM] was single right now, would you shoot your shot? Drink if yes. Drink 3 if you won't say." },
  { n: "💋", s: "", style: "hotpink", label: "BOY & GIRL", bgCombo: "boy-girl", prompt: "[P_FEM], tell us one thing [P_MASC] would have to change for you to date them. Say it or drink 4." },
];

const CARDS_GIRL_GIRL = [
  { n: "🌸", s: "", style: "cream", label: "GIRL & GIRL", bgCombo: "girl-girl", prompt: "[P1], do you find [P2] pretty? Drink if yes. Drink 3 if you won't say." },
  { n: "🌸", s: "", style: "cream", label: "GIRL & GIRL", bgCombo: "girl-girl", prompt: "[P2], have you ever been jealous of [P1]? Drink if yes. Drink 2 if you won't answer." },
  { n: "🌸", s: "", style: "cream", label: "GIRL & GIRL", bgCombo: "girl-girl", prompt: "[P1], if [P2] wasn't your friend, would you feel differently about her? Drink if yes. Drink 3 if you won't." },
  { n: "🌸", s: "", style: "cream", label: "GIRL & GIRL", bgCombo: "girl-girl", prompt: "[P2], compliment [P1] in a way you've never said out loud. Drink 4 if you won't." },
  { n: "🌸", s: "", style: "cream", label: "GIRL & GIRL", bgCombo: "girl-girl", prompt: "[P1], name one thing [P2] does that low-key annoys you. Say it or drink 3." },
  { n: "🌸", s: "", style: "cream", label: "GIRL & GIRL", bgCombo: "girl-girl", prompt: "[P2], if you had to set [P1] up with someone in this room, who would it be? Say it or drink 3." },
  { n: "🌸", s: "", style: "cream", label: "GIRL & GIRL", bgCombo: "girl-girl", prompt: "[P1], have you ever talked about [P2] behind her back? Drink if yes. Drink 4 if you won't say." },
  { n: "🌸", s: "", style: "cream", label: "GIRL & GIRL", bgCombo: "girl-girl", prompt: "[P2], would you ever consider dating someone like [P1]? Drink if yes. Drink 2 if no. Drink 4 if you won't answer." },
];

const CARDS_BOY_BOY = [
  { n: "⚡", s: "", style: "dark", label: "BOY & BOY", bgCombo: "boy-boy", prompt: "[P1], would you wingman [P2] or are they on their own? Say it honestly or drink 3." },
  { n: "⚡", s: "", style: "dark", label: "BOY & BOY", bgCombo: "boy-boy", prompt: "[P2], have you ever been lowkey jealous of [P1]? Drink if yes. Drink 3 if you won't say." },
  { n: "⚡", s: "", style: "dark", label: "BOY & BOY", bgCombo: "boy-boy", prompt: "[P1], rate [P2]'s rizz honestly out of 10. Say it or drink 3." },
  { n: "⚡", s: "", style: "dark", label: "BOY & BOY", bgCombo: "boy-boy", prompt: "[P2], name one thing [P1] does that you've never admitted you respect. Say it or drink 4." },
  { n: "⚡", s: "", style: "dark", label: "BOY & BOY", bgCombo: "boy-boy", prompt: "[P1], have you ever hooked up with someone [P2] liked? Drink if yes. Drink 4 if you won't say." },
  { n: "⚡", s: "", style: "dark", label: "BOY & BOY", bgCombo: "boy-boy", prompt: "[P2], has [P1] ever given you bad advice about a girl? Drink if yes. Drink 2 if no." },
  { n: "⚡", s: "", style: "dark", label: "BOY & BOY", bgCombo: "boy-boy", prompt: "[P1], if [P2] was a girl, would you date them? Answer honestly or drink 5." },
  { n: "⚡", s: "", style: "dark", label: "BOY & BOY", bgCombo: "boy-boy", prompt: "[P2], tell [P1] one thing you genuinely think they should change. Say it or drink 4." },
];

// Card theme configs — now disco-ball inspired
const cardThemes = {
  pink: {
    bg: "linear-gradient(160deg, #FF3DAA 0%, #FF1493 50%, #E0006E 100%)",
    cardBg: "#FF1493",
    cornerNum: "#fff",
    cornerSuit: "#fff",
    text: "#fff",
    sparkle: "rgba(255,255,255,0.35)",
    disco: "rgba(255,255,255,0.12)",
    border: "rgba(255,255,255,0.3)",
  },
  cream: {
    bg: "linear-gradient(160deg, #FFF5E8 0%, #FFE8D0 50%, #FFCFD8 100%)",
    cardBg: "#FFE8D0",
    cornerNum: "#E8256E",
    cornerSuit: "#E8256E",
    text: "#C4004E",
    sparkle: "rgba(232,37,110,0.3)",
    disco: "rgba(232,37,110,0.08)",
    border: "rgba(232,37,110,0.25)",
  },
  white: {
    bg: "linear-gradient(160deg, #fff 0%, #FFF0F7 50%, #FFE0EE 100%)",
    cardBg: "#FFF0F7",
    cornerNum: "#E8256E",
    cornerSuit: "#E8256E",
    text: "#C4004E",
    sparkle: "rgba(232,37,110,0.25)",
    disco: "rgba(232,37,110,0.06)",
    border: "rgba(232,37,110,0.2)",
  },
  red: {
    bg: "linear-gradient(160deg, #FF4444 0%, #CC0000 50%, #990000 100%)",
    cardBg: "#CC0000",
    cornerNum: "#FFB3C1",
    cornerSuit: "#FFB3C1",
    text: "#fff",
    sparkle: "rgba(255,179,193,0.4)",
    disco: "rgba(255,255,255,0.08)",
    border: "rgba(255,179,193,0.3)",
  },
  hotpink: {
    bg: "linear-gradient(160deg, #FF69B4 0%, #FF1493 50%, #CC0066 100%)",
    cardBg: "#FF1493",
    cornerNum: "#fff",
    cornerSuit: "#fff",
    text: "#fff",
    sparkle: "rgba(255,255,255,0.4)",
    disco: "rgba(255,255,255,0.1)",
    border: "rgba(255,255,255,0.35)",
  },
  dark: {
    bg: "linear-gradient(160deg, #2A2A4A 0%, #1A1A2E 50%, #0D0D1F 100%)",
    cardBg: "#1A1A2E",
    cornerNum: "#FF1493",
    cornerSuit: "#FF1493",
    text: "#fff",
    sparkle: "rgba(255,20,147,0.5)",
    disco: "rgba(255,20,147,0.08)",
    border: "rgba(255,20,147,0.3)",
  },
};

const GENDERS = ["Boy", "Girl", "Non-binary"];
const GENDER_EMOJI = { Boy: "♂️", Girl: "♀️", "Non-binary": "⚧️" };

const ALL_COMBO_TAGS = [
  { key: "any", icon: Star, label: "Any player" },
  { key: "dare", icon: Flame, label: "Dares" },
  { key: "group", icon: Users, label: "Group" },
  { key: "hotseat", icon: Heart, label: "Hot Seat" },
  { key: "boygirl", icon: Sparkles, label: "Boy & Girl" },
  { key: "girlgirl", icon: Heart, label: "Girl & Girl" },
  { key: "boyboy", icon: Zap, label: "Boy & Boy" },
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildDeck(players) {
  const boys = players.filter(p => p.gender === "Boy");
  const girls = players.filter(p => p.gender === "Girl");
  const isGroup = players.length >= 3;
  const hasBoyGirl = boys.length >= 1 && girls.length >= 1;
  const hasGirlGirl = girls.length >= 2;
  const hasBoyBoy = boys.length >= 2;
  const genderedCards = [
    ...(hasBoyGirl ? shuffle(CARDS_BOY_GIRL).slice(0, 8) : []),
    ...(hasGirlGirl ? shuffle(CARDS_GIRL_GIRL).slice(0, 8) : []),
    ...(hasBoyBoy ? shuffle(CARDS_BOY_BOY).slice(0, 8) : []),
  ];
  const baseCards = [
    ...shuffle(CARDS_ANY).slice(0, 20),
    ...shuffle(CARDS_DARE).slice(0, 6),
    ...(isGroup ? shuffle(CARDS_GROUP).slice(0, 6) : []),
    ...(players.length >= 2 ? shuffle(CARDS_TARGETED).slice(0, 6) : []),
  ];
  return shuffle([...baseCards, ...shuffle(genderedCards)]);
}

function resolvePrompt(card, players, currentIdx) {
  let text = card.prompt;
  const curr = players[currentIdx];
  text = text.replace(/\[PLAYER\]/g, curr.name);
  if (text.includes("[PLAYER1]") || text.includes("[PLAYER2]")) {
    const others = players.filter((_, i) => i !== currentIdx);
    const p2 = others.length > 0 ? others[Math.floor(Math.random() * others.length)] : players[(currentIdx + 1) % players.length];
    text = text.replace(/\[PLAYER1\]/g, curr.name).replace(/\[PLAYER2\]/g, p2.name);
  }
  if (text.includes("[P_MASC]") || text.includes("[P_FEM]")) {
    const bp = players.filter(p => p.gender === "Boy");
    const gp = players.filter(p => p.gender === "Girl");
    text = text.replace(/\[P_MASC\]/g, bp[Math.floor(Math.random() * bp.length)]?.name || "Player")
      .replace(/\[P_FEM\]/g, gp[Math.floor(Math.random() * gp.length)]?.name || "Player");
  }
  if (text.includes("[P1]") || text.includes("[P2]")) {
    const bgCombo = card.bgCombo || "any";
    let pool = bgCombo === "girl-girl" ? players.filter(p => p.gender === "Girl")
      : bgCombo === "boy-boy" ? players.filter(p => p.gender === "Boy")
        : players;
    const sh = shuffle(pool);
    text = text.replace(/\[P1\]/g, sh[0]?.name || players[0].name)
      .replace(/\[P2\]/g, sh[1]?.name || (players[1] || players[0]).name);
  }
  return text;
}

// Disco ball SVG drawn inline
function DiscoBall({ size = 180, opacity = 0.15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ opacity }}>
      <defs>
        <radialGradient id="dg" cx="35%" cy="30%">
          <stop offset="0%" stopColor="white" stopOpacity="0.8" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <clipPath id="dc"><circle cx="50" cy="50" r="44" /></clipPath>
      </defs>
      <circle cx="50" cy="50" r="44" fill="white" fillOpacity="0.15" />
      {/* grid lines */}
      {[20, 30, 40, 50, 60, 70, 80].map(y => (
        <line key={`h${y}`} x1="6" y1={y} x2="94" y2={y} stroke="white" strokeWidth="0.8" strokeOpacity="0.4" clipPath="url(#dc)" />
      ))}
      {[10, 20, 30, 40, 50, 60, 70, 80, 90].map(x => (
        <line key={`v${x}`} x1={x} y1="6" x2={x} y2="94" stroke="white" strokeWidth="0.8" strokeOpacity="0.4" clipPath="url(#dc)" />
      ))}
      {/* facets */}
      {[[15, 20], [35, 15], [55, 18], [75, 22], [20, 38], [42, 33], [63, 37], [82, 35],
        [10, 55], [28, 52], [50, 50], [70, 53], [88, 50], [18, 68], [40, 65], [62, 67],
        [80, 70], [25, 82], [50, 80], [72, 83]].map(([x, y], i) => (
          <rect key={i} x={x - 4} y={y - 3} width="8" height="6" rx="1" fill="white" fillOpacity="0.25" clipPath="url(#dc)" />
        ))}
      <circle cx="50" cy="50" r="44" fill="url(#dg)" />
      {/* shine dots */}
      {[[28, 22], [55, 18], [72, 30]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="white" fillOpacity="0.7" />
      ))}
    </svg>
  );
}

// 4-point sparkle star
function Sparkle4({ size = 20, color = "white", opacity = 0.8 }) {
  const h = size / 2;
  const s = size * 0.42;
  const t = size * 0.12;
  const d = `M${h},${h - s} C${h + t},${h - t} ${h + t},${h - t} ${h + s},${h} C${h + t},${h + t} ${h + t},${h + t} ${h},${h + s} C${h - t},${h + t} ${h - t},${h + t} ${h - s},${h} C${h - t},${h - t} ${h - t},${h - t} ${h},${h - s}Z`;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ opacity, display: "block" }}>
      <path d={d} fill={color} />
    </svg>
  );
}

// ── THE CARD COMPONENT (Image 2 style) ──────────────────────────────────────
const faceBase = {
  position: "absolute", inset: 0, borderRadius: 22,
  backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden",
};

function GameCard({ card, resolvedPrompt, flipped }) {
  const th = cardThemes[card.style] || cardThemes.pink;
  const isDark = card.style === "dark";
  const isCreamy = card.style === "cream" || card.style === "white";

  const fontSize = resolvedPrompt.length > 100 ? 20
    : resolvedPrompt.length > 70 ? 23
      : resolvedPrompt.length > 45 ? 26
        : 30;

  return (
    <div style={{ width: "100%", maxWidth: 300, height: 430, perspective: "1200px", margin: "0 auto" }}>
      <div style={{
        width: "100%", height: "100%", position: "relative",
        transformStyle: "preserve-3d", WebkitTransformStyle: "preserve-3d",
        transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        transition: "transform 0.65s cubic-bezier(0.45, 0.05, 0.55, 0.95)",
        willChange: "transform",
      }}>

        {/* BACK FACE */}
        <div style={{
          ...faceBase,
          background: "linear-gradient(150deg, #FF3DAA 0%, #FF1493 40%, #CC006E 100%)",
          boxShadow: "0 20px 60px rgba(255,20,147,0.45), 0 4px 16px rgba(0,0,0,0.15)",
          display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", inset: 0 }}>
            {/* repeating diagonal stripes */}
            <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(-45deg,transparent,transparent 8px,rgba(255,255,255,0.06) 8px,rgba(255,255,255,0.06) 16px)" }} />
          </div>
          <div style={{ position: "absolute", inset: 14, borderRadius: 14, border: "1.5px solid rgba(255,255,255,0.25)" }} />
          <div style={{ position: "absolute", opacity: 0.25 }}>
            <DiscoBall size={200} opacity={1} />
          </div>
          {/* Corner sparkles */}
          {[[18, 18], [18, "auto"], ["auto", 18], ["auto", "auto"]].map(([t, b, l, r], i) => {
            const pos = [
              { top: 18, left: 18 }, { bottom: 18, left: 18 },
              { top: 18, right: 18 }, { bottom: 18, right: 18 }
            ][i];
            return <div key={i} style={{ position: "absolute", ...pos }}><Sparkle4 size={16} color="white" opacity={0.6} /></div>;
          })}
          <div style={{ fontFamily: "'Pacifico', cursive", fontSize: 28, color: "rgba(255,255,255,0.45)", zIndex: 1 }}>bottomless</div>
        </div>

        {/* FRONT FACE */}
        <div style={{
          ...faceBase,
          transform: "rotateY(180deg)", WebkitTransform: "rotateY(180deg)",
          background: th.bg,
          boxShadow: `0 20px 60px ${isCreamy ? "rgba(232,37,110,0.25)" : isDark ? "rgba(26,26,46,0.5)" : "rgba(255,20,147,0.45)"}, 0 4px 16px rgba(0,0,0,0.15)`,
          display: "flex", flexDirection: "column", overflow: "hidden",
          border: `2px solid ${th.border}`,
        }}>
          {/* Disco ball watermarks */}
          <div style={{ position: "absolute", top: -30, right: -30, opacity: 0.18 }}>
            <DiscoBall size={200} opacity={1} />
          </div>
          <div style={{ position: "absolute", bottom: -40, left: -40, opacity: 0.12 }}>
            <DiscoBall size={180} opacity={1} />
          </div>

          {/* Sparkle diamonds scattered */}
          {[[40, 60], [220, 30], [60, 330], [240, 360], [150, 15], [280, 200]].map(([x, y], i) => (
            <div key={i} style={{ position: "absolute", left: x, top: y }}>
              <Sparkle4 size={i % 2 === 0 ? 18 : 12} color={th.sparkle} opacity={1} />
            </div>
          ))}

          {/* TOP-LEFT CORNER — number + suit */}
          {!card.label && (
            <div style={{ position: "absolute", top: 14, left: 16, display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 1 }}>
              <div style={{ fontFamily: "'Black Han Sans', 'DM Sans', sans-serif", fontSize: 28, fontWeight: 900, color: th.cornerNum, lineHeight: 1 }}>{card.n}</div>
              <div style={{ fontSize: 22, color: th.cornerSuit, lineHeight: 1 }}>{card.s}</div>
            </div>
          )}

          {/* Label badge for special cards */}
          {card.label && (
            <div style={{
              position: "absolute", top: 16, left: 14,
              background: "rgba(255,255,255,0.22)", color: th.cornerNum,
              fontSize: 10, fontWeight: 900, letterSpacing: 2,
              textTransform: "uppercase", padding: "4px 14px",
              borderRadius: 50, border: `1px solid rgba(255,255,255,0.3)`,
              fontFamily: "'DM Sans', sans-serif", backdropFilter: "blur(4px)",
            }}>{card.label}</div>
          )}
          {card.label && (
            <div style={{ position: "absolute", top: 46, left: 16, fontSize: 26 }}>{card.n}</div>
          )}

          {/* CENTER TEXT — chunky bold white */}
          <div style={{
            flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
            padding: card.label ? "90px 26px 70px" : "72px 24px 60px",
            zIndex: 1, position: "relative",
          }}>
            <div style={{
              fontFamily: "'Nunito', 'DM Sans', sans-serif",
              fontSize: fontSize,
              fontWeight: 900,
              color: th.text,
              textAlign: "center",
              lineHeight: 1.3,
              textTransform: "uppercase",
              letterSpacing: 0.3,
              // chunky white text with soft shadow for legibility
              textShadow: isCreamy
                ? "none"
                : `0 2px 8px rgba(0,0,0,0.2), 0 0 1px rgba(0,0,0,0.1)`,
              WebkitTextStroke: isCreamy ? "0px" : "0px",
            }}>{resolvedPrompt}</div>
          </div>

          {/* BOTTOM-RIGHT CORNER (rotated 180°) */}
          {!card.label && (
            <div style={{ position: "absolute", bottom: 50, right: 16, transform: "rotate(180deg)", display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 1 }}>
              <div style={{ fontFamily: "'Black Han Sans', 'DM Sans', sans-serif", fontSize: 28, fontWeight: 900, color: th.cornerNum, lineHeight: 1 }}>{card.n}</div>
              <div style={{ fontSize: 22, color: th.cornerSuit, lineHeight: 1 }}>{card.s}</div>
            </div>
          )}

          {/* TAP FOR NEXT */}
          <div style={{
            position: "absolute", bottom: 14, left: 0, right: 0,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
          }}>
            <span style={{
              fontSize: 10, color: isCreamy ? "rgba(196,0,78,0.5)" : "rgba(255,255,255,0.45)",
              fontFamily: "'DM Sans', sans-serif", letterSpacing: 1.5, textTransform: "uppercase",
              fontWeight: 700,
            }}>TAP FOR NEXT</span>
            <ArrowRight size={10} color={isCreamy ? "rgba(196,0,78,0.5)" : "rgba(255,255,255,0.45)"} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ── POLAROID CAMERA MODAL ────────────────────────────────────────────────────
function PolaroidModal({ players, sips, onClose }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [step, setStep] = useState("choose");
  const [facingMode, setFacingMode] = useState("user");
  const [polaroidDataUrl, setPolaroidDataUrl] = useState(null);
  const streamRef = useRef(null);
  const stopStream = useCallback(() => {
    if (streamRef.current) { streamRef.current.getTracks().forEach(t => t.stop()); streamRef.current = null; }
  }, []);
  useEffect(() => { return () => stopStream(); }, [stopStream]);

  const startCamera = async (mode) => {
    stopStream(); setFacingMode(mode); setStep("preview");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: mode, width: { ideal: 1080 }, height: { ideal: 1440 } }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) { videoRef.current.srcObject = stream; videoRef.current.play(); }
    } catch { alert("Camera access denied."); setStep("choose"); }
  };

  const snapPhoto = () => {
    const video = videoRef.current, canvas = canvasRef.current;
    if (!video || !canvas) return;
    const W = 720, H = 960;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (facingMode === "user") { ctx.translate(W, 0); ctx.scale(-1, 1); }
    const vW = video.videoWidth, vH = video.videoHeight;
    const r = W / H, vR = vW / vH;
    let sx = 0, sy = 0, sw = vW, sh = vH;
    if (vR > r) { sw = vH * r; sx = (vW - sw) / 2; } else { sh = vW / r; sy = (vH - sh) / 2; }
    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, W, H);
    const raw = canvas.toDataURL("image/jpeg", 0.92);
    stopStream();
    const BORDER = 40, BOT = 130, TW = W + BORDER * 2, TH = H + BORDER + BOT;
    canvas.width = TW; canvas.height = TH;
    const c2 = canvas.getContext("2d");
    c2.fillStyle = "#fff"; c2.fillRect(0, 0, TW, TH);
    const img = new Image();
    img.onload = () => {
      c2.drawImage(img, BORDER, BORDER, W, H);
      c2.fillStyle = "#FF1493"; c2.fillRect(BORDER, BORDER + H + 10, W, 3);
      c2.fillStyle = "#FF1493"; c2.font = "bold 36px Georgia,serif"; c2.textAlign = "center";
      c2.fillText("Bottomless", TW / 2, BORDER + H + 58);
      c2.fillStyle = "#D4537E"; c2.font = "500 22px DM Sans,sans-serif";
      c2.fillText("created by sarah a.", TW / 2, BORDER + H + 88);
      const d = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
      c2.fillStyle = "#F4A0C4"; c2.font = "18px DM Sans,sans-serif"; c2.fillText(d, TW / 2, BORDER + H + 114);
      c2.strokeStyle = "rgba(244,192,209,0.6)"; c2.lineWidth = 2; c2.strokeRect(1, 1, TW - 2, TH - 2);
      setPolaroidDataUrl(canvas.toDataURL("image/png")); setStep("polaroid");
    };
    img.src = raw;
  };

  const downloadPolaroid = () => {
    if (!polaroidDataUrl) return;
    const a = document.createElement("a"); a.href = polaroidDataUrl;
    a.download = `bottomless-brunch-${Date.now()}.png`; a.click();
  };

  const S = {
    overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 16, backdropFilter: "blur(6px)" },
    box: { background: "#fff", borderRadius: 24, padding: 24, width: "100%", maxWidth: 400, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.25)" },
    title: { fontFamily: "Pacifico, cursive", fontSize: 22, color: "#FF1493", textAlign: "center", marginBottom: 6 },
    sub: { fontSize: 13, color: "#F4A0C4", textAlign: "center", marginBottom: 20 },
    btn: { width: "100%", padding: "14px", borderRadius: 50, border: "none", fontSize: 15, fontWeight: 700, fontFamily: "DM Sans, sans-serif", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 },
  };

  return (
    <div style={S.overlay} onClick={e => { if (e.target === e.currentTarget) { stopStream(); onClose(); } }}>
      <div style={S.box}>
        <canvas ref={canvasRef} style={{ display: "none" }} />
        {step === "choose" && (<>
          <div style={S.title}>Capture the Chaos</div>
          <div style={S.sub}>Take a photo and get a polaroid memory of tonight</div>
          <button onClick={() => startCamera("user")} style={{ ...S.btn, background: "#FF1493", color: "#fff" }}><SwitchCamera size={18} /> Selfie (front camera)</button>
          <button onClick={() => startCamera("environment")} style={{ ...S.btn, background: "#1A1A2E", color: "#fff", marginTop: 10 }}><Camera size={18} /> Group shot (back camera)</button>
          <button onClick={onClose} style={{ ...S.btn, background: "transparent", border: "1.5px solid #F4C0D1", color: "#D4537E", marginTop: 10 }}>Maybe later</button>
        </>)}
        {step === "preview" && (<>
          <div style={S.title}>Say cheese!</div>
          <div style={S.sub}>{facingMode === "user" ? "Selfie mode" : "Group shot mode"}</div>
          <video ref={videoRef} playsInline muted style={{ width: "100%", borderRadius: 16, aspectRatio: "3/4", objectFit: "cover", marginBottom: 16, background: "#000", transform: facingMode === "user" ? "scaleX(-1)" : "none" }} />
          <div style={{ display: "flex", justifyContent: "center", gap: 16, alignItems: "center" }}>
            <button onClick={() => { stopStream(); setStep("choose"); }} style={{ ...S.btn, width: "auto", padding: "10px 20px", background: "transparent", border: "1.5px solid #F4C0D1", color: "#D4537E" }}><X size={16} /> Cancel</button>
            <button onClick={snapPhoto} style={{ width: 72, height: 72, borderRadius: "50%", background: "#FF1493", border: "4px solid #fff", boxShadow: "0 4px 20px rgba(255,20,147,0.5)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Camera size={28} color="#fff" /></button>
            <button onClick={() => startCamera(facingMode === "user" ? "environment" : "user")} style={{ ...S.btn, width: "auto", padding: "10px 20px", background: "transparent", border: "1.5px solid #F4C0D1", color: "#D4537E" }}><FlipHorizontal size={16} /> Flip</button>
          </div>
        </>)}
        {step === "polaroid" && polaroidDataUrl && (<>
          <div style={S.title}>Your Polaroid!</div>
          <div style={S.sub}>Save this chaos for the group chat</div>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <img src={polaroidDataUrl} alt="Polaroid" style={{ width: "100%", maxWidth: 280, borderRadius: 4, boxShadow: "0 8px 32px rgba(0,0,0,0.2)" }} />
          </div>
          <button onClick={downloadPolaroid} style={{ ...S.btn, background: "#FF1493", color: "#fff" }}><Download size={18} /> Download polaroid</button>
          <button onClick={() => { setPolaroidDataUrl(null); setStep("choose"); }} style={{ ...S.btn, background: "transparent", border: "1.5px solid #F4C0D1", color: "#D4537E", marginTop: 10 }}><RotateCcw size={16} /> Retake</button>
          <button onClick={() => { stopStream(); onClose(); }} style={{ ...S.btn, background: "transparent", border: "1.5px solid #F4C0D1", color: "#D4537E", marginTop: 10 }}>Done</button>
        </>)}
      </div>
    </div>
  );
}

// ── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("setup");
  const [players, setPlayers] = useState([]);
  const [nameInput, setNameInput] = useState("");
  const [genderInput, setGenderInput] = useState("Girl");
  const [sips, setSips] = useState([]);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [deck, setDeck] = useState([]);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [locked, setLocked] = useState(false);
  const [resolvedPrompt, setResolvedPrompt] = useState("");
  const [showCamera, setShowCamera] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => { if (screen === "setup" && inputRef.current) inputRef.current.focus(); }, [screen]);

  const addPlayer = () => {
    const name = nameInput.trim();
    if (!name || players.length >= 10) return;
    setPlayers(p => [...p, { name, gender: genderInput }]);
    setNameInput("");
    inputRef.current?.focus();
  };
  const removePlayer = i => setPlayers(p => p.filter((_, idx) => idx !== i));

  const startGame = () => {
    const d = buildDeck(players);
    setDeck(d); setSips(players.map(() => 0));
    setCurrentPlayer(0); setCardIndex(0);
    setFlipped(false); setLocked(false);
    setResolvedPrompt(resolvePrompt(d[0], players, 0));
    setScreen("game");
  };

  const handleCardTap = () => {
    if (locked) return;
    if (!flipped) { setFlipped(true); }
    else {
      setLocked(true); setFlipped(false);
      setTimeout(() => {
        const next = cardIndex + 1;
        if (next >= deck.length) { setScreen("results"); setLocked(false); return; }
        const nextPlayer = (currentPlayer + 1) % players.length;
        setCardIndex(next); setCurrentPlayer(nextPlayer);
        setResolvedPrompt(resolvePrompt(deck[next], players, nextPlayer));
        setTimeout(() => setLocked(false), 300);
      }, 700);
    }
  };

  const changeSip = (i, delta) => setSips(s => s.map((v, idx) => idx === i ? Math.max(0, v + delta) : v));
  const restartGame = () => { setPlayers([]); setSips([]); setNameInput(""); setGenderInput("Girl"); setScreen("setup"); };

  const card = deck[cardIndex];
  const sortedResults = players.map((p, i) => ({ name: p.name, gender: p.gender, sips: sips[i] })).sort((a, b) => b.sips - a.sips);

  const boys = players.filter(p => p.gender === "Boy");
  const girls = players.filter(p => p.gender === "Girl");
  const estimatedDeckSize = players.length >= 2 ? buildDeck(players).length : null;
  const activeTags = players.length >= 2 ? [
    "any", "dare",
    ...(players.length >= 3 ? ["group"] : []),
    "hotseat",
    ...(boys.length >= 1 && girls.length >= 1 ? ["boygirl"] : []),
    ...(girls.length >= 2 ? ["girlgirl"] : []),
    ...(boys.length >= 2 ? ["boyboy"] : []),
  ] : [];

  return (
    <div style={{ minHeight: "100vh", background: "#FFF0F5", fontFamily: "'DM Sans', sans-serif", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Pacifico&family=DM+Sans:wght@400;500;600;700;800;900&family=Nunito:wght@700;800;900&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; background: #FFF0F5; }
        .pinput::placeholder { color: #F4A0C4; }
        .pinput:focus { outline: none; border-color: #FF1493; background: #fff; }
        .g-btn { cursor: pointer; transition: all 0.15s; border: 2px solid #F4C0D1; border-radius: 50px; padding: 7px 16px; font-size: 13px; font-family: 'DM Sans', sans-serif; font-weight: 700; background: #FFF5F9; color: #D4537E; display: inline-flex; align-items: center; gap: 5px; }
        .g-btn.on { background: #FF1493; color: #fff; border-color: #FF1493; }
        .card-tap { cursor: pointer; -webkit-tap-highlight-color: transparent; user-select: none; transition: transform 0.1s ease; }
        .card-tap:active { transform: scale(0.97); }
        .sip-btn { width: 32px; height: 32px; border-radius: 50%; border: 2px solid #F4C0D1; background: transparent; color: #FF1493; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: background 0.15s; }
        .sip-btn:active { background: #FBEAF0; }
        @keyframes floatIn { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes dealIn { from{opacity:0;transform:rotateY(-20deg) translateY(24px) scale(0.94)} to{opacity:1;transform:rotateY(0) translateY(0) scale(1)} }
        @keyframes fadeRow { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        .float-in { animation: floatIn 0.5s cubic-bezier(.22,1,.36,1) both; }
        .deal-in { animation: dealIn 0.5s cubic-bezier(.22,1,.36,1) both; }
        .fade-row { animation: fadeRow 0.4s cubic-bezier(.22,1,.36,1) both; }
      `}</style>

      {/* BG blobs */}
      <div style={{ position: "fixed", inset: 0, overflow: "hidden", zIndex: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: -80, right: -80, width: 300, height: 300, borderRadius: "50%", background: "#FF1493", opacity: 0.07 }} />
        <div style={{ position: "absolute", bottom: -60, left: -60, width: 240, height: 240, borderRadius: "50%", background: "#FF85C2", opacity: 0.09 }} />
      </div>

      {showCamera && <PolaroidModal players={players} sips={sips} onClose={() => setShowCamera(false)} />}

      <div style={{ position: "relative", zIndex: 1, maxWidth: 480, margin: "0 auto", padding: "28px 16px 56px", display: "flex", flexDirection: "column", alignItems: "center" }}>

        {/* ── SETUP ── */}
        {screen === "setup" && (
          <div className="float-in" style={{ width: "100%", maxWidth: 420 }}>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
                <div style={{ width: 76, height: 76, borderRadius: "50%", background: "linear-gradient(135deg,#FF3DAA,#CC006E)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 28px rgba(255,20,147,0.4)" }}>
                  <Wine size={36} color="#fff" strokeWidth={1.5} />
                </div>
              </div>
              <div style={{ fontFamily: "Pacifico, cursive", fontSize: 40, color: "#FF1493", lineHeight: 1.1 }}>Bottomless</div>
              <div style={{ fontFamily: "Pacifico, cursive", fontSize: 20, color: "#D4537E", marginTop: 2 }}>Brunch Card Game</div>
              <div style={{ fontSize: 11, color: "#F4A0C4", letterSpacing: 2, textTransform: "uppercase", marginTop: 10 }}>spill it · sip it · survive it</div>
            </div>

            <div style={{ background: "#fff", borderRadius: 20, border: "1.5px solid #F4C0D1", padding: "20px 20px 16px", marginBottom: 16 }}>
              <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "#F4A0C4", marginBottom: 12, fontWeight: 700 }}>Who's playing?</div>
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 12, color: "#F4A0C4", marginBottom: 7, display: "flex", alignItems: "center", gap: 4 }}>
                  <Sparkles size={12} color="#F4A0C4" /> Gender (unlocks spicy gendered cards)
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {GENDERS.map(g => (
                    <button key={g} className={`g-btn${genderInput === g ? " on" : ""}`} onClick={() => setGenderInput(g)}>
                      {GENDER_EMOJI[g]} {g}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                <input ref={inputRef} className="pinput" value={nameInput}
                  onChange={e => setNameInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addPlayer()}
                  placeholder="Enter a name..." maxLength={18}
                  style={{ flex: 1, padding: "11px 16px", borderRadius: 50, border: "1.5px solid #F4C0D1", fontSize: 15, fontFamily: "DM Sans, sans-serif", background: "#FFF5F9", color: "#993556" }} />
                <button onClick={addPlayer} style={{ width: 46, height: 46, borderRadius: "50%", background: "#FF1493", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 14px rgba(255,20,147,0.35)" }}>
                  <Plus size={20} color="#fff" strokeWidth={2.5} />
                </button>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, minHeight: 40, marginBottom: 8 }}>
                {players.map((p, i) => (
                  <div key={i} style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "#FBEAF0", color: "#993556", borderRadius: 50, padding: "6px 12px 6px 14px", fontSize: 13, fontWeight: 600, border: "1px solid #F4C0D1" }}>
                    <span style={{ fontSize: 11 }}>{GENDER_EMOJI[p.gender]}</span>
                    <span>{p.name}</span>
                    <span onClick={() => removePlayer(i)} style={{ cursor: "pointer", display: "flex", alignItems: "center", color: "#FF1493", marginLeft: 2 }}>
                      <X size={13} strokeWidth={2.5} />
                    </span>
                  </div>
                ))}
                {players.length === 0 && (
                  <div style={{ color: "#F4A0C4", fontSize: 13, padding: "8px 0", display: "flex", alignItems: "center", gap: 6 }}>
                    <Users size={14} color="#F4A0C4" /> Add at least 2 players to start
                  </div>
                )}
              </div>

              {activeTags.length > 0 && (
                <div style={{ marginTop: 8, paddingTop: 10, borderTop: "1px solid #F4C0D1" }}>
                  <div style={{ fontSize: 10, color: "#F4A0C4", letterSpacing: 1, textTransform: "uppercase", marginBottom: 8, display: "flex", alignItems: "center", gap: 4 }}>
                    <Sparkles size={10} color="#F4A0C4" /> Cards unlocked · {estimatedDeckSize} cards
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {ALL_COMBO_TAGS.filter(t => activeTags.includes(t.key)).map(t => {
                      const Icon = t.icon;
                      return (
                        <span key={t.key} style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", borderRadius: 50, fontSize: 11, fontWeight: 700, background: "#FBEAF0", color: "#D4537E", border: "1px solid #F4C0D1" }}>
                          <Icon size={10} /> {t.label}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <button onClick={startGame} disabled={players.length < 2}
              style={{ width: "100%", padding: "16px 20px", borderRadius: 50, background: "linear-gradient(135deg,#FF3DAA,#CC006E)", border: "none", color: "#fff", fontSize: 17, fontWeight: 800, fontFamily: "DM Sans, sans-serif", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: players.length >= 2 ? "0 6px 20px rgba(255,20,147,0.4)" : "none", opacity: players.length < 2 ? 0.45 : 1 }}>
              <Wine size={18} /> Let's play babe
            </button>
            <div style={{ textAlign: "center", marginTop: 12, color: "#F4A0C4", fontSize: 12 }}>spicy edition · take it personally</div>

            <div style={{ marginTop: 28, paddingTop: 20, borderTop: "1px solid #F4C0D1", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "#F4A0C4", fontWeight: 700 }}>created by</div>
              <div style={{ fontFamily: "Pacifico, cursive", fontSize: 22, color: "#FF1493" }}>sarah a.</div>
              <img src="images/qr-code.png" alt="pang kape q lang hehe"
                style={{ width: 90, height: 90, borderRadius: 12, border: "2px solid #F4C0D1", objectFit: "cover", boxShadow: "0 4px 12px rgba(255,20,147,0.12)" }}
                onError={e => { e.currentTarget.style.display = "none"; }} />
              <div style={{ fontSize: 11, color: "#F4A0C4" }}>pang kape q lang hehe</div>
            </div>
          </div>
        )}

        {/* ── GAME ── */}
        {screen === "game" && card && (
          <div style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <button onClick={() => setScreen("setup")} style={{ display: "flex", alignItems: "center", gap: 6, color: "#F4A0C4", fontSize: 13, fontFamily: "DM Sans, sans-serif", background: "none", border: "none", padding: 0, cursor: "pointer", fontWeight: 600 }}>
                <Home size={14} /> Home
              </button>
              <div style={{ fontSize: 12, color: "#F4A0C4", fontWeight: 600, background: "#fff", padding: "4px 14px", borderRadius: 50, border: "1px solid #F4C0D1" }}>{cardIndex + 1} / {deck.length}</div>
            </div>

            {/* Player bar */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, padding: "13px 20px", background: "#fff", borderRadius: 50, border: "1.5px solid #F4C0D1" }}>
              <div>
                <span style={{ fontSize: 10, color: "#F4A0C4", letterSpacing: 1.2, textTransform: "uppercase", display: "block", marginBottom: 1 }}>it's your turn</span>
                <span style={{ fontSize: 19, fontWeight: 800, color: "#D4537E", fontFamily: "Nunito, DM Sans, sans-serif" }}>
                  {GENDER_EMOJI[players[currentPlayer]?.gender]} {players[currentPlayer]?.name}
                </span>
              </div>
              {card.label && (
                <div style={{
                  background: card.style === "dark" ? "#1A1A2E" : card.style === "red" ? "#CC0000" : "#FF1493",
                  color: "#fff", fontSize: 9, fontWeight: 800, letterSpacing: 1.5,
                  textTransform: "uppercase", padding: "5px 12px", borderRadius: 50,
                  display: "flex", alignItems: "center", gap: 4,
                }}>
                  {card.style === "dark" ? <Zap size={10} /> : card.style === "red" ? <Flame size={10} /> : <Heart size={10} />}
                  {card.label}
                </div>
              )}
            </div>

            <div className="card-tap deal-in" key={cardIndex} onClick={handleCardTap}>
              <GameCard card={card} resolvedPrompt={resolvedPrompt} flipped={flipped} />
            </div>

            {/* Sip tracker */}
            <div style={{ background: "#fff", borderRadius: 20, border: "1.5px solid #F4C0D1", padding: "18px 18px 14px", marginTop: 16 }}>
              <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "#F4A0C4", marginBottom: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 4 }}>
                <Wine size={11} color="#F4A0C4" /> Sip tracker
              </div>
              {players.map((p, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "9px 12px", borderRadius: 12, marginBottom: 4,
                  background: i === currentPlayer ? "#FBEAF0" : "transparent",
                  border: `1px solid ${i === currentPlayer ? "#F4C0D1" : "transparent"}`,
                  transition: "background 0.2s",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: i === currentPlayer ? "#FF1493" : "#F4C0D1" }} />
                    <span style={{ fontSize: 13, fontWeight: 600, color: i === currentPlayer ? "#993556" : "#D4537E" }}>
                      {GENDER_EMOJI[p.gender]} {p.name}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <button className="sip-btn" onClick={() => changeSip(i, -1)}><Minus size={14} strokeWidth={2.5} /></button>
                    <span style={{ fontSize: 17, fontWeight: 800, color: "#FF1493", minWidth: 26, textAlign: "center" }}>{sips[i]}</span>
                    <button className="sip-btn" onClick={() => changeSip(i, 1)}><Plus size={14} strokeWidth={2.5} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── RESULTS ── */}
        {screen === "results" && (
          <div className="float-in" style={{ width: "100%", maxWidth: 420 }}>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg,#FF3DAA,#CC006E)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 28px rgba(255,20,147,0.4)" }}>
                  <Trophy size={32} color="#fff" strokeWidth={1.5} />
                </div>
              </div>
              <div style={{ fontFamily: "Pacifico, cursive", fontSize: 36, color: "#FF1493" }}>Game over!</div>
              <div style={{ fontSize: 11, color: "#F4A0C4", letterSpacing: 2, textTransform: "uppercase", marginTop: 6 }}>here's who drank the most</div>
            </div>

            <div style={{ background: "linear-gradient(135deg,#FF3DAA,#CC006E)", borderRadius: 20, padding: "18px 22px", marginBottom: 14, display: "flex", alignItems: "center", gap: 14, boxShadow: "0 8px 24px rgba(255,20,147,0.3)" }}>
              <div style={{ width: 50, height: 50, borderRadius: "50%", background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Camera size={22} color="#fff" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ color: "#fff", fontWeight: 800, fontSize: 15, marginBottom: 3 }}>Get your polaroid!</div>
                <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 12, lineHeight: 1.4 }}>Take a group pic and download it as a polaroid memory</div>
              </div>
            </div>
            <button onClick={() => setShowCamera(true)} style={{ width: "100%", padding: "15px", borderRadius: 50, background: "linear-gradient(135deg,#FF3DAA,#CC006E)", border: "none", color: "#fff", fontSize: 16, fontWeight: 800, fontFamily: "DM Sans, sans-serif", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: "0 6px 20px rgba(255,20,147,0.35)", marginBottom: 18 }}>
              <Camera size={18} /> Take a polaroid photo
            </button>

            <div style={{ background: "#fff", borderRadius: 20, border: "1.5px solid #F4C0D1", padding: "18px 18px 14px", marginBottom: 14 }}>
              {sortedResults.map((p, i) => (
                <div key={i} className="fade-row" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "11px 14px", borderRadius: 14, marginBottom: 6, background: i === 0 ? "#FBEAF0" : "transparent", animationDelay: `${i * 0.07}s` }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: i === 0 ? "#FF1493" : "#F4C0D1", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800 }}>
                      {i === 0 ? <Crown size={16} color="#fff" /> : <span style={{ fontSize: 13, color: "#993556" }}>{i + 1}</span>}
                    </div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: "#993556" }}>{GENDER_EMOJI[p.gender]} {p.name}</div>
                      {i === 0 && <div style={{ fontSize: 10, color: "#FF1493", letterSpacing: 0.8, fontWeight: 700 }}>★ MOST SIPS</div>}
                    </div>
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: "#FF1493" }}>{p.sips} sips</div>
                </div>
              ))}
            </div>

            <button onClick={restartGame} style={{ width: "100%", padding: "15px", borderRadius: 50, background: "linear-gradient(135deg,#FF3DAA,#CC006E)", border: "none", color: "#fff", fontSize: 16, fontWeight: 800, fontFamily: "DM Sans, sans-serif", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: "0 6px 20px rgba(255,20,147,0.35)" }}>
              <RefreshCw size={17} /> Play again
            </button>
            <button onClick={() => setScreen("setup")} style={{ width: "100%", marginTop: 10, padding: "15px", borderRadius: 50, background: "transparent", border: "1.5px solid #F4C0D1", color: "#D4537E", fontSize: 16, fontWeight: 700, fontFamily: "DM Sans, sans-serif", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <Home size={17} /> Back to home
            </button>

            <div style={{ textAlign: "center", marginTop: 24, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "#F4A0C4", fontWeight: 700 }}>created by</div>
              <div style={{ fontFamily: "Pacifico, cursive", fontSize: 18, color: "#FF1493" }}>sarah a.</div>
              <img src="images/qr-code.png" alt="QR Code"
                style={{ width: 70, height: 70, borderRadius: 10, border: "2px solid #F4C0D1", objectFit: "cover" }}
                onError={e => { e.currentTarget.style.display = "none"; }} />
              <div style={{ color: "#F4A0C4", fontSize: 11 }}>drink responsibly · stay hydrated · eat your brunch</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
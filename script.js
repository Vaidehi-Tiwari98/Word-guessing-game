const fourLetterWords = [
  "able", "acid", "aged", "also", "area", "army", "away", "baby", "back", "ball",
  "band", "bank", "base", "bath", "bear", "beat", "beef", "been", "beer", "bell",
  "belt", "best", "bill", "bird", "blow", "blue", "boat", "body", "bomb", "bond",
  "bone", "book", "boom", "born", "boss", "both", "bowl", "bulk", "burn", "bush",
  "busy", "cafe", "cake", "call", "calm", "came", "camp", "card", "care", "cart",
  "case", "cash", "cast", "cave", "cell", "chat", "chip", "city", "clan", "clap",
  "clay", "clip", "club", "coal", "coat", "code", "cold", "come", "cook", "cool",
  "cope", "copy", "core", "cost", "crew", "crop", "dark", "data", "date", "dawn",
  "days", "dead", "deal", "dear", "debt", "deck", "deep", "deer", "desk", "dial",
  "diet", "dime", "dirt", "disc", "disk", "dive", "dock", "does", "doll", "dome",
  "done", "doom", "door", "dose", "down", "drag", "draw", "drop", "drug", "drum",
  "dual", "duck", "dump", "dust", "duty", "each", "earn", "ease", "east", "easy",
  "edge", "edit", "else", "even", "ever", "evil", "exit", "face", "fact", "fade",
  "fail", "fair", "fake", "fall", "fame", "fang", "farm", "fast", "fate", "fear",
  "feed", "feel", "feet", "fell", "felt", "file", "fill", "film", "find", "fine",
  "fire", "firm", "fish", "fist", "five", "flag", "flat", "flip", "flow", "fold",
  "folk", "fond", "food", "fool", "foot", "ford", "form", "fort", "foul", "four",
  "free", "frog", "fuel", "full", "fund", "fuse", "gain", "game", "gang", "gate",
  "gave", "gear", "gene", "gift", "girl", "give", "glad", "goal", "goat", "gold",
  "golf", "gone", "good", "grab", "gray", "grew", "grey", "grin", "grow", "gulf",
  "guts", "hail", "hair", "half", "hall", "hand", "hang", "hard", "harm", "hate",
  "have", "hawk", "head", "heal", "hear", "heat", "heck", "held", "hell", "help",
  "herb", "here", "hero", "hide", "high", "hike", "hill", "hint", "hire", "hold",
  "hole", "holy", "home", "hood", "hook", "hope", "horn", "host", "hour", "huge",
  "hunt", "hurt", "idea", "idle", "idol", "inch", "info", "into", "iron", "item",
  "jack", "jail", "jazz", "jeep", "join", "joke", "jolt", "jump", "jury", "just",
  "keen", "keep", "kept", "kick", "kill", "kind", "king", "kiss", "kite", "knee",
  "knew", "knit", "know", "lace", "lack", "lady", "laid", "lake", "lamb", "lamp",
  "land", "lane", "last", "late", "lead", "leaf", "leak", "lean", "leap", "left",
  "lend", "less", "life", "lift", "like", "limb", "line", "link", "list", "live",
  "load", "loan", "lock", "logo", "long", "look", "loop", "lose", "loss", "lost",
  "loud", "love", "luck", "made", "mail", "main", "make", "male", "many", "mark",
  "mass", "mate", "math", "meal", "mean", "meat", "meet", "melt", "menu", "mere",
  "mess", "mile", "milk", "mind", "mine", "miss", "mode", "mood", "moon", "more",
  "most", "move", "much", "must", "name", "navy", "near", "neck", "need", "nest",
  "news", "next", "nice", "nick", "nine", "node", "none", "noon", "norm", "nose",
  "note", "okay", "once", "only", "open", "oral", "oven", "over", "pace", "pack",
  "page", "paid", "pain", "pair", "palm", "park", "part", "pass", "past", "path",
  "peak", "pick", "pile", "pink", "plan", "play", "plot", "plug", "plus", "poll",
  "pool", "poor", "port", "post", "pull", "pump", "pure", "push", "race", "rack",
  "rage", "rail", "rain", "rank", "rare", "rate", "read", "real", "rear", "rest",
  "rice", "rich", "ride", "ring", "rise", "risk", "road", "rock", "role", "roof",
  "room", "root", "rope", "rose", "rule", "rush", "safe", "said", "sail",
  "sale", "salt", "same", "sand", "save", "scan", "scar", "seat", "seed", "seek",
  "seem", "seen", "self", "sell", "send", "sent", "sets", "ship", "shoe", "shop",
  "shot", "show", "shut", "side", "sign", "silk", "sing", "sink", "size", "skin",
  "skip", "slam", "slip", "slow", "snap", "snow", "soap", "soft", "soil", "sold",
  "sole", "some", "song", "soon", "sort", "soul", "spin", "spot", "star", "stay"
];

console.log(fourLetterWords.length);

let maxtime = 30;
let countdown = maxtime;
let randomWord;
let score = 0;
const timerElement = document.getElementById("timer");
timerElement.innerText = maxtime;

document.getElementById("startButton").addEventListener("click", startGame);
document.getElementById("resetButton").addEventListener("click", resetGame);
document.getElementById("submitButton").addEventListener("click", Submit);
document.addEventListener("keydown", handleKeyPress);

function startGame() {
  document.getElementById("startButton").disabled = true;
  document.getElementById("resetButton").disabled = false;
  document.getElementById("userInput").disabled = false;
  document.getElementById("submitButton").disabled = false;
  document.getElementById("message").innerText = "Guess the correct word..?";
  

  startTimer();
  play();

}

function startTimer() {
  const interval = setInterval(()=>{
    countdown--;
    timerElement.innerText = countdown;

    if(countdown <=0)
    {
      clearInterval(interval);
      document.getElementById("message").innerText = "Time's Up";

      document.getElementById("message").style.color = "blue";

      document.getElementById("startButton").disabled = false;
      document.getElementById("userInput").disabled = true;
      document.getElementById("resetButton").disabled = true;
      document.getElementById("submitButton").disabled = true;

    }
  }, 1000);
}

function resetGame() {
  location.reload();
}

function play() {
  document.getElementById("userInput").value = "";
  document.getElementById("userInput").focus();
  document.getElementById("message").innerText = "Guess the Correct word..";
  document.getElementById("message").style.color = "black";
  randomWord = fourLetterWords[Math.floor(Math.random() * 350)];
  let currentWord = randomWord.split("");

  for (let i = currentWord.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [currentWord[i], currentWord[j]] = [currentWord[j], currentWord[i]];
  }

  document.getElementById("letter1").innerText = currentWord[0].toUpperCase();
  document.getElementById("letter2").innerText = currentWord[1].toUpperCase();
  document.getElementById("letter3").innerText = currentWord[2].toUpperCase();
  document.getElementById("letter4").innerText = currentWord[3].toUpperCase();
}

function handleKeyPress(event) {
  const key = event.key;
  if (key === "Enter") {
    Submit();
  }
}

function Submit() {
  if (countdown <= 0 || countdown >= maxtime) {
    return;
  }

  if (document.getElementById("userInput").value === randomWord) {
    score++;
    document.getElementById("score").innerText = score;
    document.getElementById("message").innerText = "Correct Guess";
    document.getElementById("message").style.color = "Green";
    setTimeout(play, 500);
  } else {
    document.getElementById("userInput").value = "";
    document.getElementById("userInput").focus();
    document.getElementById("message").innerText = "Incorrect Guess";
    document.getElementById("message").style.color = "red";
  }
}
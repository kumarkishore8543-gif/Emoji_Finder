const EMOJI_API = "https://cdn.jsdelivr.net/npm/emoji.json/emoji.json";

const fallbackEmojis = [
  { emoji: "😊", name: "Smiling face", description: "A warm, happy face used to show joy, friendliness, or approval.", category: "Smileys", tags: "happy smile friendly" },
  { emoji: "😂", name: "Face with tears of joy", description: "Laughing so hard that tears show. Used for something very funny.", category: "Smileys", tags: "laugh cry funny joke" },
  { emoji: "🥰", name: "Smiling face with hearts", description: "A feeling of loving warmth, affection, admiration, or appreciation.", category: "Smileys", tags: "love heart affectionate" },
  { emoji: "😎", name: "Smiling face with sunglasses", description: "A confident, cool, or relaxed reaction.", category: "Smileys", tags: "cool sunglasses confident" },
  { emoji: "🤔", name: "Thinking face", description: "Shows thought, curiosity, doubt, or a decision being considered.", category: "Smileys", tags: "think wonder question" },
  { emoji: "😭", name: "Loudly crying face", description: "Expresses intense sadness, grief, or overwhelming emotion.", category: "Smileys", tags: "cry sad tears emotional" },
  { emoji: "😴", name: "Sleeping face", description: "Shows sleepiness, rest, boredom, or being exhausted.", category: "Smileys", tags: "sleep tired bed" },
  { emoji: "😢", name: "Crying face", description: "A gentle sad face used for disappointment or sorrow.", category: "Smileys", tags: "sad cry tear" },
  { emoji: "😡", name: "Enraged face", description: "Expresses anger, frustration, irritation, or outrage.", category: "Smileys", tags: "angry mad rage" },
  { emoji: "🥳", name: "Partying face", description: "Celebration, birthdays, parties, and happy milestones.", category: "Smileys", tags: "party celebrate birthday" },
  { emoji: "👋", name: "Waving hand", description: "Used to say hello, goodbye, or get someone's attention.", category: "Gestures", tags: "wave hello goodbye" },
  { emoji: "👍", name: "Thumbs up", description: "A sign of approval, agreement, encouragement, or success.", category: "Gestures", tags: "yes approve good like" },
  { emoji: "👏", name: "Clapping hands", description: "Shows applause, praise, congratulations, or appreciation.", category: "Gestures", tags: "applause praise congrats" },
  { emoji: "🙏", name: "Folded hands", description: "Represents thanks, prayer, hope, or a polite request.", category: "Gestures", tags: "please thanks pray" },
  { emoji: "✌️", name: "Victory hand", description: "A relaxed sign for victory, peace, or positivity.", category: "Gestures", tags: "peace victory two" },
  { emoji: "🤝", name: "Handshake", description: "Represents agreement, partnership, greeting, or a deal.", category: "Gestures", tags: "deal agreement hello" },
  { emoji: "💪", name: "Flexed biceps", description: "Symbolizes strength, determination, exercise, or support.", category: "Gestures", tags: "strong strength muscle" },
  { emoji: "🫶", name: "Heart hands", description: "A loving gesture used to express care and affection.", category: "Gestures", tags: "love heart care" },
  { emoji: "🐶", name: "Dog face", description: "A friendly dog face used for pets, loyalty, or playfulness.", category: "Animals", tags: "dog puppy pet" },
  { emoji: "🐱", name: "Cat face", description: "A cat face for pets, cuteness, or a mischievous mood.", category: "Animals", tags: "cat kitty pet" },
  { emoji: "🦊", name: "Fox face", description: "A clever fox associated with wit, fun, or nature.", category: "Animals", tags: "fox clever wild" },
  { emoji: "🐼", name: "Panda face", description: "A cute panda often used for calmness, cuddles, or cuteness.", category: "Animals", tags: "panda cute bear" },
  { emoji: "🦋", name: "Butterfly", description: "Represents beauty, transformation, nature, or new beginnings.", category: "Animals", tags: "butterfly nature beauty" },
  { emoji: "🍕", name: "Pizza", description: "Pizza represents a favorite meal, casual dining, or sharing food.", category: "Food", tags: "pizza food snack" },
  { emoji: "🍓", name: "Strawberry", description: "A fresh fruit associated with sweetness, summer, or desserts.", category: "Food", tags: "fruit berry sweet" },
  { emoji: "🍩", name: "Doughnut", description: "A sweet treat used for snacks, breakfast, or indulgence.", category: "Food", tags: "donut sweet dessert" },
  { emoji: "☕", name: "Hot beverage", description: "Coffee or tea for breaks, mornings, warmth, or conversation.", category: "Food", tags: "coffee tea drink" },
  { emoji: "💡", name: "Light bulb", description: "An idea, invention, useful insight, or sudden realization.", category: "Objects", tags: "idea thought bulb" },
  { emoji: "🎁", name: "Wrapped gift", description: "A present used for birthdays, holidays, surprises, or giving.", category: "Objects", tags: "gift present surprise" },
  { emoji: "❤️", name: "Red heart", description: "The classic symbol of love, affection, care, or support.", category: "Objects", tags: "love heart red" }
];

let emojis = [];
let activeCategory = "All";
let currentEmoji = null;

const grid = document.getElementById("emojiGrid");
const searchInput = document.getElementById("searchInput");
const pageTitle = document.getElementById("pageTitle");
const emojiCount = document.getElementById("emojiCount");
const selectedEmoji = document.getElementById("selectedEmoji");
const selectedName = document.getElementById("selectedName");
const selectedDescription = document.getElementById("selectedDescription");
const selectedCategory = document.getElementById("selectedCategory");
const copyButton = document.getElementById("copyButton");
const toast = document.getElementById("toast");

function categoryForApiItem(item) {
  const category = `${item.category || ""} ${item.group || ""}`.toLowerCase();
  if (category.includes("smile") || category.includes("face") || category.includes("emotion") || category.includes("person")) return "Smileys";
  if (category.includes("hand") || category.includes("body") || category.includes("gesture")) return "Gestures";
  if (category.includes("animal") || category.includes("nature") || category.includes("plant")) return "Animals";
  if (category.includes("food") || category.includes("drink") || category.includes("meal")) return "Food";
  return "Objects";
}

function titleFromApiName(name) {
  return name
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function emojiFromApiItem(item) {
  if (item.char) return item.char;
  if (item.emoji) return item.emoji;
  return "";
}

async function loadEmojis() {
  emojiCount.textContent = "Loading emojis…";
  grid.innerHTML = '<div class="empty-state">Loading live emoji data…</div>';

  try {
    const response = await fetch(EMOJI_API, { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error(`API returned ${response.status}`);

    const data = await response.json();
    emojis = data
      .map((item) => {
        const name = titleFromApiName(item.name || "Unnamed emoji");
        const category = categoryForApiItem(item);
        return {
          emoji: emojiFromApiItem(item),
          name,
          description: `${name}. A commonly used emoji for expression and communication.`,
          category,
          tags: `${name} ${item.category || ""} ${item.group || ""}`
        };
      })
      .filter((item) => item.emoji)
      .filter((item, index, collection) => collection.findIndex((candidate) => candidate.emoji === item.emoji) === index)
      .slice(0, 240);

    if (!emojis.length) throw new Error("API returned no emoji characters");
  } catch (error) {
    console.warn("Emoji API unavailable; using fallback data.", error);
    emojis = fallbackEmojis;
  }

  currentEmoji = emojis[0];
  selectEmoji(currentEmoji);
}

function renderEmojis() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = emojis.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const searchable = `${item.name} ${item.description} ${item.category} ${item.tags}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });

  emojiCount.textContent = `${filtered.length} emoji${filtered.length === 1 ? "" : "s"}`;
  grid.innerHTML = "";

  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state">No emojis found.<br>Try another search.</div>';
    return;
  }

  filtered.forEach((item) => {
    const button = document.createElement("button");
    button.className = `emoji-button${item.emoji === currentEmoji?.emoji ? " selected" : ""}`;
    button.textContent = item.emoji;
    button.setAttribute("aria-label", `Select ${item.name}`);
    button.addEventListener("click", () => selectEmoji(item));
    grid.appendChild(button);
  });
}

function selectEmoji(item) {
  currentEmoji = item;
  selectedEmoji.textContent = item.emoji;
  selectedName.textContent = item.name;
  selectedDescription.textContent = item.description;
  selectedCategory.textContent = item.category;
  renderEmojis();
}

document.querySelectorAll(".category").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".category.active").classList.remove("active");
    button.classList.add("active");
    activeCategory = button.dataset.category;
    pageTitle.textContent = activeCategory === "All" ? "Explore emojis" : activeCategory;
    document.querySelector(".sidebar").classList.remove("open");
    renderEmojis();
  });
});

searchInput.addEventListener("input", renderEmojis);

copyButton.addEventListener("click", async () => {
  if (!currentEmoji) return;
  try {
    await navigator.clipboard.writeText(currentEmoji.emoji);
  } catch (_) {
    const textArea = document.createElement("textarea");
    textArea.value = currentEmoji.emoji;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand("copy");
    textArea.remove();
  }
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1600);
});

document.getElementById("shuffleButton").addEventListener("click", () => {
  if (!emojis.length) return;
  selectEmoji(emojis[Math.floor(Math.random() * emojis.length)]);
});

document.querySelector(".mobile-menu").addEventListener("click", () => {
  document.querySelector(".sidebar").classList.toggle("open");
});

loadEmojis();

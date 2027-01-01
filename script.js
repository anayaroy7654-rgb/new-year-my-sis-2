if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

const pages = document.getElementById("pages");
const letters = document.getElementById("letters");
const openButton = document.getElementById("openButton");
const letterAudio = document.getElementById("letterAudio");
const coverAudio = document.getElementById("coverAudio");
const nextCategoryButton = document.getElementById("nextCategoryButton");
const letterTrack = document.querySelector(".letters-grid");
const letterCards = [...letterTrack.children];
const letterAudioSources = [
  "assets/moderator-theme.mp3",
  "assets/team-members-theme.mp3",
  "assets/readers-theme.mp3",
];
const letterGroupNames = ["Moderator Team", "Team Members", "All Members and Readers"];
const stars = document.getElementById("stars");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const letterScreenDuration = 30000;
const teamMemberScreenDuration = 120000;
const teamMemberPause = 24000;
const teamMemberScrollInset = 64;
let currentLetterIndex = 0;
let autoAdvanceTimer;
let teamMemberScrollTimer;
let lettersOpen = false;
let currentAudioSource = "";

function stopTeamMemberScroll() {
  window.clearTimeout(teamMemberScrollTimer);
}

function startTeamMemberScroll() {
  stopTeamMemberScroll();
  if (reduceMotion.matches) return;

  const teamMemberGroup = document.querySelector(".team-member-group");
  const memberCards = [...teamMemberContainer.querySelectorAll(".member-letter")];
  const groupPaddingTop = Number.parseFloat(getComputedStyle(teamMemberGroup).paddingTop);
  const nextRowCards = [memberCards[2], memberCards[4]].filter(Boolean);
  let rowIndex = 0;

  function showNextMemberRow() {
    if (!lettersOpen || currentLetterIndex !== 1) return;

    if (rowIndex < nextRowCards.length) {
      const card = nextRowCards[rowIndex];
      const groupTop = teamMemberGroup.getBoundingClientRect().top;
      const cardTop = card.getBoundingClientRect().top;
      const targetTop =
        teamMemberGroup.scrollTop +
        cardTop -
        groupTop -
        teamMemberGroup.clientTop -
        groupPaddingTop -
        teamMemberScrollInset;

      teamMemberGroup.scrollTo({ top: targetTop, behavior: "smooth" });
      rowIndex += 1;
      teamMemberScrollTimer = window.setTimeout(showNextMemberRow, teamMemberPause);
      return;
    }

    teamMemberGroup.scrollTo({
      top: teamMemberGroup.scrollHeight,
      behavior: "smooth",
    });
  }

  teamMemberScrollTimer = window.setTimeout(showNextMemberRow, teamMemberPause);
}

function playLetterAudio(index) {
  const nextSource = letterAudioSources[index];
  if (currentAudioSource !== nextSource) {
    letterAudio.pause();
    letterAudio.src = nextSource;
    letterAudio.load();
    currentAudioSource = nextSource;
  }
  letterAudio.play().catch(() => {});
}

function showLetter(index) {
  stopTeamMemberScroll();
  currentLetterIndex = Math.max(0, Math.min(index, letterCards.length - 1));
  letterTrack.style.transform = `translateX(-${currentLetterIndex * 100 / letterCards.length}%)`;
  nextCategoryButton.setAttribute(
    "aria-label",
    `Go to ${letterGroupNames[(currentLetterIndex + 1) % letterGroupNames.length]}`
  );
  const isLastLetter = currentLetterIndex === letterCards.length - 1;
  nextCategoryButton.hidden = isLastLetter;
  nextCategoryButton.style.display = isLastLetter ? "none" : "inline-flex";
  letterCards.forEach((card, cardIndex) => {
    card.setAttribute("aria-hidden", String(cardIndex !== currentLetterIndex));
    if (cardIndex !== currentLetterIndex) card.scrollTop = 0;
  });
  if (lettersOpen) {
    playLetterAudio(currentLetterIndex);
    if (currentLetterIndex === 1) startTeamMemberScroll();
  }
}

function scheduleAutoAdvance() {
  window.clearTimeout(autoAdvanceTimer);
  if (!pages.classList.contains("is-letters-open")) return;

  const screenDuration =
    currentLetterIndex === 1 ? teamMemberScreenDuration : letterScreenDuration;
  autoAdvanceTimer = window.setTimeout(() => {
    if (currentLetterIndex < letterCards.length - 1) {
      showLetter(currentLetterIndex + 1);
      scheduleAutoAdvance();
      return;
    }

    resetToCover();
  }, screenDuration);
}

function resetToCover() {
  window.clearTimeout(autoAdvanceTimer);
  lettersOpen = false;
  letterAudio.pause();
  coverAudio.pause();
  coverAudio.currentTime = 0;
  coverAudio.play().catch(() => {});
  letterAudio.removeAttribute("src");
  letterAudio.load();
  currentAudioSource = "";
  pages.classList.remove("is-letters-open");
  pages.scrollTop = 0;
  letters.scrollTop = 0;
  showLetter(0);
}

resetToCover();
window.addEventListener("pageshow", resetToCover);

const memberLetters = [
  {
    greeting: "প্রিয় Mrinalini Mujundar ,",
    role: "Team Member",
    paragraphs: [
      "তোমার আন্তরিকতা, অংশগ্রহণ এবং সবার সঙ্গে সহযোগিতার মনোভাব সত্যিই প্রশংসনীয়। তোমার উপস্থিতি আমাদের পথচলাকে আনন্দময় করে তোলে।",
      "নিজের ব্যস্ততার মাঝেও সময় দেওয়া ও নিজের মতো করে পাশে থাকা—এসব ছোট বিষয়ই অনেক বড় হয়ে ওঠে। তোমার সঙ্গে কাটানো সুন্দর মুহূর্তগুলো মনে থাকবে।",
      "তোমার সদয় ব্যবহার এবং মনোযোগ দিয়ে কথা শোনার গুণটি তোমাকে আরও আপন করে তোলে।",
      "সামনের দিনগুলো নতুন সম্ভাবনা, আনন্দ ও সাফল্যে ভরে উঠুক। নিজের লক্ষ্যগুলোর দিকে আত্মবিশ্বাস নিয়ে এগিয়ে যাও।"
    ]
  },
  {
    greeting: "প্রিয় GH Bonna ,",
    role: "Team Member",
    paragraphs: [
      "তোমার সহজ-সরল উপস্থিতি ও আন্তরিক অংশগ্রহণ আমাদের আলাপগুলোকে আরও প্রাণবন্ত করে তোলে। তোমার নিজস্ব পরিচয় ও সুন্দর মনোভাব সত্যিই প্রশংসার যোগ্য।",
      "একসঙ্গে কাটানো ছোট ছোট মুহূর্তগুলোই একসময় সুন্দর স্মৃতি হয়ে থাকে। আমাদের বন্ধুত্ব, পারস্পরিক সম্মান ও সহযোগিতা সব সময় অটুট থাকুক।",
      "তোমার হাসিখুশি স্বভাব আর প্রাণবন্ত কথাবার্তা সবার মনে ভালো লাগা তৈরি করে।",
      "তোমার প্রতিটি ভালো উদ্যোগ সফল হোক, স্বপ্নগুলো পূরণের পথে এগিয়ে যাক এবং ব্যক্তিগত জীবনেও সুন্দর সময় আসুক।"
    ]
  },
  {
    greeting: "প্রিয় Amir Hamja আপু,",
    role: "Team Member",
    paragraphs: [
      "মানুষের মধ্যে পারস্পরিক শ্রদ্ধা ও সহযোগিতাই যেকোনো সম্পর্ককে সুন্দর করে তোলে। আপনার সঙ্গে পরিচয় ও একসঙ্গে কাজ করার সুযোগ আমাদের জন্য আনন্দের।",
      "আপনার উপস্থিতি ও অংশগ্রহণের জন্য আন্তরিক শুভেচ্ছা রইল। সামনের দিনগুলোতে আমাদের যোগাযোগ আরও সুন্দর হোক, আর আমরা একে অপরের কাছ থেকে ভালো অভিজ্ঞতা ও সহযোগিতা পাই।",
      "আপনার আন্তরিকতা ও সুন্দর ব্যবহার সবসময় সম্মানের জায়গা তৈরি করে।",
      "আপনার ব্যক্তিগত জীবন, পড়াশোনা, কাজ এবং স্বপ্নের প্রতিটি ক্ষেত্রে সাফল্য আসুক। সুস্থতা, শান্তি ও আনন্দে কাটুক আপনার প্রতিটি দিন।"
    ]
  },
  {
    greeting: "প্রিয় Mehenaj Islam আপু,",
    role: "Team Member",
    paragraphs: [
      "আপনার নিজস্ব ভাবনা, আন্তরিকতা ও উপস্থিতি আমাদের আলাপগুলোকে আরও প্রাণবন্ত করে তোলে। আপনার অংশগ্রহণের জন্য রইল আন্তরিক কৃতজ্ঞতা।",
      "আপনার জন্য রইল আন্তরিক শুভেচ্ছা ও সম্মান। আমাদের মধ্যে সুন্দর যোগাযোগ, পারস্পরিক বোঝাপড়া এবং সহযোগিতার সম্পর্ক আরও দৃঢ় হোক।",
      "আপনার ইতিবাচক মনোভাব ও স্নেহপূর্ণ ব্যবহার সত্যিই অনুপ্রেরণাদায়ক।",
      "আগামী দিনগুলো আপনার জীবনে নতুন সুযোগ, সুন্দর অভিজ্ঞতা এবং কাঙ্ক্ষিত সাফল্য নিয়ে আসুক। আপনার প্রতিটি ভালো চাওয়া পূরণ হোক।"
    ]
  },
  {
    greeting: "প্রিয় SP Puja দিদি,",
    role: "Team Member",
    paragraphs: [
      "আপনার সঙ্গে পরিচিত হওয়া, একে অন্যের কাজকে সম্মান করা এবং একসঙ্গে সুন্দর স্মৃতি তৈরি করা—এসবই আমাদের পথচলাকে আনন্দময় করে তোলে।",
      "আপনার প্রতি রইল আন্তরিক শ্রদ্ধা ও শুভেচ্ছা। আমাদের যোগাযোগ সব সময় সুন্দর ও সহযোগিতাপূর্ণ থাকুক, আর পারস্পরিক সম্মান বজায় রেখে আমরা একসঙ্গে এগিয়ে যাই।",
      "আপনার অভিজ্ঞতা, স্নেহ ও সুন্দর ব্যবহারে প্রতিটি আলাপ আরও অর্থবহ হয়।",
      "আপনার জীবনে আনন্দ, শান্তি, সুস্থতা এবং সাফল্য বয়ে আসুক। আপনার স্বপ্ন ও পরিকল্পনাগুলো বাস্তবায়িত হোক—এই কামনা করি।"
    ]
  }
];

const teamMemberContainer = document.getElementById("teamMemberLetter");
const memberContainer = document.getElementById("memberLetters");

function renderMemberLetters(container, entries) {
  entries.forEach((member) => {
    const letter = document.createElement("article");
    letter.className = "member-letter";

    const heading = document.createElement("h3");
    heading.textContent = member.greeting;
    letter.appendChild(heading);

    const role = document.createElement("p");
    role.className = "member-role";
    role.textContent = member.role;
    letter.appendChild(role);

    member.paragraphs.forEach((paragraph) => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      letter.appendChild(p);
    });

    container.appendChild(letter);
  });
}

renderMemberLetters(teamMemberContainer, memberLetters);
if (memberContainer) {
  renderMemberLetters(memberContainer, []);
}

openButton.addEventListener("click", () => {
  coverAudio.pause();
  coverAudio.currentTime = 0;
  letters.scrollTop = 0;
  pages.classList.add("is-letters-open");
  lettersOpen = true;
  showLetter(0);
  scheduleAutoAdvance();
});

nextCategoryButton.addEventListener("click", () => {
  if (currentLetterIndex < letterCards.length - 1) {
    showLetter(currentLetterIndex + 1);
    scheduleAutoAdvance();
  }
});

for (let index = 0; index < 45; index += 1) {
  const star = document.createElement("span");
  star.className = "star";
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.animationDelay = `${Math.random() * 3}s`;
  star.style.animationDuration = `${2 + Math.random() * 3}s`;
  stars.appendChild(star);
}

// ✏️ EDIT EVERYTHING PERSONAL HERE – no need to touch the components.

// Builds a correct URL for files inside /public, both locally ("/")
// and on GitHub Pages ("/birthday/"). NEVER write "public/..." in src paths.
export const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const SONG = asset("music/Maha_btd_song.mp3");
export const VOICE = asset("music/voice.mp3");


// Option A: your number with country code, no + and no spaces, e.g. "919876543210"
// Option B: leave it as "" and she will pick your chat herself.
export const REPLY_NUMBER = "919121359484";

// The message that will be typed for her. She can edit it before sending.
export const REPLY_TEXT = "Thank you for the surprise, I loved it 💗";
export const NAME = "Maha";

// Birthday date, used for the live "days since" counter on the final screen.
// Put her real birth date (YYYY-MM-DD) or set to null to hide the counter.
export const BIRTH_DATE = null; // e.g. "2003-12-09"

// Photos live in /public/images. Edit captions freely.
export const PHOTOS = [
  { id: 1, file: "images/maha1.jpg", caption: "My little world 🌎", rotation: -5 },
  { id: 2, file: "images/maha2.jpg", caption: "Simply wonderful", rotation: 4 },
  { id: 3, file: "images/maha3.jpg", caption: "My favourite smile", rotation: -3 },
  { id: 4, file: "images/maha4.jpg", caption: "Forever special", rotation: 5 },
  { id: 5, file: "images/maha5.jpg", caption: "A cute moment", rotation: -4 },
  { id: 6, file: "images/maha6.jpg", caption: "My little happiness", rotation: 3 },
  { id: 7, file: "images/maha7.jpg", caption: "Your lovely charm", rotation: -5 },
  { id: 8, file: "images/maha8.jpg", caption: "Always special", rotation: 4 },
];

// New screen: "Reasons you're special". Replace with real, personal reasons –
// inside jokes and tiny details make this the most loved part.
export const REASONS = [
  "I like you so much, and I don't even know why. I just do.",
  "I love every single bike ride with you.",
  "You work so hard, and I really admire your dedication.",
  "You are going to be a great doctor one day.",
  "One day you will make your parents so proud.",
  "Our phone calls make my whole day special.",
];


// The surprise stays locked until this exact moment (India time, +05:30).
// Set to null to turn the countdown off.
export const UNLOCK_AT = "2026-12-12T00:00:00+05:30";
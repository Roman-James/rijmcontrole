// Pixelplaatjes. Gemaakt van OpenMoji (openmoji.org, CC BY-SA 4.0), verkleind tot 36 bij 36 beeldpunten in img/iconen.png.
const ICONEN="📨 🎆 🍺 🪩 🌷 🍟 🐷 🎤 🔞 🖨️ 💔 🧠 🤡 💸 🎮 🏆 💀 🛹 🐂 4️⃣ 📄 🐜 🐈 🐀 🕳️ 🌆 🏠 🐭 ✝️ 📺 🦶 🎩 🩸 🍬 🦴 🪨 1️⃣ 🌹 📦 😠 🐄 👻 😩 👄 🐶 🍑 ⚪ 🐖 🍷 🚂 🐇 🔥 ⏰ 🧱 🍋 🌙 🦢 🐓 🍌 🚰 🐑 🐒 😴 🧀 👨‍💼 🐰 🏺 🎅 🐻 🪶 ⛈️ 🤵 🌳 💭 ♨️ 🥛 👑 📱 🫘 🎵 🚪 👃 🎨 🧦 👗 🕰️ 👨‍🍳 ✋ 🏖️ 🦷 🐘 📰 👂 🎶 🛤️ 🐔 🚢 🍰 🐴 🧔 🗺️ ✂️ 🚬 🎸 💇 🌊 ☕ 🧚 2️⃣ 🚽 🦵 3️⃣ 🧞 🎿".split(' ');
const pictogram=e=>{const i=ICONEN.indexOf(e);return i<0?e:`<i class="px" style="--x:${i%16};--y:${i>>4}" aria-hidden="true"></i>`};

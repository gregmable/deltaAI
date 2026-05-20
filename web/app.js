const goalEl = document.getElementById("goal");
const copyBtn = document.getElementById("copyPrompt");
const clearBtn = document.getElementById("clearPrompt");
const runLocalBtn = document.getElementById("runLocalApp");
const openLocalBtn = document.getElementById("openLocalUrl");
const statusEl = document.getElementById("status");

function setStatus(message) {
  statusEl.textContent = message;
}

copyBtn.addEventListener("click", async () => {
  const userGoal = goalEl.value.trim();
  if (!userGoal) {
    setStatus("Add a request before copying.");
    return;
  }

  const prompt = [
    "Use Delta SkyMiles Expert as primary agent.",
    "Delegate to Sky Club Access and Benefits Subagent for lounge eligibility and pass expiration.",
    "Delegate to SkyMiles Balance and Rules Subagent for earning rules and mileage logic.",
    `User request: ${userGoal}`,
  ].join("\n");

  try {
    await navigator.clipboard.writeText(prompt);
    setStatus("Prompt copied. Paste it into Copilot Chat.");
  } catch (error) {
    setStatus("Could not copy automatically. Copy text manually from the box.");
  }
});

clearBtn.addEventListener("click", () => {
  goalEl.value = "";
  setStatus("");
  goalEl.focus();
});

runLocalBtn.addEventListener("click", () => {
  const cmd = "npm start";
  navigator.clipboard
    .writeText(cmd)
    .then(() => {
      setStatus("Copied: npm start. Run it in terminal from project root.");
    })
    .catch(() => {
      setStatus("Run npm start in terminal from project root.");
    });
});

openLocalBtn.addEventListener("click", () => {
  window.open("http://localhost:4173", "_blank", "noopener,noreferrer");
});

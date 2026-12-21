const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_MODELS = ['gemini-3.5-flash-lite', 'gemini-2.5-flash-lite', 'gemini-2.5-flash'];

export function hasGibberishPattern(text) {
  const clean = text.trim();
  if (clean.length < 3) return true;
  if (/^(.)\1{2,}$/i.test(clean)) return true;

  const words = clean.split(/\s+/);
  const meaningfulWords = words.filter((w) => {
    const letters = w.replace(/[^a-zA-ZçğıöşüÇĞİÖŞÜ]/g, '');
    if (letters.length < 2) return false;
    const hasVowel = /[aeiouAEIOUıİöÖüÜ]/.test(letters);
    const hasConsonant = /[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZçÇğĞşŞ]/.test(letters);
    const repeatedCluster = /(.)\1{3,}/i.test(letters);
    return hasVowel && hasConsonant && !repeatedCluster;
  });

  return meaningfulWords.length === 0;
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function callGemini(prompt) {
  if (!GEMINI_API_KEY) {
    throw new Error('MISSING_API_KEY');
  }

  const apiKey = encodeURIComponent(GEMINI_API_KEY.trim());
  let lastError = null;

  for (const model of GEMINI_MODELS) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
          })
        });

        if (response.ok) {
          const data = await response.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || '';
          if (text) return text;
        }

        lastError = new Error(`HTTP_${response.status}`);
        if (response.status === 503 || response.status === 429) {
          await wait(700 * (attempt + 1));
          continue;
        }
        break;
      } catch (err) {
        lastError = err;
        await wait(500);
      }
    }
  }

  throw lastError || new Error('GEMINI_REQUEST_FAILED');
}

export async function validateSeekerInputs({ fullName, birthPlace, question }) {
  if (
    hasGibberishPattern(fullName) ||
    hasGibberishPattern(birthPlace) ||
    hasGibberishPattern(question) ||
    question.trim().split(/\s+/).length < 2
  ) {
    return {
      valid: false,
      reason: 'Please enter a real name, birth place, and a meaningful question for Tomy.'
    };
  }

  try {
    const prompt = `You are validating a tarot reading form in English. Check if these inputs are real, meaningful human entries (not random keyboard mashing like "swmw", "asdf", or nonsense).
Name: "${fullName}"
Birth Place: "${birthPlace}"
Question: "${question}"
Reply strictly with JSON only: {"valid": true} or {"valid": false, "reason": "short helpful English message"}.`;

    const raw = await callGemini(prompt);
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        valid: Boolean(parsed.valid),
        reason: parsed.reason || 'Please enter meaningful details before continuing.'
      };
    }
  } catch {
    return { valid: true };
  }

  return { valid: true };
}

export async function askTomyOracle(userMessage) {
  if (hasGibberishPattern(userMessage)) {
    return 'Tomy tilts his head—please write a clear, meaningful question so I can guide you.';
  }

  try {
    const prompt = `You are Tomy, the mystical black guardian cat of Lunarcana, a tarot and cosmic sanctuary web app. Answer the user's question in warm, insightful, concise English (2 to 4 sentences).
User question: "${userMessage}"`;

    const reply = await callGemini(prompt);
    if (reply) return reply;
  } catch (err) {
    if (err.message === 'MISSING_API_KEY') {
      return 'Tomy is listening! Add VITE_GEMINI_API_KEY to your frontend/.env file and restart Vite.';
    }
    return `Tomy hit a cosmic snag (${err.message}). Check your API key or quota and try again.`;
  }

  return 'The stars are quiet for a moment—try asking Tomy again shortly.';
}

export async function interpretDrawnCards({ spread, seeker, drawnCards }) {
  try {
    const cardSummary = drawnCards
      .map((card, idx) => `${idx + 1}. Position "${card.position}": ${card.name}`)
      .join('\n');

    const prompt = `You are Tomy, the mystical guardian cat of Lunarcana. Provide a clear, thoughtful tarot reading in English based on the seeker's details and drawn cards.
Seeker Name: ${seeker.fullName}
Birth Date: ${seeker.birthDate || 'N/A'}
Birth Time: ${seeker.birthTime || 'N/A'}
Birth Place: ${seeker.birthPlace || 'N/A'}
Relationship Status: ${seeker.relationshipStatus || 'N/A'}
Focus Topic: ${seeker.topic || 'General'}
Extra Notes: ${seeker.extraNotes || 'None'}
Question: ${seeker.question}
Spread: ${spread.title}
Drawn Cards:
${cardSummary}

Structure your answer with a short opening from Tomy, brief insight for each drawn card/position, and a concise closing guidance note.`;

    const reading = await callGemini(prompt);
    if (reading) return reading;
  } catch (err) {
    if (err.message === 'MISSING_API_KEY') {
      return 'Your cards are set! Add VITE_GEMINI_API_KEY to frontend/.env to receive Tomy’s full AI card interpretation.';
    }
    return `Tomy could not finish the reading (${err.message}). Please try again shortly.`;
  }

  return 'Tomy gathered your cards, but the cosmic connection was interrupted. Please try interpreting again.';
}
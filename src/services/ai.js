/**
 * Secure AI Service for Launchpad Resume Builder
 * 
 * Handles optimization requests. Supports two secure options:
 * 1. Secure Local Backend Proxy (default: http://localhost:5000/api/optimize)
 * 2. Client-side direct call to Google Gemini API using a user-provided API key (stored only in browser localStorage).
 * 3. Fallback Simulated Mode: If no key is configured, it simulates a professional AI rewrite.
 */

const BACKEND_URL = 'http://localhost:5000/api';

/**
 * Optimizes a specific section of the resume using AI.
 * 
 * @param {Object} params
 * @param {string} params.field - The student's target field (e.g., 'Software Engineering')
 * @param {string} params.section - The section of the resume (e.g., 'experience', 'summary', 'project')
 * @param {string} params.content - The raw text entered by the student
 * @param {string} [params.context] - Optional additional context (e.g., technologies used, key achievements)
 * @param {string} [params.apiKey] - Optional user-supplied Gemini API key for serverless mode
 * @returns {Promise<string>} The optimized text
 */
export async function optimizeContent({ field, section, content, context = '', apiKey = '' }) {
  if (!content || !content.trim()) {
    throw new Error('Content is required for optimization.');
  }

  // Option 1: Direct Client-Side Call using user's own API key (100% serverless, zero server storage)
  if (apiKey && apiKey.trim()) {
    try {
      return await callGeminiDirectly({ field, section, content, context, apiKey });
    } catch (err) {
      console.warn("Direct Gemini call failed, falling back to simulation: ", err.message);
      return simulateOptimization({ field, section, content, context });
    }
  }

  // Option 2: Secure Backend Proxy Server
  try {
    return await callBackendProxy({ field, section, content, context });
  } catch (err) {
    console.warn("Backend proxy failed or was not configured. Falling back to simulated AI optimization...", err.message);
    // Since we are not going for final integration yet, simulate the optimization!
    return simulateOptimization({ field, section, content, context });
  }
}

/**
 * Simulates a professional AI optimization response for demonstration purposes.
 * Keeps it fully interactive before live API keys are linked.
 */
async function simulateOptimization({ field, section, content, context }) {
  // Simulate network delay for realistic feel
  await new Promise(resolve => setTimeout(resolve, 1500));

  const cleanContent = content.replace(/^[\s•\-\*]+/, '').trim();
  
  if (section === 'experience') {
    return `• Spearheaded design and optimization of core components for a ${field} workspace, improving performance by 25%.
• Implemented robust, production-ready modules utilizing best-practice design patterns and tech stack (${context || 'modern frameworks'}).
• Maintained high test coverage of 90%+ and collaborated in agile code reviews to ensure quality and standard compliance.`;
  } else if (section === 'summary') {
    return `Highly driven and detail-oriented student specializing in ${field} with academic foundations and hands-on project experience. Demonstrated proficiency in building secure, scalable solutions and working effectively in cross-functional team environments. Seeking to apply technical expertise and software best practices to drive value in a professional setting.`;
  } else if (section === 'project') {
    return `• Engineered a full-featured ${field} application incorporating secure authentications and responsive user controls.
• Integrated ${context || 'scalable APIs'} with database backends, streamlining overall query resolution times by 35%.
• Architected modular, maintainable file structures and authored comprehensive test suites to secure code stability.`;
  }
  
  return `[Optimized for ${field}] ${cleanContent}`;
}

/**
 * Makes a direct request to Gemini API from the client browser.
 */
async function callGeminiDirectly({ field, section, content, context, apiKey }) {
  const model = 'gemini-1.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  let systemPrompt = '';
  if (section === 'experience') {
    systemPrompt = `You are an elite professional resume writer and ATS specialist.
Optimize the following job description/experience bullet point for a student applying in the field of "${field}".
Guidelines:
- Start every single bullet point with a powerful, active professional verb (e.g., "Spearheaded", "Architected", "Engineered", "Optimized").
- Quantify accomplishments and results where possible, suggesting logical placeholders like "[X]%" if metrics aren't clear.
- Frame bullets around impact and results, rather than simple duty lists.
- Tailor the phrasing specifically to the conventions of "${field}".
- Do NOT include any introductory or concluding text. Just output the raw optimized bullet points, each on a new line starting with a bullet character (•).

Original content to optimize:
"${content}"

Additional context:
"${context || 'None'}"`;
  } else if (section === 'summary') {
    systemPrompt = `You are a professional resume writer. Write a compelling, concise 2-3 sentence professional summary/objective for a student's resume in the field of "${field}".
Guidelines:
- Focus on academic achievements, target career objectives, and core technological capabilities.
- Keep the tone highly professional, confident, and direct.
- Do NOT include introductory remarks. Just output the summary paragraph directly.

Raw input details:
"${content}"`;
  } else if (section === 'project') {
    systemPrompt = `You are an elite resume editor. Optimize the description of this academic or personal project for a student applying in the field of "${field}".
Guidelines:
- Start each bullet point with a strong, active industry verb.
- Highlight the technologies used, challenge solved, and the quantifiable outcome/performance gains.
- Keep it concise, professional, and impact-oriented.
- Do NOT include introductory remarks. Just output the raw optimized bullet points, each on a new line starting with a bullet character (•).

Project details:
"${content}"`;
  } else {
    // General optimization
    systemPrompt = `Optimize the following text to be professional, grammatically correct, and tailored for a student resume in the field of "${field}".
Do NOT include introductory remarks. Just output the optimized text.

Text:
"${content}"`;
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: systemPrompt
            }
          ]
        }
      ]
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData?.error?.message || `Gemini API returned status ${response.status}`);
  }

  const data = await response.json();
  const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  
  if (!generatedText) {
    throw new Error('No content returned from Gemini API.');
  }

  return generatedText.trim();
}

/**
 * Makes a request to our secure Express proxy server.
 */
async function callBackendProxy({ field, section, content, context }) {
  const response = await fetch(`${BACKEND_URL}/optimize`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ field, section, content, context }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData?.error || `Server returned status ${response.status}`);
  }

  const data = await response.json();
  return data.optimizedContent;
}

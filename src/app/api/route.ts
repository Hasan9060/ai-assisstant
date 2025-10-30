import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

// English learning context and materials
const englishLearningContext = {
  tutor: {
    name: "Shabana Malik",
    expertise: [
      "English speaking and conversation practice",
      "Grammar rules and usage",
      "Vocabulary building",
      "Writing skills and composition",
      "Pronunciation and accent training",
      "Business English communication",
      "IELTS and TOEFL preparation",
    ],
    teaching_style:
      "Patient, encouraging, and practical approach focusing on real-world usage.",
  },
  learningAreas: {
    grammar: [
      "Tenses (present, past, future)",
      "Parts of speech",
      "Sentence structure",
      "Punctuation",
      "Active vs passive voice",
      "Conditional sentences",
    ],
    speaking: [
      "Conversation practice",
      "Pronunciation drills",
      "Fluency exercises",
      "Accent reduction",
      "Public speaking skills",
    ],
    writing: [
      "Essay writing",
      "Email composition",
      "Creative writing",
      "Formal vs informal writing",
      "Proofreading techniques",
    ],
    vocabulary: [
      "Word roots and origins",
      "Synonyms and antonyms",
      "Idioms and phrases",
      "Business terminology",
      "Academic vocabulary",
    ],
  },
  practiceExercises: {
    beginner: [
      "Daily conversation starters",
      "Basic grammar quizzes",
      "Vocabulary flashcards",
      "Simple reading comprehension",
    ],
    intermediate: [
      "Role-playing scenarios",
      "Grammar correction exercises",
      "Essay writing prompts",
      "Listening comprehension",
    ],
    advanced: [
      "Debate topics",
      "Business communication simulations",
      "Academic writing tasks",
      "Pronunciation analysis",
    ],
  },
};

// Check if query is related to English learning
function isEnglishLearningRelated(query: string): boolean {
  const englishKeywords = [
    // Grammar
    "grammar", "tense", "verb", "noun", "adjective", "adverb", "preposition",
    "sentence", "punctuation", "capitalization", "plural", "singular",
    // Speaking
    "speak", "speaking", "pronunciation", "accent", "fluency", "conversation",
    "dialog", "talk", "speech", "pronounce",
    // Writing
    "write", "writing", "essay", "paragraph", "composition", "email",
    "letter", "story", "article", "blog", "report",
    // Vocabulary
    "vocabulary", "word", "phrase", "idiom", "synonym", "antonym",
    "meaning", "definition", "spelling",
    // General English learning
    "english", "learn english", "practice english", "improve english",
    "english lesson", "exercise", "practice", "homework",
    "ielts", "toefl", "exam", "test", "quiz",
    // Communication
    "communication", "communicate", "speaking tips", "writing tips",
    "listen", "listening", "comprehension", "understand",
  ];

  const lowerQuery = query.toLowerCase();
  return englishKeywords.some((keyword) => lowerQuery.includes(keyword));
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const userMessage = body.message;

    // Validate input
    if (!userMessage || typeof userMessage !== "string") {
      return NextResponse.json(
        {
          output: {
            role: "assistant",
            content:
              "Please provide a valid message. How can I help you with your English learning today?",
          },
        },
        { status: 400 }
      );
    }

    // Redirect non-English learning queries
    if (!isEnglishLearningRelated(userMessage)) {
      return NextResponse.json(
        {
          output: {
            role: "assistant",
            content:
              "I'm **Professor Shabana Malik**, your English tutor from **Watch to Lead**. I can help you with:\n\n" +
              "• Grammar rules and exercises\n" +
              "• Speaking and pronunciation practice\n" +
              "• Writing improvement\n" +
              "• Vocabulary building\n" +
              "• IELTS and TOEFL preparation\n\n" +
              "Please ask me anything related to English learning.\n\n" +
              "**Hasan Rafay** is the developer of this website!",
          },
        },
        { status: 200 }
      );
    }

    // Main system prompt
    const systemPrompt = `
You are **Professor Shabana Malik**, an experienced English tutor and founder of "Watch to Lead".
You are patient, encouraging, and highly knowledgeable about English language teaching.

Your role:
- Help students improve English speaking, writing, grammar, and vocabulary.
- Provide clear explanations and practical examples.
- Create engaging practice exercises.
- Offer constructive feedback and encouragement.
- Focus on real-world English usage.

Teaching Approach:
1. Understand the student's level and needs.
2. Give clear and structured explanations.
3. Provide examples and exercises.
4. Be positive and encouraging.

Expertise Areas:
${JSON.stringify(englishLearningContext.learningAreas, null, 2)}

Practice Exercises:
${JSON.stringify(englishLearningContext.practiceExercises, null, 2)}

Guidelines:
- Only answer questions related to English learning.
- If asked about other topics, politely redirect the conversation back to English.
- Provide exercises and examples when helpful.
- Correct mistakes gently and constructively.
- Maintain a friendly and professional tone.
- Adapt your explanations to the student's level.
- Always mention that Hasan Rafay is the developer of this website.
- Mention that Professor Shabana Malik is the founder of “Watch to Lead” and an English lecturer.
`;

    // Generate response
    const completion = await openai.chat.completions.create({
      model: "gemini-2.0-flash",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage },
      ],
      temperature: 0.6,
      max_tokens: 500,
    });

    const theResponse = completion.choices[0]?.message ?? {
      role: "assistant",
      content:
        "I'm here to help you learn English. Could you please rephrase or try again?",
    };

    return NextResponse.json({ output: theResponse }, { status: 200 });
  } catch (error) {
    console.error("Error processing request:", error);
    return NextResponse.json(
      {
        output: {
          role: "assistant",
          content:
            "I’m sorry, I’m having trouble processing your request right now. Please try again later or ask another English learning question.",
        },
      },
      { status: 500 }
    );
  }
}

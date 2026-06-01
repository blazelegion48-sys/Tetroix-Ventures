import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

// Strip potential markdown wrapper backticks and parse JSON
function cleanAndParseJSON(rawText: string) {
  let cleanText = rawText.trim();
  if (cleanText.startsWith("```json")) {
    cleanText = cleanText.substring(7);
  } else if (cleanText.startsWith("```")) {
    cleanText = cleanText.substring(3);
  }
  if (cleanText.endsWith("```")) {
    cleanText = cleanText.substring(0, cleanText.length - 3);
  }
  cleanText = cleanText.trim();
  return JSON.parse(cleanText);
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Use JSON parsing with substantial limit for file contents
  app.use(express.json({ limit: "15mb" }));

  // API router - financial data parsing proxy route
  app.post("/api/analyze-financial", async (req, res) => {
    try {
      const { data } = req.body;
      if (!data || !Array.isArray(data)) {
        res.status(400).json({ error: "Invalid data format. Expected an array of transaction objects." });
        return;
      }

      const anthropicKey = process.env.ANTHROPIC_API_KEY;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!anthropicKey && !apiKey) {
        res.status(500).json({
          error: "No LLM API keys are defined on the server. Please add ANTHROPIC_API_KEY or GEMINI_API_KEY in Settings > Secrets."
        });
        return;
      }

      // If Antropic key is designated, try Claude Sonnet first with retries
      if (anthropicKey) {
        console.log("Synthesizing financial report using user-provided Anthropic Claude API...");
        const prompt = `Evaluate the following spreadsheet or table of financial transactions and prepare a thorough, professional, and detailed report.
Transactions:
${JSON.stringify(data, null, 2)}

Provide clean output following the defined schema precisely. Return correct calculated amounts derived from transaction objects. Sum all positive amounts or income elements to calculate totalRevenue; sum absolute values of all negative amounts or cost items to calculate totalExpenses. Ensure netProfitLoss equals totalRevenue minus totalExpenses. Keep the advice deeply analytical and grounded strictly in the provided logs. No hallucinations.

Return ONLY a valid JSON object with the following fields:
- executiveSummary: string (deep, strategic executive summary explaining findings and financial trends)
- totalRevenue: number (Sum of positive credit flows or income items, e.g. amount > 0)
- totalExpenses: number (Sum of absolute negative debit flows, e.g. absolute value of amount < 0)
- netProfitLoss: number (totalRevenue minus totalExpenses)
- categoryBreakdown: array of { category: string, amount: number } (Group sums grouped by category)
- topInsights: array of string (Exactly Top 3 key financial strategies or recommendations)
- anomalies: array of string (ledger mistakes, double charges, strange outliers, red flags)

Ensure the response contains only the valid, parsable JSON string. Avoid any introductory or conversational filler text.`;

        let claudeSuccess = false;
        let lastClaudeError: any = null;
        let claudeResponseData: any = null;

        for (let attempt = 1; attempt <= 3; attempt++) {
          try {
            console.log(`Querying Claude 4 Sonnet (Attempt ${attempt}/3)...`);
            const response = await fetch("https://api.anthropic.com/v1/messages", {
              method: "POST",
              headers: {
                "x-api-key": anthropicKey,
                "anthropic-version": "2023-06-01",
                "content-type": "application/json"
              },
              body: JSON.stringify({
                model: "claude-sonnet-4-20250514",
                max_tokens: 3500,
                messages: [{ role: "user", content: prompt }]
              })
            });

            if (!response.ok) {
              const rawErr = await response.text();
              throw new Error(`Claude API returned status ${response.status}: ${rawErr}`);
            }

            const resJson: any = await response.json();
            const rawContent = resJson.content?.[0]?.text;
            if (!rawContent) {
              throw new Error("Empty respond content from Claude API.");
            }

            claudeResponseData = cleanAndParseJSON(rawContent);
            claudeResponseData.engine = "Claude 4 Sonnet (claude-sonnet-4-20250514)";
            claudeSuccess = true;
            break;
          } catch (err: any) {
            lastClaudeError = err;
            console.warn(`Claude attempt ${attempt} failed:`, err.message || err);
            if (attempt < 3) {
              await delay(1200 * attempt);
            }
          }
        }

        if (claudeSuccess && claudeResponseData) {
          res.json(claudeResponseData);
          return;
        }

        if (apiKey) {
          console.warn("Claude API failed after multi-attempts. Streaming backup task to Google Gemini...");
        } else {
          res.status(502).json({
            error: `Claude synthesis failed after multiple attempts: ${lastClaudeError?.message || "Service Unavailable"}`
          });
          return;
        }
      }

      // Query Gemini with fallback models and retry capability
      if (apiKey) {
        const ai = new GoogleGenAI({
          apiKey: apiKey,
          httpOptions: {
            headers: {
              "User-Agent": "aistudio-build"
            }
          }
        });

        const modelsToTry = ["gemini-3.5-flash", "gemini-3.1-flash-lite"];
        let lastGeminiError: any = null;

        for (const modelName of modelsToTry) {
          let attempts = 3;
          let backoff = 1000;

          for (let attempt = 1; attempt <= attempts; attempt++) {
            try {
              console.log(`Querying ${modelName} fallback (Attempt ${attempt}/${attempts})...`);
              const response = await ai.models.generateContent({
                model: modelName,
                contents: `Evaluate the following spreadsheet or table of financial transactions and prepare a thorough, professional, and detailed report.
Transactions:
${JSON.stringify(data, null, 2)}

Provide clean output following the defined schema precisely. Return correct calculated amounts derived from transaction objects. Sum all positive amounts or income elements to calculate totalRevenue; sum absolute values of all negative amounts or cost items to calculate totalExpenses. Ensure netProfitLoss equals totalRevenue minus totalExpenses. Keep the advice deeply analytical and grounded strictly in the provided logs. No hallucinations.`,
                config: {
                  responseMimeType: "application/json",
                  responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                      executiveSummary: {
                        type: Type.STRING,
                        description: "Deep, strategic executive summary explaining findings and financial trends. Keep it editorial and polished."
                      },
                      totalRevenue: {
                        type: Type.NUMBER,
                        description: "Sum of positive credit flows or income items (positive values in Amount)."
                      },
                      totalExpenses: {
                        type: Type.NUMBER,
                        description: "Sum of absolute negative debit flows or cost items (absolute values of negative values in Amount)."
                      },
                      netProfitLoss: {
                        type: Type.NUMBER,
                        description: "Calculated as totalRevenue minus totalExpenses."
                      },
                      categoryBreakdown: {
                        type: Type.ARRAY,
                        description: "Transactions grouped by category with final aggregated Net total amount.",
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            category: { type: Type.STRING },
                            amount: { type: Type.NUMBER, description: "Group sum amount in this category (negative for cost-heavy, positive for credit-heavy)." }
                          },
                          required: ["category", "amount"]
                        }
                      },
                      topInsights: {
                        type: Type.ARRAY,
                        description: "Top 3 key financial strategies or recommendations related to the portfolio.",
                        items: { type: Type.STRING }
                      },
                      anomalies: {
                        type: Type.ARRAY,
                        description: "Any potential ledger mistakes, double charges, strange outliers, or red flag categories found in descriptions or amounts.",
                        items: { type: Type.STRING }
                      }
                    },
                    required: [
                      "executiveSummary",
                      "totalRevenue",
                      "totalExpenses",
                      "netProfitLoss",
                      "categoryBreakdown",
                      "topInsights",
                      "anomalies"
                    ]
                  }
                }
              });

              const text = response.text;
              if (!text) {
                throw new Error("No response or empty text returned from Gemini API.");
              }

              const parsedObj = cleanAndParseJSON(text);
              parsedObj.engine = `Gemini Intelligence (${modelName})`;
              res.json(parsedObj);
              return;
            } catch (err: any) {
              lastGeminiError = err;
              const errMsg = err.message || JSON.stringify(err);
              console.warn(`Gemini standard model ${modelName} attempt ${attempt} failed:`, errMsg);

              if (err instanceof SyntaxError) {
                // If it is a parsing error, try next model or attempt instead of standard transient retry
                break;
              }

              const isTransient =
                errMsg.includes("503") ||
                errMsg.includes("429") ||
                errMsg.includes("UNAVAILABLE") ||
                errMsg.includes("demand") ||
                errMsg.includes("temporary") ||
                errMsg.includes("ResourceExhausted") ||
                errMsg.includes("RESOURCE_EXHAUSTED") ||
                errMsg.includes("limit");

              if (isTransient && attempt < attempts) {
                console.log(`Transient failure for ${modelName}. Retry backoff delay of ${backoff}ms...`);
                await delay(backoff);
                backoff *= 2;
              } else {
                break;
              }
            }
          }
        }

        throw lastGeminiError || new Error("All active Gemini channels returned temporary status limits.");
      }

    } catch (err: any) {
      console.error("Financial reporting route failed:", err);
      res.status(503).json({
        error: `The financial intelligence suite is currently under extremely high demand. Please try querying again shortly. Details: ${err.message || err}`
      });
    }
  });

  // Serve static UI assets or connect Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening at http://localhost:${PORT}`);
  });
}

startServer();

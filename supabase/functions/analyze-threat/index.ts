import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { content, type, image } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const systemPrompt = `You are SecureAI Shield, an advanced cybersecurity threat analysis engine. You analyze content for security threats including phishing, malware indicators, fake news/misinformation, privacy risks, and social engineering attacks.

When given content to analyze, you MUST respond using the provided tool to return structured analysis results. Be thorough and accurate in your assessment.

Classification levels:
- "safe": Content appears legitimate with no threat indicators
- "suspicious": Content has some warning signs but isn't definitively malicious
- "harmful": Content shows clear indicators of malicious intent

Threat types: phishing, malware, misinformation, privacy_risk, social_engineering, spam, safe

Provide a confidence score from 0 to 100 and a risk level of low/medium/high/critical.`;

    // Build user message content - supports text and/or image
    const userContent: unknown[] = [];

    if (content) {
      userContent.push({
        type: "text",
        text: `Analyze this ${type || "text"} content for cybersecurity threats:\n\n${content}`,
      });
    }

    if (image) {
      userContent.push({
        type: "image_url",
        image_url: { url: image },
      });
      if (!content) {
        userContent.unshift({
          type: "text",
          text: `Analyze this ${type || "email"} image/screenshot for cybersecurity threats. Look for phishing indicators, suspicious links, social engineering tactics, or any other security concerns visible in the image.`,
        });
      }
    }

    // Use multimodal model when image is present
    const model = image ? "google/gemini-2.5-flash" : "google/gemini-3-flash-preview";

    const body: Record<string, unknown> = {
      model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userContent.length === 1 && !image ? (content ? `Analyze this ${type || "text"} content for cybersecurity threats:\n\n${content}` : "") : userContent },
      ],
      tools: [
        {
          type: "function",
          function: {
            name: "report_threat_analysis",
            description: "Report the results of the cybersecurity threat analysis",
            parameters: {
              type: "object",
              properties: {
                classification: { type: "string", enum: ["safe", "suspicious", "harmful"] },
                confidence: { type: "number", description: "Confidence score 0-100" },
                threat_type: { type: "string", enum: ["phishing", "malware", "misinformation", "privacy_risk", "social_engineering", "spam", "safe"] },
                risk_level: { type: "string", enum: ["low", "medium", "high", "critical"] },
                explanation: { type: "string", description: "Clear human-readable explanation of why this classification was made, including specific indicators found" },
                indicators: {
                  type: "array",
                  items: { type: "string" },
                  description: "List of specific threat indicators found in the content"
                },
                recommendations: {
                  type: "array",
                  items: { type: "string" },
                  description: "Safety recommendations for the user"
                }
              },
              required: ["classification", "confidence", "threat_type", "risk_level", "explanation", "indicators", "recommendations"],
              additionalProperties: false,
            },
          },
        },
      ],
      tool_choice: { type: "function", function: { name: "report_threat_analysis" } },
    };

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again shortly." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add funds." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errText = await response.text();
      console.error("AI gateway error:", response.status, errText);
      return new Response(JSON.stringify({ error: "AI analysis failed" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    
    if (toolCall?.function?.arguments) {
      const result = JSON.parse(toolCall.function.arguments);
      return new Response(JSON.stringify(result), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "Unexpected AI response format" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("analyze-threat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

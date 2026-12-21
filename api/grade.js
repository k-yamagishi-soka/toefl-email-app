// api/grade.js
// Vercel Serverless Function: Gemini API で英文メールを5点満点採点

export default async function handler(req, res) {
  // CORS対策
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { problem, emailBody, studentName } = req.body || {};

    if (!problem || !emailBody || emailBody.trim().length < 5) {
      return res.status(400).json({ error: "問題データまたは本文が不足しています。" });
    }

    // 環境変数から Gemini API キーを取得
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "サーバーに GEMINI_API_KEY が設定されていません。" });
    }

    const prompt = `
あなたは日本の高校（創価高校）の英語教師であり、TOEFL iBT Writingの公式採点官です。
生徒が書いた英語のメールを、以下の【問題】と【採点基準】に基づいて厳密かつ温かく採点してください。

【問題情報】
- レベル: ${problem.stage} (問題 ${problem.id})
- 宛先 (To): ${problem.to}
- 件名 (Subject): ${problem.subject}
- 状況 (Situation): ${problem.situation}
- 必須要件 (Requirements):
${problem.reqs.map((r, i) => `  ${i + 1}. ${r}`).join("\n")}

【生徒の解答 (Email Body)】
${emailBody}

【採点基準（5点満点・整数）】
- 5点: 3つの要件をすべて完全に満たし、目上の相手に対する適切な敬意・トーン（Greeting/Closing含む）、自然な語彙と文法で書かれている。
- 4点: 3つの要件をほぼ満たし、構成・トーンも適切。小さな文法ミスはあるが意味の理解には支障がない（★合格・提出可能ライン）。
- 3点: 要件の一部が不足しているか、トーンが不自然（カジュアルすぎる等）、または文法ミスが目立つ。
- 2点: 複数の要件が欠けているか、意味が伝わりにくい文が多い。
- 1点: 内容が極めて短い、問題に合っていない、またはほぼ理解不能。

【添削例（correctedEmail）作成の重要ルール】
- 生徒の文章が4点〜5点で文法的に正しくても、**絶対にそのままコピーしないでください**。
- あなたが「improvements（改善アドバイス）」で挙げた表現や、より自然で丁寧なネイティブレベルの接続詞・語彙・結び（例: Best regards, / Sincerely, など）を必ず反映し、一段階洗練されたモデルメールに書き換えてください。
- 複数の質問を並べる際は、箇条書きや自然なつなぎ言葉（First, / Additionally, / Finally, など）を使って読みやすく整えてください。

【出力形式】
必ず以下のJSON形式のみを出力してください（マークダウンの \`\`\`json などは含めないでください）。

{
  "score": 4,
  "passed": true,
  "summary": "全体評価のコメント（日本語で2〜3文。温かく具体的に）",
  "requirementsCheck": [
    { "req": "要件1の内容", "met": true, "comment": "日本語での短いコメント" },
    { "req": "要件2の内容", "met": true, "comment": "日本語での短いコメント" },
    { "req": "要件3の内容", "met": false, "comment": "日本語での短いコメント" }
  ],
  "strengths": "良かった点（日本語で具体的に）",
  "improvements": "改善アドバイス（日本語で具体的に。次回どう直せばより自然・丁寧になるか）",
  "correctedEmail": "改善アドバイスを反映し、ネイティブが書くような自然で洗練された英語にブラッシュアップしたメール全文（Greeting〜Closingまで）"
}
`;

    // Gemini API (gemini-3.5-flash-lite) 呼び出し
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`;

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.4,
          responseMimeType: "application/json"
        }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Gemini API Error:", errText);
      return res.status(502).json({ error: "AI採点APIの呼び出しに失敗しました。" });
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      const match = rawText.match(/\{[\s\S]*\}/);
      parsed = match ? JSON.parse(match[0]) : null;
    }

    if (!parsed || typeof parsed.score !== "number") {
      return res.status(500).json({ error: "採点結果の解析に失敗しました。" });
    }

    // 4点以上で passed を確実に true にする
    parsed.passed = parsed.score >= 4;

    return res.status(200).json(parsed);
  } catch (err) {
    console.error("Server Error:", err);
    return res.status(500).json({ error: "サーバーエラーが発生しました。" });
  }
}

// api/grade.js
// Vercel Serverless Function: Gemini API で英文メールを5点満点採点（厳格・エラー耐性強化版）

export default async function handler(req, res) {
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

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "サーバーに GEMINI_API_KEY が設定されていません。" });
    }

    const prompt = `
あなたは日本の高校（創価高校）の英語教師であり、TOEFL iBT Writingの公式採点官です。
生徒が書いた英語のメールを、以下の【問題】と【厳格な採点基準】に基づいて採点してください。

【問題情報】
- レベル: ${problem.stage} (問題 ${problem.id})
- 宛先 (To): ${problem.to}
- 件名 (Subject): ${problem.subject}
- 状況 (Situation): ${problem.situation}
- 必須要件 (Requirements):
${problem.reqs.map((r, i) => `  ${i + 1}. ${r}`).join("\n")}

【生徒の解答 (Email Body)】
${emailBody}

【厳格な採点基準（5点満点・整数）】
※目上の相手（先生・スタッフ等）にそのまま送信できるクオリティか厳しく判定してください。
- 5点: 3つの要件を完全に満たし、トーン・敬意（Greeting/Closing含む）・語彙・文法すべてが自然で洗練されている。ネイティブが読んでも違和感がない。
- 4点: 3つの要件をすべて満たし、トーンが丁寧で、そのまま相手へ送信しても失礼にならないレベル（小さな冠詞・スペルミス程度は許容）。★合格・提出可能ライン
- 3点: 要件は満たしているように見えても、以下のいずれかがある場合は**必ず3点以下**にする。
  * 命令文（例: 'Tell me...', 'Give me...'）や、目上の相手に対して失礼・カジュアルすぎる表現が含まれている。
  * 意味や意図がずれる文法・語法ミスがある（例: 「必要か」と聞くべきところで 'May I...?' を使う、「閉館する」に 'end' を使う等）。
  * 同じつなぎ言葉（例: 'Also,' の連発）の単調な繰り返しや、不自然な直訳調が目立つ。
- 2点: 複数の要件が欠けているか、意味が伝わりにくい文が多い。
- 1点: 内容が極めて短い、問題に合っていない、またはほぼ理解不能。

【添削例（correctedEmail）作成の重要ルール】
- 生徒の文章が高得点でも**絶対にそのままコピーしないでください**。
- 改善アドバイス（improvements）で指摘した点をすべて反映し、自然で丁寧なネイティブレベルのメール（Greeting〜Closingまで）に書き換えてください。

【出力形式の厳守ルール】
- 必ず有効なJSONのみを出力してください。
- 値（コメントやアドバイス）の中で英語を引用する際は、**絶対にダブルクォーテーション (") を使わず、シングルクォーテーション (') またはカギカッコ (「」) を使用**してください。

{
  "score": 3,
  "passed": false,
  "summary": "全体評価のコメント（日本語で2〜3文。温かくも率直に評価する）",
  "requirementsCheck": [
    { "req": "要件1の内容", "met": true, "comment": "日本語での短いコメント" },
    { "req": "要件2の内容", "met": true, "comment": "日本語での短いコメント" },
    { "req": "要件3の内容", "met": false, "comment": "日本語での短いコメント" }
  ],
  "strengths": "良かった点（日本語で具体的に）",
  "improvements": "改善アドバイス（日本語で具体的に。命令文や不自然な語法があれば明確に指摘し、どう直せば自然・丁寧になるか示す）",
  "correctedEmail": "改善アドバイスを反映し、ネイティブが書くような自然で洗練された英語にブラッシュアップしたメール全文（Greeting〜Closingまで）"
}
`;

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`;

    let parsed = null;
    let lastError = null;

    // 502/500対策：最大2回まで自動でやり直す（リトライ）
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const response = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.3,
              responseMimeType: "application/json"
            }
          })
        });

        if (!response.ok) {
          const errText = await response.text();
          console.error(`Gemini API Error (attempt ${attempt}):`, errText);
          lastError = "AI採点APIの呼び出しに失敗しました。";
          if (attempt === 1) await new Promise(r => setTimeout(r, 1000));
          continue;
        }

        const data = await response.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

        try {
          parsed = JSON.parse(rawText);
        } catch {
          const match = rawText.match(/\{[\s\S]*\}/);
          if (match) {
            parsed = JSON.parse(match[0]);
          }
        }

        if (parsed && typeof parsed.score === "number") {
          break; // 成功したらループを抜ける
        } else {
          lastError = "採点結果の解析に失敗しました。";
        }
      } catch (err) {
        console.error(`Attempt ${attempt} failed:`, err);
        lastError = err.message;
        if (attempt === 1) await new Promise(r => setTimeout(r, 1000));
      }
    }

    if (!parsed || typeof parsed.score !== "number") {
      return res.status(502).json({ error: lastError || "採点に失敗しました。少し時間をおいて再試行してください。" });
    }

    parsed.passed = parsed.score >= 4;

    return res.status(200).json(parsed);
  } catch (err) {
    console.error("Server Error:", err);
    return res.status(500).json({ error: "サーバーエラーが発生しました。" });
  }
}

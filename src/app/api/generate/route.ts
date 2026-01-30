import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const { buzzPost } = await request.json();

    if (!buzzPost) {
      return NextResponse.json({ error: "バズ投稿が必要です" }, { status: 400 });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: `あなたはX（旧Twitter）の投稿案を作成するプロのコピーライターです。

以下のルールに従って投稿案を3つ作成してください：
- 各投稿は140文字以内
- 最初の1行目はフック（読み手の興味を引く一文）
- 共感を呼ぶ内容
- 煽りや炎上狙いは避ける
- 絵文字は使わない
- 説教臭くしない
- 女性にも響く柔らかい表現

出力形式：
投稿案を3つ、「---」で区切って出力してください。番号や説明は不要です。`,
        },
        {
          role: "user",
          content: `以下のバズ投稿を参考に、同じテーマ・トーンで新しい投稿案を3つ作成してください：

${buzzPost}`,
        },
      ],
      temperature: 0.8,
    });

    const content = completion.choices[0]?.message?.content || "";
    const posts = content
      .split("---")
      .map((p) => p.trim())
      .filter((p) => p.length > 0);

    return NextResponse.json({ posts });
  } catch (error) {
    console.error("OpenAI Error:", error);
    return NextResponse.json({ error: "生成に失敗しました" }, { status: 500 });
  }
}

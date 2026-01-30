"use client";

import { useState } from "react";

export default function Home() {
  const [keyword, setKeyword] = useState("");
  const [buzzPost, setBuzzPost] = useState("");
  const [generatedPosts, setGeneratedPosts] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);

  const searchUrl = keyword
    ? `https://x.com/search?q=${encodeURIComponent(keyword + " min_faves:1000")}&src=typed_query&f=top`
    : "";

  const generatePosts = async () => {
    if (!buzzPost.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ buzzPost }),
      });
      const data = await res.json();
      if (data.posts) setGeneratedPosts(data.posts);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopied(index);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-center mb-8">X投稿案ジェネレーター</h1>

      {/* Step 1: キーワード検索 */}
      <section className="bg-white rounded-xl shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <span className="bg-blue-500 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm">1</span>
          キーワードでバズ投稿を検索
        </h2>
        <div className="flex gap-2">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="例: 副業, マーケティング, 時間術..."
            className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <a
            href={searchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-4 py-2 rounded-lg font-medium transition ${
              keyword ? "bg-blue-500 text-white hover:bg-blue-600" : "bg-gray-200 text-gray-400 pointer-events-none"
            }`}
          >
            Xで検索
          </a>
        </div>
        <p className="text-xs text-gray-500 mt-2">※ いいね1000以上の人気投稿を検索します</p>
      </section>

      {/* Step 2: バズ投稿を貼り付け */}
      <section className="bg-white rounded-xl shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <span className="bg-green-500 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm">2</span>
          バズ投稿を貼り付け
        </h2>
        <textarea
          value={buzzPost}
          onChange={(e) => setBuzzPost(e.target.value)}
          placeholder="参考にしたいバズ投稿のテキストを貼り付けてください..."
          rows={5}
          className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
        />
        <button
          onClick={generatePosts}
          disabled={!buzzPost.trim() || loading}
          className={`w-full mt-4 py-3 rounded-lg font-medium transition ${
            buzzPost.trim() && !loading
              ? "bg-green-500 text-white hover:bg-green-600"
              : "bg-gray-200 text-gray-400"
          }`}
        >
          {loading ? "生成中..." : "投稿案を生成"}
        </button>
      </section>

      {/* Step 3: 生成結果 */}
      {generatedPosts.length > 0 && (
        <section className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="bg-purple-500 text-white rounded-full w-7 h-7 flex items-center justify-center text-sm">3</span>
            生成された投稿案
          </h2>
          <div className="space-y-4">
            {generatedPosts.map((post, i) => (
              <div key={i} className="border rounded-lg p-4 hover:bg-gray-50 transition">
                <p className="whitespace-pre-wrap text-gray-800">{post}</p>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-xs text-gray-400">{post.length}文字</span>
                  <button
                    onClick={() => copyToClipboard(post, i)}
                    className="text-sm px-3 py-1 rounded bg-gray-100 hover:bg-gray-200 transition"
                  >
                    {copied === i ? "✓ コピー済み" : "コピー"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

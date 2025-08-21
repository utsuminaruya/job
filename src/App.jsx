import React, { useMemo, useState, useEffect } from "react";
import { Globe2, Briefcase, MapPin, Languages, CheckCircle2, Building2, Phone, Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

// ==========================================================
// JP/VN Minimal Job Board — Brighter medical theme
// 想定: 日本の求人を探すベトナム人 / 言語: JA & VI
// 仕様: デザイン重視・機能最小。求人は initialJobs にコピペ追加。
// ==========================================================

// 1) ここに求人をコピペ追加してください
const initialJobs = [
  {
    id: "job-001",
    title_ja: "介護職(特定技能)",
    title_vi: "Nhân viên chăm sóc (Kỹ năng đặc định)",
    company: "メディフロー提携 介護ホーム",
    city_ja: "東京都・板橋区",
    city_vi: "Quận Itabashi, Tokyo",
    tags: ["特定技能", "介護", "JLPT N3+", "寮あり"],
    salary_ja: "月給 240,000〜290,000円",
    salary_vi: "Lương 240,000–290,000 yên/tháng",
    visa_friendly: true,
    hotline: "042-716-0218",
    email: "mediflow1002@gmail.com",
    line: "https://lin.ee/vjwhNHU",
    desc_ja: "仕事内容: 入浴・食事・排泄介助、記録。シフト制。OJTあり。",
    desc_vi: "Nội dung: hỗ trợ tắm/ăn/vệ sinh, ghi chép. Làm theo ca. Có OJT.",
  },
  {
    id: "job-002",
    title_ja: "訪問介護スタッフ",
    title_vi: "Nhân viên chăm sóc tại nhà",
    company: "ケア・サポート相模原",
    city_ja: "神奈川県・相模原市",
    city_vi: "TP. Sagamihara, Kanagawa",
    tags: ["介護", "運転できる方歓迎", "JLPT N2", "日勤のみ"],
    salary_ja: "時給 1,300〜1,800円 + 交通費",
    salary_vi: "Lương giờ 1,300–1,800 yên + phí đi lại",
    visa_friendly: true,
    hotline: "042-716-0218",
    email: "mediflow1002@gmail.com",
    line: "https://lin.ee/vjwhNHU",
    desc_ja: "仕事内容: ご自宅へ訪問し生活支援。日本語会話できる方。",
    desc_vi: "Nội dung: thăm nhà hỗ trợ sinh hoạt. Yêu cầu giao tiếp tiếng Nhật.",
  },
];

// 2) 多言語テキスト辞書 (UI)
const UI = {
  ja: {
    brand: "Mediflow",
    heroTitle: "医療・介護求人",
    heroBody: "明るく見やすい。信頼できる情報をシンプルに。",
    searchPlaceholder: "キーワードで探す (例: 介護, N3, 寮あり)",
    visaFriendly: "ビザ支援あり",
    salary: "給与",
    city: "勤務地",
    hotline: "電話",
    email: "メール",
    line: "LINE",
    jobs: "求人一覧",
    filters: "簡易フィルタ",
    lang: "言語",
    ja: "日本語",
    vi: "ベトナム語",
    footer: "© Mediflow — 外国人と日本企業の懸け橋",
  },
  vi: {
    brand: "Mediflow",
    heroTitle: "Việc làm y tế & điều dưỡng",
    heroBody: "Sáng sủa, dễ nhìn. Thông tin đáng tin, trình bày gọn.",
    searchPlaceholder: "Tìm theo từ khóa (VD: Kaigo, N3, ký túc)",
    visaFriendly: "Hỗ trợ visa",
    salary: "Lương",
    city: "Nơi làm việc",
    hotline: "Điện thoại",
    email: "Email",
    line: "LINE",
    jobs: "Danh sách việc làm",
    filters: "Bộ lọc nhẹ",
    lang: "Ngôn ngữ",
    ja: "Tiếng Nhật",
    vi: "Tiếng Việt",
    footer: "© Mediflow — Cầu nối giữa lao động nước ngoài và doanh nghiệp Nhật",
  },
};

// ---- 軽い自己診断（開発用） ----
function devRuntimeTests() {
  try {
    console.assert(UI.ja && UI.vi, "UIの二言語辞書が存在するべき");
    console.assert(Array.isArray(initialJobs) && initialJobs.length > 0, "initialJobs は1件以上必要");
  } catch (e) {
    console.warn("Runtime tests warning:", e);
  }
}

export default function JobBoard() {
  const [lang, setLang] = useState("ja");
  const t = UI[lang];
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("all");

  useEffect(() => { devRuntimeTests(); }, []);

  const jobs = useMemo(() => {
    const key = q.trim().toLowerCase();
    return initialJobs.filter((j) => {
      const text = (
        (lang === "ja" ? j.title_ja + j.city_ja + j.desc_ja : j.title_vi + j.city_vi + j.desc_vi) +
        " " + j.company + " " + j.tags.join(" ") + " " + j.salary_ja + " " + j.salary_vi
      ).toLowerCase();
      const okKey = key === "" || text.includes(key);
      const okTab = tab === "all" || j.tags.some((x) => x.includes(tab));
      return okKey && okTab;
    });
  }, [q, tab, lang]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-cyan-50 to-white text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 grid place-items-center shadow-inner">
              <Globe2 className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold tracking-wide text-slate-900">{t.brand}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-slate-700">
              <Languages className="h-4 w-4" />
              <span>{t.lang}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs opacity-80">{t.ja}</span>
                <Switch checked={lang === "vi"} onCheckedChange={(v) => setLang(v ? "vi" : "ja")} />
                <span className="text-xs opacity-80">{t.vi}</span>
              </div>
            </div>
            {/* 右上の「独自ポイント」ボタンは削除 */}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-6">
        <div className="grid md:grid-cols-5 gap-6 items-center">
          <div className="md:col-span-3">
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight text-slate-900">
              {t.heroTitle}
            </h1>
            <p className="mt-3 text-slate-600 max-w-2xl">
              {t.heroBody}
            </p>
            {/* ヒーローのバッジ3つ（N3+ / 寮・社宅 / 土日休み）は削除 */}
          </div>

          <div className="md:col-span-2">
            <Card className="bg-white border border-slate-200 rounded-2xl shadow-sm">
              <CardHeader>
                <CardTitle className="text-base font-semibold text-slate-800">{t.filters}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  placeholder={t.searchPlaceholder}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  className="rounded-xl bg-white border-slate-200 placeholder:text-slate-400"
                />
                <Tabs value={tab} onValueChange={setTab}>
                  <TabsList className="grid grid-cols-4 rounded-xl bg-cyan-50">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="特定技能">特定技能</TabsTrigger>
                    <TabsTrigger value="介護">介護</TabsTrigger>
                    <TabsTrigger value="JLPT">JLPT</TabsTrigger>
                  </TabsList>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Unique Points セクション自体を削除 */}

      {/* Job List */}
      <main className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-slate-900">
          <Briefcase className="h-5 w-5 text-teal-600" /> {t.jobs}
        </h2>

        <div className="grid md:grid-cols-2 gap-5">
          {jobs.map((j) => (
            <Card key={j.id} className="rounded-2xl bg-white border border-slate-200 hover:bg-cyan-50 transition-colors">
              <CardHeader>
                <CardTitle className="text-lg font-bold flex items-center justify-between text-slate-900">
                  <span>{lang === "ja" ? j.title_ja : j.title_vi}</span>
                  {j.visa_friendly && (
                    <Badge className="rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="h-4 w-4 mr-1" /> {t.visaFriendly}
                    </Badge>
                  )}
                </CardTitle>
                <div className="mt-1 text-sm text-slate-600 flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-teal-600" /> {j.company}
                </div>
                <div className="text-sm text-slate-600 flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-teal-600" /> {lang === "ja" ? j.city_ja : j.city_vi}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-slate-700">
                  {lang === "ja" ? j.desc_ja : j.desc_vi}
                </p>
                <div className="flex flex-wrap gap-2">
                  {j.tags.map((tg, idx) => (
                    <Badge key={idx} className="rounded-xl bg-cyan-50 text-cyan-700 border border-cyan-200">
                      {tg}
                    </Badge>
                  ))}
                </div>
                <div className="text-sm text-slate-700">
                  <span className="opacity-75 mr-2">{t.salary}:</span>
                  <span>{lang === "ja" ? j.salary_ja : j.salary_vi}</span>
                </div>

                <div className="pt-2 flex flex-wrap gap-2 text-sm">
                  {j.hotline && (
                    <a href={`tel:${j.hotline}`} className="inline-flex items-center gap-1 rounded-xl px-3 py-2 bg-white border border-slate-200 hover:bg-cyan-50">
                      <Phone className="h-4 w-4 text-teal-600" /> {t.hotline}: {j.hotline}
                    </a>
                  )}
                  {j.email && (
                    <a href={`mailto:${j.email}`} className="inline-flex items-center gap-1 rounded-xl px-3 py-2 bg-white border border-slate-200 hover:bg-cyan-50">
                      <Mail className="h-4 w-4 text-teal-600" /> {t.email}: {j.email}
                    </a>
                  )}
                  {j.line && (
                    <a href={j.line} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-xl px-3 py-2 bg-white border border-slate-200 hover:bg-cyan-50">
                      <img alt="LINE" src="https://static.line-scdn.net/line_add_friends/btn/ja.png" className="h-4 w-4 object-contain" /> LINE
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-10 mt-8 border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-slate-500 text-sm">{t.footer}</p>
            {/* 右下の「追加方法...」の文言は削除 */}
          </div>
        </div>
      </footer>
    </div>
  );
}

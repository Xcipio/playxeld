import metadata from "./memoreLaunch.json";
import { memore } from "./memore";

export const memoReSiteOrigin = "https://playxeld.com";
export const memoReSocialImage = `${memoReSiteOrigin}${memore.iconSrc}`;
export const memoReMetadata = metadata;
export type MemoReLocale = keyof typeof memoReMetadata;

type LaunchCopy = {
  storefront: string;
  download: string;
  details: string;
  preview: string;
  introduction: string;
  highlightsTitle: string;
  features: readonly (readonly [string, string])[];
  screenshotsTitle: string;
  openScreenshot: (label: string) => string;
  screenshots: readonly (readonly [file: string, label: string])[];
};

export const memoReLaunchCopy: Record<MemoReLocale, LaunchCopy> = {
  zh: {
    storefront: "已在 App Store 上线",
    download: "在 App Store 下载",
    details: "了解 MemoRe",
    preview: "查看应用截图",
    introduction: "照片留下了那天的样子。MemoRe 也帮你留住那天的声音、一句对话，或者当时说不出来的感受。以后想起来，还可以回来添上后来发生的故事。",
    highlightsTitle: "把一段记忆完整地留下来",
    features: [
      ["记下此刻", "用照片、视频、文字、声音和表情，留下那天发生的事和当时的感受。"],
      ["写下「后来」", "过些日子再回来，补上新的照片、一段录音，或此刻对那段记忆的想法。"],
      ["分享整段记忆", "通过 iCloud 生成分享链接，发送前由你选择附带哪些个人信息。对方可以先预览，再保存一份。"],
      ["按自己的方式回看", "从人物、地点或颜色找回一段经历，也可以在物语本里沿着时间慢慢读。"],
      ["让私人记忆留在手里", "记忆优先保存在本机，离线也能记录和浏览。可以选择开启 iCloud 同步，也可以在详情页锁定单条记忆。"],
    ],
    screenshotsTitle: "看看 MemoRe 里的记忆",
    openScreenshot: (label) => `查看大图：${label}`,
    screenshots: [
      ["recall", "回忆主页"],
      ["memories", "记忆集合"],
      ["later", "后来"],
      ["storybook", "物语本"],
      ["immersive", "沉浸回看"],
      ["share", "分享记忆"],
      ["orbit", "回忆轨道"],
      ["record", "记录记忆"],
      ["color-gallery", "颜色画廊"],
      ["memory-space", "记忆空间"],
    ],
  },
  en: {
    storefront: "Available on the App Store",
    download: "Download on the App Store",
    details: "Explore MemoRe",
    preview: "See the app",
    introduction: "A photo can bring back the way a day looked. MemoRe helps you keep the way it sounded, what someone said, and how you felt. When the memory comes back to you, there’s room to add what happened next.",
    highlightsTitle: "Keep the whole memory",
    features: [
      ["Capture the moment", "Keep photos, videos, words, audio, and emoji together so you can remember how the day felt."],
      ["Add what happened later", "Come back with another photo, a voice recording, or something you only understood in hindsight."],
      ["Share the whole memory", "Send an iCloud link and choose which personal details to include. The recipient can preview the memory and save a copy."],
      ["Find your own way back", "Follow a person, a place, or a color back to a memory, or read through your Storybook in time order."],
      ["Keep private memories close", "Record and browse offline, choose whether to sync with iCloud, and lock individual memories from the detail screen."],
    ],
    screenshotsTitle: "Inside MemoRe",
    openScreenshot: (label) => `View larger image: ${label}`,
    screenshots: [
      ["recall", "Recall home"],
      ["memories", "Memory collection"],
      ["later", "Later"],
      ["storybook", "Storybook"],
      ["immersive", "Immersive view"],
      ["share-card", "Share a memory (promotional preview)"],
      ["orbit", "Memory orbit"],
      ["taste", "Taste cues"],
      ["color-gallery", "Color Gallery"],
      ["record", "Record a memory"],
      ["storybook-timeline", "Storybook timeline"],
      ["memory-space", "Memory Space"],
      ["memories-light", "Memory collection in light mode"],
    ],
  },
  ja: {
    storefront: "App Store で配信中",
    download: "App Store でダウンロード",
    details: "MemoRe について",
    preview: "アプリの画面を見る",
    introduction: "あの日の景色を写した写真に、聞こえていた音や、誰かの言葉、そのときの気持ちも添えて。ふと思い出したら、その後の出来事を同じ思い出に書き足せます。",
    highlightsTitle: "思い出を、まるごと残す",
    features: [
      ["いまを記録する", "写真や動画、言葉、音、絵文字を使って、出来事とそのときの気持ちを残せます。"],
      ["思い出に続きを書く", "新しい写真や音声、その後に気づいたことを、同じ思い出に書き足せます。"],
      ["思い出をまるごと届ける", "共有する個人情報を選んで、iCloud のリンクを送れます。受け取った人は内容を確認し、自分用に保存できます。"],
      ["自分の好きな方法で振り返る", "人や場所、色を手がかりに思い出を探したり、ストーリーブックで時間をたどったりできます。"],
      ["思い出は手元に", "オフラインでも記録や閲覧ができます。iCloud 同期は設定で選べ、個別の思い出にはロックをかけられます。"],
    ],
    screenshotsTitle: "MemoRe の画面",
    openScreenshot: (label) => `拡大画像を開く：${label}`,
    screenshots: [
      ["recall", "振り返りのホーム"],
      ["memories", "思い出のコレクション"],
      ["later", "思い出の続き"],
      ["storybook", "ストーリーブック"],
      ["immersive", "没入表示"],
      ["share-card", "記憶の共有（プレビュー）"],
      ["orbit", "思い出の軌道"],
      ["taste", "味覚の手がかり"],
      ["record", "思い出を記録"],
      ["storybook-timeline", "ストーリーブックの年表"],
      ["memory-space", "思い出のスペース"],
      ["color-gallery", "カラーギャラリー"],
    ],
  },
  "zh-hant": {
    storefront: "已在 App Store 上架",
    download: "在 App Store 下載",
    details: "認識 MemoRe",
    preview: "查看 App 截圖",
    introduction: "照片留下了那天的模樣。MemoRe 也幫你留住那天的聲音、一句對話，或當時說不出口的感受。以後想起來，還可以回來添上後來發生的故事。",
    highlightsTitle: "把一段回憶完整地留下來",
    features: [
      ["記下此刻", "用照片、影片、文字、聲音和表情符號，留下那天發生的事與當時的感受。"],
      ["寫下「後來」", "過些日子再回來，補上新的照片、一段錄音，或此刻對那段回憶的想法。"],
      ["分享整段回憶", "透過 iCloud 產生分享連結，由你選擇要附上哪些個人資訊。對方可以先預覽，再儲存一份。"],
      ["用自己的方式回顧", "從人物、地點或顏色找回一段經歷，也可以在物語本裡沿著時間慢慢讀。"],
      ["讓私人的回憶留在手裡", "回憶優先儲存在裝置上，離線也能記錄和瀏覽。可以選擇開啟 iCloud 同步，也能在詳細頁鎖定個別回憶。"],
    ],
    screenshotsTitle: "看看 MemoRe 裡的回憶",
    openScreenshot: (label) => `查看大圖：${label}`,
    screenshots: [
      ["recall", "回憶首頁"],
      ["memories", "回憶集合"],
      ["later", "後來"],
      ["storybook", "物語本"],
      ["immersive", "沉浸回顧"],
      ["orbit", "回憶軌道"],
      ["taste", "味覺線索"],
      ["record", "記錄回憶"],
      ["storybook-timeline", "物語本時間軸"],
      ["memory-space", "回憶空間"],
    ],
  },
};

export function memoReLaunchScreenshots(locale: MemoReLocale) {
  return memoReLaunchCopy[locale].screenshots.map(([file, label]) => ({
    src: `/memore/launch/${locale}/${file}.webp`,
    label,
    ...(file === "share-card" ? { width: 416, height: 688 } : { width: 660, height: 1435 }),
  }));
}

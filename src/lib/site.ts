export const site = {
  brand: "Kita Editing Room",
  tagline: "設計者が編集した名古屋市北区の部屋",
  description:
    "ホテルの Concierge ではなく、北区の“近所の編集者”がいる宿。光・素材・余白で仕立てた小さな実験住宅です。",
  location: "名古屋市北区（大曽根・黒川エリア）",
  bookingUrl: "https://www.airbnb.jp/",
  architectureMailto:
    "mailto:hello@kita-editing.example?subject=%E5%BB%BA%E7%AF%89%E3%83%BB%E3%83%AA%E3%83%8E%E3%83%99%E7%9B%B8%E8%AB%87",
  architectureLabel: "建築・リノベーションの相談",
} as const;

export const heroSlides = [
  {
    id: "light",
    src: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1800&q=80",
    alt: "自然光の入るミニマルな居室",
  },
  {
    id: "material",
    src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=80",
    alt: "木と白い壁の素材感",
  },
  {
    id: "void",
    src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1800&q=80",
    alt: "余白を活かしたベッドまわり",
  },
] as const;

export type MealSlot = "morning" | "noon" | "evening";

export type PartnerSpot = {
  id: string;
  slot: MealSlot;
  slotLabel: string;
  name: string;
  genre: string;
  walkMinutes: number;
  recommend: string;
  perk: string;
  mapsUrl: string;
};

/** 実提携前のサンプル。店名・特典は契約後に差し替え。 */
export const tablePass: PartnerSpot[] = [
  {
    id: "morning-01",
    slot: "morning",
    slotLabel: "朝",
    name: "近隣のモーニング喫茶",
    genre: "喫茶 / モーニング",
    walkMinutes: 7,
    recommend: "ブレンド＋モーニングセット",
    perk: "「Kita Editing Roomの案内です」と伝えると、お代わりコーヒーサービス（サンプル）",
    mapsUrl: "https://maps.google.com/?q=名古屋市北区+黒川+喫茶",
  },
  {
    id: "noon-01",
    slot: "noon",
    slotLabel: "昼",
    name: "大曽根の定食・麺処",
    genre: "和食 / 麺",
    walkMinutes: 6,
    recommend: "日替わり定食 or きしめん",
    perk: "宿名提示で小鉢一品（サンプル・店と要調整）",
    mapsUrl: "https://maps.google.com/?q=名古屋市北区+大曽根+定食",
  },
  {
    id: "evening-01",
    slot: "evening",
    slotLabel: "夜",
    name: "駅前の立ち飲み・串焼き",
    genre: "立ち飲み / 焼き鳥",
    walkMinutes: 5,
    recommend: "おまかせ串と地元のハイボール",
    perk: "「宿の案内です」でお通しサービス（サンプル）",
    mapsUrl: "https://maps.google.com/?q=名古屋市北区+大曽根+立ち飲み",
  },
];

export const editingPoints = [
  {
    id: "light",
    title: "光",
    body: "色温度2700–3000Kに統一。天井直付けを抑え、間接光と一点の目線ライトで夜間の写真映えを設計。",
  },
  {
    id: "material",
    title: "素材",
    body: "全室を飾らず、玄関〜ベッド背面の1面だけに合板／塗装で素材宣言。色は最大2色。",
  },
  {
    id: "void",
    title: "余白",
    body: "ソファや大型家電を捨て、動線上の最初の3秒と床の抜けを優先。安くても散らかって見えない編集。",
  },
] as const;

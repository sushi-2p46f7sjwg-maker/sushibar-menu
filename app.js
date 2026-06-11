const menus = {
  sushi: [
    {
      name: "本日入荷のお魚になります。",
      note: "詳しくは店員までお声掛けください。",
      price: ""
    }
  ],
  sashimi: [
    { name: "カツオの刺身", note: "", price: "1200円〜" },
    {
      name: "カツオのタタキ",
      note: "塩タタキ・ポン酢タタキ選べます",
      price: "1500円"
    }
  ],
  side: [
    { name: "出汁巻き卵", note: "", price: "800円" },
    { name: "馬ベーコン", note: "", price: "800円" },
    { name: "冷やしわかめ", note: "", price: "500円" },
    { name: "ワインとチーズ", note: "", price: "1000円" },
    { name: "魚の生レバー風", note: "", price: "1000円" },
    { name: "魚のユッケ", note: "", price: "1000円〜" },
    { name: "梅クラゲ", note: "", price: "600円" },
    { name: "酒盗", note: "", price: "600円" },
    { name: "つぶ貝ワサビ", note: "", price: "800円" }
  ]
};

const drinkGroups = [
  {
    title: "生ビール",
    items: [
      ["小ジョッキ", "450円"],
      ["中ジョッキ", "600円"],
      ["大ジョッキ", "1000円"],
      ["メガジョッキ", "1200円"]
    ]
  },
  {
    title: "樽ハイ",
    items: [
      ["生ゆず", "650円"],
      ["ぽんかん", "650円"],
      ["直七", "650円"],
      ["カルピス", "600円"],
      ["文旦サワー15cc", "700円"]
    ]
  },
  {
    title: "ハイボール",
    items: [
      ["BLACKニッカ", "600円"],
      ["ジンジャーハイ", "650円"],
      ["コークハイ", "650円"]
    ]
  },
  {
    title: "高知県産焼酎",
    items: [
      ["ざまに（芋）", "800円"],
      ["八色（芋）", "800円"],
      ["すくもの芋（芋）", "800円"],
      ["ダバダ火振（栗）", "800円"],
      ["海援隊（米）", "700円"]
    ]
  },
  {
    title: "県外焼酎",
    items: [
      ["ダイヤメ（芋）", "700円"],
      ["黒霧（芋）", "600円"],
      ["三岳（芋）", "800円"],
      ["チルグリーン（麦）", "700円"],
      ["二階堂（麦）", "600円"],
      ["うかぜ（麦）", "700円"]
    ],
    notes: [
      ["炭酸割り", "+50円"],
      ["お茶割り（烏龍茶のみ）", "+50円"]
    ]
  },
  {
    title: "炭酸割り",
    items: [
      ["無糖レモン", "500円"],
      ["カシスソーダ", "500円"],
      ["炭酸のみ", "450円"]
    ]
  },
  {
    title: "ワイン",
    items: [
      ["赤ワイン", "700円"],
      ["白ワイン", "700円"],
      ["ボトル売り", "3500円〜"],
      ["スパークリングワイン1本", "4000円〜5000円"]
    ]
  },
  {
    title: "日本酒ベース果実酒",
    items: [
      ["マンゴー梅酒", "700円"],
      ["桃", "700円"],
      ["みかん", "700円"]
    ],
    notes: [["炭酸割り", "+50円"]]
  },
  {
    title: "梅酒",
    items: [["濃酵梅酒", "500円"]]
  },
  {
    title: "その他",
    items: [
      ["ジン（翠ジンソーダ）", "500円"],
      ["メガ翠ジンソーダ", "900円"],
      ["テキーラ（ショット）", "800円"],
      ["ピーチリキュール", "600円"]
    ],
    notes: [
      ["炭酸割り", "+50円"],
      ["烏龍茶割り", "+50円"]
    ]
  },
  {
    title: "ソフトドリンク",
    items: [
      ["ノンアルコールビール", "450円"],
      ["コーラ", "450円"],
      ["オレンジジュース", "450円"],
      ["烏龍茶", "450円"],
      ["ジンジャーエール", "450円"],
      ["カルピス炭酸割り", "450円"],
      ["カルピスウォーター", "450円"],
      ["文旦ジュース", "600円"],
      ["その他要相談", ""]
    ]
  }
];

function showScreen(name) {
  document.querySelectorAll("[data-screen]").forEach((screen) => {
    const active = screen.dataset.screen === name;
    screen.hidden = !active;
    screen.classList.toggle("is-active", active);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showFoodTab(name) {
  document.querySelectorAll("[data-food-tab]").forEach((button) => {
    const active = button.dataset.foodTab === name;
    button.classList.toggle("is-active", active);
  });
  document.querySelectorAll("[data-food-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.foodPanel !== name;
    panel.classList.toggle("is-active", panel.dataset.foodPanel === name);
  });
}

function renderSimpleMenu(key) {
  const target = document.querySelector(`[data-menu="${key}"]`);
  target.innerHTML = menus[key]
    .map(
      (item) => `
        <article class="menu-item">
          <div>
            <h2>${item.name}</h2>
            ${item.note ? `<p>${item.note}</p>` : ""}
          </div>
          ${item.price ? `<strong class="price">${item.price}</strong>` : ""}
        </article>
      `
    )
    .join("");
}

function renderDrinks() {
  const target = document.querySelector('[data-menu="drinks"]');
  target.innerHTML = drinkGroups
    .map((group) => {
      const items = group.items
        .map(
          ([name, price]) => `
            <div class="menu-row">
              <span>${name}</span>
              <strong class="price">${price}</strong>
            </div>
          `
        )
        .join("");

      const notes = (group.notes || [])
        .map(
          ([name, price]) => `
            <div class="menu-row menu-note">
              <span>${name}</span>
              <strong class="price">${price}</strong>
            </div>
          `
        )
        .join("");

      return `
        <article class="menu-group">
          <h2>${group.title}</h2>
          ${items}
          ${notes}
        </article>
      `;
    })
    .join("");
}

document.addEventListener("click", (event) => {
  const goButton = event.target.closest("[data-go]");
  if (goButton) {
    showScreen(goButton.dataset.go);
  }

  const tabButton = event.target.closest("[data-food-tab]");
  if (tabButton) {
    showFoodTab(tabButton.dataset.foodTab);
  }
});

document.querySelectorAll("[data-hide-on-error]").forEach((image) => {
  image.addEventListener("error", () => {
    image.closest(".drink-visual").hidden = true;
  });
});

renderSimpleMenu("sushi");
renderSimpleMenu("sashimi");
renderSimpleMenu("side");
renderDrinks();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

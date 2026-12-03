export type Question = {
  id: string;
  category: "反職場霸凌" | "工作與身心平衡" | "職場性別平等" | "公司理念";
  prompt: string;
  options: readonly { id: string; text: string }[];
  answer: string;
};

const trueFalse = [{ id: "yes", text: "是" }, { id: "no", text: "非" }] as const;
const choices = (a: string, b: string, c: string) => [
  { id: "A", text: a }, { id: "B", text: b }, { id: "C", text: c },
] as const;

// 題號、主題、題目、選項與答案依主辦方提供的 PDF 建立。
export const questions: readonly Question[] = [
  { id: "01", category: "反職場霸凌", prompt: "職場霸凌不一定是由上對下發生，也可能發生在平級同仁之間，甚至由部屬對主管發生。", options: trueFalse, answer: "yes" },
  { id: "02", category: "反職場霸凌", prompt: "即使不在辦公室內，透過工作群組或通訊軟體進行的言語攻擊，也可能涉及職場霸凌。", options: trueFalse, answer: "yes" },
  { id: "03", category: "反職場霸凌", prompt: "同仁提出不同的工作意見，或對工作安排提出合理質疑，就代表不尊重主管。", options: trueFalse, answer: "no" },
  { id: "04", category: "工作與身心平衡", prompt: "即使沒有從事大量體力勞動，長時間的精神專注與情緒壓力，也可能造成疲勞。", options: trueFalse, answer: "yes" },
  { id: "05", category: "工作與身心平衡", prompt: "心理健康與生理健康同樣重要，尋求心理諮詢或專業協助並不代表個人能力不足。", options: trueFalse, answer: "yes" },
  { id: "06", category: "工作與身心平衡", prompt: "只要週末或休假日補眠，就能完全消除長期睡眠不足對健康造成的影響。", options: trueFalse, answer: "no" },
  { id: "07", category: "職場性別平等", prompt: "職場性騷擾不一定涉及肢體接觸，不受歡迎且涉及性或性別的不當言語、圖片或訊息，也可能構成性騷擾。", options: trueFalse, answer: "yes" },
  { id: "08", category: "職場性別平等", prompt: "照顧子女是不同性別家長都可以共同承擔的責任，不應因性別而否定同仁的育兒需求。", options: trueFalse, answer: "yes" },
  { id: "09", category: "職場性別平等", prompt: "只要同仁已婚或有伴侶，其他人就可以任意詢問、評論或散布其私人感情及性生活資訊。", options: trueFalse, answer: "no" },
  { id: "10", category: "公司理念", prompt: "下列哪一個選項為完全正確的桃園機場公司「五大核心價值」？", options: choices("安全、正義、專業、創造、熱情", "安全、正直、專業、創新、熱情", "安全、正直、專業、創新、熱血"), answer: "B" },
  { id: "11", category: "反職場霸凌", prompt: "下列哪一項行為可能涉及職場霸凌？", options: choices("主管針對工作疏失提出具體改善建議", "長期刻意排擠特定同仁，並以言語貶低對方", "依照工作規範要求同仁準時出勤"), answer: "B" },
  { id: "12", category: "反職場霸凌", prompt: "當自己疑似遭遇職場霸凌時，下列哪一種做法較為適當？", options: choices("記錄事件發生的時間、地點及相關經過，尋求適當管道協助", "在社群媒體上公開攻擊對方", "默默忍耐，直到對方自行停止"), answer: "A" },
  { id: "13", category: "反職場霸凌", prompt: "如果發現同仁遭受不合理的言語攻擊，身為旁觀者可以怎麼做？", options: choices("跟著起鬨，避免自己成為下一個被攻擊的人", "錄影並轉傳給其他同仁取樂", "在安全的情況下提供支持，並協助尋求適當管道"), answer: "C" },
  { id: "14", category: "反職場霸凌", prompt: "在機場跨部門合作時，如果雙方對工作分工產生爭議，下列何種處理方式最適當？", options: choices("拒絕與對方部門合作", "針對問題進行溝通，釐清權責並尋求共識", "在其他同仁面前批評對方部門的能力"), answer: "B" },
  { id: "15", category: "工作與身心平衡", prompt: "面對大量工作及不同任務同時進行時，哪一種方式較有助於降低壓力？", options: choices("所有事情都同時進行，不分輕重緩急", "將所有工作留到最後一刻處理", "依照重要性及急迫性安排工作順序，必要時尋求支援"), answer: "C" },
  { id: "16", category: "工作與身心平衡", prompt: "當遇到情緒激動或提出不合理要求的旅客時，何種應對方式較為適當？", options: choices("將負面情緒轉嫁給其他同仁", "保持冷靜，依照工作流程處理，必要時尋求支援", "無論情況如何，都必須獨自承受"), answer: "B" },
  { id: "17", category: "工作與身心平衡", prompt: "長時間使用電腦或維持固定工作姿勢時，下列哪一種做法較為健康？", options: choices("在工作允許的情況下，適時起身活動與伸展", "維持相同姿勢，避免中斷工作", "等到身體出現明顯疼痛才休息"), answer: "A" },
  { id: "18", category: "職場性別平等", prompt: "在機場安排技術、行政、管理或服務等不同職務時，應以什麼作為主要考量？", options: choices("男性比較適合技術及管理工作", "女性比較適合行政及服務工作", "個人專業能力、工作需求與適任條件"), answer: "C" },
  { id: "19", category: "職場性別平等", prompt: "當同仁分享自己遭遇疑似性騷擾的經驗時，下列哪一種回應最適當？", options: choices("質疑對方的穿著或行為是否造成誤會", "尊重對方的感受與隱私，提供適當的協助資訊", "未經同意，將事件內容轉傳給其他同仁"), answer: "B" },
  { id: "20", category: "職場性別平等", prompt: "如果同仁因懷孕而有工作安全或健康上的特殊需求，下列何種態度較為適當？", options: choices("尊重其需求，依相關規範提供必要的保護與協助", "認為懷孕的同仁不適合參與任何重要工作", "要求同仁隱瞞懷孕狀況，以免影響工作安排"), answer: "A" },
];

export const BRANCHES = [
  {
    id: "Riyadh_Branch",
    name: { ar: "الرياض", en: "Riyadh" },
    img: "https://raw.githubusercontent.com/Ahmed-abdeldaiem/Albatel-API/refs/heads/main/branches/b1.jpg",
  },
  {
    id: "Jeddah_Main_Branch",
    name: { ar: "جدة الرئيسي", en: "Jeddah" },
    img: "https://raw.githubusercontent.com/Ahmed-abdeldaiem/Albatel-API/refs/heads/main/branches/b2.webp",
  },
  {
    id: "Jeddah_Second_Branch",
    name: { ar: "جدة الثاني", en: "Jeddah2" },
    img: "https://raw.githubusercontent.com/Ahmed-abdeldaiem/Albatel-API/refs/heads/main/branches/b2.webp",
  },
  {
    id: "Madinah_branch",
    name: { ar: "المدينة المنورة", en: "Madinah" },
    img: "https://raw.githubusercontent.com/Ahmed-abdeldaiem/Albatel-API/refs/heads/main/branches/b3.jpg",
  },
  {
    id: "Khobar_Branch",
    name: { ar: "الخبر", en: "Khobar" },
    img: "https://raw.githubusercontent.com/Ahmed-abdeldaiem/Albatel-API/refs/heads/main/branches/b4.jpg",
  },
  {
    id: "Hafar_Al-Batin_Branch",
    name: { ar: "حفر الباطن", en: "Hafar Al-Batin" },
    img: "https://raw.githubusercontent.com/Ahmed-abdeldaiem/Albatel-API/refs/heads/main/branches/b5.jpg",
  },
  {
    id: "Khamis_Mushait_Branch",
    name: { ar: "خميس مشيط", en: "Khamis Mushait" },
    img: "https://raw.githubusercontent.com/Ahmed-abdeldaiem/Albatel-API/refs/heads/main/branches/b6.jpg",
  },
  {
    id: "Al-Qassim_Branch",
    name: { ar: "القصيم", en: "Al-Qassim" },
    img: "https://raw.githubusercontent.com/Ahmed-abdeldaiem/Albatel-API/refs/heads/main/branches/b8.jpg",
  },
];

/**
 * Branches that have closed. Firebase may still hold their records, so every
 * page that reads the "branches" node filters them out with this list.
 * (Their old /branch/<id> URLs are redirected in next.config.mjs.)
 */
export const CLOSED_BRANCH_IDS = ["Jizan_Branch"];

export function withoutClosedBranches(list = []) {
  return list.filter((b) => b && !CLOSED_BRANCH_IDS.includes(String(b.id)));
}

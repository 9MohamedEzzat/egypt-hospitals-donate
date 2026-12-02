const ORGS = [
  { name: "مستشفى سرطان الأطفال 57357", tag: "أورام الأطفال", color: "#e0457b",
    desc: "مستشفى متخصص في علاج أطفال السرطان مجاناً، ويعتمد على التبرعات.",
    hotline: "19057", url: "https://www.57357.org/en/donate/", site: "57357.org" },
  { name: "مؤسسة مجدي يعقوب للقلب", tag: "جراحات القلب", color: "#c8372d",
    desc: "علاج مرضى القلب غير القادرين، وفيها طرق تبرع متعددة بالإنترنت أو مندوب يوصلك.",
    hotline: "19731", url: "https://www.myf-egypt.org/ar/donation/", site: "myf-egypt.org" },
  { name: "مؤسسة أهل مصر", tag: "علاج الحروق", color: "#e07a1f",
    desc: "مؤسسة ومستشفى لعلاج الحروق، والتبرع من البنوك والتطبيقات المعروضة في صفحتهم.",
    hotline: "16863", url: "https://ahl-masr.ngo/ar/donate", site: "ahl-masr.ngo" },
  { name: "مؤسسة بهية", tag: "سرطان الثدي", color: "#7b4fc4",
    desc: "كشف مبكر وعلاج لسرطان الثدي للسيدات، بدون مقابل.",
    hotline: "16602", url: "https://baheya.org/ar", site: "baheya.org" }
];
const list = document.getElementById("list");
ORGS.forEach(o => {
  const el = document.createElement("article");
  el.className = "card";
  el.style.setProperty("--c", o.color);
  el.innerHTML = `
    <span class="tag">${o.tag}</span>
    <h3></h3>
    <p class="desc"></p>
    <div class="row"><span>الخط الساخن</span><a class="num" dir="ltr" href="tel:${o.hotline}">${o.hotline}</a></div>
    <a class="btn" href="${o.url}" target="_blank" rel="noopener">تبرع من الموقع الرسمي</a>
    <small dir="ltr">${o.site}</small>`;
  el.querySelector("h3").textContent = o.name;
  el.querySelector(".desc").textContent = o.desc;
  list.appendChild(el);
});

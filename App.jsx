import { useState, useRef, useCallback } from "react";
import { FLEET_PHOTOS, MG_ONE_PHOTOS } from "./photos.js";

/* ─── TRANSLATIONS ──────────────────────────────────────────────────────────── */
const T = {
  uk: {
    lang:"uk", flag:"🇺🇦", langLabel:"EN",
    appTitle:"Конструктор КП",
    tabClient:"Клієнт", tabCars:"Автомобілі", tabPricing:"Умови", tabSections:"Блоки",
    clientName:"Імʼя контакту", clientNamePh:"Імʼя Прізвище",
    clientOrg:"Назва організації", clientOrgPh:"ТОВ / NGO / ...",
    pricingTitle:"Умови оренди",
    pricingNodep:"Без застави", pricingNodepSub:"Вища місячна ставка, застава $0",
    pricingDep:"З заставою", pricingDepSub:"Нижча ставка, застава від $800",
    budgetLabel:"Загальний бюджет", perMonth:"/міс",
    sectionsTitle:"Блоки документа",
    secBenefits:"Переваги та умови", secCars:"Каталог авто",
    secLocations:"Пункти видачі", secPartners:"Партнери",
    secGallery:"Фотогалерея MG ONE", secContacts:"Контакти",
    catalogTitle:"Оберіть автомобілі", catalogSub:"вибрано",
    filterAll:"Всі", filterSuv:"Позашляховик", filterPickup:"Пікап",
    filterMinivan:"Мінівен", filterPremium:"Преміум",
    resetSel:"Скинути вибір", noDeposit:"Застава $0", seats:"місць",
    btnPreview:"👁 Переглянути", btnEdit:"✏️ Редагувати",
    btnPrint:"🖨 Друк / PDF", btnAllPhotos:"🔍 Всі фото авто",
    propTagline:"Оренда корпоративного транспорту",
    propPrepared:"Підготовлено для:",
    propCoverStats:[["10+ років","досвід"],["151 авто","у парку"],["7 міст","по Україні"],["24/7","підтримка"]],
    propBenTitle:"Переваги партнерства з NARS CARS",
    propBenSub:"Умови:",
    propNodepNote:"застава $0, вища місячна ставка",
    propDepNote:"застава від $800, знижена місячна ставка",
    propCarsTitle:(n) => `${n} автомобіл${n===1?"ь":n<5?"і":"ів"} підібрано для вас`,
    propBudgetLabel:"Загальний місячний бюджет (всі авто)",
    propLocTitle:"Пункти видачі по Україні",
    propPartTitle:"Партнери, яких ми вже підтримали",
    propPartSub:"Серед наших клієнтів — провідні міжнародні організації та НКО",
    propGalTitle:"MG ONE 2025 — живі фото з автопарку",
    propGalSub:"Реальні фото вашого автомобіля з паркінгу NARS CARS, Київ",
    propGalNote:"Реальні фото автопарку",
    propGalMeta:"MG ONE 2025 · КА 0118 ТА · Київ · Фото зроблені під час прийому авто в парк",
    propContactTitle:"Готові до співпраці?",
    propContactSub:"Зв'яжіться з нами — ми підберемо оптимальні умови під ваші задачі. При тривалих термінах — придбання авто «під компанію».",
    propManager:"МЕНЕДЖЕР", propEmail:"EMAIL",
    propDeposit:"Застава", propDepositVal:(m)=>m==="nodep"?"$0":"від $800",
    propDepositSub:"без прихованих платежів",
    propFranchise:"Франшиза",
    propMileage:"Пробіг", propMileageVal:"4 500 км", propMileageSub:"на місяць включно",
    propPayment:"Оплата", propPaymentVal:"USD/EUR/UAH", propPaymentSub:"авансова схема",
    propGotag:(n)=>`${n} автомобіл${n===1?"ь":n<5?"і":"ів"} · від $`,
    catLabels:{suv:"Позашляховик",pickup:"Пікап",minivan:"Мінівен",premium:"Преміум"},
    secWhatYouGet:"Що ви отримуєте",
    footerText:"nars cars  ·  Ваш надійний партнер з оренди авто 2026",
    benItems:[
      {icon:"🛡️",title:"КАСКО + ОСЦПВ",desc:"Повне страхове покриття на весь термін оренди"},
      {icon:"⚔️",title:"Воєнні ризики",desc:"Страхування від військових ризиків — унікальна пропозиція"},
      {icon:"🔧",title:"ТО та ремонт",desc:"Всі планові та поточні ремонти — за рахунок NARS CARS"},
      {icon:"🚗",title:"Підмінне авто",desc:"Надаємо підмінний автомобіль на час ремонту"},
      {icon:"📍",title:"GPS-трекінг",desc:"Доступ до системи моніторингу місцезнаходження авто 24/7"},
      {icon:"🔄",title:"Заміна шин",desc:"Сезонна та по зносу — без додаткової оплати"},
      {icon:"🏙️",title:"Вся Україна",desc:"Пункти видачі у 7 містах, доставка за домовленістю"},
      {icon:"👤",title:"Персональний менеджер",desc:"Закріплений менеджер для кожного корпоративного клієнта"},
    ],
  },
  en: {
    lang:"en", flag:"🇬🇧", langLabel:"UA",
    appTitle:"Proposal Builder",
    tabClient:"Client", tabCars:"Vehicles", tabPricing:"Terms", tabSections:"Sections",
    clientName:"Contact name", clientNamePh:"First Last",
    clientOrg:"Organisation", clientOrgPh:"NGO / Company / ...",
    pricingTitle:"Rental terms",
    pricingNodep:"No deposit", pricingNodepSub:"Higher monthly rate, $0 deposit",
    pricingDep:"With deposit", pricingDepSub:"Lower rate, deposit from $800",
    budgetLabel:"Total fleet budget", perMonth:"/mo",
    sectionsTitle:"Document sections",
    secBenefits:"Benefits & Terms", secCars:"Vehicle catalogue",
    secLocations:"Pickup locations", secPartners:"Partners",
    secGallery:"MG ONE photo gallery", secContacts:"Contacts",
    catalogTitle:"Select vehicles", catalogSub:"selected",
    filterAll:"All", filterSuv:"SUV", filterPickup:"Pickup",
    filterMinivan:"Minivan", filterPremium:"Premium",
    resetSel:"Clear selection", noDeposit:"Deposit $0", seats:"seats",
    btnPreview:"👁 Preview", btnEdit:"✏️ Edit",
    btnPrint:"🖨 Print / PDF", btnAllPhotos:"🔍 Load all photos",
    propTagline:"Corporate vehicle rental",
    propPrepared:"Prepared for:",
    propCoverStats:[["10+ years","experience"],["151 vehicles","in fleet"],["7 cities","Ukraine"],["24/7","support"]],
    propBenTitle:"Benefits of partnering with NARS CARS",
    propBenSub:"Terms:",
    propNodepNote:"$0 deposit, higher monthly rate",
    propDepNote:"deposit from $800, lower monthly rate",
    propCarsTitle:(n)=>`${n} vehicle${n===1?"":"s"} selected for you`,
    propBudgetLabel:"Total monthly budget (all vehicles)",
    propLocTitle:"Pickup locations across Ukraine",
    propPartTitle:"Partners we have supported",
    propPartSub:"Our clients include leading international organisations and NGOs",
    propGalTitle:"MG ONE 2025 — live photos from our fleet",
    propGalSub:"Real photos of your vehicle from NARS CARS parking, Kyiv",
    propGalNote:"Real fleet photos",
    propGalMeta:"MG ONE 2025 · KA 0118 TA · Kyiv · Photos taken at vehicle intake",
    propContactTitle:"Ready to partner?",
    propContactSub:"Contact us — we will find the optimal terms for your needs. For long-term rentals, vehicle purchase is available.",
    propManager:"MANAGER", propEmail:"EMAIL",
    propDeposit:"Deposit", propDepositVal:(m)=>m==="nodep"?"$0":"from $800",
    propDepositSub:"no hidden fees",
    propFranchise:"Deductible",
    propMileage:"Mileage", propMileageVal:"4,500 km", propMileageSub:"included per month",
    propPayment:"Payment", propPaymentVal:"USD/EUR/UAH", propPaymentSub:"advance scheme",
    propGotag:(n)=>`${n} vehicle${n===1?"":"s"} · from $`,
    catLabels:{suv:"SUV",pickup:"Pickup",minivan:"Minivan",premium:"Premium"},
    secWhatYouGet:"What you get",
    footerText:"nars cars  ·  Your reliable corporate vehicle rental partner 2026",
    benItems:[
      {icon:"🛡️",title:"CASCO + MTPL",desc:"Full insurance coverage for the entire rental period"},
      {icon:"⚔️",title:"War risk insurance",desc:"Coverage for military risks — a unique offering"},
      {icon:"🔧",title:"Maintenance & repairs",desc:"All scheduled and current repairs at NARS CARS expense"},
      {icon:"🚗",title:"Replacement vehicle",desc:"We provide a replacement vehicle during repairs"},
      {icon:"📍",title:"GPS tracking",desc:"24/7 access to vehicle location monitoring system"},
      {icon:"🔄",title:"Tyre replacement",desc:"Seasonal and wear-based — at no extra charge"},
      {icon:"🏙️",title:"All Ukraine",desc:"Pickup points in 7 cities, delivery by arrangement"},
      {icon:"👤",title:"Dedicated manager",desc:"A personal manager assigned to every corporate client"},
    ],
  }
};

/* ─── DATA ─────────────────────────────────────────────────────────────────── */
const CARS = {
  suv: [
    { id:"sc24", name:"Suzuki S-Cross", year:2024, trans:"АТ", fuel:"Бензин", eng:"1.4 турбо", cons:"8 л/100км", drive:"4×4", seats:5, price0:1340, price1:1300, dep0:0, dep1:1000,
      img: FLEET_PHOTOS.sc24[0] },
    { id:"asx24", name:"Mitsubishi ASX", year:2024, trans:"АТ", fuel:"Бензин", eng:"2.0", cons:"8.5 л/100км", drive:"4×4", seats:5, price0:1340, price1:1300, dep0:0, dep1:1000,
      img: FLEET_PHOTOS.asx24[0] },
    { id:"dust24", name:"Renault Duster", year:2024, trans:"МТ", fuel:"Дизель", eng:"1.5", cons:"7 л/100км", drive:"4×4", seats:5, price0:1150, price1:1080, dep0:0, dep1:800,
      img: FLEET_PHOTOS.dust24[0] },
    { id:"mgzs25", name:"MG ZS", year:2025, trans:"АТ", fuel:"Бензин", eng:"1.5", cons:"6.6 л/100км", drive:"FWD", seats:5, price0:1100, price1:1000, dep0:0, dep1:800,
      img: FLEET_PHOTOS.sc24[0] },
    { id:"mgone25", name:"MG ONE", year:2025, trans:"АТ", fuel:"Бензин", eng:"1.5", cons:"7.8 л/100км", drive:"FWD", seats:5, price0:1350, price1:1230, dep0:0, dep1:1000,
      img: FLEET_PHOTOS.mgone25[0] },
    { id:"troc24", name:"VW T-Roc", year:2024, trans:"АТ", fuel:"Бензин", eng:"1.4 турбо", cons:"6 л/100км", drive:"FWD", seats:5, price0:1330, price1:1300, dep0:0, dep1:1000,
      img: FLEET_PHOTOS.troc24[0] },
    { id:"tuc24", name:"Hyundai Tucson", year:2024, trans:"АТ", fuel:"Бензин", eng:"2.0 турбо", cons:"9 л/100км", drive:"4×4", seats:5, price0:1380, price1:1350, dep0:0, dep1:1000,
      img: FLEET_PHOTOS.tuc24[0] },
    { id:"kuga23", name:"Ford Kuga", year:2023, trans:"АТ", fuel:"Бензин", eng:"1.5 турбо", cons:"9 л/100км", drive:"4×4", seats:5, price0:1430, price1:1400, dep0:0, dep1:1000,
      img: FLEET_PHOTOS.kuga23[0] },
    { id:"rav25", name:"Toyota RAV4 Hybrid", year:2025, trans:"АТ", fuel:"Гібрид", eng:"2.5", cons:"6.5 л/100км", drive:"4×4", seats:5, price0:1800, price1:1700, dep0:0, dep1:1200,
      img: FLEET_PHOTOS.rav25[0] },
    { id:"kod24", name:"Skoda Kodiaq", year:2024, trans:"АТ", fuel:"Дизель", eng:"2.0", cons:"9 л/100км", drive:"4×4", seats:7, price0:2100, price1:1900, dep0:0, dep1:1200,
      img: FLEET_PHOTOS.tuc24[0] },
    { id:"mghs25", name:"MG HS", year:2025, trans:"АТ", fuel:"Бензин", eng:"2.0 турбо", cons:"7.5 л/100км", drive:"FWD", seats:5, price0:1500, price1:1400, dep0:0, dep1:1000,
      img: FLEET_PHOTOS.mghs25[0] },
    { id:"out24", name:"Mitsubishi Outlander", year:2024, trans:"АТ", fuel:"Бензин", eng:"2.5", cons:"9.5 л/100км", drive:"4×4", seats:7, price0:1775, price1:1675, dep0:0, dep1:1000,
      img: FLEET_PHOTOS.out24[0] },
        { id:"venue", name:"Hyundai Venue", year:2024, trans:"АТ", fuel:"Бензин", eng:"1.6", cons:"7.2 л/100км", drive:"FWD", seats:5, price0:1050, price1:980, dep0:0, dep1:800,
      img: FLEET_PHOTOS.venue[0] },
  ],
  pickup: [
    { id:"rang23", name:"Ford Ranger", year:2023, trans:"АТ", fuel:"Дизель", eng:"2.0", cons:"10 л/100км", drive:"4×4", seats:5, price0:2000, price1:1900, dep0:0, dep1:1500, note:"+ кунг",
      img: FLEET_PHOTOS.rang23[0] },
    { id:"land24", name:"Peugeot Landtrek", year:2024, trans:"АТ", fuel:"Бензин", eng:"2.4", cons:"12 л/100км", drive:"4×4", seats:5, price0:1950, price1:1850, dep0:0, dep1:1500, note:"+ кунг",
      img: FLEET_PHOTOS.land24[0] },
    { id:"hil26", name:"Toyota Hilux", year:2026, trans:"АТ", fuel:"Дизель", eng:"2.5", cons:"9.5 л/100км", drive:"4×4", seats:5, price0:2200, price1:2000, dep0:0, dep1:1500, note:"+ кунг",
      img: FLEET_PHOTOS.hil26[0] },
  ],
  minivan: [
    { id:"star23", name:"Hyundai Staria", year:2023, trans:"АТ", fuel:"Дизель", eng:"2.2", cons:"10 л/100км", drive:"4×4", seats:9, price0:2000, price1:1900, dep0:0, dep1:1500,
      img: FLEET_PHOTOS.star23[0] },
    { id:"scudo24", name:"Fiat Scudo", year:2024, trans:"АТ", fuel:"Дизель", eng:"2.0", cons:"7.5 л/100км", drive:"FWD", seats:9, price0:2000, price1:1900, dep0:0, dep1:1500,
      img: FLEET_PHOTOS.scudo_w[0] },
    { id:"trav24", name:"Peugeot Traveller", year:2024, trans:"АТ", fuel:"Дизель", eng:"2.0", cons:"6 л/100км", drive:"FWD", seats:9, price0:2000, price1:1900, dep0:0, dep1:1500,
      img: FLEET_PHOTOS.trav24[0] },
  ],
  premium: [
    { id:"tig26", name:"VW Tiguan", year:2026, trans:"АТ", fuel:"Дизель", eng:"2.0", cons:"6 л/100км", drive:"4×4", seats:5, price0:1900, price1:1800, dep0:0, dep1:1000, note:"Elegance",
      img: FLEET_PHOTOS.tig26[0] },
    { id:"tay26", name:"VW Tayron", year:2026, trans:"АТ", fuel:"Дизель", eng:"2.0", cons:"6 л/100км", drive:"4×4", seats:7, price0:2000, price1:1900, dep0:0, dep1:1000, note:"Elegance",
      img: FLEET_PHOTOS.tay26[0] },
    { id:"prad26", name:"Toyota Prado", year:2026, trans:"АТ", fuel:"Дизель", eng:"2.8", cons:"9 л/100км", drive:"4×4", seats:7, price0:3000, price1:2700, dep0:0, dep1:1300, note:"Elegance",
      img: FLEET_PHOTOS.prad26[0] },
  ],
};

const ALL_CARS = [...CARS.suv, ...CARS.pickup, ...CARS.minivan, ...CARS.premium];

const CATEGORY_LABELS = { suv:t.filterSuv, pickup:t.filterPickup, minivan:t.filterMinivan, premium:"Преміум" };

const PARTNERS = [
  { name:"Medical Teams International", color:"#B91C1C", abbr:"MTI" },
  { name:"ZOA", color:"#1D4ED8", abbr:"ZOA" },
  { name:"IsraAID", color:"#DC2626", abbr:"IAD" },
  { name:"UNESCO", color:"#1D4ED8", abbr:"UNS" },
  { name:"OSCE", color:"#1E40AF", abbr:"OSC" },
  { name:"Save the Children", color:"#DC2626", abbr:"STC" },
  { name:"WeWorld", color:"#059669", abbr:"WW" },
  { name:"Global Communities", color:"#0D9488", abbr:"GC" },
  { name:"Danish Refugee Council", color:"#1D4ED8", abbr:"DRC" },
  { name:"Caritas Czech Republic", color:"#DC2626", abbr:"CAR" },
  { name:"FHI 360", color:"#EA580C", abbr:"FHI" },
  { name:"Solidarités International", color:"#DC2626", abbr:"SOL" },
  { name:"Action Contre la Faim", color:"#16A34A", abbr:"ACF" },
  { name:"Emergency UK", color:"#DC2626", abbr:"EMG" },
  { name:"Coordination Centre", color:"#6D28D9", abbr:"КГЦ" },
  { name:"АСУ (Сапери України)", color:"#374151", abbr:"АСУ" },
];

const CITIES = [
  { city:"Київ", addr:"вул. Набережно-Лугова, 29" },
  { city:"Дніпро", addr:"пров. Любарського, 20, ТЦ «Вавилон»" },
  { city:"Івано-Франківськ", addr:"вул. Незалежності, 44" },
  { city:"Рівне", addr:"вул. В. Чорновола, 91, ТЦ «HAPPY Mall»" },
  { city:"Львів", addr:"вул. Володимира Великого, 18" },
  { city:"Ужгород", addr:"вул. Минайська, 23А" },
  { city:"Одеса", addr:"вул. Рішельєвська, 59, готель «Чорне Море»" },
];

const SERVICES = [
  { icon:"🛡️", title:"КАСКО + ОСЦПВ", desc:"Повне страхове покриття на весь термін оренди" },
  { icon:"⚔️", title:"Воєнні ризики", desc:"Страхування від військових ризиків — унікальна пропозиція" },
  { icon:"🔧", title:"ТО та ремонт", desc:"Всі планові та поточні ремонти — за рахунок NARS CARS" },
  { icon:"🚗", title:"Підмінне авто", desc:"Надаємо підмінний автомобіль на час ремонту" },
  { icon:"📍", title:"GPS-трекінг", desc:"Доступ до системи моніторингу місцезнаходження авто 24/7" },
  { icon:"🔄", title:"Заміна шин", desc:"Сезонна та по зносу — без додаткової оплати" },
  { icon:"🏙️", title:"Вся Україна", desc:"Пункти видачі у 7 містах, доставка за домовленістю" },
  { icon:"👤", title:"Персональний менеджер", desc:"Закріплений менеджер для кожного корпоративного клієнта" },
];

/* ─── STYLES ───────────────────────────────────────────────────────────────── */
const G = "#22C55E";
const G2 = "#16A34A";
const DARK = "#0D0F1A";
const DARK2 = "#161827";
const DARK3 = "#1E2235";
const MID = "#2A2D3E";
const BORDER = "rgba(255,255,255,0.08)";
const TEXT = "#F1F5F9";
const MUTED = "#94A3B8";

/* ─── COMPONENTS ───────────────────────────────────────────────────────────── */

function Badge({ children, color = G, small }) {
  return (
    <span style={{
      display:"inline-block", background: color + "22", color, border:`1px solid ${color}44`,
      borderRadius:4, padding: small ? "1px 6px":"2px 9px", fontSize: small?10:11, fontWeight:700, letterSpacing:.3
    }}>{children}</span>
  );
}

function SectionTag({ children }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
      <div style={{ width:3, height:18, background:G, borderRadius:2 }} />
      <span style={{ fontSize:11, fontWeight:800, color:G, letterSpacing:2, textTransform:"uppercase" }}>{children}</span>
    </div>
  );
}

function CarCard({ car, selected, onToggle, pricingMode }) {
  const [imgErr, setImgErr] = useState(false);
  const dep = pricingMode === "nodep" ? car.dep0 : car.dep1;
  const price = pricingMode === "nodep" ? car.price0 : car.price1;

  return (
    <div onClick={onToggle} style={{
      background: selected ? DARK3 : DARK2,
      border: `1.5px solid ${selected ? G : BORDER}`,
      borderRadius:12, overflow:"hidden", cursor:"pointer", position:"relative",
      transition:"all .2s", transform: selected ? "translateY(-2px)":"none",
      boxShadow: selected ? `0 8px 24px ${G}22`:"none"
    }}>
      {selected && (
        <div style={{ position:"absolute", top:8, right:8, zIndex:2, background:G, color:"#000", borderRadius:"50%", width:22, height:22, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:900 }}>✓</div>
      )}
      <div style={{ height:130, overflow:"hidden", background:MID, position:"relative" }}>
        {(() => {
          const rawPhotos = FLEET_PHOTOS[car.id];
          const photos = rawPhotos ? (Array.isArray(rawPhotos) ? rawPhotos : [rawPhotos]) : [car.img];
          const [photoIdx, setPhotoIdx] = useState(0);
          return <>
            <img src={photos[photoIdx] || car.img} alt={car.name}
              onError={e => e.target.src = car.img}
              style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center" }} />
            {photos.length > 1 && (
              <div style={{ position:"absolute", bottom:18, left:0, right:0, display:"flex", justifyContent:"center", gap:4 }}>
                {photos.map((_,i) => (
                  <div key={i} onClick={e=>{e.stopPropagation();setPhotoIdx(i);}}
                    style={{ width:5, height:5, borderRadius:"50%", background: i===photoIdx ? "#fff":"rgba(255,255,255,.45)", cursor:"pointer", transition:"background .15s" }} />
                ))}
              </div>
            )}
          </>;
        })()}
        <div style={{ position:"absolute", bottom:0, left:0, right:0, height:50, background:"linear-gradient(transparent,rgba(13,15,26,.95))" }} />
        <div style={{ position:"absolute", bottom:6, left:8 }}>
          <Badge small>{car.drive}</Badge>
          {car.note && <Badge small color="#F59E0B" style={{ marginLeft:3 }}>{car.note}</Badge>}
        </div>
      </div>
      <div style={{ padding:"10px 12px" }}>
        <div style={{ fontSize:13, fontWeight:800, color:TEXT, marginBottom:1 }}>{car.name} <span style={{ color:MUTED, fontWeight:400 }}>{car.year}</span></div>
        <div style={{ fontSize:10.5, color:MUTED, marginBottom:8 }}>{car.trans} · {car.fuel} · {car.eng} · {car.cons}</div>
        <div style={{ display:"flex", gap:6 }}>
          <div style={{ flex:1, background:G+"22", border:`1px solid ${G}33`, borderRadius:6, padding:"4px 6px", textAlign:"center" }}>
            <div style={{ fontSize:13, fontWeight:800, color:G }}>${price}</div>
            <div style={{ fontSize:9, color:MUTED }}>міс · застава ${dep}</div>
          </div>
          <div style={{ flex:1, background:MID, borderRadius:6, padding:"4px 6px", textAlign:"center" }}>
            <div style={{ fontSize:12, fontWeight:700, color:TEXT }}>{car.seats} місць</div>
            <div style={{ fontSize:9, color:MUTED }}>пасажирів</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ id, title, active, onToggle, children, count }) {
  return (
    <div style={{ border:`1px solid ${active ? G+"44" : BORDER}`, borderRadius:14, overflow:"hidden", marginBottom:12, transition:"border-color .2s" }}>
      <div onClick={onToggle} style={{
        background: active ? DARK3 : DARK2, padding:"14px 20px", cursor:"pointer",
        display:"flex", alignItems:"center", justifyContent:"space-between"
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:8, height:8, borderRadius:"50%", background: active ? G : MUTED, transition:"background .2s" }} />
          <span style={{ fontSize:14, fontWeight:800, color: active ? TEXT : MUTED }}>{title}</span>
          {count > 0 && <Badge small>{count} блок{count===1?"":"и"}</Badge>}
        </div>
        <span style={{ color:MUTED, fontSize:16, transform: active?"rotate(180deg)":"none", transition:"transform .2s" }}>▾</span>
      </div>
      {active && <div style={{ background:DARK2, padding:"16px 20px", borderTop:`1px solid ${BORDER}` }}>{children}</div>}
    </div>
  );
}

/* ─── PROPOSAL PREVIEW ──────────────────────────────────────────────────────── */
function ProposalPreview({ config, selectedCars, pricingMode, sections, clientName, companyName, t = T.uk, calcMonths=12, calcDiscount=0 }) {
  const cars = ALL_CARS.filter(c => selectedCars.includes(c.id));
  const grouped = {};
  Object.entries(CARS).forEach(([cat, list]) => {
    const found = list.filter(c => selectedCars.includes(c.id));
    if (found.length) grouped[cat] = found;
  });

  return (
    <div style={{ fontFamily:"'Syne', sans-serif", background:"#fff", color:"#111", minHeight:"100%", fontSize:13 }}>
      {/* Cover */}
      <div style={{ background:DARK, padding:"40px 48px", position:"relative", overflow:"hidden", minHeight:260 }}>
        <div style={{ position:"absolute", top:-60, right:-60, width:280, height:280, borderRadius:"50%", background:G+"11", border:`1px solid ${G}22` }} />
        <div style={{ position:"absolute", top:20, right:80, width:160, height:160, borderRadius:"50%", background:G+"08" }} />
        <div style={{ position:"relative", zIndex:1 }}>
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:32 }}>
            <div>
              <div style={{ fontSize:11, color:G, fontWeight:800, letterSpacing:3, marginBottom:6 }}>NARS CARS · КОМЕРЦІЙНА ПРОПОЗИЦІЯ</div>
              <div style={{ fontSize:36, fontWeight:900, color:"#fff", lineHeight:1.1, marginBottom:8 }}>
                {t.propTagline.split(" ").length > 2 ? <>{t.propTagline.split(" ")[0]}<br/><span style={{color:G}}>{t.propTagline.split(" ").slice(1,t.propTagline.split(" ").length-1).join(" ")}</span><br/>{t.propTagline.split(" ").slice(-1)}</> : t.propTagline}
              </div>
              {clientName && <div style={{ fontSize:13, color:"rgba(255,255,255,.5)", marginTop:8 }}>Підготовлено для: <span style={{ color:"rgba(255,255,255,.8)", fontWeight:600 }}>{clientName}{companyName ? ` · ${companyName}`:""}</span></div>}
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontSize:28, fontWeight:900, color:G }}>2026</div>
              <div style={{ fontSize:10, color:MUTED, marginTop:4 }}>sales@narscars.com.ua</div>
              <div style={{ fontSize:10, color:MUTED }}>+38 (050) 572 66 66</div>
              <div style={{ fontSize:10, color:G, fontWeight:700, marginTop:6 }}>#NarsCarsBusiness</div>
            </div>
          </div>
          <div style={{ display:"flex", gap:16 }}>
            {t.propCoverStats.map(([v,l]) => (
              <div key={l} style={{ background:"rgba(255,255,255,.05)", border:"1px solid rgba(255,255,255,.1)", borderRadius:8, padding:"10px 16px", textAlign:"center" }}>
                <div style={{ fontSize:18, fontWeight:900, color:G }}>{v}</div>
                <div style={{ fontSize:9, color:MUTED }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding:"32px 48px" }}>
        {/* Benefits */}
        {sections.benefits && (
          <div style={{ marginBottom:40 }}>
            <SectionTag>Що ви отримуєте</SectionTag>
            <h2 style={{ fontSize:22, fontWeight:900, color:DARK, marginBottom:20, marginTop:0 }}>Переваги партнерства з NARS CARS</h2>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              {(t.benItems || SERVICES).map(s => (
                <div key={s.title} style={{ display:"flex", gap:12, padding:"12px 16px", background:"#F8FAFC", borderRadius:10, border:"1px solid #E2E8F0" }}>
                  <div style={{ fontSize:22, flexShrink:0 }}>{s.icon}</div>
                  <div>
                    <div style={{ fontSize:12, fontWeight:800, color:DARK, marginBottom:2 }}>{s.title}</div>
                    <div style={{ fontSize:11, color:"#64748B", lineHeight:1.5 }}>{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginTop:20 }}>
              {[
                { label:t.propDeposit, val:t.propDepositVal(pricingMode), sub:t.propDepositSub },
                { label:t.propFranchise, val:"0%", sub:t.lang==="uk"?"повне покриття":"full coverage" },
                { label:t.propMileage, val:t.propMileageVal, sub:t.propMileageSub },
                { label:t.propPayment, val:t.propPaymentVal, sub:t.propPaymentSub },
              ].map(item => (
                <div key={item.label} style={{ background:DARK, borderRadius:10, padding:"14px", textAlign:"center" }}>
                  <div style={{ fontSize:10, color:G, fontWeight:700, marginBottom:4 }}>{item.label}</div>
                  <div style={{ fontSize:16, fontWeight:900, color:"#fff" }}>{item.val}</div>
                  <div style={{ fontSize:9, color:MUTED, marginTop:2 }}>{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cars */}
        {sections.cars && cars.length > 0 && (
          <div style={{ marginBottom:40 }}>
            <SectionTag>Вибрані автомобілі</SectionTag>
            <h2 style={{ fontSize:22, fontWeight:900, color:DARK, marginBottom:6, marginTop:0 }}>
              {t.propCarsTitle(cars.length)}
            </h2>
            <p style={{ fontSize:12, color:"#64748B", marginBottom:20, marginTop:0 }}>
              Умови: {pricingMode==="nodep" ? `застава $0, вища місячна ставка`:`застава від $800, знижена місячна ставка`}
            </p>
            {Object.entries(grouped).map(([cat, list]) => (
              <div key={cat} style={{ marginBottom:24 }}>
                <div style={{ fontSize:11, fontWeight:800, color:G, letterSpacing:2, textTransform:"uppercase", marginBottom:12 }}>
                  {(t.catLabels || CATEGORY_LABELS)[cat]}
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
                  {list.map(car => {
                    const price = pricingMode==="nodep" ? car.price0 : car.price1;
                    const dep = pricingMode==="nodep" ? car.dep0 : car.dep1;
                    return (
                      <div key={car.id} style={{ border:"1px solid #E2E8F0", borderRadius:12, overflow:"hidden", background:"#fff" }}>
                        <div style={{ height:140, overflow:"hidden", background:"#F1F5F9" }}>
                          <img src={car.img} alt={car.name}
                            onError={e => { e.target.style.display="none"; e.target.parentNode.innerHTML="<div style='display:flex;align-items:center;justify-content:center;height:100%;font-size:40px'>🚗</div>"; }}
                            style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                        </div>
                        <div style={{ padding:"12px 14px" }}>
                          <div style={{ fontSize:13, fontWeight:800, color:DARK }}>{car.name}</div>
                          <div style={{ fontSize:10, color:"#94A3B8", marginBottom:8 }}>{car.year} · {car.trans} · {car.fuel} · {car.eng} · {car.drive}</div>
                          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                            <div>
                              <div style={{ fontSize:20, fontWeight:900, color:G }}>${price}<span style={{ fontSize:10, fontWeight:400, color:"#64748B" }}>/міс</span></div>
                              <div style={{ fontSize:10, color:"#94A3B8" }}>Застава ${dep}</div>
                            </div>
                            <div style={{ textAlign:"right" }}>
                              <div style={{ fontSize:11, color:"#334155" }}>{car.seats} місць</div>
                              <div style={{ fontSize:10, color:"#94A3B8" }}>{car.cons}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
            <div style={{ background:"#F8FAFC", border:"1px solid #E2E8F0", borderRadius:10, padding:"14px 18px", marginTop:8, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ fontSize:12, color:"#64748B" }}>{t.propBudgetLabel}</div>
              <div style={{ fontSize:20, fontWeight:900, color:DARK }}>
                ${cars.reduce((s, c) => s + (pricingMode==="nodep" ? c.price0 : c.price1), 0).toLocaleString()}<span style={{ fontSize:11, fontWeight:400, color:"#94A3B8" }}>/міс</span>
              </div>
            </div>
          </div>
        )}

        {/* Locations */}
        {sections.locations && (
          <div style={{ marginBottom:40 }}>
            <SectionTag>Географія</SectionTag>
            <h2 style={{ fontSize:22, fontWeight:900, color:DARK, marginBottom:20, marginTop:0 }}>Пункти видачі по Україні</h2>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              {CITIES.map(c => (
                <div key={c.city} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 16px", background:"#F8FAFC", borderRadius:10, border:"1px solid #E2E8F0" }}>
                  <div style={{ width:32, height:32, borderRadius:"50%", background:DARK, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, flexShrink:0 }}>📍</div>
                  <div>
                    <div style={{ fontSize:12, fontWeight:800, color:DARK }}>{c.city}</div>
                    <div style={{ fontSize:10, color:"#94A3B8" }}>{c.addr}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Partners */}
        {sections.partners && (
          <div style={{ marginBottom:40 }}>
            <SectionTag>Довіра</SectionTag>
            <h2 style={{ fontSize:22, fontWeight:900, color:DARK, marginBottom:6, marginTop:0 }}>Партнери, яких ми вже підтримали</h2>
            <p style={{ fontSize:12, color:"#64748B", marginBottom:20, marginTop:0 }}>Серед наших клієнтів — провідні міжнародні організації та НКО</p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
              {PARTNERS.map(p => (
                <div key={p.name} style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 14px", background:"#F8FAFC", border:"1px solid #E2E8F0", borderRadius:8 }}>
                  <div style={{ width:28, height:28, borderRadius:6, background:p.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:8, fontWeight:900, color:"#fff", flexShrink:0 }}>{p.abbr}</div>
                  <span style={{ fontSize:11, fontWeight:600, color:"#334155" }}>{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contacts */}
        {sections.contacts && (
          <div style={{ background:DARK, borderRadius:16, padding:"28px 36px", color:"#fff" }}>
            <SectionTag>Контакти</SectionTag>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
              <div>
                <div style={{ fontSize:20, fontWeight:900, marginBottom:6 }}>Готові до співпраці?</div>
                <div style={{ fontSize:12, color:MUTED, marginBottom:16, maxWidth:380, lineHeight:1.6 }}>
                  Зв'яжіться з нами — ми підберемо оптимальні умови під ваші задачі. При тривалих термінах — придбання авто «під компанію».
                </div>
                <div style={{ display:"flex", gap:20 }}>
                  <div>
                    <div style={{ fontSize:10, color:G, fontWeight:700, marginBottom:2 }}>МЕНЕДЖЕР</div>
                    <div style={{ fontSize:13, fontWeight:700 }}>Юлія Хлевнюк</div>
                    <div style={{ fontSize:12, color:MUTED }}>050 651 91 19</div>
                  </div>
                  <div>
                    <div style={{ fontSize:10, color:G, fontWeight:700, marginBottom:2 }}>EMAIL</div>
                    <div style={{ fontSize:12 }}>sales@narscars.com.ua</div>
                  </div>
                </div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:28, fontWeight:900, color:G }}>NARS CARS</div>
                <div style={{ fontSize:10, color:MUTED, marginTop:4 }}>ТОВ «НАРС КАРС»</div>
                <div style={{ fontSize:10, color:MUTED }}>ЄДРПОУ: 40421306</div>
                <div style={{ fontSize:10, color:MUTED }}>Київ, вул. Кульженків Сім'ї, 35/2</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── MAIN APP ────────────────────────────────────────────────────────────── */
export default function App() {
  const [lang, setLang] = useState("uk");
  const t = T[lang];
  const [view, setView] = useState("builder"); // builder | preview
  const [activeSec, setActiveSec] = useState("client");
  const [selectedCars, setSelectedCars] = useState(["tuc24","rav25","rang23"]);
  const [pricingMode, setPricingMode] = useState("nodep");
  const [catFilter, setCatFilter] = useState("all");
  const [sections, setSections] = useState({ benefits:true, cars:true, locations:true, partners:true, contacts:true });
  const [clientName, setClientName] = useState("");
  const [calcMonths, setCalcMonths] = useState(12);
  const [calcDiscount, setCalcDiscount] = useState(0);
  const [companyName, setCompanyName] = useState("");
  const previewRef = useRef();

  const toggleCar = useCallback(id => {
    setSelectedCars(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }, []);

  const toggleSection = key => setSections(prev => ({ ...prev, [key]: !prev[key] }));

  const totalBudget = ALL_CARS.filter(c => selectedCars.includes(c.id))
    .reduce((s,c) => s + (pricingMode==="nodep" ? c.price0 : c.price1), 0);

  const filteredCars = catFilter === "all" ? ALL_CARS : CARS[catFilter] || [];

  const handlePrint = () => {
    const content = previewRef.current;
    if (!content) return;
    const w = window.open("","_blank");
    w.document.write(`<html><head><title>NARS CARS — Комерційна пропозиція</title>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800;900&display=swap" rel="stylesheet">
      <style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:'Syne',sans-serif}@media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}</style>
      </head><body>${content.innerHTML}</body></html>`);
    w.document.close();
    setTimeout(() => { w.print(); }, 600);
  };

  const SECS = [
    { id:"client", label:t.tabClient },
    { id:"cars", label:t.tabCars },
    { id:"pricing", label:t.tabPricing },
    { id:"sections", label:t.tabSections },
  ];

  return (
    <div style={{ fontFamily:"'Syne', sans-serif", background:DARK, color:TEXT, minHeight:"100vh", display:"flex", flexDirection:"column" }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800;900&display=swap" rel="stylesheet" />

      {/* ── TOPBAR ── */}
      <div style={{ background:DARK2, borderBottom:`1px solid ${BORDER}`, padding:"0 20px", display:"flex", alignItems:"center", justifyContent:"space-between", height:52, flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:16 }}>
          <div style={{ fontSize:15, fontWeight:900, color:G, letterSpacing:1 }}>NARS CARS</div>
          <div style={{ width:1, height:20, background:BORDER }} />
          <div style={{ fontSize:12, color:MUTED }}>Конструктор КП</div>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          <button onClick={() => setView(v => v==="builder"?"preview":"builder")} style={{
            background: view==="preview" ? G : "transparent",
            color: view==="preview" ? "#000" : TEXT,
            border:`1px solid ${view==="preview" ? G : BORDER}`,
            borderRadius:7, padding:"6px 16px", fontSize:12, fontWeight:700, cursor:"pointer"
          }}>
  {view==="builder" ? t.btnPreview : t.btnEdit}
          </button>
          {view==="preview" && (
            <button onClick={handlePrint} style={{ background:G+"22", color:G, border:`1px solid ${G}44`, borderRadius:7, padding:"6px 16px", fontSize:12, fontWeight:700, cursor:"pointer" }}>
              🖨 Друк / PDF
            </button>
          )}
        </div>
      </div>

      {view === "builder" ? (
        <div style={{ flex:1, display:"flex", overflow:"hidden" }}>

          {/* ── LEFT SIDEBAR ── */}
          <div style={{ width:300, borderRight:`1px solid ${BORDER}`, background:DARK2, display:"flex", flexDirection:"column", flexShrink:0 }}>
            {/* Section tabs */}
            <div style={{ display:"flex", borderBottom:`1px solid ${BORDER}` }}>
              {SECS.map(s => (
                <button key={s.id} onClick={() => setActiveSec(s.id)} style={{
                  flex:1, padding:"10px 4px", background:"transparent", border:"none",
                  borderBottom:`2px solid ${activeSec===s.id ? G:"transparent"}`,
                  color: activeSec===s.id ? G : MUTED, fontSize:10, fontWeight:700, cursor:"pointer"
                }}>{s.label}</button>
              ))}
            </div>

            <div style={{ flex:1, overflowY:"auto", padding:16 }}>

              {activeSec === "client" && (
                <div>
                  <SectionTag>Клієнт</SectionTag>
                  <label style={{ fontSize:11, color:MUTED, display:"block", marginBottom:4 }}>Ім'я контакту</label>
                  <input value={clientName} onChange={e => setClientName(e.target.value)} placeholder="Ім'я Прізвище"
                    style={{ width:"100%", background:MID, border:`1px solid ${BORDER}`, borderRadius:7, padding:"8px 12px", color:TEXT, fontSize:13, marginBottom:12, boxSizing:"border-box", outline:"none" }} />
                  <label style={{ fontSize:11, color:MUTED, display:"block", marginBottom:4 }}>Назва організації</label>
                  <input value={companyName} onChange={e => setCompanyName(e.target.value)} placeholder={t.clientOrgPh}
                    style={{ width:"100%", background:MID, border:`1px solid ${BORDER}`, borderRadius:7, padding:"8px 12px", color:TEXT, fontSize:13, boxSizing:"border-box", outline:"none" }} />
                </div>
              )}

              {activeSec === "pricing" && (
                <div>
                  <SectionTag>Умови оренди</SectionTag>
                  {[
                    { val:"nodep", title:t.pricingNodep, sub:t.pricingNodepSub },
                    { val:"dep", title:t.pricingDep, sub:t.pricingDepSub },
                  ].map(opt => (
                    <div key={opt.val} onClick={() => setPricingMode(opt.val)} style={{
                      background: pricingMode===opt.val ? DARK3 : MID,
                      border:`1.5px solid ${pricingMode===opt.val ? G : BORDER}`,
                      borderRadius:10, padding:"12px 14px", cursor:"pointer", marginBottom:10, transition:"all .15s"
                    }}>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <div style={{ width:14, height:14, borderRadius:"50%", border:`2px solid ${pricingMode===opt.val ? G:MUTED}`, background: pricingMode===opt.val ? G:"transparent", transition:"all .15s" }} />
                        <span style={{ fontSize:13, fontWeight:700, color: pricingMode===opt.val ? TEXT : MUTED }}>{opt.title}</span>
                      </div>
                      <div style={{ fontSize:11, color:MUTED, marginTop:4, marginLeft:22 }}>{opt.sub}</div>
                    </div>
                  ))}
                  <div style={{ marginTop:16, background:MID, borderRadius:10, padding:"14px" }}>
                    <div style={{ fontSize:11, color:MUTED, marginBottom:4 }}>{t.budgetLabel} ({selectedCars.length} {t.catalogSub})</div>
                    <div style={{ fontSize:24, fontWeight:900, color:G }}>${totalBudget.toLocaleString()}<span style={{ fontSize:12, fontWeight:400, color:MUTED }}>/міс</span></div>
                  </div>
                </div>
              )}


              {activeSec === "calc" && (() => {
                const selCars = ALL_CARS.filter(c => selectedCars.includes(c.id));
                const monthlyTotal = selCars.reduce((s,c) => s + (pricingMode==="nodep" ? c.price0 : c.price1), 0);
                const discountAmt = Math.round(monthlyTotal * calcDiscount / 100);
                const discounted = monthlyTotal - discountAmt;
                const grandTotal = discounted * calcMonths;
                const deposits = selCars.reduce((s,c) => s + (pricingMode==="nodep" ? c.dep0 : c.dep1), 0);

                const discountTiers = selCars.length >= 5 ? 10 : selCars.length >= 3 ? 5 : 0;

                return (
                  <div>
                    <div style={{ fontSize:11, fontWeight:800, color:G, letterSpacing:2, textTransform:"uppercase", marginBottom:12 }}>
                      {t.lang==="uk" ? "Калькулятор оренди" : "Rental calculator"}
                    </div>

                    {/* Months slider */}
                    <div style={{ background:MID, borderRadius:10, padding:"12px 14px", marginBottom:10 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                        <span style={{ fontSize:11, color:MUTED }}>{t.lang==="uk" ? "Термін оренди" : "Rental period"}</span>
                        <span style={{ fontSize:14, fontWeight:800, color:G }}>{calcMonths} {t.lang==="uk" ? "міс" : "mo"}</span>
                      </div>
                      <input type="range" min={1} max={36} value={calcMonths}
                        onChange={e => setCalcMonths(Number(e.target.value))}
                        style={{ width:"100%", accentColor:G, cursor:"pointer" }} />
                      <div style={{ display:"flex", justifyContent:"space-between", marginTop:4 }}>
                        <span style={{ fontSize:10, color:MUTED }}>1 {t.lang==="uk" ? "міс" : "mo"}</span>
                        <span style={{ fontSize:10, color:MUTED }}>36 {t.lang==="uk" ? "міс" : "mo"}</span>
                      </div>
                    </div>

                    {/* Auto discount */}
                    <div style={{ background: discountTiers > 0 ? G+"22" : MID, border:`1px solid ${discountTiers>0?G+"44":BORDER}`, borderRadius:10, padding:"10px 14px", marginBottom:10 }}>
                      <div style={{ fontSize:11, color:MUTED, marginBottom:4 }}>{t.lang==="uk" ? "Знижка за кількість авто" : "Fleet discount"}</div>
                      {selCars.length === 0 && <div style={{ fontSize:11, color:MUTED }}>{t.lang==="uk" ? "Оберіть авто в каталозі" : "Select vehicles from catalogue"}</div>}
                      {selCars.length > 0 && selCars.length < 3 && <div style={{ fontSize:11, color:MUTED }}>{t.lang==="uk" ? `Від 3 авто — знижка 5%` : "From 3 vehicles — 5% discount"}</div>}
                      {selCars.length >= 3 && selCars.length < 5 && <div style={{ fontSize:12, fontWeight:700, color:G }}>✓ {t.lang==="uk" ? "Знижка 5% (3+ авто)" : "5% discount (3+ vehicles)"}</div>}
                      {selCars.length >= 5 && <div style={{ fontSize:12, fontWeight:700, color:G }}>✓ {t.lang==="uk" ? "Знижка 10% (5+ авто)" : "10% discount (5+ vehicles)"}</div>}
                      {discountTiers === 0 && (
                        <div style={{ marginTop:6 }}>
                          <div style={{ fontSize:11, color:MUTED, marginBottom:4 }}>{t.lang==="uk" ? "Або вкажіть вручну:" : "Or set manually:"}</div>
                          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                            {[0,3,5,7,10,15].map(d => (
                              <div key={d} onClick={() => setCalcDiscount(d)}
                                style={{ padding:"3px 8px", borderRadius:5, border:`1px solid ${calcDiscount===d?G:BORDER}`,
                                  background:calcDiscount===d?G+"22":"transparent", color:calcDiscount===d?G:MUTED,
                                  fontSize:11, fontWeight:600, cursor:"pointer" }}>
                                {d}%
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Results */}
                    {selCars.length > 0 ? (
                      <div style={{ background:"111122", borderRadius:10, padding:"14px", border:`1px solid ${G}33` }}>
                        <div style={{ fontSize:10, color:MUTED, marginBottom:10, textTransform:"uppercase", letterSpacing:1.5, fontWeight:700 }}>
                          {t.lang==="uk" ? "Розрахунок" : "Summary"}
                        </div>

                        {[
                          [t.lang==="uk" ? "Авто" : "Vehicles", `${selCars.length} ${t.lang==="uk"?"шт":"units"}`],
                          [t.lang==="uk" ? "Щомісяця" : "Monthly", `$${monthlyTotal.toLocaleString()}`],
                          ...(discountTiers > 0 || calcDiscount > 0 ? [
                            [t.lang==="uk" ? `Знижка ${discountTiers||calcDiscount}%` : `Discount ${discountTiers||calcDiscount}%`, `-$${discountAmt.toLocaleString()}`],
                            [t.lang==="uk" ? "Після знижки" : "After discount", `$${discounted.toLocaleString()}/міс`],
                          ] : []),
                          [t.lang==="uk" ? "Термін" : "Period", `${calcMonths} ${t.lang==="uk"?"міс":"mo"}`],
                        ].map(([label, val]) => (
                          <div key={label} style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                            <span style={{ fontSize:11, color:MUTED }}>{label}</span>
                            <span style={{ fontSize:11, color:TEXT, fontWeight:600 }}>{val}</span>
                          </div>
                        ))}

                        <div style={{ height:1, background:BORDER, margin:"10px 0" }} />

                        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end" }}>
                          <span style={{ fontSize:11, color:MUTED }}>{t.lang==="uk" ? "Загалом за контрактом" : "Total contract value"}</span>
                          <div style={{ textAlign:"right" }}>
                            <div style={{ fontSize:22, fontWeight:900, color:G }}>${grandTotal.toLocaleString()}</div>
                            <div style={{ fontSize:9, color:MUTED }}>{t.lang==="uk" ? "без ПДВ" : "excl. VAT"}</div>
                          </div>
                        </div>

                        {deposits > 0 && (
                          <div style={{ marginTop:8, background:MID, borderRadius:6, padding:"8px 10px", display:"flex", justifyContent:"space-between" }}>
                            <span style={{ fontSize:10, color:MUTED }}>{t.lang==="uk" ? "Разова застава" : "One-time deposit"}</span>
                            <span style={{ fontSize:10, color:"#F59E0B", fontWeight:700 }}>${deposits.toLocaleString()}</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div style={{ background:MID, borderRadius:10, padding:"20px 14px", textAlign:"center", color:MUTED, fontSize:12 }}>
                        {t.lang==="uk" ? "Оберіть автомобілі у вкладці «Авто»" : "Select vehicles in the Vehicles tab"}
                      </div>
                    )}
                  </div>
                );
              })()}

              {activeSec === "sections" && (
                <div>
                  <SectionTag>Блоки документа</SectionTag>
                  {[
                    { key:"benefits", label:t.secBenefits },
                    { key:"cars", label:t.secCars },
                    { key:"locations", label:t.secLocations },
                    { key:"partners", label:t.secPartners },
                    { key:"contacts", label:t.secContacts },
                  ].map(s => (
                    <div key={s.key} onClick={() => toggleSection(s.key)} style={{
                      display:"flex", alignItems:"center", justifyContent:"space-between",
                      padding:"10px 12px", background: sections[s.key] ? DARK3 : MID,
                      border:`1px solid ${sections[s.key] ? G+"44" : BORDER}`,
                      borderRadius:8, marginBottom:8, cursor:"pointer", transition:"all .15s"
                    }}>
                      <span style={{ fontSize:12, fontWeight:600, color: sections[s.key] ? TEXT : MUTED }}>{s.label}</span>
                      <div style={{ width:36, height:20, borderRadius:10, background: sections[s.key] ? G : MID, border:`1px solid ${sections[s.key] ? G : BORDER}`, position:"relative", transition:"background .15s" }}>
                        <div style={{ position:"absolute", top:2, left: sections[s.key] ? 18:2, width:14, height:14, borderRadius:"50%", background:"#fff", transition:"left .15s", boxShadow:"0 1px 3px rgba(0,0,0,.3)" }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeSec === "cars" && (
                <div>
                  <div style={{ fontSize:11, color:MUTED, marginBottom:8 }}>
                    Вибрано: <span style={{ color:G, fontWeight:700 }}>{selectedCars.length}</span> авто
                  </div>
                  <button onClick={() => setSelectedCars([])} style={{ fontSize:10, color:MUTED, background:"transparent", border:`1px solid ${BORDER}`, borderRadius:5, padding:"3px 8px", cursor:"pointer", marginBottom:12 }}>
                    Скинути вибір
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* ── MAIN CANVAS ── */}
          <div style={{ flex:1, overflowY:"auto", background:DARK }}>
            {/* Car catalog */}
            <div style={{ padding:"20px 24px" }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
                <div>
                  <div style={{ fontSize:11, color:G, fontWeight:700, letterSpacing:2, marginBottom:2 }}>КАТАЛОГ</div>
                  <div style={{ fontSize:18, fontWeight:900 }}>Оберіть автомобілі</div>
                </div>
                <div style={{ fontSize:12, color:MUTED }}>
                  {selectedCars.length} обрано · ${totalBudget.toLocaleString()}/міс
                </div>
              </div>

              {/* Category filter */}
              <div style={{ display:"flex", gap:8, marginBottom:20 }}>
                {[["all",t.filterAll], ["suv",t.filterSuv], ["pickup",t.filterPickup], ["minivan",t.filterMinivan], ["premium",t.filterPremium]].map(([v,l]) => (
                  <button key={v} onClick={() => setCatFilter(v)} style={{
                    padding:"5px 12px", borderRadius:20, border:`1px solid ${catFilter===v ? G : BORDER}`,
                    background: catFilter===v ? G+"22":"transparent", color: catFilter===v ? G:MUTED,
                    fontSize:11, fontWeight:700, cursor:"pointer"
                  }}>{l}</button>
                ))}
              </div>

              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))", gap:12 }}>
                {filteredCars.map(car => (
                  <CarCard key={car.id} car={car} selected={selectedCars.includes(car.id)}
                    onToggle={() => toggleCar(car.id)} pricingMode={pricingMode} />
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ── PREVIEW ── */
        <div style={{ flex:1, overflowY:"auto", background:"#E2E8F0", padding:"32px 24px" }}>
          <div style={{ maxWidth:900, margin:"0 auto", background:"#fff", borderRadius:16, overflow:"hidden", boxShadow:"0 20px 60px rgba(0,0,0,.15)" }} ref={previewRef}>
            <ProposalPreview
              config={{}} selectedCars={selectedCars} pricingMode={pricingMode}
              sections={sections} clientName={clientName} companyName={companyName} t={t}
              calcMonths={calcMonths} calcDiscount={calcDiscount}
            />
          </div>
        </div>
      )}
    </div>
  );
}

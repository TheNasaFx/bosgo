# DATA_TODO — баталгаажуулах мэдээллийн жагсаалт

> Энэ файл нь сайт дээрх **баталгаажаагүй** (`verified: false`) мэдээллийг хүн
> гараар шалгахад зориулсан ажлын жагсаалт юм. Доорх босго оноо, төлбөр,
> оюутны тоо, байгуулагдсан он зэрэг нь **бодит биш, ойролцоо жишээ утга**
> бөгөөд албан эх сурвалжаас баталгаажуулаагүй болно.
>
> **Шалгасны дараа:** тухайн сургуулийн объектод `verified: true` болгож,
> `lastVerified: "2026-..."` нэмж, `sourceUrl`-д шалгасан хуудасны хаягийг
> бичээд, энэ файлаас тухайн мөрийг устгана.

## Хамгийн түрүүнд шалгах ерөнхий зүйлс

- [ ] **ЭЕШ-ийн шалгалтын огноо** — `src/data/config.ts` доторх `examDateISO`. Эх сурвалж: https://www.eec.mn
- [ ] **Бүх босго оноо (200–800)** — мэргэжил бүрийн `thresholdOptions` / `requiredAll`. Эх сурвалж: тухайн сургуулийн элсэлтийн журам + eec.mn
- [ ] **Сургалтын төлбөр (₮)** — `tuitionPerYearMNT`, `tuitionRangeMNT`. Эх сурвалж: сургуулийн албан ёсны хуудас
- [ ] **Гарын авлага / FAQ доторх журмын мэдээлэл** (`src/data/guide.ts`, `src/data/faq.ts`) — бүртгэл, оноо тооцох, сонголтын журам. Эх сурвалж: https://www.eec.mn, https://burtgel.eec.mn

## Их сургууль бүрээр

Сургууль бүрд дараах талбаруудыг шалгана: **албан вэбсайт, утас/имэйл, байгуулагдсан он, оюутны тоо, дотуур байр, сургалтын төлбөр, мэргэжил бүрийн босго оноо, дадлага/онцлог (`description`, `pros`, `cons`).**

### Төрийн

- [ ] **МУИС** — https://www.num.edu.mn
- [ ] **ШУТИС** — https://www.must.edu.mn
- [ ] **АШУҮИС** — https://mnums.edu.mn
- [ ] **МУБИС** — https://msue.edu.mn
- [ ] **ХААИС** — https://www.muls.edu.mn
- [ ] **СУИС (Соёл Урлаг)** — https://suis.edu.mn
- [ ] **Монгол Улсын Консерватори** — https://conservatory.edu.mn _(элсэлт ихэвчлэн авьяасын шалгалтаар)_
- [ ] **ДХИС (Дотоод Хэрэг)** — https://lea.edu.mn _(нэмэлт бие бялдар/эрүүл мэндийн шалгуур)_
- [ ] **ҮБХИС (Батлан Хамгаалах)** — https://ndu.gov.mn _(нэмэлт бие бялдар/эрүүл мэндийн шалгуур)_
- [ ] **ГМИТ (Герман-Монгол, Налайх)** — https://gmit.edu.mn
- [ ] **Ховд Их Сургууль** — https://khovduni.edu.mn
- [ ] **Дорнод Их Сургууль** — https://dornoduni.edu.mn
- [ ] **МУИС Завхан сургууль** — https://zb.num.edu.mn
- [ ] **ШУТИС Дархан салбар** — https://darkhan.must.edu.mn

### Хувийн

- [ ] **СЭЗИС / UFE** — https://ufe.edu.mn
- [ ] **Их Засаг ОУИС** — https://ikhzasag.edu.mn
- [ ] **Мандах Их Сургууль** — https://mandakh.edu.mn
- [ ] **Этүгэн Их Сургууль** — https://etugen.edu.mn
- [ ] **Ач Анагаах Ухааны ИС** — https://achmedical.edu.mn
- [ ] **Отгонтэнгэр Их Сургууль** — https://otgontenger.edu.mn
- [ ] **Хүмүүнлэгийн Ухааны ИС** — https://humanities.mn
- [ ] **Идэр Их Сургууль** — https://ider.edu.mn
- [ ] **Шихихутуг Хууль Зүйн ДС** — https://shihihutug.edu.mn
- [ ] **Улаанбаатар Их Сургууль** — https://ub.edu.mn

> ⚠ Дээрх вэб хаягууд нь нийтлэг мэдэгдэж буй хаягууд боловч **баталгаажаагүй**.
> Хаяг ажиллахгүй бол хайлтаар албан хуудсыг олж залруулна уу.

## Гадаад тэтгэлэг (`src/data/scholarships.ts`)

Тэтгэлэг бүрийн **хугацаа, хамрах хүрээ, шаардлага** жил бүр өөрчлөгддөг тул албан хуудсаар шалгана:

- [ ] Монгол Улсын Засгийн газрын тэтгэлэг — https://www.eec.mn
- [ ] Япон MEXT — https://www.mn.emb-japan.go.jp
- [ ] Солонгос GKS — https://www.studyinkorea.go.kr
- [ ] Хятад CSC — https://www.campuschina.org
- [ ] Türkiye Bursları — https://www.turkiyeburslari.gov.tr
- [ ] Stipendium Hungaricum — https://stipendiumhungaricum.hu
- [ ] Erasmus Mundus — https://www.eacea.ec.europa.eu
- [ ] Россия quota — https://education-in-russia.com
- [ ] АНУ Fulbright / undergrad — https://mn.usembassy.gov

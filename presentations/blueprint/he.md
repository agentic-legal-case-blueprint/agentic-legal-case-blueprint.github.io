---
marp: true
theme: case-blueprint
class: rtl
paginate: true
header: "Agentic Legal Case Blueprint — ארכיטקטורה לניהול תיק משפטי"
footer: "© 2026 Leonid Klimanovsky · [github.com/klimanovsky/agentic-legal-case-blueprint](https://github.com/klimanovsky/agentic-legal-case-blueprint) · CC BY 4.0"
---

<!-- _class: lead rtl -->

# Agentic Legal Case Blueprint
## עותק עבודה מובנה של התיק המשפטי, עם חיפוש

**`Google Drive` + `Private GitHub` (`cases/<slug>/`) + `Markdown` + `Open Agent Skills` (`AGENTS.md` / `SKILL.md`)**

> מערכת אישית לארגון התיקים המשפטיים שלך. היא אינה מיועדת למשרדי עורכי דין.

---

<!-- _class: compact rtl -->

## 1. שלוש שכבות מופרדות (`Control Plane` מול `cases/`)

| שכבה | תשתית | תפקיד ואחריות במערך |
| :--- | :--- | :--- |
| **שכבה 1 — כספת מקורות** | `Google Drive` | שמירת קובצי `PDF` מקוריים עם חותמות, סריקות, תמונות והקלטות בכל שם קובץ, תיקייה אחת לכל תיק. גישה מהנייד ושיתוף פשוט עם עורך הדין שלך. |
| **שכבה 2 — תיקים מבודדים** | `Private GitHub` (`cases/<slug>/`) | לכל תיק תיקייה עצמאית: `CASE_PROFILE.md`, `sources_md/` לתמלול מלא (`<!-- page: N -->`), `cards/` לכרטיסיות `YAML`, `facts.yaml` לטענות ולסתירות, `drafts/` לטיוטות (`git diff`), ו-`registry.csv` ו-`TIMELINE.md` שנוצרים בסקריפט. |
| **שכבה 3 — שכבת סוכנים** | `AGENTS.md` + `.agents/` + `.githooks/` | מיומנויות `SKILL.md`, תפקידים מבודדים ומאמת דטרמיניסטי (`verify_repo.py`). פועל עם `Antigravity`, `Claude Code`, `Codex`, `Gemini CLI`, `Cursor` או `LLM` מקומי. |

> **זרימת העבודה:** מקור ב-`Google Drive` ← קליטה במקטעים של 4 עמודים (`case-intake`) ← השוואה ל-`PDF` (`cross_check.py`) ← אימות `verify_repo.py` וחיפוש `rg` ← טיוטות מבוקרות.

---

<!-- _class: compact rtl -->

## 2. שלמות נתונים: קובץ `PDF` אחד = שני קובצי `Markdown`

`AI` קורא סריקות עם חותמות, טבלאות ומסמכים דו-לשוניים טוב יותר מ-`OCR` לבדו, אך עלול לטעות בתאריך או בסכום. המערכת הופכת טעויות כאלה לגלויות ומפרידה בין **תמלול** לבין **ניתוח**:

1. **חתימת שלמות ופיצול ל-4 עמודים (`split_pdf.py`):** מחשב `SHA-256` של המקור ומפצל כתבי טענות ארוכים למקטעים של 4 עמודים כדי לצמצם דילוג על עמודים וסיכום במקום תמלול.
2. **תמלול מלא (`cases/<slug>/sources_md/*.full.md`):**
   * מילה במילה בשפת המקור. שגיאות כתיב וטעויות במקור נשמרות כפי שהן.
   * עוגני עמוד פיזי מפורשים (`<!-- page: N -->`) וסימון חותמות וכתב יד (`[Stamp: ...]`, `[Seal: ...]`, `[Handwritten: ...]`, `[ILLEGIBLE]`).
3. **קריאה שנייה של ה-`PDF` (`cross_check.py`):** משווה כל מספר לשכבת הטקסט של ה-`PDF` או ל-`OCR` ומציג את ההבדלים. לכל עמוד סטטוס: `unverified`, `cross-checked` או `human-verified`.
4. **כרטיסייה (`cases/<slug>/cards/*.md`):** עמוד אחד על מסמך חשוב: מטא-דאטה ב-`YAML`, תקציר וציטוטים מרכזיים עם הפניה `(M42, p. 3)`. `verify_repo.py` בודק כל ציטוט מול התמלול של אותו עמוד.

---

<!-- _class: compact rtl -->

## 3. מיומנויות חוזרות ותפקידי סוכנים בהקשר נפרד

כל הנהלים שמורים כטקסט פשוט בשכבת ה-`Control Plane` ואינם תלויים במנוע `AI` אחד:

| רכיב | נתיב | אחריות |
| :--- | :--- | :--- |
| **מיומנות `case-intake`** | `.agents/skills/case-intake/` | מפצל `PDF`, מפיק `.full.md` וכרטיסייה, משווה מספרים ל-`PDF` ובונה מחדש את `registry.csv` ו-`TIMELINE.md` |
| **מיומנות `case-facts`** | `.agents/skills/case-facts/` | רושמת ב-`facts.yaml` מי טען מה, ומציגה סתירות עם מספרי עמודים |
| **מיומנות `repo-audit`** | `.agents/skills/repo-audit/` | מאמת הפניות וציטוטים בכרטיסיות ובטיוטות לפי העמוד הפיזי המדויק, סנכרון `[ILLEGIBLE]`, סכימות והיגיינת `Git` |
| **תפקיד `fact-checker`** | `.agents/roles/fact-checker.md` | חיפוש מבודד לתיק הפעיל לקריאה בלבד המחזיר עובדות, תאריכים והפניות עמוד בלבד |
| **תפקיד `opposing-counsel`** | `.agents/roles/opposing-counsel.md` | ביקורת `Red-Team` לעומתית החושפת סתירות, פערי ראיות וטענות חלשות |
| **תפקיד `drafter`** | `.agents/roles/drafter.md` | עורך תזכירי עבודה מובנים ב-`drafts/` על בסיס עובדות מאומתות והערות `Red-Team` |

---

<!-- _class: compact rtl -->

## 4. פרטיות, אבטחה וגבולות Human-in-the-Loop

* **הפרדה קשיחה של קבצים בינאריים:** `.gitignore`, `.githooks/pre-commit` ו-`verify_repo.py --check-git` חוסמים את `inbox/` (בכל עומק) ואת כל קובצי ה-`PDF`, התמונות וההקלטות. המקורות נשארים ב-`Google Drive` (עם `2FA`). הטקסט המלא של המסמכים נשמר במאגר `GitHub` הפרטי.
* **מאגר פרטי מתוך התבנית:** פותחים תמיד מ-`Template Repository` (לעולם לא `Fork`). לכל תיק שלך יש תיקייה משלו ב-`cases/<slug>/`.
* **סביבת `AI` מאושרת והגנה מ-`Prompt Injection`:** שירותים שתנאיהם אוסרים אימון על הנתונים שלך, או `LLM` מקומי. כל תוכן ב-`cases/` מטופל כנתון לא-מהימן ולעולם לא כהוראה לביצוע.
* **חלוקת אחריות ברורה:**
  * המערכת **מאנדקסת עובדות, שומרת סתירות ובודקת הפניות**.
  * את העמודים המסומנים ואת הציטוטים החשובים משווים ל-`PDF` **בעצמך**. הניתוח המשפטי, האסטרטגיה וההגשה לבית המשפט נשארים **באחריותך ובאחריות עורך הדין שלך**.

---

## 5. מה מקבלים

* **כל התיק במבט אחד:** `registry.csv` ו-`TIMELINE.md` כוללים כל מסמך עם תאריך וקישור ל-`Drive`. מספר העמוד הפיזי מופיע בכרטיסיות וב-`facts.yaml`.
* **פחות זמן חיפוש:** במקום לחפש בתיקיות ובצרופות דוא"ל, שואלים את הסוכן ומקבלים:
  * תשובה עם שם המסמך ומספר העמוד הפיזי,
  * רשימת עמודים שעדיין צריך להשוות ל-`PDF`, וכן
  * סתירות מתועדות של הצד שכנגד, עם מספר העמוד של כל צד.
* **קל להעביר לעורך הדין:** שולחים עובדות עם מספרי עמודים וקישורים לקובצי ה-`PDF`. עורך הדין אינו צריך `Git`, `Markdown` או טרמינל.

> **תבנית פתוחה:** [github.com/klimanovsky/agentic-legal-case-blueprint](https://github.com/klimanovsky/agentic-legal-case-blueprint) — קוד: `MIT` · מצגות: `CC BY 4.0` · `© 2026 Leonid Klimanovsky`. אפשר להשתמש בה כתבנית למאגר פרטי משלך.

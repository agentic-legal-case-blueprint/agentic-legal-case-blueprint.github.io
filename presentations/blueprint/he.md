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

> מערכת בצד הלקוח לארגון התיקים המשפטיים שלך. היא אינה מסגרת ציות למשרדי עורכי דין.

---

<!-- _class: compact rtl -->

## 1. שלוש שכבות מופרדות (`Control Plane` מול `cases/`)

| שכבה | תשתית | תפקיד ואחריות במערך |
| :--- | :--- | :--- |
| **שכבה 1 — כספת מקורות** | `Google Drive` | שמירת קובצי `PDF` מקוריים עם חותמות, סריקות, תמונות והקלטות במזהה אחיד (`YYYY-MM-DD_M42_Decision.pdf`). גישה מהנייד ושיתוף פשוט עם עורך הדין. |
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
* **תבנית והפרדת לקוחות:** פותחים תמיד מ-`Template Repository` (לעולם לא `Fork`). הליכים קשורים של אותו לקוח מנוהלים ב-`cases/<slug>/`; לקוחות נפרדים — במאגרים פרטיים נפרדים.
* **סביבת `AI` מאושרת והגנה מ-`Prompt Injection`:** שירותים שתנאיהם אוסרים אימון על הנתונים שלך, או `LLM` מקומי. כל תוכן ב-`cases/` מטופל כנתון לא-מהימן ולעולם לא כהוראה לביצוע.
* **חלוקת אחריות ברורה:**
  * המערכת **מאנדקסת עובדות, שומרת סתירות ובודקת הפניות**.
  * הניתוח המשפטי, האסטרטגיה, אימות הציטוטים במקור וההגשה לבית המשפט נשארים **באחריות עורך הדין**.

---

## 5. ערך מוחשי לעורך הדין

* **בלי כלים חדשים:** עורך הדין אינו נדרש להשתמש ב-`Git`, ב-`Markdown` או בטרמינל. הוא מקבל עובדות עם מספרי עמודים וקישורים לקובצי ה-`PDF` ב-`Google Drive`.
* **ניווט בתיק:** `registry.csv` ו-`TIMELINE.md` כוללים כל מסמך עם תאריך וקישור ל-`Drive`. מספר העמוד הפיזי מופיע בכרטיסיות וב-`facts.yaml`.
* **פחות זמן חיפוש:** במקום לחפש בצרופות דוא"ל, עורך הדין מקבל:
  * כרונולוגיה של התיק,
  * רשימת עמודים שאדם עדיין צריך להשוות ל-`PDF`, וכן
  * סתירות מתועדות של הצד שכנגד, עם מספר העמוד של כל צד.

> **תבנית פתוחה:** [github.com/klimanovsky/agentic-legal-case-blueprint](https://github.com/klimanovsky/agentic-legal-case-blueprint) — קוד: `MIT` · מצגות: `CC BY 4.0` · `© 2026 Leonid Klimanovsky`. אפשר להשתמש בה כתבנית למאגר פרטי משלך.

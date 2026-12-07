import Link from "next/link";
import { requireTeacher } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import satTaxonomy from "@/data/sat_taxonomy.json";
import QuestionBankAddForm from "./question-bank-add-form";
import QuestionBankWorkspace, { type BankQuestionDetail } from "./question-bank-workspace";
import "./question-bank-layout.css";

type PageProps = { searchParams: Promise<{ assignment_id?: string; q?: string; domain?: string; skill?: string; type?: string; difficulty?: string; library?: string; sat_domain?: string; sat_skill?: string; origin?: string; page?: string }> };
type BankQuestion = { id: string; prompt: string; type: string; difficulty: number; options: { id: string; text: string }[] | null; created_at: string };
type Skill = { id: string; code: string; name: string; domain: string };
type QuestionSkill = { question_id: string; weight: number; is_primary: boolean; skills: Skill | Skill[] | null };
type QuestionKey = { question_id: string; correct_answer: string; numeric_tolerance: number; explanation: string | null };
type AssignmentLink = { assignment_id: string; question_id: string; points: number };
type SourceAssignment = { id: string; title: string; status: string; updated_at: string };

const value = (raw: string | undefined) => raw?.trim() ?? "";
const pageSize = 30;
const nonlinearSkill = "Nonlinear equations in one variable and systems of equations in two variables";
const officialSkills = satTaxonomy.domains.flatMap(({ code, skills }) => skills.flatMap((skill) => {
  if (code !== "ADVANCED_MATH") return [{ domain: code, skill }];
  if (skill === "Systems of equations in two variables") return [];
  return [{ domain: code, skill: skill === "Nonlinear equations in one variable" ? nonlinearSkill : skill }];
}));
const origins = {
  original_generated: "Original SAT-style (generated)",
  original_human: "Original SAT-style (human authored)",
  official_practice: "Official SAT practice",
  official_administered: "Released SAT exam",
};

function questionBankHref(filters: Awaited<PageProps["searchParams"]>, changes: Partial<Awaited<PageProps["searchParams"]>>) {
  const next = { ...filters, page: "", ...changes };
  const params = new URLSearchParams();
  for (const [key, item] of Object.entries(next)) if (item) params.set(key, item);
  return `/teacher/questions${params.size ? `?${params.toString()}` : ""}`;
}

export default async function TeacherQuestionBankPage({ searchParams }: PageProps) {
  const teacher = await requireTeacher();
  const filters = await searchParams;
  const query = value(filters.q); const domain = value(filters.domain); const skill = value(filters.skill); const type = value(filters.type); const difficulty = value(filters.difficulty);
  const shared = filters.library === "sat";
  const satDomain = value(filters.sat_domain);
  const satSkill = value(filters.sat_skill);
  const origin = value(filters.origin);
  const page = /^\d{1,5}$/.test(value(filters.page)) ? Math.max(1, Number(filters.page)) : 1;
  const supabase = await createClient();
  const skillFilter = domain || skill ? ",skill_filter:question_skills!inner(skill:skills!inner(code,domain))" : "";
  const bankFilter = shared ? ",bank:sat_bank_items!sat_bank_items_question_id_fkey!inner(item_code,origin,sat_domain,sat_skill,topic,representation,state)" : "";
  let questionQuery = supabase.from("questions").select(`id,prompt,type,difficulty,options,created_at${skillFilter}${bankFilter}`, { count: "exact" });
  if (shared) {
    questionQuery = questionQuery.eq("bank.state", "published");
    if (satTaxonomy.domains.some(({ code }) => code === satDomain)) questionQuery = questionQuery.eq("bank.sat_domain", satDomain);
    if (officialSkills.some((entry) => entry.skill === satSkill)) questionQuery = questionQuery.eq("bank.sat_skill", satSkill);
    if (Object.hasOwn(origins, origin)) questionQuery = questionQuery.eq("bank.origin", origin);
  } else {
    questionQuery = questionQuery.eq("created_by", teacher.id);
  }
  if (domain) questionQuery = questionQuery.eq("skill_filter.skill.domain", domain);
  if (skill) questionQuery = questionQuery.eq("skill_filter.skill.code", skill);
  if (query) questionQuery = questionQuery.ilike("prompt", `%${query}%`);
  if (["multiple_choice", "numeric", "short_text"].includes(type)) questionQuery = questionQuery.eq("type", type);
  if (/^[1-5]$/.test(difficulty)) questionQuery = questionQuery.eq("difficulty", Number(difficulty));
  const offset = (page - 1) * pageSize;
  const [{ data: skills }, { data: drafts }, { data: rawQuestions, count: totalQuestionCount, error: listError }] = await Promise.all([
    supabase.from("skills").select("id, code, name, domain").order("domain").order("code"),
    supabase.from("assignments").select("id, title").eq("created_by", teacher.id).eq("status", "draft").order("updated_at", { ascending: false }),
    questionQuery.order("created_at", { ascending: false }).order("id").range(offset, offset + pageSize - 1),
  ]);
  type BankMetadata = { item_code: string; origin: keyof typeof origins; sat_domain: string; sat_skill: string; topic: string; representation: string };
  const questions = (rawQuestions ?? []) as unknown as (BankQuestion & { bank?: BankMetadata })[];
  const questionIds = questions.map((item) => item.id);
  const [{ data: rawQuestionSkills }, { data: rawKeys }, { data: rawAssignmentLinks }] = await Promise.all([
    questionIds.length ? supabase.from("question_skills").select("question_id, weight, is_primary, skills(id, code, name, domain)").in("question_id", questionIds) : Promise.resolve({ data: [] as QuestionSkill[] }),
    questionIds.length ? supabase.from("question_keys").select("question_id, correct_answer, numeric_tolerance, explanation").in("question_id", questionIds) : Promise.resolve({ data: [] as QuestionKey[] }),
    questionIds.length ? supabase.from("assignment_questions").select("assignment_id, question_id, points").in("question_id", questionIds) : Promise.resolve({ data: [] as AssignmentLink[] }),
  ]);
  const assignmentLinks = (rawAssignmentLinks ?? []) as AssignmentLink[];
  const assignmentIds = [...new Set(assignmentLinks.map((item) => item.assignment_id))];
  const { data: rawSourceAssignments } = assignmentIds.length ? await supabase.from("assignments").select("id, title, status, updated_at").eq("created_by", teacher.id).in("id", assignmentIds).order("updated_at", { ascending: false }) : { data: [] as SourceAssignment[] };
  const sourceById = new Map((rawSourceAssignments ?? []).map((item) => [item.id, item as SourceAssignment]));
  const skillsByQuestion = new Map<string, BankQuestionDetail["skills"]>();
  for (const item of (rawQuestionSkills ?? []) as QuestionSkill[]) { const linkedSkill = Array.isArray(item.skills) ? item.skills[0] : item.skills; if (linkedSkill) skillsByQuestion.set(item.question_id, [...(skillsByQuestion.get(item.question_id) ?? []), { code: linkedSkill.code, name: linkedSkill.name, domain: linkedSkill.domain, weight: Number(item.weight), is_primary: item.is_primary }]); }
  const keyByQuestion = new Map((rawKeys ?? []).map((item) => [item.question_id, item as QuestionKey]));
  const sourcesByQuestion = new Map<string, SourceAssignment[]>();
  for (const link of assignmentLinks) { const source = sourceById.get(link.assignment_id); if (source) sourcesByQuestion.set(link.question_id, [...(sourcesByQuestion.get(link.question_id) ?? []), source]); }
  const questionDetails: BankQuestionDetail[] = questions.map((question) => {
    const { bank, ...row } = question;
    const sources = sourcesByQuestion.get(question.id) ?? []; const source = sources[0] ?? null; const editableDraft = sources.find((item) => item.status === "draft") ?? null; const key = keyByQuestion.get(question.id);
    const points = assignmentLinks.find((item) => item.question_id === question.id && item.assignment_id === source?.id)?.points ?? 1;
    const classification = bank ? { code: bank.item_code, origin: origins[bank.origin], domain: satTaxonomy.domains.find(({ code }) => code === bank.sat_domain)?.name ?? bank.sat_domain, skill: bank.sat_skill, topic: bank.topic, representation: bank.representation.replaceAll("_", " ") } : null;
    return { ...row, classification, options: question.options ?? null, points: Number(points), skills: skillsByQuestion.get(question.id) ?? [], correctAnswer: key?.correct_answer ?? null, numericTolerance: key ? Number(key.numeric_tolerance) : null, explanation: key?.explanation ?? null, source: source ? { id: source.id, title: source.title, status: source.status } : null, editableDraft: editableDraft ? { id: editableDraft.id, title: editableDraft.title } : null };
  });
  const domains = [...new Set((skills ?? []).map((item) => item.domain))];
  const total = totalQuestionCount ?? 0;
  const filtered = Boolean(query || domain || skill || type || difficulty || satDomain || satSkill || origin || page > 1);
  const clear = { q: "", domain: "", skill: "", type: "", difficulty: "", sat_domain: "", sat_skill: "", origin: "" };
  const resetHref = questionBankHref(filters, clear);
  const questionList = listError ? (
    <section className="question-bank-empty"><h2>Unable to load questions.</h2><p>Refresh the page to try again.</p></section>
  ) : questionDetails.length ? (
    <QuestionBankWorkspace key={questionBankHref(filters, { page: String(page) })} canSelect={Boolean(drafts?.length)} questions={questionDetails} />
  ) : (
    <section className="question-bank-empty">
      <h2>No matching questions.</h2>
      {filtered && <Link className="secondary-inline-button" href={resetHref}>Clear filters</Link>}
    </section>
  );
  return (
    <main className="teacher-main assessment-page question-bank-page">
      <Link className="back-link" href="/teacher/assignments">← Assignments</Link>
      <section className="page-heading question-bank-heading">
        <div><h1>Question Bank</h1><p>Browse questions and copy them into an assignment draft.</p></div>
        <div className="question-bank-total"><strong>{total}</strong><span>{total === 1 ? "question" : "questions"}</span></div>
      </section>
      <nav aria-label="Question libraries" className="question-bank-library-nav">
        <Link className="secondary-inline-button" aria-current={shared ? undefined : "page"} href={questionBankHref(filters, { ...clear, library: "" })}>Personal library</Link>
        <Link className="secondary-inline-button" aria-current={shared ? "page" : undefined} href={questionBankHref(filters, { ...clear, library: "sat" })}>Shared SAT Math</Link>
      </nav>
      <div className="question-bank-layout">
        <aside className="question-bank-sidebar">
          <form className="question-bank-filters" method="get">
            <input name="assignment_id" type="hidden" value={value(filters.assignment_id)} />
            <input name="library" type="hidden" value={shared ? "sat" : ""} />
            <input name="domain" type="hidden" value={domain} />
            <h2>Filters</h2>
            <label>Search prompts<input defaultValue={query} name="q" placeholder="e.g. linear equation" /></label>
            {shared && <>
              <label>SAT domain<select defaultValue={satDomain} name="sat_domain"><option value="">All SAT domains</option>{satTaxonomy.domains.map(({ code, name }) => <option key={code} value={code}>{name}</option>)}</select></label>
              <label>SAT skill<select defaultValue={satSkill} name="sat_skill"><option value="">All SAT skills</option>{officialSkills.map(({ skill }) => <option key={skill}>{skill}</option>)}</select></label>
              <label>Source<select defaultValue={origin} name="origin"><option value="">All sources</option>{Object.entries(origins).map(([code, label]) => <option key={code} value={code}>{label}</option>)}</select></label>
            </>}
            <label>Jaguar skill<select defaultValue={skill} name="skill"><option value="">All skills</option>{(skills ?? []).filter((entry) => !domain || entry.domain === domain).map((entry) => <option key={entry.code} value={entry.code}>{entry.name}</option>)}</select></label>
            <label>Question type<select defaultValue={type} name="type"><option value="">All types</option><option value="multiple_choice">Multiple choice</option><option value="numeric">Numeric</option>{!shared && <option value="short_text">Short text</option>}</select></label>
            <label>Difficulty<select defaultValue={difficulty} name="difficulty"><option value="">All levels</option>{(shared ? [2, 3, 4] : [1, 2, 3, 4, 5]).map((item) => <option key={item} value={item}>{shared ? ({ 2: "Easy", 3: "Medium", 4: "Hard" } as Record<number, string>)[item] : `Difficulty ${item}`}</option>)}</select></label>
            <button className="secondary-inline-button" type="submit">Apply filters</button>
            {filtered && <Link href={resetHref}>Clear filters</Link>}
          </form>
          {!shared && <nav aria-label="Filter by Jaguar domain" className="question-domain-nav">
            <h2>Browse by domain</h2>
            <Link aria-current={!domain ? "page" : undefined} className={!domain ? "active" : ""} href={questionBankHref(filters, { domain: "", skill: "" })}>All domains</Link>
            {domains.map((item) => <Link aria-current={domain === item ? "page" : undefined} className={domain === item ? "active" : ""} href={questionBankHref(filters, { domain: item, skill: "" })} key={item}>{item}</Link>)}
          </nav>}
          {shared && <a href="https://satsuiteeducatorquestionbank.collegeboard.org/">College Board Educator Question Bank ↗</a>}
        </aside>
        <section className="question-bank-results">
          <header><div><h2>{shared ? "Shared SAT Math" : "Your questions"}</h2><p>{questionDetails.length ? `Showing ${offset + 1}–${offset + questionDetails.length} of ${total}` : "Inspect prompts, solutions, and skill tags."}</p></div><Link className="teacher-button" href="/teacher/assignments/new">New assignment <span>→</span></Link></header>
          {drafts?.length ? <QuestionBankAddForm defaultAssignmentId={value(filters.assignment_id)} drafts={drafts}>{questionList}</QuestionBankAddForm> : <>
            <section className="question-bank-draft-notice"><strong>Create a draft to add questions</strong><p>You can browse the library and inspect each question now.</p><Link className="secondary-inline-button" href="/teacher/assignments/new">Create a draft</Link></section>
            {questionList}
          </>}
          {(page > 1 || offset + pageSize < total) && <nav aria-label="Question pages" className="question-bank-library-nav">
            {page > 1 && <Link className="secondary-inline-button" href={questionBankHref(filters, { page: String(page - 1) })}>← Previous page</Link>}
            {offset + pageSize < total && <Link className="secondary-inline-button" href={questionBankHref(filters, { page: String(page + 1) })}>Next page →</Link>}
          </nav>}
        </section>
      </div>
    </main>
  );
}

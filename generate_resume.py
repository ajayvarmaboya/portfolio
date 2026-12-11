"""Generate matching one-page DOCX and PDF portfolio resumes."""
from pathlib import Path
from shutil import copyfile
from xml.sax.saxutils import escape
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph

NAME = "BOYA AJAY VARMA"
ROLE = "Backend & AI Engineer"
CONTACT = "Bengaluru, India; +91 9010413027; ajayvarmaboya@gmail.com"
LINKS = [
    ("GitHub", "https://github.com/ajayvarmaboya"),
    ("Portfolio", "https://portfolio-beta-gules-83.vercel.app/"),
    ("LinkedIn", "https://www.linkedin.com/in/ajay-b-a099b2447/"),
]
SUMMARY = (
    "Computer Science (AI & ML) graduate building Python/FastAPI backends and agentic AI applications. "
    "Hands-on experience with LangGraph tool calling, retrieval-augmented generation (RAG), transactional checkout, REST API integration, "
    "and automated testing; also experienced with Java/Spring Boot and React/TypeScript."
)
SKILLS = [
    ("Languages", "Python, Java, SQL, JavaScript, TypeScript"),
    ("AI & GenAI", "LangGraph, LLM tool calling, Groq, RAG, Pinecone, Sentence Transformers, conversation checkpoints"),
    ("Backend & Data", "FastAPI, Pydantic, Spring Boot, REST APIs, SQLite, PostgreSQL, MySQL, JDBC, OAuth 2.0, PKCE"),
    ("Frontend", "React, Next.js, Tailwind CSS, Zustand, Vite"),
    ("Reliability & Testing", "Human-in-the-loop, idempotency, concurrency, API error handling, pytest, Node.js tests, Playwright"),
    ("DevOps & Fundamentals", "Git, GitHub, Docker, Docker Compose, GitHub Actions, Vercel, DSA, OOP"),
]
PROJECTS = [
    ("AgenticCommerce AI — AI-Native Commerce Platform", "https://github.com/ajayvarmaboya/AgenticCommerce-AI",
     "Python, FastAPI, LangGraph, Groq, SQLite, React, TypeScript",
     [
         "Orchestrated eight validated read-only commerce tools for natural-language product discovery, budget-aware recommendations and persistent conversation context.",
         "Separated simulated order writes into a human-approved checkout API with expiring quotes, idempotency, optimistic concurrency and transactional inventory updates.",
         "Implemented provider rate-limit recovery, API error handling, order/audit views and agent traces; project reports 224 automated and 41 manual tests passing locally.",
     ]),
    ("Legixo RAG — Document-Grounded Question Answering", "https://github.com/ajayvarmaboya/legixo-rag",
     "Python, FastAPI, LangGraph, Groq, Pinecone, Sentence Transformers",
     [
         "Built document ingestion, semantic retrieval, conditional relevance routing, source citations and grounded answers; passed all 12 reported evaluation scenarios.",
     ]),
    ("LeetCode GitHub Sync — Developer Automation", "https://github.com/ajayvarmaboya/leetcode-github-sync",
     "Java, Spring Boot, JavaScript, Chrome Manifest V3, GitHub REST API",
     [
         "Built an extension and OAuth/PKCE token-exchange backend to detect accepted submissions, extract Monaco editor code and synchronize solutions to GitHub with duplicate and failure handling.",
     ]),
    ("Whatbytes — E-commerce Frontend Assessment", "https://github.com/ajayvarmaboya/whatbytes-assignment",
     "Next.js, TypeScript, Tailwind CSS, Zustand, Playwright",
     [
         "Built and deployed a responsive storefront with URL-synchronized filters, dynamic product routes and persistent cart; verified core user flows with browser tests.",
     ]),
]
INTERNSHIPS = [
    ("Web Developer Intern, Coding Raja", "Mar–Apr 2024", "Developed web interfaces using HTML, CSS and JavaScript."),
    ("Web Developer Intern, Interpe", "Mar–Apr 2023", "Collaborated on responsive interfaces and HTML layouts for UGC papers."),
]
OSS = "OpenWork: merged documentation PR #327 clarifying Host mode and correcting README content."
EDUCATION = "B.Tech, Computer Science & Engineering (AI & ML), 2025 — Sri Venkateswara Engineering College, Tirupati; CGPA: 8.2/10."
CERTS = "NPTEL Foundation of Cloud, IoT, Edge & ML (92%); freeCodeCamp Responsive Web Design; AICTE Web Developer."

def hyperlink(p, label, url):
    part = p.part
    rid = part.relate_to(url, RT.HYPERLINK, is_external=True)
    link = OxmlElement("w:hyperlink")
    link.set(qn("r:id"), rid)
    run = OxmlElement("w:r")
    props = OxmlElement("w:rPr")
    color = OxmlElement("w:color"); color.set(qn("w:val"), "225C82"); props.append(color)
    underline = OxmlElement("w:u"); underline.set(qn("w:val"), "single"); props.append(underline)
    run.append(props)
    t = OxmlElement("w:t"); t.text = label; run.append(t)
    link.append(run); p._p.append(link)

def create_docx(path):
    doc = Document()
    sec = doc.sections[0]
    sec.page_width, sec.page_height = Inches(8.5), Inches(11)
    sec.top_margin = sec.bottom_margin = Inches(.42)
    sec.left_margin = sec.right_margin = Inches(.55)
    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(10.5)
    normal.font.color.rgb = RGBColor.from_string("1E293B")
    normal.paragraph_format.space_after = Pt(0)
    normal.paragraph_format.line_spacing = 1.06
    # Reuse semantic Word heading styles without their large defaults.
    heading = doc.styles["Heading 1"]
    heading.font.name = "Calibri"; heading.font.size = Pt(10.5)
    heading.font.bold = True; heading.font.color.rgb = RGBColor.from_string("0F172A")
    heading.paragraph_format.space_before = Pt(5)
    heading.paragraph_format.space_after = Pt(2)
    heading.paragraph_format.keep_with_next = True
    def para(txt="", bold=False, size=None, before=0, after=0, center=False):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(before)
        p.paragraph_format.space_after = Pt(after)
        if center: p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        if txt:
            r=p.add_run(txt); r.bold=bold
            if size: r.font.size=Pt(size)
        return p
    def section(title):
        doc.add_heading(title.upper(), level=1)
    def bullet(text):
        p=para("• "+text, size=10, after=1)
        p.paragraph_format.left_indent=Inches(.12)
        p.paragraph_format.first_line_indent=Inches(-.12)
        return p
    para(NAME, True, 18, center=True)
    para(ROLE, True, 11, after=1, center=True)
    para(CONTACT, size=9, center=True)
    p=para(center=True, after=3)
    p.paragraph_format.line_spacing=1.0
    for i,(label,url) in enumerate(LINKS):
        if i: p.add_run("  /  ")
        hyperlink(p,label,url)
    section("Professional Summary"); para(SUMMARY, size=10)
    section("Technical Skills")
    for label, value in SKILLS:
        p=para(size=10,after=1)
        p.add_run(label+": ").bold=True; p.add_run(value)
    section("Selected Projects")
    for title,url,stack,bullets in PROJECTS:
        p=para(title+"  ",True,10,before=3,after=0)
        hyperlink(p,"GitHub",url)
        if "Whatbytes" in title:
            p.add_run("  /  "); hyperlink(p,"Live demo","https://whatbytes-assignment-dusky.vercel.app/")
        p.paragraph_format.keep_with_next=True
        p=para(stack,size=9); p.runs[0].italic=True; p.paragraph_format.keep_with_next=True
        for text in bullets: bullet(text)
    section("Internship Experience")
    for title,date,desc in INTERNSHIPS:
        p=para(size=10,after=1)
        p.add_run(title+" ("+date+"): ").bold=True; p.add_run(desc)
    section("Open-Source Contribution"); para(OSS,size=10)
    section("Education & Certifications"); para(EDUCATION,size=10,after=1); para(CERTS,size=10)
    doc.core_properties.title=NAME+" — "+ROLE
    doc.core_properties.author="Boya Ajay Varma"
    doc.save(path)

def create_pdf(path):
    style=lambda name,**kwargs: ParagraphStyle(name,fontName="Helvetica",fontSize=10,leading=12.3,textColor=colors.HexColor("#1E293B"),**kwargs)
    styles={
        "name": ParagraphStyle("name",fontName="Helvetica-Bold",fontSize=18,leading=20,alignment=1,textColor=colors.HexColor("#0F172A")),
        "role": ParagraphStyle("role",fontName="Helvetica-Bold",fontSize=11,leading=13,alignment=1),
        "contact": ParagraphStyle("contact",fontName="Helvetica",fontSize=9,leading=11,alignment=1,textColor=colors.HexColor("#475569")),
        "section": ParagraphStyle("section",fontName="Helvetica-Bold",fontSize=10.5,leading=12.5,spaceBefore=5,spaceAfter=2,textColor=colors.HexColor("#0F172A"),keepWithNext=True),
        "body":style("body",spaceAfter=1),
        "project":ParagraphStyle("project",fontName="Helvetica-Bold",fontSize=10,leading=12,spaceBefore=3,keepWithNext=True,textColor=colors.HexColor("#0F172A")),
        "tech":ParagraphStyle("tech",fontName="Helvetica-Oblique",fontSize=9.5,leading=11.5,textColor=colors.HexColor("#475569"),keepWithNext=True),
        "bullet":style("bullet",leftIndent=9,firstLineIndent=-9,spaceAfter=1)
    }
    story=[]
    def add(text,kind="body"): story.append(Paragraph(text,styles[kind]))
    def href(label,url): return f'<link href="{escape(url)}" color="#225c82"><u>{escape(label)}</u></link>'
    def section(title): add(escape(title.upper()),"section")
    add(NAME,"name"); add(escape(ROLE),"role"); add(escape(CONTACT),"contact")
    add("  /  ".join(href(label,url) for label,url in LINKS),"contact")
    section("Professional Summary"); add(escape(SUMMARY))
    section("Technical Skills")
    for label,value in SKILLS: add(f"<b>{escape(label)}:</b> {escape(value)}")
    section("Selected Projects")
    for title,url,stack,bullets in PROJECTS:
        link=href("GitHub",url)
        if "Whatbytes" in title: link+=" / "+href("Live demo","https://whatbytes-assignment-dusky.vercel.app/")
        add(escape(title)+"  "+link,"project"); add(escape(stack),"tech")
        for b in bullets: add("• "+escape(b),"bullet")
    section("Internship Experience")
    for title,date,desc in INTERNSHIPS: add(f"<b>{escape(title)} ({escape(date)}):</b> {escape(desc)}")
    section("Open-Source Contribution"); add(escape(OSS))
    section("Education & Certifications"); add(escape(EDUCATION)); add(escape(CERTS))
    doc=SimpleDocTemplate(str(path),pagesize=letter,leftMargin=39.6,rightMargin=39.6,topMargin=27,bottomMargin=27,title=NAME+" — "+ROLE,author="Boya Ajay Varma")
    doc.build(story)

if __name__ == "__main__":
    base=Path(__file__).resolve().parent
    (base/"public").mkdir(exist_ok=True)
    create_docx(base/"Boya_Ajay_Varma_Resume.docx")
    create_pdf(base/"Boya_Ajay_Varma_Resume.pdf")
    copyfile(base/"Boya_Ajay_Varma_Resume.pdf",base/"public/resume.pdf")

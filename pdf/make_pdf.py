from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, ListFlowable, ListItem, KeepTogether

RED = HexColor('#EE1D45')
INK = HexColor('#1e1e21')
GREY = HexColor('#77777c')

title = ParagraphStyle('t', fontName='Helvetica-Bold', fontSize=20, leading=24, textColor=INK, spaceAfter=4)
sub = ParagraphStyle('s', fontName='Helvetica', fontSize=10.5, leading=14, textColor=GREY, spaceAfter=14)
key = ParagraphStyle('k', fontName='Helvetica', fontSize=10, leading=13, textColor=GREY, spaceAfter=16)
body = ParagraphStyle('b', fontName='Helvetica', fontSize=12, leading=17, textColor=INK, leftIndent=16, bulletIndent=0)
broll = ParagraphStyle('r', fontName='Helvetica-Bold', fontSize=10.5, leading=14, textColor=RED, spaceBefore=3, leftIndent=16)

lines = [
    ("A lot of businesses are falling behind on AI right now, and I don't think they realise how hard it's going to be to catch up.", None),
    ("I've spent the last few weeks meeting business owners and talking all things AI and agentic systems nonstop, and me and the team have just come back from Open Summit AI in Perth.", None),
    ("The more of those conversations I have, the more I keep coming back to one example…", None),
    ("Say you've got two Perth companies (turnover around $7m pa). They make concrete retaining wall sleepers… they're about the same size with the same kind of customers.", "S01_Two_Perth_Companies_v3.mp4"),
    ("Six months ago, “Mick” brought in a team like ours.", None),
    ("“Dave” reckons he'll get to it in about 12 months.", None),
    ("That puts 18 months between them… and I can already see it in how a normal week runs for each of them because this is exactly our client base!", None),
    ("Someone fills out a quote form at 9pm. By the morning, Mick's system has qualified them and booked a site visit. Dave rings them after lunch, and they've already gone with someone else.", "S02_Quote_Form_9pm_v3.mp4"),
    ("Mick's site meeting gets recorded, and by the afternoon there's a proposal waiting for him, written in his words and on his branding. Dave's writing his at the kitchen table that night.", "S03_Site_Meeting_Proposal_v5.mp4"),
    ("Out in Mick's factory, the system has picked up that cement is running low for next week's pours. It's put the purchase order together, and Mick approves it with one tap on his phone.", "S04_PO_One_Tap_Approval_v3.mp4 (from “It's put the purchase order together”)"),
    ("That's what people mean when they say agentic. We train an agent, then you give it a job and it gets on with it.", None),
    ("Dave finds out they're short halfway through a pour.", "S05_Short_Mid_Pour_v3.mp4"),
    ("Mick's customers get a text with their delivery time before they think to ring. Dave's office spends half the day on the phone.", None),
    ("Mick's invoices go out the moment each stage is done. Dave's are sitting in a pile waiting for someone to get to them.", None),
    ("And Mick's out on site making sure the work's right, while his office gets more done without having to hire anyone else. Dave's stuck in his inbox.", "S06_More_Work_Dave_Inbox_v3.mp4"),
    ("Mick's also got an agent juggling his production schedule, and automations taking care of timesheets, machine servicing and safety paperwork. His weekly numbers are on his phone every Monday morning.", "S07_Agent_Automations_Monday_Numbers_v3.mp4"),
    ("When Dave finally starts in 12 months, he won't be catching up to where Mick is now. He'll be 18 months behind someone who's still moving forward.", None),
    ("So if you're waiting to see how this AI thing plays out, you're Dave.", None),
]

def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

items = []
for text, f in lines:
    parts = [Paragraph(esc(text), body, bulletText='•')]
    if f:
        parts.append(Paragraph('B-ROLL: ' + esc(f), broll))
    parts.append(Spacer(1, 9))
    items.append(KeepTogether(parts))

doc = SimpleDocTemplate('pdf/Mick_and_Dave_Script_with_B-roll_v4.pdf', pagesize=A4,
                        leftMargin=22 * mm, rightMargin=22 * mm, topMargin=20 * mm, bottomMargin=18 * mm,
                        title='Mick and Dave - Script with B-roll', author='Monday Media')
story = [
    Paragraph('Mick and Dave', title),
    Paragraph('Talking-head script · Monday Media socials', sub),
    Paragraph('<font color="#EE1D45"><b>Red</b></font> marks the B-roll file that overlays each line.', key),
] + items
# space between bullets
from reportlab.platypus.flowables import Flowable
doc.build(story)
print('ok')

"""Rebuild the six original one-page reading activities from data/books.json.

Run: python3 -m pip install -r scripts/requirements-resources.txt
     python3 scripts/make-activities.py
The website already includes the generated PDFs; Python is optional.
"""
from pathlib import Path
import json
from io import BytesIO
from PIL import Image
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph
from reportlab.lib.utils import ImageReader

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public/activities'
OUT.mkdir(parents=True,exist_ok=True)
pdfmetrics.registerFont(TTFont('BloomDisplay',str(ROOT/'public/fonts/Fredoka-Semibold.ttf')))
pdfmetrics.registerFont(TTFont('BloomBody',str(ROOT/'public/fonts/NunitoSans-Regular.ttf')))
W,H=A4
INK=HexColor('#243e4e');RED=HexColor('#c6412b');LINE=HexColor('#afc6d2')
def plain(text):
    return text.replace('–','-').replace('—','-').replace('‑','-')
def paragraph(c,text,x,top,width,size=12,leading=17,font='BloomBody',colour=INK):
    p=Paragraph(plain(text),ParagraphStyle('body',fontName=font,fontSize=size,leading=leading,textColor=colour))
    _,height=p.wrap(width,500)
    p.drawOn(c,x,top-height)
    return top-height
def heading(c,text,y):
    c.setFillColor(RED);c.setFont('BloomDisplay',17);c.drawString(42,y,text)
for book in json.loads((ROOT/'data/books.json').read_text()):
    path=OUT/f"{book['slug']}.pdf"
    c=canvas.Canvas(str(path),pagesize=A4)
    c.setTitle(f"{book['title']} - reading activity")
    c.setAuthor('Chapterform - Jamie Bloom fictional portfolio')
    c.setFillColor(HexColor(book['color']));c.rect(0,H-214,W,214,fill=1,stroke=0)
    c.setFillColor(INK);c.setFont('BloomDisplay',19);c.drawString(42,H-42,'jamie bloom.')
    c.setFont('BloomBody',11);c.drawString(42,H-63,'A little book adventure')
    paragraph(c,book['title'],42,H-88,365,23,27,'BloomDisplay')
    c.setFont('BloomBody',11);c.drawString(42,H-183,f"Ages {book['ageMin']}-{book['ageMax']}  |  Draw, talk and make together")
    cover=Image.open(ROOT/'public/images'/f"{book['slug']}.webp").convert('RGB')
    cover.thumbnail((384,576),Image.Resampling.LANCZOS)
    cover_bytes=BytesIO()
    cover.save(cover_bytes,format='JPEG',quality=88,optimize=True)
    cover_bytes.seek(0)
    c.drawImage(ImageReader(cover_bytes),W-128,H-184,width=82,height=123,mask='auto')
    activity=book['activity']
    heading(c,'DRAW: '+activity['drawTitle'],599)
    paragraph(c,activity['drawPrompt'],42,579,W-84,12,17)
    c.setStrokeColor(LINE);c.setLineWidth(1);c.roundRect(42,344,W-84,184,12,fill=0,stroke=1)
    c.setFillColor(HexColor('#677d8d'));c.setFont('BloomBody',10);c.drawString(56,359,'Your wonderfully original idea goes here.')
    heading(c,'TALK: A little question, a big idea',314)
    paragraph(c,activity['talkPrompt'],42,294,W-84,12,18)
    heading(c,'MAKE: Keep the what-if going',226)
    paragraph(c,activity['makePrompt'],42,206,W-84,12,18)
    c.setStrokeColor(LINE);c.line(42,100,W-42,100)
    paragraph(c,'Try one activity or all three. You can draw, talk or tell your ideas. There is no need to finish the sheet in one sitting.',42,84,W-84,10,14)
    paragraph(c,'Jamie Bloom and this book are fictional. Original sample activity for a Chapterform author website portfolio.',42,44,W-84,8.5,12,colour=HexColor('#536c7d'))
    c.showPage();c.save()
print(f'Created {len(list(OUT.glob("*.pdf")))} one-page activity PDFs.')

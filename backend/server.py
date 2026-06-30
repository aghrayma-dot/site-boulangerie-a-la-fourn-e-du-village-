from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List
import uuid
from datetime import datetime, timezone
import resend

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
OWNER_EMAIL = os.environ.get('OWNER_EMAIL', '')
if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str = ""
    message: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    email_sent: bool = False


class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str = ""
    message: str


def build_email_html(c: ContactCreate) -> str:
    return f"""
    <table style="width:100%;max-width:600px;margin:0 auto;font-family:Arial,sans-serif;border:1px solid #E5D9C5;border-radius:8px;overflow:hidden">
      <tr><td style="background:#C57B43;padding:20px;color:#fff;font-size:18px">Nouveau message — À la Fournée du Village</td></tr>
      <tr><td style="padding:24px;color:#2A2624">
        <p><strong>Nom :</strong> {c.name}</p>
        <p><strong>Email :</strong> {c.email}</p>
        <p><strong>Téléphone :</strong> {c.phone or '—'}</p>
        <p><strong>Message :</strong></p>
        <p style="background:#F4EDE3;padding:16px;border-radius:6px">{c.message}</p>
      </td></tr>
    </table>
    """


@api_router.get("/")
async def root():
    return {"message": "À la Fournée du Village API"}


@api_router.post("/contact")
async def create_contact(input: ContactCreate):
    msg = ContactMessage(**input.model_dump())

    if RESEND_API_KEY and OWNER_EMAIL:
        params = {
            "from": SENDER_EMAIL,
            "to": [OWNER_EMAIL],
            "reply_to": input.email,
            "subject": f"Nouveau message de {input.name}",
            "html": build_email_html(input),
        }
        try:
            await asyncio.to_thread(resend.Emails.send, params)
            msg.email_sent = True
        except Exception as e:
            logger.error(f"Resend failed: {e}")

    await db.contact_messages.insert_one(msg.model_dump())
    return {"status": "success", "message": "Votre message a bien été envoyé. Merci !", "email_sent": msg.email_sent}


@api_router.get("/contact", response_model=List[ContactMessage])
async def list_contacts():
    docs = await db.contact_messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return docs


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

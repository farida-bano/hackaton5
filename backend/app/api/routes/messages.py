"""
API route handlers for messages
"""
from fastapi import APIRouter, HTTPException, Query
from typing import List
from uuid import UUID
import uuid
from datetime import datetime

# In-memory storage (temporary - for testing)
messages_db = []
tickets_db = []

router = APIRouter(prefix="/api/v1/messages", tags=["messages"])

@router.post("")
async def create_message(message_data: dict):
    """Create a new message"""
    try:
        message_id = str(uuid.uuid4())
        ticket_id = f"TKT-{len(tickets_db) + 1:03d}"

        # Store message
        message = {
            "id": message_id,
            "ticket_id": ticket_id,
            "customer_name": message_data.get("customer_name"),
            "customer_email": message_data.get("customer_email"),
            "customer_phone": message_data.get("customer_phone"),
            "channel": message_data.get("channel", "web"),
            "subject": message_data.get("subject"),
            "content": message_data.get("content"),
            "priority": message_data.get("priority", "medium"),
            "status": "open",
            "created_at": datetime.utcnow().isoformat()
        }

        messages_db.append(message)
        tickets_db.append(message)

        print(f"✅ Message saved: {ticket_id}")
        print(f"Total messages: {len(messages_db)}")

        return {
            "status": "created",
            "data": {
                "message_id": message_id,
                "ticket_id": ticket_id,
                **message
            }
        }
    except Exception as e:
        print(f"❌ Error creating message: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{message_id}")
async def get_message(message_id: str):
    """Get a specific message"""
    for msg in messages_db:
        if msg["id"] == message_id:
            return msg
    raise HTTPException(status_code=404, detail="Message not found")

@router.get("")
async def list_messages(skip: int = Query(0), limit: int = Query(10)):
    """List messages with pagination"""
    print(f"📊 Fetching messages: total={len(messages_db)}, skip={skip}, limit={limit}")
    return {
        "status": "success",
        "data": {
            "messages": messages_db[skip:skip+limit],
            "tickets": messages_db[skip:skip+limit],
            "total": len(messages_db)
        }
    }

@router.put("/{message_id}")
async def update_message(message_id: str, message_data: dict):
    """Update a message"""
    for msg in messages_db:
        if msg["id"] == message_id:
            msg.update(message_data)
            print(f"✅ Message updated: {message_id}")
            return {"message_id": message_id, "status": "updated"}
    raise HTTPException(status_code=404, detail="Message not found")

@router.delete("/{message_id}")
async def delete_message(message_id: str):
    """Delete a message"""
    global messages_db
    messages_db = [msg for msg in messages_db if msg["id"] != message_id]
    print(f"✅ Message deleted: {message_id}")
    return {"message_id": message_id, "status": "deleted"}

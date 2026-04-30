"""
API route handlers for tickets
"""
from fastapi import APIRouter, HTTPException, Query
from typing import List
from uuid import UUID
import uuid
from datetime import datetime

# Import shared database from messages
from .messages import tickets_db

router = APIRouter(prefix="/api/v1/tickets", tags=["tickets"])

@router.post("")
async def create_ticket(ticket_data: dict):
    """Create a new ticket"""
    try:
        ticket_id = f"TKT-{len(tickets_db) + 1:03d}"
        ticket = {
            "id": str(uuid.uuid4()),
            "ticket_id": ticket_id,
            "customer_name": ticket_data.get("customer_name"),
            "customer_email": ticket_data.get("customer_email"),
            "customer_phone": ticket_data.get("customer_phone"),
            "channel": ticket_data.get("channel", "web"),
            "subject": ticket_data.get("subject"),
            "description": ticket_data.get("description"),
            "priority": ticket_data.get("priority", "medium"),
            "status": "open",
            "created_at": datetime.utcnow().isoformat()
        }
        tickets_db.append(ticket)
        print(f"✅ Ticket created: {ticket_id}")
        return {"ticket_id": ticket_id, "status": "created", "data": ticket}
    except Exception as e:
        print(f"❌ Error creating ticket: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{ticket_id}")
async def get_ticket(ticket_id: str):
    """Get a specific ticket by ticket_id or UUID"""
    for ticket in tickets_db:
        if ticket["ticket_id"] == ticket_id or ticket["id"] == ticket_id:
            return ticket
    raise HTTPException(status_code=404, detail="Ticket not found")

@router.get("")
async def list_tickets(skip: int = Query(0), limit: int = Query(10)):
    """List tickets with pagination"""
    print(f"📊 Fetching tickets: total={len(tickets_db)}, skip={skip}, limit={limit}")
    return {
        "status": "success",
        "data": {
            "tickets": tickets_db[skip:skip+limit],
            "total": len(tickets_db)
        }
    }

@router.put("/{ticket_id}")
async def update_ticket(ticket_id: str, ticket_data: dict):
    """Update a ticket"""
    for ticket in tickets_db:
        if ticket["ticket_id"] == ticket_id or ticket["id"] == ticket_id:
            ticket.update(ticket_data)
            print(f"✅ Ticket updated: {ticket_id}")
            return {"ticket_id": ticket_id, "status": "updated"}
    raise HTTPException(status_code=404, detail="Ticket not found")

@router.post("/{ticket_id}/assign")
async def assign_ticket(ticket_id: str, agent_data: dict):
    """Assign ticket to agent"""
    agent_id = agent_data.get("agent_id")
    for ticket in tickets_db:
        if ticket["ticket_id"] == ticket_id or ticket["id"] == ticket_id:
            ticket["assigned_to"] = agent_id
            ticket["status"] = "in_progress"
            print(f"✅ Ticket assigned: {ticket_id} -> {agent_id}")
            return {"ticket_id": ticket_id, "agent_id": agent_id, "status": "assigned"}
    raise HTTPException(status_code=404, detail="Ticket not found")

@router.post("/{ticket_id}/resolve")
async def resolve_ticket(ticket_id: str):
    """Mark ticket as resolved"""
    for ticket in tickets_db:
        if ticket["ticket_id"] == ticket_id or ticket["id"] == ticket_id:
            ticket["status"] = "resolved"
            ticket["resolved_at"] = datetime.utcnow().isoformat()
            print(f"✅ Ticket resolved: {ticket_id}")
            return {"ticket_id": ticket_id, "status": "resolved"}
    raise HTTPException(status_code=404, detail="Ticket not found")

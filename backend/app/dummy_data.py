"""In-memory dummy users and deals for demo/prototype use."""
from app.auth.jwt import hash_password

DUMMY_USERS = [
    {
        "id": 1,
        "email": "coordinator@peggyhill.com",
        "name": "Deals Coordinator",
        "initials": "DC",
        "role": "coordinator",
        "hashed_password": hash_password("demo123"),
    },
    {
        "id": 2,
        "email": "accounting@peggyhill.com",
        "name": "Accounting Team",
        "initials": "AT",
        "role": "accounting",
        "hashed_password": hash_password("demo123"),
    },
    {
        "id": 3,
        "email": "headoffice@peggyhill.com",
        "name": "Head Office",
        "initials": "HO",
        "role": "head_office",
        "hashed_password": hash_password("demo123"),
    },
    {
        "id": 4,
        "email": "admin@peggyhill.com",
        "name": "Admin User",
        "initials": "AU",
        "role": "admin",
        "hashed_password": hash_password("demo123"),
    },
]

DUMMY_DEALS = [
    {
        "id": "D-1042",
        "address": "24 Maple Avenue",
        "type": "Sale",
        "status": "Conditional",
        "docs": "Review required",
        "financial": "Deposit short",
        "next_action": "Closing date conflict",
        "closing": "Nov 27, 2026",
        "agent": "Jordan Lee",
        "assigned_to": "Deals Coordinator",
    },
    {
        "id": "D-1043",
        "address": "18 Cedar Lane",
        "type": "Purchase",
        "status": "Firm",
        "docs": "Validated",
        "financial": "Collection pending",
        "next_action": "Closing in 3 days",
        "closing": "Oct 14, 2026",
        "agent": "Sam Torres",
        "assigned_to": "Deals Coordinator",
    },
    {
        "id": "D-1044",
        "address": "7 Willow Court",
        "type": "Sale",
        "status": "Closed",
        "docs": "Missing items",
        "financial": "Collection pending",
        "next_action": "Lawyer response needed",
        "closing": "Oct 8, 2026",
        "agent": "Alex Kim",
        "assigned_to": "Deals Coordinator",
    },
    {
        "id": "D-1045",
        "address": "92 Oak Street",
        "type": "Purchase",
        "status": "Conditional",
        "docs": "Processing",
        "financial": "Awaiting confirmation",
        "next_action": "AI extracting documents",
        "closing": "Dec 4, 2026",
        "agent": "Jordan Lee",
        "assigned_to": "Deals Coordinator",
    },
]


def get_user_by_email(email: str):
    return next((u for u in DUMMY_USERS if u["email"] == email), None)


def get_user_by_id(user_id: int):
    return next((u for u in DUMMY_USERS if u["id"] == user_id), None)

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.routers.auth import get_current_user
from app.database import get_db
from app.models.user import User
from app.dummy_data import DUMMY_DEALS

router = APIRouter(prefix="/deals", tags=["deals"])


@router.get("")
def list_deals(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return DUMMY_DEALS


@router.get("/{deal_id}")
def get_deal(
    deal_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    deal = next((d for d in DUMMY_DEALS if d["id"] == deal_id), None)
    if deal is None:
        raise HTTPException(status_code=404, detail="Deal not found")
    return deal

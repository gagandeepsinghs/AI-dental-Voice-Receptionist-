from fastapi import APIRouter

router = APIRouter(
    prefix="/faq",
    tags=["FAQ"]
)


@router.get("/")
def faq():

    return {
        "message": "FAQ endpoint"
    }
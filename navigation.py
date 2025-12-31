from fastapi import APIRouter

router = APIRouter()

@router.get("/navigate")
def navigate(dest: str):
    steps = [
        "Walk 50 meters straight",
        "Turn left",
        "Walk 100 meters",
        f"You have reached {dest}"
    ]
    return {"steps": steps}

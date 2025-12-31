from fastapi import APIRouter

router = APIRouter()

tasks = []

@router.get("/tasks")
def get_tasks():
    return tasks

@router.post("/task")
def add_task(text: str):
    tasks.append({"text": text, "done": False})
    return {"status": "added"}

@router.post("/task/complete")
def complete_task(index: int):
    tasks[index]["done"] = True
    return {"status": "completed"}

@router.delete("/task")
def delete_task(index: int):
    tasks.pop(index)
    return {"status": "deleted"}

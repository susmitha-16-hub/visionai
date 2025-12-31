from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware

from tasks import router as task_router
from navigation import router as nav_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(task_router)
app.include_router(nav_router)

app.mount("/", StaticFiles(directory="../static", html=True), name="static")

from typing import Literal
from pydantic import BaseModel, Field

class LoginIn(BaseModel):
    username: str
    password: str

class UserCreate(BaseModel):
    username: str = Field(min_length=3, max_length=64)
    display_name: str = Field(min_length=1, max_length=100)
    password: str = Field(min_length=8)
    role: Literal["ADMIN", "CLINICIAN"] = "CLINICIAN"

class UserUpdate(BaseModel):
    role: Literal["ADMIN", "CLINICIAN"]
    active: bool

class PasswordChange(BaseModel):
    current_password: str
    new_password: str = Field(min_length=8)

class PatientIn(BaseModel):
    patient_id: str = Field(min_length=1, max_length=64)
    name: str = Field(min_length=1, max_length=150)
    age: int = Field(ge=0, le=130)
    sex: Literal["Male", "Female", "Other", "Unknown"]
    phone: str = ""
    email: str = ""
    notes: str = ""
    archived: bool = False

class RunIn(BaseModel):
    series_ids: list[str] = Field(default_factory=list, max_length=4)
    modality_map: dict[str, str] = Field(default_factory=dict)
    preprocessed_confirmed: bool = False
    run_model: bool = True
    target_class: str = ""

class SettingsIn(BaseModel):
    institution_name: str = "MedAI Research Laboratory"
    report_footer: str = "Academic and research software demonstration. Not for autonomous clinical diagnosis."

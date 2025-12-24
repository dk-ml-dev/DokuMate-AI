from functools import lru_cache
from pydantic import Field
from pydantic_settings import BaseSettings


class Settings(BaseSettings):

    GROQ_API_KEY: str | None = Field(default=None, env="GROQ_API_KEY")
    OLLAMA_API_KEY: str | None = Field(default=None, env="OLLAMA_API_KEY")
    HF_TOKEN: str | None = Field(default=None, env="HF_TOKEN")


    ASTRA_DB_KEYSPACE: str = Field(default="default_keyspace", env="ASTRA_DB_KEYSPACE")
    ASTRA_DB_ID: str | None = Field(default=None, env="ASTRA_DB_ID")
    ASTRA_DB_APPLICATION_TOKEN: str | None = Field(default=None, env="ASTRA_DB_APPLICATION_TOKEN")
    ASTRA_DB_API_ENDPOINT: str | None = Field(default=None, env="ASTRA_DB_API_ENDPOINT")

    EMBEDDING_MODEL: str = Field(default="nomic-embed-text", env="EMBEDDING_MODEL")
    LLM_MODEL: str = Field(default="llama3.2:1b", env="LLM_MODEL")
    WHISPER_MODEL: str = Field(default="whisper-large-v3", env="WHISPER_MODEL")


    SECRET_KEY: str = Field(..., env="SECRET_KEY")


    OLLAMA_BASE_URL: str = Field(default="http://localhost:11434", env="OLLAMA_BASE_URL")
    BACKEND_URL: str = Field(
        default="http://localhost:8000", env="BACKEND_URL"
    )
    DOCUMENT_TTL_MINUTES: int = Field(default=30, env="DOCUMENT_TTL_MINUTES")



    model_config = {
        "env_file": ".env",
        "env_file_encoding": "utf-8",
        "extra": "ignore",
    }


@lru_cache
def get_settings() -> Settings:
    return Settings()

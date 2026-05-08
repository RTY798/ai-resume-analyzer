from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    llm_api_key: str = ""
    llm_base_url: str = "https://api.deepseek.com"
    llm_model: str = "deepseek-chat"
    max_resume_chars: int = 10000
    max_jd_chars: int = 5000
    temp_dir: str = "/tmp/resumes"

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8"}


settings = Settings()

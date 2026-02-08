from setuptools import setup, find_packages

setup(
    name="backend",
    version="0.1.0",
    packages=find_packages(),
    install_requires=[
        "fastapi==0.115.0",
        "sqlmodel==0.0.22",
        "uvicorn==0.32.0",
        "psycopg2-binary==2.9.9; sys_platform != 'win32'",
        "psycopg2==2.9.9; sys_platform == 'win32'",  # Alternative for Windows
        "python-jose[cryptography]==3.3.0",
        "passlib[bcrypt]==1.7.4",
        "python-multipart==0.0.12",
        "pydantic==2.9.2",
        "pydantic-settings==2.6.1",
    ],
)
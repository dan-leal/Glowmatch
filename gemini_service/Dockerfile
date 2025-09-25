FROM python:3.10

# Instalar dependências do sistema necessárias para compilar dlib, grpcio-tools, mediapipe etc.
RUN apt-get update && apt-get install -y \
    build-essential \
    cmake \
    libboost-all-dev \
    libgtk2.0-dev \
    libopenblas-dev \
    liblapack-dev \
    libx11-dev \
    python3-dev \
    ffmpeg \
    unzip \
    && apt-get clean

# Definir diretório de trabalho
WORKDIR /app

# Copiar apenas o requirements primeiro (melhora cache de build)
COPY requirements.txt .

# Atualizar pip e instalar dependências
RUN pip install --upgrade pip \
    && pip install --prefer-binary --no-cache-dir -r requirements.txt

# Copiar o restante da aplicação
COPY . .

# Expõe a porta da API Flask
EXPOSE 4000

# Comando para iniciar a API
CMD ["python", "gemini_service_atualizada_masc.py"]

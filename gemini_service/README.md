# Gemini Service

Este é um serviço desenvolvido em Python, e para executá-lo corretamente, você precisará garantir que o Python esteja instalado e configurado na sua máquina.

## Pré-requisitos

Antes de rodar o serviço, verifique os seguintes requisitos:

1. **Python Instalado**

   - Certifique-se de que o Python está instalado em sua máquina.
   - Você pode verificar se o Python está instalado executando o seguinte comando no terminal:

   ```bash
   python --version
   ```

## Instalando as dependências

3. **Instale o cmake**
   `sudo apt install cmake`

4. **Navegue até a pasta gemini_service onde o serviço está localizado:**
   `cd /caminho/para/gemini_service`

5. **Instale as dependências necessárias**
   `pip install -r requirements.txt`

6. **Baixe o modelo de reconhecimento de face landmarks**
    `https://github.com/italojs/facial-landmarks-recognition/blob/master/shape_predictor_68_face_landmarks.dat`
## Executando o Serviço

python gemini_service_atualizada_masc.py # Ou o arquivo principal do serviço
python3 gemini_service_atualizada_masc.py

### Se estiver usando Ubuntu

Ter python instalado, confira com o comando:

`python3 --version`

Ter pip instalado, confira com o comando:

`pip --version`

Se já tiver ambos instalados, siga os passos:

- Instalar a biblioteca virtual env:

  `sudo apt install python3-virtualenv`

- Criar o ambeinte virtual env:

  `python3 -m virtualenv nome_do_ambiente` em nome do ambiente escolha o nome do seu ambiente

- Ativa o ambiente o virtual:

  `source teu_env/bin/activate` em "teu_env" escreva o nome definido no passo anterior

- Com o passo anterior, instale os requirementos:

  `pip install -r requirements.txt` Aguarde, pois esse processo pode demorar

- Rodar o serviço:

  `python3 gemini_service_atualizada_masc.py`

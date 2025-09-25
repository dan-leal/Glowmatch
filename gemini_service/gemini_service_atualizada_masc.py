from flask import Flask, request, jsonify, send_from_directory, render_template, send_file
from PIL import Image
import google.generativeai as genai
import io
import os
import logging
import json
import re
from flask_cors import CORS
from dotenv import load_dotenv
import requests
import cv2
import numpy as np
import dlib
import mediapipe as mp
import skimage.exposure
import matplotlib.pyplot as plt

# Carregar o arquivo .env
load_dotenv()

# Verificar se a chave foi carregada corretamente
API_KEY_GEMINI = os.getenv("API_KEY_GEMINI")
if not API_KEY_GEMINI:
    print("Erro: A chave API_KEY_GEMINI não foi encontrada no arquivo .env!")
else:
    print(f"API Key: {API_KEY_GEMINI}")


app = Flask(__name__, static_folder='static')
CORS(app, origins=["http://localhost:3000"], supports_credentials=True)

logging.basicConfig(level=logging.DEBUG)

# Configura a API Key do Gemini
genai.configure(api_key="AIzaSyDDv1eVJ_QmL5g3bzn46KPQw_e2R0ObPq8")  # Substitua pela sua chave da API

# Dicionário de produtos recomendados
# tabela_mst_produtos = {
#     "1": {"base": "Base ultra-clara", "batom": "Batom nude rosado", "img_base": "/imagens/Base_01.png", "img_batom": "/imagens/batom_nude_rosado.png"},
#     "2": {"base": "Base clara neutra", "batom": "Batom coral", "img_base": "/imagens/Base_Bb_Cream.png", "img_batom": "/imagens/Batom_coral.png"},
#     "3": {"base": "Base bege clara", "batom": "Batom pêssego", "img_base": "/imagens/Base_03.png", "img_batom": "/imagens/batom_pessego.png"},
#     "4": {"base": "Base bege média", "batom": "Batom terracota", "img_base": "/imagens/Base_media.png", "img_batom": "/imagens/Batom_terracota.png"},
#     "5": {"base": "Base caramelo médio", "batom": "Batom marrom avermelhado", "img_base": "/imagens/Base_media.png", "img_batom": "/imagens/Batom_marrom_avermelhado.png"},
#     "6": {"base": "Base bronze", "batom": "Batom vinho", "img_base": "/imagens/Base_bronse.png", "img_batom": "/imagens/Batom_vinho.png"},
#     "7": {"base": "Base marrom quente", "batom": "Batom vermelho intenso", "img_base": "/imagens/Base_tom_escuro.jpg", "img_batom": "/imagens/Batom_vermelho.jpg"},
#     "8": {"base": "Base chocolate", "batom": "Batom bordô", "img_base": "/imagens/Base_tom_escuro.png", "img_batom": "/imagens/Batom_bordo.png"},
#     "9": {"base": "Base mogno", "batom": "Batom vermelho intenso", "img_base": "/imagens/Base_tom_escuro.png", "img_batom": "/imagens/Batom_vermelho.jpg"},
#     "10": {"base": "Base ébano", "batom": "Batom vermelho intenso", "img_base": "/imagens/Base_ebano.png", "img_batom": "/imagens/Batom_vermelho.jpg"}
# }

# HIDRATANTE = {"nome": "Creme Hidratante facial", "imagem": "/imagens/Creme_Hidratante.jpg"}
# BARBA = {"nome": "Balm para barba", "imagem": "/imagens/Balm_Barba.jpg"}

URL_PRODUTOS = "http://backend:3333/produtos"

@app.route('/analisar-imagem', methods=['POST'])
def analisar_imagem():
    try:
        if 'imagem' not in request.files:
            return jsonify({'erro': 'Nenhuma imagem enviada'}), 400

        imagem = request.files['imagem']
        imagem_data = imagem.read()

        prompt = """
        Analise a foto fornecida e identifique:
        - O tom de pele (MST) da pessoa na imagem usando a escala Monk Skin Tone (MST) de 10 pontos.
        - O subtom de pele (quente, frio ou neutro).
        - Se a pessoa apresenta características masculinas.
        - Se há barba.
        Retorne a resposta em português no seguinte formato:
        "Tom de pele (MST): [número] - [descrição]. Subtom de pele: [subtom]. Masculino: [Sim/Não]. Barba: [Sim/Não]."
        """
        # Modelo LLM utilizado
        model = genai.GenerativeModel('gemini-2.0-flash')
        response = model.generate_content([prompt, {"mime_type": "image/jpeg", "data": imagem_data}])

        resultado = response.text.strip()
        app.logger.debug(f"Resposta do Gemini: {resultado}")

        # Extrair MST e subtom da resposta
        mst_match = re.search(r'Tom de pele \(MST\): (\d+)\s*-\s*([^\.]+)', resultado, re.IGNORECASE)
        subtom_match = re.search(r'Subtom de pele: (\w+)', resultado, re.IGNORECASE)

        masculino_match = re.search(r'Masculino: (Sim|Não)', resultado)
        barba_match = re.search(r'Barba: (Sim|Não)', resultado)

        if not mst_match or not subtom_match:
            return jsonify({'erro': 'Informações de tom de pele não encontradas', 'resultado': resultado}), 400

        mst = mst_match.group(1)
        subtom = subtom_match.group(1)
        descricao_tom = mst_match.group(2)
        masculino = masculino_match.group(1) if masculino_match else "Não"
        barba = barba_match.group(1) if barba_match else "Não"

        app.logger.debug(f"MST detectado: {mst}, Descrição: {descricao_tom}, Subtom: {subtom}")

        # ** Integração com o endpoint externo para obter produtos recomendados **
        try:

            payload =  {
                "mst": int(mst),
                "subtom": subtom.lower(),
                "masculino": masculino.lower() == "sim",
                "barba": barba.lower() == "sim"
            }

            print(f"Enviando requisição para {URL_PRODUTOS} com payload corrigido:")
            print(json.dumps(payload, indent=2, ensure_ascii=False))

            response = requests.get(URL_PRODUTOS, params=payload)

            print(f"Status da resposta: {response.status_code}")
            print(f"Resposta bruta do servidor: {response.text}")

            if response.status_code == 200:
                produtos_recomendados = response.json()

                # Formatar os produtos para exibição no frontend
                produtos_formatados = []
                for produto in produtos_recomendados:
                    produtos_formatados.append({
                        "id": produto["id_produto"],
                        "nome": produto["nome"],
                        "descricao": produto["descricao"],
                        "preco": produto["preco"],
                        "preco_desconto": produto["preco_desconto"],
                        "estoque": produto["estoque"],
                        "categoria": produto["categoria"],
                        "subcategoria": produto["subcategoria"],
                        "imagens": [foto["url"] for foto in produto.get("fotos", [])]  # Pegando todas as URLs das imagens
                    })

                print("Produtos formatados enviados para o frontend:")
                print(json.dumps(produtos_formatados, indent=2, ensure_ascii=False))

            else:
                print(f"Erro ao buscar produtos: {response.status_code} - {response.text}")
                produtos_formatados = {"erro": "Não foi possível obter recomendações de produtos"}

        except requests.RequestException as e:
            produtos_formatados = {"erro": f"Erro ao conectar com o serviço de produtos: {str(e)}"}

        resposta_formatada = (
            f"Baseado na imagem fornecida, posso fornecer a seguinte análise:\n\n"
            f"Tom de pele (MST): {mst} - {descricao_tom}\n"
            f"Subtom de pele: {subtom}.\n\n"
        )

        app.logger.debug(f"Resposta formatada enviada: {resposta_formatada}")

        return jsonify({
            'resultado': resposta_formatada,
            'tom_pele_mst': mst,
            'subtom': subtom,
            'produtos': produtos_formatados
        })

    except Exception as e:
        app.logger.error(f"Erro interno no servidor: {str(e)}")
        return jsonify({'erro': 'Erro interno no servidor', 'detalhes': str(e)}), 500

@app.route('/imagens/<path:filename>')
def servir_imagem(filename):
    return send_from_directory('imagens', filename)

@app.route('/testar-batom', methods=['POST'])
def testar_batom():
    try:
        if 'imagem' not in request.files or 'produto_id' not in request.form:
            return jsonify({'erro': 'Imagem ou ID do produto não enviado'}), 400

        imagem = request.files['imagem']
        produto_id = request.form['produto_id']
        imagem_data = imagem.read()

        try:
            produto_url = f"{URL_PRODUTOS}/{produto_id}"
            response = requests.get(produto_url)
            if response.status_code != 200:
                return jsonify({'erro': 'Produto não encontrado'}), 404

            produto = response.json()
            rgb_hex = produto.get('rgb')
            if not rgb_hex:
                return jsonify({'erro': 'Produto não possui cor RGB definida'}), 400

            rgb_hex = rgb_hex.lstrip('#')
            r, g, b = tuple(int(rgb_hex[i:i+2], 16) for i in (0, 2, 4))
            desired_color = (b, g, r)

        except Exception as e:
            return jsonify({'erro': 'Erro ao buscar produto externo', 'detalhes': str(e)}), 500

        np_img = np.frombuffer(imagem_data, np.uint8)
        image = cv2.imdecode(np_img, cv2.IMREAD_COLOR)
        image_copy = image.copy()

        mp_face_detection = mp.solutions.face_detection
        face_detection = mp_face_detection.FaceDetection()
        image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        results = face_detection.process(image_rgb)

        if not results.detections:
            return jsonify({'erro': 'Nenhum rosto detectado na imagem'}), 400

        mp_face_mesh = mp.solutions.face_mesh
        face_mesh = mp_face_mesh.FaceMesh(static_image_mode=True, refine_landmarks=True, min_detection_confidence=0.5)

        upper_new = [0,267,269,270,409,291,375,321,405,314,17,84,181,91,146,61,185,40,39,37]
        lower_new = [13,312,311,310,415,308,324,318,402,317,14,87,178,88,95,78,191,80,81,82]

        results = face_mesh.process(image_rgb)
        if not results.multi_face_landmarks:
            return jsonify({'erro': 'Nenhum ponto facial detectado'}), 400

        mask_upper = np.zeros(image.shape[:2], dtype=np.uint8)
        mask_lower = np.zeros(image.shape[:2], dtype=np.uint8)

        for face_landmarks in results.multi_face_landmarks:
            points_upper = [(int(landmark.x * image.shape[1]), int(landmark.y * image.shape[0])) for i in upper_new for landmark in [face_landmarks.landmark[i]]]
            points_lower = [(int(landmark.x * image.shape[1]), int(landmark.y * image.shape[0])) for i in lower_new for landmark in [face_landmarks.landmark[i]]]

            cv2.fillConvexPoly(mask_upper, np.int32(points_upper), 255)
            cv2.fillPoly(mask_lower, np.int32([points_lower]), 255)

        mask_diff = cv2.subtract(mask_upper, mask_lower)
        kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5 ,5))
        mask_diff = cv2.morphologyEx(mask_diff, cv2.MORPH_OPEN, kernel)
        mask_diff = cv2.morphologyEx(mask_diff, cv2.MORPH_CLOSE, kernel)

        sfact, vfact = 1.2, 0.7

        hsv_img = cv2.cvtColor(image_copy, cv2.COLOR_BGR2HSV)
        h, s, v = cv2.split(hsv_img)
        mask = cv2.morphologyEx(mask_diff, cv2.MORPH_DILATE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15,15)))

        ave_color = cv2.mean(image_copy, mask=mask)[:3]
        ave_color_img = np.full((1,1,3), ave_color, dtype=np.float32)
        desired_color_img = np.full((1,1,3), desired_color, dtype=np.float32)

        desired_hsv = cv2.cvtColor(desired_color_img, cv2.COLOR_BGR2HSV)
        ave_hsv = cv2.cvtColor(ave_color_img, cv2.COLOR_BGR2HSV)

        diff_hsv = desired_hsv - ave_hsv
        diff_h, diff_s, diff_v = cv2.split(diff_hsv)

        hnew = np.mod(h + diff_h/2, 180).astype(np.uint8)
        snew = (sfact*(s + diff_s)).clip(0,255).astype(np.uint8)
        vnew = (vfact*(v + diff_v)).clip(0,255).astype(np.uint8)

        hsv_new = cv2.merge([hnew,snew,vnew])
        new_img = cv2.cvtColor(hsv_new, cv2.COLOR_HSV2BGR)

        mask = cv2.GaussianBlur(mask, (0,0), sigmaX=5, sigmaY=5)
        mask = skimage.exposure.rescale_intensity(mask, in_range=(128,255), out_range=(0,1)).astype(np.float32)
        mask = cv2.merge([mask,mask,mask])

        result = (image_copy * (1 - mask) + new_img * mask).clip(0,255).astype(np.uint8)

        _, img_encoded = cv2.imencode('.jpg', result)
        img_bytes = img_encoded.tobytes()

        return send_file(io.BytesIO(img_bytes), mimetype='image/jpeg')

    except Exception as e:
        app.logger.error(f"Erro interno no servidor: {str(e)}")
        return jsonify({'erro': 'Erro interno no servidor', 'detalhes': str(e)}), 500

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=4000, debug=True)


/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

interface Produto {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  preco_desconto: number;
  estoque: number;
  subcategoria: string;
  categoria: string;
  imagens: string[];
}

interface RespostaAnalise {
  resultado: string;
  tom_pele_mst?: string;
  descricao_tom?: string;
  subtom?: string;
  produtos?: Produto[];
}

import axios from "axios";
import {
  Camera,
  CarTaxiFrontIcon,
  Image as ImageLucid,
  ScreenShareIcon,
  Upload,
} from "lucide-react";
import React, { useRef, useState } from "react";
// import { Send, SendHorizonalIcon, LucideSendHorizonal, CarTaxiFront } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

// Estados do Componente
const AnalisarImagem: React.FC = () => {
  const [imagem, setImagem] = useState<File | null>(null);
  const [imagemPreview, setImagemPreview] = useState<string | null>(null);
  const [resultado, setResultado] = useState<string>("");
  const [produtos, setProdutos] = useState<RespostaAnalise["produtos"] | null>(
    null,
  );
  const [carregando, setCarregando] = useState<boolean>(false);
  const [botaoDesativado, setBotaoDesativado] = useState<boolean>(false); // Estado do botão
  const [imagemEnviada, setImagemEnviada] = useState<boolean>(false); // Estado que controla se a imagem foi enviada
  const [cameraAtiva, setCameraAtiva] = useState<boolean>(false);
  const [loadedImages, setLoadedImages] = useState<{ [id: string]: boolean }>({});
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  // Função para Capturar a Imagem
  const handleImagemChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setImagemPreview(null); // Remove o preview inicial
      const arquivo = event.target.files[0];
      setImagem(arquivo);
      setImagemEnviada(false); // Reseta o estado quando uma nova imagem for escolhida
      setBotaoDesativado(false); // Reativa o botão ao escolher nova imagem

      const reader = new FileReader();
      reader.onload = (e) => {
        setImagemPreview(e.target?.result as string);
      };
      reader.readAsDataURL(arquivo);

      setResultado("");
      setProdutos(null);
    }
  };

  // Função para iniciar a câmera
  const ativarCamera = async () => {
    setImagemPreview(null); // Remove o preview inicial
    setCameraAtiva(true);
    setImagemPreview(null);
    setImagem(null);
    setResultado("");
    setProdutos(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error("Erro ao acessar a câmera:", error);
      alert("Erro ao acessar a câmera.");
    }
  };

  // Função para capturar foto da câmera
  const capturarFoto = async () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");

      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, canvas.width, canvas.height);

        const dataUrl = canvas.toDataURL("image/png");
        setImagemPreview(dataUrl);

        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], "foto.png", { type: "image/png" });
            setImagem(file); // Armazena a imagem no estado

            // Envia automaticamente a imagem capturada
            handleEnviarImagem(file);
          }
        }, "image/png");

        setCameraAtiva(false);

        if (video.srcObject instanceof MediaStream) {
          video.srcObject.getTracks().forEach((track) => track.stop());
        }
      }
    }
  };

  // Função para Enviar a Imagem
  const handleEnviarImagem = async (file?: File) => {
    const imagemParaEnviar = file || imagem; // Usa a imagem do argumento ou do estado

    if (!imagemParaEnviar) {
      alert("Selecione uma imagem ou tire uma foto primeiro!");
      return;
    }

    setCarregando(true);
    setImagemEnviada(true);
    setBotaoDesativado(true);

    const formData = new FormData();
    formData.append("imagem", imagemParaEnviar);

    try {
      const response = await axios.post<RespostaAnalise>(
        "http://localhost:4000/analisar-imagem",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        },
      );

      const { tom_pele_mst, descricao_tom, subtom, produtos } = response.data;
      setResultado(
        response.data.resultado.replace(/\\n/g, "<br>").replace(/\n/g, "<br>"),
      );
      //setResultado(`Tom de pele (MST): ${tom_pele_mst} <br> Subtom: ${subtom}`);
      //setResultado(`Tom de pele (MST): ${tom_pele_mst} - ${descricao_tom} <br> Subtom: ${subtom}`);
      setProdutos(response.data.produtos || null);
    } catch (error) {
      console.error("Erro ao enviar a imagem:", error);
      if (axios.isAxiosError(error) && error.response) {
        console.error("Resposta do servidor:", error.response.data);
      }
      setResultado("Erro ao processar a imagem.");
    } finally {
      setCarregando(false);
    }
  };

  // Renderização do Componente
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="mb-30 w-full max-w-xl rounded-3xl border border-pink-400 bg-white p-6 shadow-2xl">
        <CardContent className="flex flex-col items-center gap-6">
          <h2 className="mb-4 text-2xl font-bold">
            Analise seu Tom e Subtom de Pele via IA
          </h2>

          {/* Deixa um preview de imagem na pagina inicial */}
          {!cameraAtiva && !imagemPreview && (
            // Caso contrário, exiba o ícone padrão
            <div className="flex h-48 w-48 items-center justify-center rounded-lg border-2 border-dashed border-pink-400 bg-pink-200">
              <ImageLucid size={48} className="text-pink-600" />
            </div>
          )}

          <div className="flex space-x-4">
            <label className="font-bol mb-4 ml-4 flex cursor-pointer items-center gap-2 rounded-lg bg-rose-400 px-4 py-2 font-semibold text-white shadow-md hover:bg-rose-500">
              <input
                type="file"
                accept="image/jpeg, image/png"
                onChange={handleImagemChange}
                //className="mb-4"
                className="hidden"
              />
              <Upload size={16} />
              Escolher Imagem
            </label>

            <Button
              onClick={ativarCamera}
              className="font-bol mb-4 ml-4 flex cursor-pointer items-center gap-2 rounded-lg bg-rose-400 px-4 py-2 text-white shadow-lg hover:bg-rose-500"
            >
              <Camera size={16} />
              Tirar Foto
            </Button>
          </div>

          {cameraAtiva && (
            <div className="flex flex-col items-center">
              <video
                ref={videoRef}
                autoPlay
                className="m-4 h-48 w-64 rounded border border-gray-300"
              ></video>
              <Button
                onClick={capturarFoto}
                className="font-bol m-4 mb-4 ml-4 flex cursor-pointer items-center gap-2 rounded-lg bg-rose-400 px-4 py-2 text-white shadow-lg hover:bg-rose-500"
              >
                <ScreenShareIcon size={16} />
                Capturar Foto
              </Button>
            </div>
          )}

          {imagemPreview && !cameraAtiva && (
            <div className="m-4 flex flex-col items-center">
              <h2 className="mb-2 text-xl font-semibold">
                Imagem Selecionada:
              </h2>
              <Image
                width={1920}
                height={1080}
                src={imagemPreview}
                alt="Imagem enviada"
                className="max-w-xl rounded border border-gray-300 object-cover"
              />
            </div>
          )}

          <canvas ref={canvasRef} className="hidden"></canvas>

          {/* Renderização condicional do botão "Enviar Imagem" */}
          {imagemPreview && (
            <Button
              onClick={() => handleEnviarImagem()}
              disabled={carregando || imagemEnviada || !imagem}
              className="font-bol flex items-center gap-2 rounded-lg bg-rose-400 px-4 py-2 text-white shadow-lg transition-all hover:bg-rose-500 disabled:bg-rose-400"
            >
              <CarTaxiFrontIcon size={16} />
              {carregando ? "Processando..." : "Enviar Imagem"}
            </Button>
          )}

          {/* Exibição do Resultado e Produtos */}
          {resultado && (
            <div className="mt-4 ml-4">
              <h2 className="mb-2 text-xl font-semibold">Resultado:</h2>
              <p dangerouslySetInnerHTML={{ __html: resultado }} />

              {produtos && produtos.length > 0 ? (
                <div className="mt-4">
                  <h2 className="mb-2 text-lg font-semibold">
                    Produtos Recomendados:
                  </h2>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {produtos.map((produto) => (
                      <div
                        key={produto.id}
                        className="rounded border border-rose-300 p-4 shadow"
                      >
                        <h3 className="text-lg font-bold text-rose-600">
                          {produto.nome}
                        </h3>
                        <p className="mb-2 text-sm text-gray-700">
                          {produto.descricao}
                        </p>
                        <p className="text-sm text-gray-800">
                          Preço: R$ {produto.preco_desconto ?? produto.preco}
                        </p>
                        <p className="text-xs text-gray-500">
                          Estoque: {produto.estoque} | Categoria:{" "}
                          {produto.categoria} / {produto.subcategoria}
                        </p>
                        {produto.imagens && produto.imagens.length > 0 && (
                          <>
                            {!loadedImages[produto.id] && (
                              <div className="mt-2 h-48 w-full rounded bg-gray-200 animate-pulse" />
                            )}
                            <Image
                              width={640}
                              height={640}
                              src={produto.imagens[0]}
                              alt={produto.nome}
                              className={`mt-2 h-48 w-full rounded object-contain transition-opacity duration-300 ${loadedImages[produto.id] ? "opacity-100" : "opacity-0"
                                }`}
                              onLoad={() =>
                                setLoadedImages((prev) => ({
                                  ...prev,
                                  [produto.id]: true,
                                }))
                              }
                              loading="lazy"
                            />
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-gray-500">
                  Nenhum produto foi encontrado para o seu tom de pele e subtom.
                  Tente ajustar seus filtros ou confira outras categorias!
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalisarImagem;

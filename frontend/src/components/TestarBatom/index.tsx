"use client";
import React, { useState, useRef } from "react";
import axios from "axios";
import {
    Camera,
    CarTaxiFrontIcon,
    ScreenShareIcon,
    Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";


interface BatomProps {
    produtoId: string;
}

export default function TestarBatom({ produtoId }: BatomProps) {
    const [modalOpen, setModalOpen] = useState(false);
    const [imagem, setImagem] = useState<File | null>(null);
    const [imagemPreview, setImagemPreview] = useState<string | null>(null);
    const [imagemAntesPreview, setImagemAntesPreview] = useState<string | null>(null);
    const [resultado, setResultado] = useState<string>("");
    const [carregando, setCarregando] = useState<boolean>(false);
    const [imagemEnviada, setImagemEnviada] = useState<boolean>(false);
    const [cameraAtiva, setCameraAtiva] = useState<boolean>(false);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    const handleImagemChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            const arquivo = event.target.files[0];
            setImagem(arquivo);
            setImagemEnviada(false);

            const reader = new FileReader();
            reader.onload = (e) => {
                setImagemAntesPreview(e.target?.result as string);
            };
            reader.readAsDataURL(arquivo);

            setResultado("");
        }
    };

    const ativarCamera = async () => {
        setImagemPreview(null);
        setCameraAtiva(true);
        setImagemPreview(null);
        setImagem(null);
        setResultado("");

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
                setImagemAntesPreview(dataUrl);

                canvas.toBlob((blob) => {
                    if (blob) {
                        const file = new File([blob], "foto.png", { type: "image/png" });
                        setImagem(file);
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

    const handleEnviarImagem = async (file?: File) => {
        const imagemParaEnviar = file || imagem;
        if (!imagemParaEnviar) {
            alert("Selecione uma imagem ou tire uma foto primeiro!");
            return;
        }

        setCarregando(true);
        setImagemEnviada(true);

        const formData = new FormData();
        formData.append("imagem", imagemParaEnviar);
        formData.append("produto_id", produtoId);

        try {
            const response = await axios.post(
                "http://localhost:4000/testar-batom",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                    responseType: "blob",
                }
            );

            const blob = new Blob([response.data], { type: "image/jpeg" });
            const imageUrl = URL.createObjectURL(blob);
            setImagemPreview(imageUrl);

            setResultado("Batom aplicado com sucesso!");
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

    return (
        <>
            <div className="mt-8 rounded-lg bg-white p-6 shadow-md text-center">
                <button
                    onClick={() => setModalOpen(true)}
                    className="rounded-lg border border-rose-400 px-5 py-2 font-semibold text-rose-400 shadow-md transition-all hover:bg-rose-100"
                >
                    Testar com IA
                </button>
            </div>

            {modalOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) {
                            setModalOpen(false);
                        }
                    }}
                >
                    <div className="relative w-full max-w-3xl rounded-lg bg-white p-6 shadow-xl mx-4 sm:mx-6 md:mx-8 lg:mx-auto max-h-screen overflow-y-auto">
                        <button
                            onClick={() => setModalOpen(false)}
                            className="absolute top-3 right-4 text-gray-500 hover:text-gray-800 text-xl"
                        >
                            ×
                        </button>

                        <h2 className="mb-4 text-2xl font-bold text-center text-rose-500">
                            Analise sua imagem e experimente este batom com IA!
                        </h2>

                        <div className="flex flex-wrap justify-center gap-4">
                            <label className="flex cursor-pointer items-center gap-2 rounded-lg bg-rose-400 px-4 py-2 font-semibold text-white shadow-md hover:bg-rose-500">
                                <input
                                    type="file"
                                    accept="image/jpeg, image/png"
                                    onChange={handleImagemChange}
                                    className="hidden"
                                />
                                <Upload size={16} />
                                Escolher Imagem
                            </label>

                            <Button
                                onClick={ativarCamera}
                                className="flex items-center gap-2 rounded-lg bg-rose-400 px-4 py-2 text-white shadow-md hover:bg-rose-500"
                            >
                                <Camera size={16} />
                                Tirar Foto
                            </Button>
                        </div>

                        {cameraAtiva && (
                            <div className="mt-6 flex flex-col items-center">
                                <video
                                    ref={videoRef}
                                    autoPlay
                                    className="mb-4 h-48 w-64 rounded border border-gray-300"
                                ></video>
                                <Button
                                    onClick={capturarFoto}
                                    className="flex items-center gap-2 rounded-lg bg-rose-400 px-4 py-2 text-white shadow-md hover:bg-rose-500"
                                >
                                    <ScreenShareIcon size={16} />
                                    Capturar Foto
                                </Button>
                            </div>
                        )}

                        {(imagemAntesPreview || imagemPreview) && (
                            <div className="mt-6 flex flex-row justify-center gap-8">
                                {imagemAntesPreview && (
                                    <div className="flex flex-col items-center">
                                        <h2 className="text-xl font-semibold mb-2">Pré-visualização da Imagem:</h2>
                                        <Image
                                            width={1920}
                                            height={1080}
                                            src={imagemAntesPreview}
                                            alt="Antes"
                                            className="max-w-full rounded border border-gray-300 object-cover"
                                        />
                                    </div>
                                )}

                                {imagemPreview && (
                                    <div className="flex flex-col items-center">
                                        <h2 className="text-xl font-semibold mb-2">Resultado com batom aplicado:</h2>
                                        <Image
                                            width={1920}
                                            height={1080}
                                            src={imagemPreview}
                                            alt="Depois"
                                            className="max-w-full rounded border border-gray-300 object-cover"
                                        />
                                    </div>
                                )}
                            </div>
                        )}

                        <canvas ref={canvasRef} className="hidden"></canvas>

                        {imagemAntesPreview && (
                            <div className="mt-6 text-center">
                                <Button
                                    onClick={() => handleEnviarImagem()}
                                    disabled={carregando || imagemEnviada || !imagem}
                                    className="flex items-center gap-2 rounded-lg bg-rose-400 px-4 py-2 text-white shadow-md transition-all hover:bg-rose-500 disabled:bg-rose-400 mx-auto"
                                >
                                    <CarTaxiFrontIcon size={16} />
                                    {carregando ? "Processando..." : "Enviar Imagem"}
                                </Button>
                            </div>
                        )}

                        {resultado && (
                            <div
                                className="mt-6 p-4 bg-gray-100 rounded-lg"
                                dangerouslySetInnerHTML={{ __html: resultado }}
                            ></div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}

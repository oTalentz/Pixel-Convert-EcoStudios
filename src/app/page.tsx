"use client";
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Upload, Download, Image as ImageIcon, Trash2, RotateCw, ZoomIn } from 'lucide-react';
import Cropper from 'react-easy-crop';
import getCroppedImg from '../utils/cropImage';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp'];

export default function Home() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [croppedImageSrc, setCroppedImageSrc] = useState<string | null>(null);
  const [processedSrc, setProcessedSrc] = useState<string | null>(null);
  const [resolution, setResolution] = useState<number>(32);
  const [fileName, setFileName] = useState<string>('texture');
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Cropper states
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const validateAndLoadFile = (file: File) => {
    setError(null);

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Formato inválido. Use PNG, JPG ou WEBP.');
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError('A imagem deve ter no máximo 10MB.');
      return;
    }

    setIsLoading(true);
    setFileName(file.name.replace(/\.[^/.]+$/, ""));
    const reader = new FileReader();
    reader.onload = (event) => {
      setImageSrc(event.target?.result as string);
      setCroppedImageSrc(null); // Reset crop if new image
      setIsLoading(false);
    };
    reader.onerror = () => {
      setError('Erro ao ler a imagem.');
      setIsLoading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      validateAndLoadFile(file);
    }
  };

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      validateAndLoadFile(file);
    }
  }, []);

  const onCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleApplyCrop = async () => {
    if (!imageSrc || !croppedAreaPixels) return;
    try {
      setIsLoading(true);
      const croppedImg = await getCroppedImg(imageSrc, croppedAreaPixels, rotation);
      setCroppedImageSrc(croppedImg);
    } catch (e) {
      console.error(e);
      setError('Erro ao cortar a imagem.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setImageSrc(null);
    setCroppedImageSrc(null);
    setProcessedSrc(null);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setRotation(0);
    setError(null);
  };

  const handleGeneratePixelArt = () => {
    const sourceToProcess = croppedImageSrc || imageSrc;
    if (!sourceToProcess || !canvasRef.current) return;

    setIsLoading(true);

    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current!;
      canvas.width = resolution;
      canvas.height = resolution;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setIsLoading(false);
        return;
      }

      // Crucial: Desabilita suavização para manter o aspecto pixelado
      ctx.imageSmoothingEnabled = false;
      
      // Desenha a imagem redimensionada
      ctx.drawImage(img, 0, 0, resolution, resolution);
      
      setProcessedSrc(canvas.toDataURL('image/png'));
      setIsLoading(false);
    };
    img.onerror = () => {
      setError("Erro ao gerar a imagem pixelada.");
      setIsLoading(false);
    };
    img.src = sourceToProcess;
  };

  return (
    <main className="min-h-screen flex flex-col items-center p-4 sm:p-8 font-sans">
      <div className="max-w-4xl w-full space-y-8">
        <header className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-emerald-400 flex items-center justify-center gap-3">
            <ImageIcon className="w-10 h-10" />
            Pixel-Bench
          </h1>
          <p className="text-gray-400">Redimensione imagens mantendo a nitidez perfeita dos pixels.</p>
        </header>

        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-xl">
          <div className="space-y-6">
            
            {error && (
              <div className="bg-red-500/20 border border-red-500 text-red-300 p-4 rounded-lg text-sm text-center">
                {error}
              </div>
            )}

            {/* Upload Section */}
            {!imageSrc && (
              <div 
                className="flex flex-col items-center justify-center w-full"
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
              >
                <label 
                  tabIndex={0}
                  className={`flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500
                    ${isDragging ? 'border-emerald-500 bg-gray-800' : 'bg-gray-900 border-gray-600 hover:border-emerald-500 hover:bg-gray-800'}
                  `}
                >
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className={`w-10 h-10 mb-3 ${isDragging ? 'text-emerald-400' : 'text-emerald-500'}`} />
                    <p className="mb-2 text-sm text-gray-300 text-center px-4">
                      <span className="font-semibold text-emerald-400">Clique para fazer upload</span> ou arraste a imagem
                    </p>
                    <p className="text-xs text-gray-500">PNG, JPG, WEBP (Max 10MB)</p>
                  </div>
                  <input type="file" className="hidden" accept="image/png, image/jpeg, image/webp" onChange={handleFileChange} />
                </label>
              </div>
            )}

            {isLoading && (
              <div className="flex justify-center p-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500"></div>
              </div>
            )}

            {/* Cropper Section */}
            {imageSrc && !croppedImageSrc && !isLoading && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="relative w-full h-64 sm:h-96 bg-gray-900 rounded-lg overflow-hidden border border-gray-700">
                  <Cropper
                    image={imageSrc}
                    crop={crop}
                    zoom={zoom}
                    rotation={rotation}
                    aspect={1} // Força recorte quadrado para os pixels
                    onCropChange={setCrop}
                    onCropComplete={onCropComplete}
                    onZoomChange={setZoom}
                    onRotationChange={setRotation}
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-900 p-4 rounded-lg border border-gray-700">
                  <div className="flex flex-1 gap-4 items-center w-full">
                    <ZoomIn className="w-5 h-5 text-gray-400" />
                    <input
                      type="range"
                      value={zoom}
                      min={1}
                      max={3}
                      step={0.1}
                      aria-label="Zoom"
                      onChange={(e) => setZoom(Number(e.target.value))}
                      className="w-full accent-emerald-500"
                    />
                  </div>
                  <div className="flex flex-1 gap-4 items-center w-full">
                    <RotateCw className="w-5 h-5 text-gray-400" />
                    <input
                      type="range"
                      value={rotation}
                      min={0}
                      max={360}
                      step={1}
                      aria-label="Rotação"
                      onChange={(e) => setRotation(Number(e.target.value))}
                      className="w-full accent-emerald-500"
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <button 
                    onClick={handleReset}
                    className="flex-1 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <Trash2 className="w-5 h-5" /> Cancelar
                  </button>
                  <button 
                    onClick={handleApplyCrop}
                    className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold transition-colors shadow-lg"
                  >
                    Confirmar Recorte
                  </button>
                </div>
              </div>
            )}

            {/* Controls & Result */}
            {croppedImageSrc && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold text-emerald-400">Opções de Resolução</h2>
                  <button 
                    onClick={handleReset}
                    className="text-sm text-gray-400 hover:text-red-400 flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" /> Nova Imagem
                  </button>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap gap-2 sm:gap-4">
                  {[16, 32, 64, 128].map((res) => (
                    <button
                      key={res}
                      onClick={() => setResolution(res)}
                      className={`flex-1 py-3 rounded-md font-bold transition-all min-w-[70px] ${resolution === res ? 'bg-emerald-500 text-gray-900 shadow-lg scale-105' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                    >
                      {res}x{res}
                    </button>
                  ))}
                </div>

                <div className="flex justify-center mt-6">
                  <button 
                    onClick={handleGeneratePixelArt}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-8 rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all hover:scale-105"
                  >
                    ✨ Gerar Textura Pixelada
                  </button>
                </div>

                {/* Hidden canvas for processing */}
                <canvas ref={canvasRef} className="hidden" />

                {processedSrc && (
                  <div className="pt-8 mt-4 border-t border-gray-700 flex flex-col items-center gap-8">
                    <div className="flex gap-8 sm:gap-16 items-center justify-center w-full flex-wrap">
                      <div className="flex flex-col items-center gap-3">
                        <span className="text-sm font-medium text-gray-400">Recorte Base</span>
                        <div className="p-2 bg-gray-900 rounded-xl border border-gray-700 shadow-inner">
                          <img src={croppedImageSrc} alt="Base" className="w-32 h-32 sm:w-48 sm:h-48 object-contain" />
                        </div>
                      </div>
                      <div className="flex flex-col items-center gap-3">
                        <span className="text-sm font-bold text-emerald-400">Pixelado ({resolution}x{resolution})</span>
                        <div className="p-2 bg-gray-900 rounded-xl border-2 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                          <img 
                            src={processedSrc} 
                            alt="Processada" 
                            className="w-32 h-32 sm:w-48 sm:h-48 object-contain" 
                            style={{ imageRendering: 'pixelated' }} 
                          />
                        </div>
                      </div>
                    </div>
                    
                    <a 
                      href={processedSrc} 
                      download={`${fileName}_${resolution}x${resolution}.png`}
                      className="flex items-center justify-center w-full sm:w-auto gap-2 bg-emerald-500 hover:bg-emerald-400 text-gray-900 px-8 py-4 rounded-xl font-bold transition-all hover:scale-105 shadow-lg"
                    >
                      <Download className="w-6 h-6" />
                      Baixar Textura
                    </a>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </main>
  );
}

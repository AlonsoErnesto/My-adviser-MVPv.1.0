"use client";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ImagePlus,
  X,
} from "lucide-react";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ButtonStep } from "../components/buttonStep";

interface StepPhotosProps {
  data: {
    photos: string[];
    three_sentences: string[];
    description: string;
    list_likes: string[];
  };
  setForm: (newData: any) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepPhotos({
  data,
  setForm,
  onNext,
  onBack,
}: StepPhotosProps) {
  const MAX = 5;
  const MIN = 3;

  const [uploading, setUploading] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const fileName = file.name;

    // Simular upload
    setUploading(prev => [...prev, fileName]);
    setErrorMsg("");

    // Crear URL local para previsualización
    const objectUrl = URL.createObjectURL(file);

    // Simular delay de upload
    setTimeout(() => {
      setForm({
        ...data,
        photos: [...data.photos, objectUrl].slice(0, MAX),
      });

      setUploading(prev => prev.filter(name => name !== fileName));

      // Limpiar input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }, 1500);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  // const handleManualTest = () => {
  //   const testImage = "https://picsum.photos/200/300";
  //   setForm({
  //     ...data,
  //     photos: [...data.photos, testImage].slice(0, MAX),
  //   });
  // };

  const tileVariants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  };

  return (
    <div className="flex w-full lg:w-8/12 flex-col space-y-4">
      {/* HEADER */}
      <div>
        <h2 className="text-2xl lg:text-4xl font-semibold dark:text-white">
          4. Sube tus fotos
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Sube entre {MIN} y {MAX} fotos.
          {/* <button
            onClick={handleManualTest}
            className="ml-2 px-2 py-1 bg-blue-500 text-white rounded text-xs"
          >
            Test Manual
          </button> */}
        </p>
      </div>

      {/* Input file oculto */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept="image/*"
        multiple={false}
        className="hidden"
      />

      {/* CONTENEDOR */}
      <div className="rounded-2xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-5">
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
          {/* Fotos existentes */}
          <AnimatePresence>
            {data.photos.map((url, i) => (
              <motion.div
                key={url}
                variants={tileVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="relative aspect-square rounded-xl bg-gray-100 dark:bg-neutral-800 overflow-hidden shadow"
              >
                <img
                  src={url}
                  alt={`Foto ${i + 1}`}
                  className="object-cover w-full h-full"
                />
                <button
                  onClick={() => {
                    setForm({
                      ...data,
                      photos: data.photos.filter((_, idx) => idx !== i),
                    });
                  }}
                  className="absolute top-2 right-2 rounded-full p-1 bg-black/60 text-white hover:bg-black/80"
                >
                  <X size={14} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Uploading placeholders */}
          <AnimatePresence>
            {uploading.map((fileName, i) => (
              <motion.div
                key={`upload-${i}`}
                variants={tileVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="aspect-square rounded-xl flex flex-col items-center justify-center bg-gray-100 dark:bg-neutral-800 text-gray-500"
              >
                <div className="h-5 w-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                <p className="text-xs mt-2 truncate px-1 max-w-full">
                  Subiendo...
                </p>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Botón de upload personalizado */}
          {data.photos.length + uploading.length < MAX && (
            <button
              onClick={handleUploadClick}
              className="aspect-square flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 dark:border-neutral-700 hover:bg-gray-50 dark:hover:bg-neutral-800 transition cursor-pointer overflow-hidden"
            >
              <div className="flex flex-col items-center text-gray-500 dark:text-gray-300">
                <ImagePlus size={26} />
                <span className="text-xs mt-1">Subir</span>
              </div>
            </button>
          )}
        </div>

        {/* Info */}
        <div className="mt-4 space-y-2">
          <p className="text-center text-sm text-gray-600 dark:text-gray-300">
            {data.photos.length} / {MAX} fotos
            {data.photos.length < MIN && (
              <span className="ml-1 text-orange-600 dark:text-orange-400">
                (mínimo {MIN})
              </span>
            )}
          </p>
        </div>

        {errorMsg && (
          <p className="text-center text-sm text-red-500 mt-2">
            {errorMsg}
          </p>
        )}
      </div>

      <div className="flex justify-between pt-4">
        <ButtonStep onNext={onBack} icon={ArrowLeftIcon} />
        <ButtonStep
          onNext={data.photos.length >= MIN ? onNext : undefined}
          icon={ArrowRightIcon}
          disabled={data.photos.length < MIN}
        />
      </div>
    </div>
  );
}
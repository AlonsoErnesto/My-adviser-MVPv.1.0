'use client';

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ImagePlus,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { ButtonStep } from '../components/buttonStep';
import { UploadDropzone } from '@/lib/uploadthing';


interface StepPhotosProps {
  data: {
    photos: [];
    three_sentences: string[];
    description: string;
    list_likes: string[];
  };
  setForm: (newData: any) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepPhotos({ data, setForm, onNext, onBack }: StepPhotosProps) {
  const MAX = 5;
  const [uploadingFiles, setUploadingFiles] = useState<string[]>([]);

  const handleRemove = (index: number) => {
    const updated = data.photos.filter((_, i) => i !== index);
    setForm({ ...data, photos: updated });
  };

  const handleUploadComplete = (res: any[]) => {
    const uploaded = res.map((f) => ({
      name: f.name,
      url: f.url,
    }));

    setForm({
      ...data,
      photos: [...data.photos, ...uploaded].slice(0, MAX),
    });
    setUploadingFiles([]);
  };

  const handleUploadStart = (files: string[]) => {
    setUploadingFiles(files);
  };

  return (
    <div className="flex w-full lg:w-8/12 flex-col space-y-4">
      <div className="mb-6">
        <h2 className="text-2xl lg:text-4xl font-semibold">3. Seleccione sus fotos</h2>
        <p className="text-sm lg:text-md mt-1 text-gray-600">
          Al subir tus fotos, tendrás la oportunidad de mostrar tu personalidad
        </p>
      </div>

      {/* Contenedor principal */}
      <div className="rounded-2xl border border-gray-300 bg-white p-4 lg:p-6">
        {/* Estado cuando no hay fotos */}
        {data.photos.length === 0 && uploadingFiles.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 lg:py-12 text-center">
            <div className="mb-4 flex h-12 w-12 lg:h-16 lg:w-16 items-center justify-center rounded-full bg-gray-100">
              <ImagePlus size={24} className="text-gray-400 lg:size-8" />
            </div>
            <h3 className="text-base lg:text-lg font-medium text-gray-700">Sin fotos aún</h3>
            <p className="mt-1 max-w-xs text-xs lg:text-sm text-gray-500">
              Agrega fotos para mostrar tu personalidad. Puedes subir hasta {MAX} imágenes.
            </p>
          </div>
        )}

        {/* Grid de fotos */}
        {(data.photos.length > 0 || uploadingFiles.length > 0) && (
          <div className="mb-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3 lg:gap-4">
              {/* Fotos subidas */}
              {data.photos.map((photo, i) => (
                <div
                  key={`${photo}-${i}`}
                  className="group relative aspect-square rounded-lg bg-gray-100 overflow-hidden"
                >
                  <img
                    src={photo}
                    alt={photo}
                    className="h-full w-full rounded-lg object-cover transition-transform group-hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemove(i)}
                    className="absolute top-1 right-1 rounded-full bg-black/60 p-1 text-white hover:bg-black/80 transition-colors"
                  >
                    <X size={12} className="lg:size-3" />
                  </button>
                </div>
              ))}

              {/* Placeholders para archivos en subida */}
              {uploadingFiles.map((fileName, index) => (
                <div
                  key={`uploading-${index}`}
                  className="relative aspect-square rounded-lg bg-gray-200 overflow-hidden flex items-center justify-center"
                >
                  <div className="flex flex-col items-center text-gray-500">
                    <div className="mb-2 flex h-8 w-8 lg:h-12 lg:w-12 items-center justify-center">
                      <div className="h-4 w-4 lg:h-6 lg:w-6 animate-spin rounded-full border-2 border-gray-400 border-t-transparent" />
                    </div>
                    <span className="text-xs lg:text-sm text-center px-2 truncate w-full">
                      {fileName}
                    </span>
                    <span className="text-xs text-gray-400 mt-1">Subiendo...</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Contador de fotos */}
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">
                {data.photos.length} de {MAX} fotos subidas
                {data.photos.length < 3 && (
                  <span className="ml-2 text-orange-600">
                    (Mínimo 3 requeridas)
                  </span>
                )}
              </p>
            </div>
          </div>
        )}

        {/* Uploader siempre visible si hay espacio */}
        {data.photos.length < MAX && (
          <div className="border-t pt-4 lg:pt-6">
            <UploadDropzone
              endpoint="photosUploader"
              onClientUploadComplete={handleUploadComplete}
              onUploadError={() => {
                alert('Error al subir la imagen');
                setUploadingFiles([]);
              }}
              onUploadBegin={(file) => {
                handleUploadStart([file]);
              }}
              config={{
                mode: 'auto',
              }}
              appearance={{
                container: "border-dashed border-2 border-gray-300 cursor-pointer",
                button: "bg-blue-600 text-white py-2 px-4 rounded-lg",
                allowedContent: "text-gray-500 text-xs",
              }}
            />
          </div>
        )}

        {/* Mensaje cuando se alcanza el límite */}
        {data.photos.length >= MAX && (
          <div className="text-center py-4">
            <p className="text-green-600 font-medium text-sm lg:text-base">
              ✅ Has alcanzado el límite máximo de {MAX} fotos
            </p>
          </div>
        )}
      </div>

      {/* Navegación */}
      <div className="flex justify-between pt-4">
        <ButtonStep onBack={onBack} icon={ArrowLeftIcon} />

        <ButtonStep
          onNext={onNext}
          icon={ArrowRightIcon}
          disabled={data.photos.length < 3}
        />
      </div>
    </div>
  );
}

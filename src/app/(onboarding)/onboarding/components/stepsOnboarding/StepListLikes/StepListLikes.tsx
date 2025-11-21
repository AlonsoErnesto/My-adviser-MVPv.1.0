'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Music,
  Film,
  Code,
  Camera,
  Book,
  Gamepad2,
  Plane,
  Utensils,
  Brush,
  PawPrint,
  Dumbbell,
  Leaf,
  Globe,
  Palette,
  Tv,
  Coffee,
  Languages,
  Shirt,
  Heart,
  Bike,
  ArrowLeftIcon,
  ArrowRightIcon,
} from 'lucide-react';
import { ButtonStep } from '../components/buttonStep';

const ALL_LIKES = [
  { label: 'Música', icon: Music },
  { label: 'Cine', icon: Film },
  { label: 'Programación', icon: Code },
  { label: 'Fotografía', icon: Camera },
  { label: 'Lectura', icon: Book },
  { label: 'Videojuegos', icon: Gamepad2 },
  { label: 'Viajar', icon: Plane },
  { label: 'Cocinar', icon: Utensils },
  { label: 'Arte', icon: Brush },
  { label: 'Animales', icon: PawPrint },
  { label: 'Gimnasio', icon: Dumbbell },
  { label: 'Naturaleza', icon: Leaf },
  { label: 'Cultura', icon: Globe },
  { label: 'Diseño', icon: Palette },
  { label: 'Series', icon: Tv },
  { label: 'Café', icon: Coffee },
  { label: 'Idiomas', icon: Languages },
  { label: 'Moda', icon: Shirt },
  { label: 'Bienestar', icon: Heart },
  { label: 'Ciclismo', icon: Bike },
];

export function StepListLikes({ data, setForm, onFinish, onBack }: any) {
  const [selected, setSelected] = useState<string[]>(data.list_likes || []);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const MAX_SELECTED = 8;

  const toggleLike = (like: string) => {
    let updated: string[];

    if (selected.includes(like)) {
      updated = selected.filter((item) => item !== like);
    } else if (selected.length < MAX_SELECTED) {
      updated = [...selected, like];
    } else {
      updated = selected;
    }

    setSelected(updated);
    setForm({ ...data, list_likes: updated });
  };

  const selectedLikes = ALL_LIKES.filter((l) => selected.includes(l.label));
  const unselectedLikes = ALL_LIKES.filter((l) => !selected.includes(l.label));

  const fade = {
    initial: { opacity: 0, y: 6, filter: 'blur(6px)' },
    animate: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] as const },
    },
    exit: {
      opacity: 0,
      y: -6,
      filter: 'blur(6px)',
      transition: { duration: 0.2 },
    },
  };

  return (
    <div className="flex w-full lg:w-9/12 flex-col space-y-6">

      {/* Header */}
      <div>
        <h2 className="text-3xl lg:text-4xl font-semibold dark:text-white">
          4. Selecciona tus intereses
        </h2>
        <p className="text-sm mt-1 text-gray-600 dark:text-gray-300">
          Puedes elegir hasta {MAX_SELECTED} intereses. Los seleccionados se mostrarán arriba.
        </p>
      </div>

      {/* Seleccionados */}
      <div>
        <h3 className="mb-2 text-base font-medium text-emerald-700 dark:text-emerald-400">
          Seleccionados ({selected.length}/{MAX_SELECTED})
        </h3>

        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="flex min-h-[70px] flex-wrap gap-3 rounded-xl border border-emerald-200 dark:border-neutral-700 bg-emerald-50 dark:bg-neutral-900 px-4 py-3 shadow-sm"
          >
            {selectedLikes.length === 0 ? (
              <motion.p
                variants={fade}
                initial="initial"
                animate="animate"
                className="text-sm text-gray-400 dark:text-gray-500"
              >
                Aún no has seleccionado ninguno.
              </motion.p>
            ) : (
              selectedLikes.map(({ label, icon: Icon }) => (
                <motion.button
                  key={label}
                  layout
                  variants={fade}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  onClick={() => toggleLike(label)}
                  className="flex items-center gap-2 rounded-full border border-emerald-600 dark:border-emerald-500
                             bg-emerald-200 dark:bg-emerald-800/50 px-4 py-2 text-sm font-medium text-emerald-900
                             dark:text-emerald-200 shadow-sm hover:bg-emerald-300 dark:hover:bg-emerald-700
                             transition select-none focus:outline-none focus:ring-2 focus:ring-emerald-400"
                >
                  <Icon size={16} />
                  {label}
                </motion.button>
              ))
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <hr className="border-gray-200 dark:border-neutral-800" />

      {/* Disponibles */}
      <div>
        <h3 className="mb-2 text-base font-medium text-gray-700 dark:text-gray-300">
          Disponibles
        </h3>

        <AnimatePresence mode="popLayout">
          <motion.div layout className="flex min-h-[100px] flex-wrap gap-3">
            {unselectedLikes.map(({ label, icon: Icon }) => {
              const isMaxed = selected.length >= MAX_SELECTED;
              return (
                <motion.button
                  key={label}
                  layout
                  variants={fade}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  onClick={() => toggleLike(label)}
                  disabled={isMaxed}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm
                              transition select-none shadow-sm
                    ${isMaxed
                      ? 'cursor-not-allowed border-gray-200 dark:border-neutral-700 bg-gray-100 dark:bg-neutral-800 text-gray-400 dark:text-gray-600'
                      : 'border-gray-300 dark:border-neutral-700 bg-gray-100 dark:bg-neutral-800 hover:bg-gray-200 dark:hover:bg-neutral-700 text-gray-800 dark:text-gray-200'
                    }`}
                >
                  <Icon size={16} />
                  {label}
                </motion.button>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navegación */}
      <div className="mt-8 flex w-full items-center justify-between">
        <ButtonStep onNext={onBack} icon={ArrowLeftIcon} />

        <ButtonStep
          onNext={async () => {
            setIsSubmitting(true);
            await onFinish();
          }}
          icon={isSubmitting ? 'loading' : ArrowRightIcon}
          disabled={selected.length < MAX_SELECTED || isSubmitting}
        />
      </div>

      {/* Indicador */}
      <p
        className={`text-center text-sm ${selected.length < MAX_SELECTED
          ? 'text-gray-500 dark:text-gray-400'
          : 'font-medium text-emerald-700 dark:text-emerald-400'
          }`}
      >
        {selected.length < MAX_SELECTED
          ? `Selecciona ${MAX_SELECTED - selected.length} más`
          : 'Perfecto, ya elegiste todos tus intereses.'}
      </p>
    </div>
  );
}

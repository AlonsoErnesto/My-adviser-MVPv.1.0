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

  const fadeVariants = {
    initial: { opacity: 0, filter: 'blur(6px)', y: 8 },
    animate: { opacity: 1, filter: 'blur(0px)', y: 0 },
    exit: { opacity: 0, filter: 'blur(6px)', y: -8 },
  };

  return (
    <div className="flex w-10/12 flex-col space-y-6">
      <div>
        <h2 className="text-4xl font-semibold">4. Selecciona tus intereses</h2>
        <p className="text-md mt-1 text-gray-600">
          Puedes elegir hasta {MAX_SELECTED} intereses. Los seleccionados se
          mostrarán arriba.
        </p>
      </div>

      {/* --- SECCIÓN DE SELECCIONADOS --- */}
      <div>
        <h3 className="mb-2 text-lg font-medium text-green-700">
          Seleccionados ({selected.length}/{MAX_SELECTED})
        </h3>
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="flex min-h-[60px] flex-wrap gap-3 rounded-lg border border-green-200 bg-green-50 p-3"
          >
            {selectedLikes.length === 0 ? (
              <motion.p
                variants={fadeVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="text-sm text-gray-400"
              >
                Aún no has seleccionado ninguno.
              </motion.p>
            ) : (
              selectedLikes.map(({ label, icon: Icon }) => (
                <motion.span
                  key={label}
                  layout
                  variants={fadeVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.25 }}
                  onClick={() => toggleLike(label)}
                  className="flex cursor-pointer items-center gap-2 rounded-full border border-green-600 bg-green-200 px-4 py-2 text-sm font-medium text-green-900 transition select-none"
                >
                  <Icon size={16} />
                  {label}
                </motion.span>
              ))
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <hr className="my-4 border-t border-gray-300" />

      {/* --- SECCIÓN DE NO SELECCIONADOS --- */}
      <div>
        <h3 className="mb-2 text-lg font-medium text-gray-700">Disponibles</h3>
        <AnimatePresence mode="popLayout">
          <motion.div layout className="flex min-h-[100px] flex-wrap gap-3">
            {unselectedLikes.map(({ label, icon: Icon }) => {
              const isMaxed = selected.length >= MAX_SELECTED;
              return (
                <motion.span
                  key={label}
                  layout
                  variants={fadeVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={{ duration: 0.25 }}
                  onClick={() => toggleLike(label)}
                  className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition select-none ${isMaxed
                      ? 'cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400'
                      : 'border-gray-300 bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }`}
                >
                  <Icon size={16} />
                  {label}
                </motion.span>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex w-full items-center justify-between">
        <ButtonStep onBack={onBack} icon={ArrowLeftIcon} />

        <ButtonStep
          onNext={async () => {
            setIsSubmitting(true);
            await onFinish(); // si onFinish es sync, igual funciona
            // No lo vuelvas a poner en false; después de este paso ya no regresamos aquí
          }}
          icon={isSubmitting ? 'loading' : ArrowRightIcon}
          disabled={selected.length < MAX_SELECTED || isSubmitting}
        />
      </div>

      <p
        className={`text-center text-sm ${selected.length < MAX_SELECTED
            ? 'text-gray-500'
            : 'font-medium text-green-700'
          }`}
      >
        {selected.length < MAX_SELECTED
          ? `Selecciona ${MAX_SELECTED - selected.length} más`
          : 'Perfecto, ya elegiste todos tus intereses.'}
      </p>
    </div>
  );
}

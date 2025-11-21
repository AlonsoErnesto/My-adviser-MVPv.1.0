
"use client";

import { motion } from "framer-motion";
import { ArrowRightIcon, GraduationCap, UserCheck2 } from "lucide-react";
import { ButtonStep } from "../components/buttonStep";
import { Role } from "@/generated/prisma";

interface Props {
  data: any;
  setForm: (data: any) => void;
  onNext: () => void;
}

export function StepSelectTypeUser({ data, setForm, onNext }: Props) {
  const selected = data.TypeUser ?? null;

  const handleSelect = (type: Role) => {
    setForm({ ...data, TypeUser: type });
  };

  const cardStyles = (isActive: boolean) =>
    `
    relative flex flex-col items-center justify-center gap-3 
    px-8 py-10 rounded-xl border-2 transition-all cursor-pointer
    bg-white dark:bg-neutral-900 
    shadow-sm hover:shadow-md
    ${isActive
      ? "border-blue-500 shadow-xl scale-[1.02]"
      : "border-neutral-300 dark:border-neutral-700 hover:border-blue-300 dark:hover:border-blue-400"
    }
  `;

  const iconVariants = {
    initial: { scale: 1, opacity: 0.7 },
    active: { scale: 1.15, opacity: 1 },
  };

  const isSelected = selected !== null;

  return (
    <div className="flex items-center gap-20">
      {/* Left side content */}
      <div className="flex flex-col gap-6">
        <div className="mb-6">
          <h2 className="text-4xl font-semibold dark:text-white">
            1. Elige tu tipo de usuario
          </h2>
          <p className="text-md mt-1 text-gray-600 dark:text-gray-300">
            Selecciona el tipo de cuenta que quieres usar.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 gap-4 max-w-md">
          {/* STUDENT */}
          <motion.div
            layout
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleSelect(Role.STUDENT)}
            className={cardStyles(selected === Role.STUDENT)}
          >
            <motion.div
              variants={iconVariants}
              animate={selected === Role.STUDENT ? "active" : "initial"}
            >
              <GraduationCap
                size={46}
                className="text-blue-600 dark:text-blue-400"
              />
            </motion.div>

            <p className="text-xl font-semibold dark:text-white">STUDENT</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
              Soy un estudiante que busca orientación.
            </p>
          </motion.div>

          {/* ASESOR */}
          <motion.div
            layout
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleSelect(Role.ASESOR)}
            className={cardStyles(selected === Role.ASESOR)}
          >
            <motion.div
              variants={iconVariants}
              animate={selected === Role.ASESOR ? "active" : "initial"}
            >
              <UserCheck2
                size={46}
                className="text-green-600 dark:text-green-400"
              />
            </motion.div>

            <p className="text-xl font-semibold dark:text-white">ASESOR</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
              Soy un asesor o profesional con experiencia.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Next Button */}
      <ButtonStep
        onNext={isSelected ? onNext : undefined}
        icon={ArrowRightIcon}
        disabled={!isSelected}
      />
    </div>
  );
}

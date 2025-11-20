"use client";

import { motion } from "framer-motion";
import { ArrowRightIcon } from "lucide-react";
import { ButtonStep } from "../components/buttonStep";
import { Role } from "@/generated/prisma";

interface Props {
  data: any;
  setForm: (data: any) => void;
  onNext: () => void;
}

export function StepSelectTypeUser({ data, setForm, onNext }: Props) {
  const selected = data.TypeUser;

  const handleSelect = (type: Role) => {
    setForm({ ...data, TypeUser: type });
  };

  const cardStyles = (type: Role) =>
    `cursor-pointer rounded-xl border-2 p-6 transition-all
     dark:bg-neutral-900 bg-white
     ${selected === type
      ? "border-blue-500 shadow-lg"
      : "border-neutral-300 dark:border-neutral-700"
    }`;

  const isSelected = !!selected;

  return (
    <div className="flex items-center gap-20">
      <div className="flex flex-col gap-6">
        {/* Title */}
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
          <motion.div
            layout
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={cardStyles(Role.STUDENT)}
            onClick={() => handleSelect(Role.STUDENT)}
          >
            <p className="text-center font-medium dark:text-white">STUDENT</p>
          </motion.div>

          <motion.div
            layout
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={cardStyles(Role.ASESOR)}
            onClick={() => handleSelect(Role.ASESOR)}
          >
            <p className="text-center font-medium dark:text-white">ASESOR</p>
          </motion.div>
        </div>
      </div>

      {/* Next button */}
      <ButtonStep
        onNext={isSelected ? onNext : undefined}
        icon={ArrowRightIcon}
        disabled={!isSelected}
      />
    </div>
  );
}

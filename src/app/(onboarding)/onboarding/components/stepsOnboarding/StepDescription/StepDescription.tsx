"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ButtonStep } from "../components/buttonStep";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  User,
  UserRound,
  HeartHandshake,
  MapPin,
  Calendar,
  FileText,
} from "lucide-react";

interface Props {
  data: any;
  setForm: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepDescription({ data, setForm, onNext, onBack }: Props) {
  /* ---------------- VALIDACIONES ---------------- */

  const nameError = !data.name.trim()
    ? "El nombre es obligatorio"
    : /[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/.test(data.name)
      ? "El nombre no debe contener números o símbolos"
      : data.name.trim().length < 2
        ? "Debe tener mínimo 2 caracteres"
        : "";

  const lastNameError = !data.lastName?.trim()
    ? "El apellido es obligatorio"
    : /[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/.test(data.lastName)
      ? "El apellido no debe contener números o símbolos"
      : data.lastName.trim().length < 2
        ? "Debe tener mínimo 2 caracteres"
        : "";

  const genderError = !data.gender ? "Selecciona un género" : "";

  const ageError =
    !data.year_old || data.year_old < 14 || data.year_old > 100
      ? "Ingresa una edad válida"
      : "";

  const departmentError = !data.department ? "Selecciona tu provincia" : "";

  const descriptionError =
    data.description.trim().length < 30
      ? "Debe tener mínimo 30 caracteres"
      : data.description.trim().length > 100
        ? "Debe tener máximo 100 caracteres"
        : "";

  const isFormValid =
    !nameError &&
    !lastNameError &&
    !genderError &&
    !ageError &&
    !departmentError &&
    !descriptionError;

  /* ---------------- UI ---------------- */

  const errorShake = {
    initial: { x: 0 },
    animate: { x: [-3, 3, -3, 3, 0], transition: { duration: 0.25 } },
  };

  return (
    <div className="flex gap-10 w-full">
      {/* Illustration */}
      <Image
        src="/images/onboarding/complete-date.svg"
        alt="step"
        className="max-lg:hidden"
        width={420}
        height={240}
      />

      <div className="flex w-full flex-col justify-center space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-4xl font-semibold dark:text-white">
            2. Información básica
          </h2>
          <p className="text-md mt-1 text-gray-600 dark:text-gray-300">
            Llena tus datos para que los demás te puedan conocer mejor.
          </p>
        </div>

        {/* Form fields */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 gap-4 max-md:grid-cols-1"
        >
          {/* ---------------- NOMBRE ---------------- */}
          <AnimatedField error={nameError}>
            <FieldContainer label="Nombre" icon={<User size={18} />}>
              <input
                type="text"
                value={data.name}
                onChange={(e) => setForm({ ...data, name: e.target.value })}
                className={`w-full rounded-xl border p-3 focus:outline-blue-500 dark:bg-neutral-900
                ${nameError ? "border-red-500" : "dark:border-neutral-700"}`}
                placeholder="Tu nombre"
              />
            </FieldContainer>
            <FieldError error={nameError} />
          </AnimatedField>

          {/* ---------------- APELLIDO ---------------- */}
          <AnimatedField error={lastNameError}>
            <FieldContainer label="Apellido" icon={<UserRound size={18} />}>
              <input
                type="text"
                value={data.lastName ?? ""}
                onChange={(e) =>
                  setForm({ ...data, lastName: e.target.value })
                }
                className={`w-full rounded-xl border p-3 focus:outline-blue-500 dark:bg-neutral-900
                ${lastNameError ? "border-red-500" : "dark:border-neutral-700"}`}
                placeholder="Tu apellido"
              />
            </FieldContainer>
            <FieldError error={lastNameError} />
          </AnimatedField>

          {/* ---------------- GÉNERO ---------------- */}
          <AnimatedField error={genderError}>
            <FieldContainer label="Género" icon={<HeartHandshake size={18} />}>
              <select
                value={data.gender ?? ""}
                onChange={(e) =>
                  setForm({ ...data, gender: e.target.value })
                }
                className={`w-full rounded-xl border p-3 focus:outline-blue-500 dark:bg-neutral-900
                ${genderError ? "border-red-500" : "dark:border-neutral-700"}`}
              >
                <option value="">Selecciona tu género</option>
                <option value="M">Masculino</option>
                <option value="F">Femenino</option>
                <option value="NB">No Binario</option>
                <option value="ND">Prefiero no decir</option>
              </select>
            </FieldContainer>
            <FieldError error={genderError} />
          </AnimatedField>

          {/* ---------------- EDAD ---------------- */}
          <AnimatedField error={ageError}>
            <FieldContainer label="Edad" icon={<Calendar size={18} />}>
              <input
                type="number"
                min={14}
                max={100}
                value={data.year_old ?? ""}
                onChange={(e) =>
                  setForm({ ...data, year_old: Number(e.target.value) })
                }
                className={`w-full rounded-xl border p-3 focus:outline-blue-500 dark:bg-neutral-900
                ${ageError ? "border-red-500" : "dark:border-neutral-700"}`}
                placeholder="Ej: 21"
              />
            </FieldContainer>
            <FieldError error={ageError} />
          </AnimatedField>

          {/* ---------------- PROVINCIA ---------------- */}
          <AnimatedField error={departmentError}>
            <FieldContainer label="Provincia" icon={<MapPin size={18} />}>
              <select
                value={data.department ?? ""}
                onChange={(e) =>
                  setForm({ ...data, department: e.target.value })
                }
                className={`w-full rounded-xl border p-3 focus:outline-blue-500 dark:bg-neutral-900
                ${departmentError ? "border-red-500" : "dark:border-neutral-700"}`}
              >
                <option value="">Selecciona tu provincia</option>
                <option value="La Libertad">La Libertad</option>
                <option value="Lima">Lima</option>
                <option value="Arequipa">Arequipa</option>
                <option value="Piura">Piura</option>
                <option value="Cusco">Cusco</option>
              </select>
            </FieldContainer>
            <FieldError error={departmentError} />
          </AnimatedField>
        </motion.div>

        {/* ---------------- DESCRIPCIÓN ---------------- */}
        <AnimatedField error={descriptionError}>
          <FieldContainer
            label="Descripción (30-100 caracteres)"
            icon={<FileText size={18} />}
          >
            <textarea
              rows={2}
              placeholder="Cuenta algo sobre ti... (sin saltos de línea)"
              value={data.description}
              onChange={(e) =>
                setForm({ ...data, description: e.target.value })
              }
              maxLength={100}
              className={`focus:outline-blue-500 flex-1 resize-none rounded-xl border p-3 dark:bg-neutral-900
              ${descriptionError
                  ? "border-red-500"
                  : "dark:border-neutral-700"
                }`}
              onKeyDown={(e) =>
                e.key === "Enter" && e.preventDefault()
              }
              onPaste={(e) => {
                e.preventDefault();
                const text = e.clipboardData
                  .getData("text/plain")
                  .replace(/\n/g, " ");
                document.execCommand("insertText", false, text);
              }}
            />

            <p
              className={`text-sm mt-1 ${descriptionError
                ? "text-red-500"
                : "text-green-600 dark:text-green-400"
                }`}
            >
              {data.description.length}/100 caracteres
            </p>
          </FieldContainer>

          <FieldError error={descriptionError} />
        </AnimatedField>

        {/* ---------------- BOTONES ---------------- */}
        <div className="flex gap-3 max-[550px]:flex-col mt-2">
          <ButtonStep onNext={onBack} icon={ArrowLeftIcon} />

          <ButtonStep
            onNext={isFormValid ? onNext : undefined}
            icon={ArrowRightIcon}
            disabled={!isFormValid}
          />
        </div>
      </div>
    </div>
  );
}

/* ------- COMPONENTES REUTILIZABLES ------- */

function AnimatedField({
  error,
  children,
}: {
  error: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      variants={{
        shake: { x: [-4, 4, -4, 4, 0] },
        normal: { x: 0 },
      }}
      animate={error ? "shake" : "normal"}
      transition={{ duration: 0.25 }}
      className="flex flex-col"
    >
      {children}
    </motion.div>
  );
}

function FieldError({ error }: { error: string }) {
  if (!error) return null;
  return (
    <p className="text-red-500 text-sm mt-1">
      {error}
    </p>
  );
}

function FieldContainer({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label className="font-medium flex items-center gap-2 dark:text-white">
        {icon}
        {label}
      </label>
      {children}
    </div>
  );
}

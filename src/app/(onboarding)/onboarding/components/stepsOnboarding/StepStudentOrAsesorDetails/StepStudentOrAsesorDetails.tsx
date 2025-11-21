"use client";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpen,
  GraduationCap,
  School,
  BriefcaseBusiness,
  BadgeCheck,
  Lightbulb,
  Layers,
} from "lucide-react";
import { ButtonStep } from "../components/buttonStep";

interface Props {
  data: any;
  setForm: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepStudentOrAsesorDetails({
  data,
  setForm,
  onNext,
  onBack,
}: Props) {
  const isStudent = data.TypeUser === "STUDENT";
  const isAsesor = data.TypeUser === "ASESOR";

  /* ------------------ VALIDACIONES ------------------ */

  const textRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

  // Career field
  const careerError =
    !data.career?.trim()
      ? "Este campo es obligatorio"
      : !textRegex.test(data.career)
        ? "Solo letras"
        : "";

  const motivationError =
    !data.motivation?.trim()
      ? "Escribe qué te motiva"
      : data.motivation.trim().length < 20
        ? "Mínimo 20 caracteres"
        : data.motivation.trim().length > 150
          ? "Máximo 150 caracteres"
          : "";

  /* STUDENT validations */
  const typeStudentError = isStudent && !data.type_student ? "Selecciona una opción" : "";

  const universidadError =
    isStudent &&
      data.type_student === "UNIVERSITY" &&
      !data.name_uni
      ? "Debes elegir una universidad"
      : "";

  const cicloError =
    isStudent &&
      data.type_student === "UNIVERSITY" &&
      (!data.ciclo || data.ciclo < 1 || data.ciclo > 4)
      ? "Ciclo inválido"
      : "";

  const gradoError =
    isStudent &&
      data.type_student === "HIGH_SCHOOL" &&
      !data.grado
      ? "Elige tu grado"
      : "";

  /* ASESOR validations */
  const especialidadError =
    isAsesor && (!data.especialidad?.trim() || !textRegex.test(data.especialidad))
      ? "Escribe una especialidad válida"
      : "";

  const experienciaError =
    isAsesor && (!data.experiencia || data.experiencia < 1 || data.experiencia > 40)
      ? "Años de experiencia inválidos"
      : "";

  const degreeError =
    isAsesor && (!data.degree?.trim() || !textRegex.test(data.degree))
      ? "Escribe un grado válido"
      : "";

  // COMPLETED?
  const isValid =
    !careerError &&
    !motivationError &&
    !typeStudentError &&
    !universidadError &&
    !cicloError &&
    !gradoError &&
    !especialidadError &&
    !experienciaError &&
    !degreeError;

  /* ---------------- ANIMATION VARIANTS ---------------- */
  const fieldAnim = {
    initial: { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -6 },
  };

  const shakeAnim = {
    shake: { x: [-4, 4, -4, 4, 0], transition: { duration: 0.25 } },
    normal: { x: 0 },
  };

  return (
    <div className="flex items-start gap-20">
      {/* Back */}
      <div>
        <ButtonStep icon={ArrowLeftIcon} onNext={onBack} />
      </div>

      {/* MAIN CONTENT */}
      <div className="flex flex-col gap-6 w-full">
        <h2 className="text-4xl font-semibold dark:text-white">
          3. Información adicional
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Completa los datos para continuar.
        </p>

        {/* 🧩 FIELDS WRAPPER */}
        <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
          {/* =========================  STUDENT FORM ========================= */}
          <AnimatePresence mode="sync">
            {isStudent && (
              <>
                {/* Tipo de estudiante */}
                <AnimatedField error={typeStudentError}>
                  <FieldContainer
                    label="Tipo de estudiante"
                    icon={<GraduationCap size={18} />}
                  >
                    <select
                      value={data.type_student ?? ""}
                      onChange={(e) =>
                        setForm({ ...data, type_student: e.target.value })
                      }
                      className={`rounded-xl p-3 border dark:border-neutral-700 dark:bg-neutral-900 ${typeStudentError ? "border-red-500" : ""
                        }`}
                    >
                      <option value="">Seleccione</option>
                      <option value="HIGH_SCHOOL">High School</option>
                      <option value="UNIVERSITY">Universitario</option>
                    </select>
                  </FieldContainer>
                  <FieldError error={typeStudentError} />
                </AnimatedField>

                {/* High School → grado */}
                <AnimatePresence>
                  {data.type_student === "HIGH_SCHOOL" && (
                    <motion.div
                      variants={fieldAnim}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                    >
                      <AnimatedField error={gradoError}>
                        <FieldContainer
                          label="Grado"
                          icon={<School size={18} />}
                        >
                          <select
                            value={data.grado ?? ""}
                            onChange={(e) =>
                              setForm({ ...data, grado: e.target.value })
                            }
                            className={`rounded-xl p-3 border dark:border-neutral-700 dark:bg-neutral-900 ${gradoError ? "border-red-500" : ""
                              }`}
                          >
                            <option value="">Seleccione</option>
                            <option value="4">4to</option>
                            <option value="5">5to</option>
                          </select>
                        </FieldContainer>
                        <FieldError error={gradoError} />
                      </AnimatedField>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Universidad */}
                <AnimatePresence>
                  {data.type_student === "UNIVERSITY" && (
                    <motion.div
                      variants={fieldAnim}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                    >
                      <AnimatedField error={universidadError}>
                        <FieldContainer
                          label="Universidad"
                          icon={<BookOpen size={18} />}
                        >
                          <select
                            value={data.name_uni ?? ""}
                            onChange={(e) =>
                              setForm({ ...data, name_uni: e.target.value })
                            }
                            className={`rounded-xl p-3 border dark:border-neutral-700 dark:bg-neutral-900 ${universidadError ? "border-red-500" : ""
                              }`}
                          >
                            <option value="">Seleccione una universidad</option>
                            <option value="UPN">UPN</option>
                            <option value="UPC">UPC</option>
                            <option value="UTP">UTP</option>
                            <option value="UNMSM">UNMSM</option>
                            <option value="PUCP">PUCP</option>
                          </select>
                        </FieldContainer>
                        <FieldError error={universidadError} />
                      </AnimatedField>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Ciclo (solo universitarios) */}
                <AnimatePresence>
                  {data.type_student === "UNIVERSITY" && (
                    <motion.div
                      variants={fieldAnim}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                    >
                      <AnimatedField error={cicloError}>
                        <FieldContainer
                          label="Ciclo"
                          icon={<Layers size={18} />}
                        >
                          <select
                            value={data.ciclo ?? ""}
                            onChange={(e) =>
                              setForm({
                                ...data,
                                ciclo: Number(e.target.value),
                              })
                            }
                            className={`rounded-xl p-3 border dark:border-neutral-700 dark:bg-neutral-900 ${cicloError ? "border-red-500" : ""
                              }`}
                          >
                            <option value="">Seleccione</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                          </select>
                        </FieldContainer>
                        <FieldError error={cicloError} />
                      </AnimatedField>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </AnimatePresence>

          {/* =========================  ASESOR FORM ========================= */}

          {/* =========================  ASESOR FORM (CORREGIDO / SIN DUPLICADOS) ========================= */}
          <AnimatePresence mode="sync">
            {isAsesor && (
              <>
                {/* Grado académico (dropdown) */}
                <AnimatedField error={degreeError}>
                  <FieldContainer
                    label="Grado académico"
                    icon={<GraduationCap size={18} />}
                  >
                    <select
                      value={data.degree ?? ""}
                      onChange={(e) =>
                        setForm({ ...data, degree: e.target.value })
                      }
                      className={`rounded-xl p-3 border dark:border-neutral-700 dark:bg-neutral-900 ${degreeError ? "border-red-500" : ""
                        }`}
                    >
                      <option value="">Seleccione su grado académico</option>
                      <option value="Bachiller">Bachiller</option>
                      <option value="Titulado">Titulado</option>
                      <option value="Licenciado">Licenciado</option>
                    </select>
                  </FieldContainer>
                  <FieldError error={degreeError} />
                </AnimatedField>

                {/* Especialidad */}
                <AnimatedField error={especialidadError}>
                  <FieldContainer
                    label="Especialidad"
                    icon={<BadgeCheck size={18} />}
                  >
                    <input
                      type="text"
                      placeholder="Ej: Desarrollo Web, Redes, Contabilidad..."
                      value={data.especialidad ?? ""}
                      onChange={(e) =>
                        setForm({ ...data, especialidad: e.target.value })
                      }
                      className={`rounded-xl p-3 border dark:border-neutral-700 dark:bg-neutral-900 ${especialidadError ? "border-red-500" : ""
                        }`}
                    />
                  </FieldContainer>
                  <FieldError error={especialidadError} />
                </AnimatedField>

                {/* Experiencia */}
                <AnimatedField error={experienciaError}>
                  <FieldContainer
                    label="Años de experiencia"
                    icon={<BriefcaseBusiness size={18} />}
                  >
                    <input
                      type="number"
                      min={1}
                      max={40}
                      placeholder="Ej: 3"
                      value={data.experiencia ?? ""}
                      onChange={(e) =>
                        setForm({ ...data, experiencia: Number(e.target.value) })
                      }
                      className={`rounded-xl p-3 border dark:border-neutral-700 dark:bg-neutral-900 ${experienciaError ? "border-red-500" : ""
                        }`}
                    />
                  </FieldContainer>
                  <FieldError error={experienciaError} />
                </AnimatedField>
              </>
            )}
          </AnimatePresence>
          {/* ================== CAMPOS COMPARTIDOS ================== */}

          {/* Carrera */}
          <AnimatedField error={careerError}>
            <FieldContainer
              label="Carrera"
              icon={<BookOpen size={18} />}
            >
              <input
                type="text"
                value={data.career ?? ""}
                onChange={(e) =>
                  setForm({ ...data, career: e.target.value })
                }
                className={`rounded-xl p-3 border dark:border-neutral-700 dark:bg-neutral-900 ${careerError ? "border-red-500" : ""
                  }`}
              />
            </FieldContainer>
            <FieldError error={careerError} />
          </AnimatedField>

          {/* Motivación */}
          <AnimatedField error={motivationError}>
            <FieldContainer
              label="Motivación"
              icon={<Lightbulb size={18} />}
            >
              <textarea
                rows={2}
                value={data.motivation ?? ""}
                onChange={(e) =>
                  setForm({ ...data, motivation: e.target.value })
                }
                className={`rounded-xl p-3 resize-none border dark:border-neutral-700 dark:bg-neutral-900 ${motivationError ? "border-red-500" : ""
                  }`}
                placeholder="¿Qué te motiva en tu carrera?"
                maxLength={150}
              />
            </FieldContainer>
            <FieldError error={motivationError} />
          </AnimatedField>
        </div>

        {/* BUTTONS */}
        <div className="flex gap-3">
          <ButtonStep
            icon={ArrowRightIcon}
            onNext={isValid ? onNext : undefined}
            disabled={!isValid}
          />
        </div>
      </div>
    </div>
  );
}

/* ---------------- SUBCOMPONENTES ---------------- */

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
  return <p className="text-red-500 text-sm">{error}</p>;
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
    <div className="flex flex-col gap-1">
      <label className="font-medium flex items-center gap-2 dark:text-white">
        {icon}
        {label}
      </label>
      {children}
    </div>
  );
}

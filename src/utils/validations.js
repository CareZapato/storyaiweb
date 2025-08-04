import * as Yup from 'yup';
import { VALIDACIONES } from './constants';

// Esquemas de validación con Yup

export const historiaValidationSchema = Yup.object({
  titulo: Yup.string()
    .min(VALIDACIONES.TITULO_MIN, `El título debe tener al menos ${VALIDACIONES.TITULO_MIN} caracteres`)
    .max(VALIDACIONES.TITULO_MAX, `El título no puede exceder ${VALIDACIONES.TITULO_MAX} caracteres`)
    .required('Título es requerido'),
  genero: Yup.string()
    .max(VALIDACIONES.NOMBRE_MAX, `El género no puede exceder ${VALIDACIONES.NOMBRE_MAX} caracteres`),
  resumen: Yup.string()
    .max(VALIDACIONES.RESUMEN_MAX, `El resumen no puede exceder ${VALIDACIONES.RESUMEN_MAX} caracteres`),
  estado: Yup.string()
    .oneOf(['borrador', 'en_progreso', 'revision', 'terminada'], 'Estado inválido')
});

export const capituloValidationSchema = Yup.object({
  titulo: Yup.string()
    .min(VALIDACIONES.TITULO_MIN, `El título debe tener al menos ${VALIDACIONES.TITULO_MIN} caracteres`)
    .max(VALIDACIONES.TITULO_MAX, `El título no puede exceder ${VALIDACIONES.TITULO_MAX} caracteres`)
    .required('Título es requerido'),
  descripcion: Yup.string()
    .max(VALIDACIONES.RESUMEN_MAX, `La descripción no puede exceder ${VALIDACIONES.RESUMEN_MAX} caracteres`),
  numeroCapitulo: Yup.number()
    .min(1, 'El número de capítulo debe ser mayor a 0')
    .integer('El número de capítulo debe ser un entero')
    .required('Número de capítulo es requerido')
});

export const escenaValidationSchema = Yup.object({
  titulo: Yup.string()
    .min(VALIDACIONES.TITULO_MIN, `El título debe tener al menos ${VALIDACIONES.TITULO_MIN} caracteres`)
    .max(VALIDACIONES.TITULO_MAX, `El título no puede exceder ${VALIDACIONES.TITULO_MAX} caracteres`)
    .required('Título es requerido'),
  descripcion: Yup.string()
    .max(VALIDACIONES.DESCRIPCION_MAX, `La descripción no puede exceder ${VALIDACIONES.DESCRIPCION_MAX} caracteres`),
  numeroEscena: Yup.number()
    .min(1, 'El número de escena debe ser mayor a 0')
    .integer('El número de escena debe ser un entero'),
  capituloId: Yup.number()
    .nullable()
    .integer('El ID del capítulo debe ser un entero'),
  localizacionId: Yup.number()
    .nullable()
    .integer('El ID de la localización debe ser un entero'),
  arcoId: Yup.number()
    .nullable()
    .integer('El ID del arco debe ser un entero')
});

export const personajeValidationSchema = Yup.object({
  nombre: Yup.string()
    .min(VALIDACIONES.NOMBRE_MIN, `El nombre debe tener al menos ${VALIDACIONES.NOMBRE_MIN} caracteres`)
    .max(VALIDACIONES.NOMBRE_MAX, `El nombre no puede exceder ${VALIDACIONES.NOMBRE_MAX} caracteres`)
    .required('Nombre es requerido'),
  apellido: Yup.string()
    .max(VALIDACIONES.NOMBRE_MAX, `El apellido no puede exceder ${VALIDACIONES.NOMBRE_MAX} caracteres`),
  descripcion: Yup.string()
    .max(VALIDACIONES.RESUMEN_MAX, `La descripción no puede exceder ${VALIDACIONES.RESUMEN_MAX} caracteres`),
  tipo: Yup.string()
    .oneOf(['principal', 'secundario', 'terciario', 'antagonista', 'mentor'], 'Tipo de personaje inválido'),
  edad: Yup.number()
    .nullable()
    .min(0, 'La edad debe ser un número positivo')
    .integer('La edad debe ser un entero')
});

export const localizacionValidationSchema = Yup.object({
  nombre: Yup.string()
    .min(VALIDACIONES.NOMBRE_MIN, `El nombre debe tener al menos ${VALIDACIONES.NOMBRE_MIN} caracteres`)
    .max(VALIDACIONES.NOMBRE_MAX, `El nombre no puede exceder ${VALIDACIONES.NOMBRE_MAX} caracteres`)
    .required('Nombre es requerido'),
  descripcion: Yup.string()
    .max(VALIDACIONES.RESUMEN_MAX, `La descripción no puede exceder ${VALIDACIONES.RESUMEN_MAX} caracteres`),
  tipo: Yup.string()
    .max(VALIDACIONES.NOMBRE_MAX, `El tipo no puede exceder ${VALIDACIONES.NOMBRE_MAX} caracteres`)
});

export const arcoValidationSchema = Yup.object({
  nombre: Yup.string()
    .min(VALIDACIONES.NOMBRE_MIN, `El nombre debe tener al menos ${VALIDACIONES.NOMBRE_MIN} caracteres`)
    .max(VALIDACIONES.NOMBRE_MAX, `El nombre no puede exceder ${VALIDACIONES.NOMBRE_MAX} caracteres`)
    .required('Nombre es requerido'),
  descripcion: Yup.string()
    .max(VALIDACIONES.RESUMEN_MAX, `La descripción no puede exceder ${VALIDACIONES.RESUMEN_MAX} caracteres`),
  orden: Yup.number()
    .min(1, 'El orden debe ser mayor a 0')
    .integer('El orden debe ser un entero')
});

export const eventoValidationSchema = Yup.object({
  titulo: Yup.string()
    .min(VALIDACIONES.TITULO_MIN, `El título debe tener al menos ${VALIDACIONES.TITULO_MIN} caracteres`)
    .max(VALIDACIONES.TITULO_MAX, `El título no puede exceder ${VALIDACIONES.TITULO_MAX} caracteres`)
    .required('Título es requerido'),
  descripcion: Yup.string()
    .max(VALIDACIONES.RESUMEN_MAX, `La descripción no puede exceder ${VALIDACIONES.RESUMEN_MAX} caracteres`),
  tipo: Yup.string()
    .oneOf(['accion', 'dialogo', 'flashback', 'climax', 'resolucion'], 'Tipo de evento inválido'),
  fecha: Yup.date()
    .nullable()
    .typeError('Debe ser una fecha válida')
});

export const lineaTemporalValidationSchema = Yup.object({
  nombre: Yup.string()
    .min(VALIDACIONES.NOMBRE_MIN, `El nombre debe tener al menos ${VALIDACIONES.NOMBRE_MIN} caracteres`)
    .max(VALIDACIONES.NOMBRE_MAX, `El nombre no puede exceder ${VALIDACIONES.NOMBRE_MAX} caracteres`)
    .required('Nombre es requerido'),
  descripcion: Yup.string()
    .max(VALIDACIONES.RESUMEN_MAX, `La descripción no puede exceder ${VALIDACIONES.RESUMEN_MAX} caracteres`),
  fechaInicio: Yup.date()
    .nullable()
    .typeError('Debe ser una fecha válida'),
  fechaFin: Yup.date()
    .nullable()
    .typeError('Debe ser una fecha válida')
    .min(Yup.ref('fechaInicio'), 'La fecha fin debe ser posterior a la fecha inicio')
});

export const anotacionValidationSchema = Yup.object({
  titulo: Yup.string()
    .min(VALIDACIONES.TITULO_MIN, `El título debe tener al menos ${VALIDACIONES.TITULO_MIN} caracteres`)
    .max(VALIDACIONES.TITULO_MAX, `El título no puede exceder ${VALIDACIONES.TITULO_MAX} caracteres`)
    .required('Título es requerido'),
  contenido: Yup.string()
    .max(5000, 'El contenido no puede exceder 5000 caracteres')
    .required('Contenido es requerido'),
  tipo: Yup.string()
    .max(VALIDACIONES.NOMBRE_MAX, `El tipo no puede exceder ${VALIDACIONES.NOMBRE_MAX} caracteres`)
});

export const usuarioValidationSchema = Yup.object({
  nombre: Yup.string()
    .min(VALIDACIONES.NOMBRE_MIN, `El nombre debe tener al menos ${VALIDACIONES.NOMBRE_MIN} caracteres`)
    .max(VALIDACIONES.NOMBRE_MAX, `El nombre no puede exceder ${VALIDACIONES.NOMBRE_MAX} caracteres`)
    .required('Nombre es requerido'),
  apellido: Yup.string()
    .min(VALIDACIONES.NOMBRE_MIN, `El apellido debe tener al menos ${VALIDACIONES.NOMBRE_MIN} caracteres`)
    .max(VALIDACIONES.NOMBRE_MAX, `El apellido no puede exceder ${VALIDACIONES.NOMBRE_MAX} caracteres`)
    .required('Apellido es requerido'),
  email: Yup.string()
    .email('Email inválido')
    .required('Email es requerido'),
  username: Yup.string()
    .min(3, 'El username debe tener al menos 3 caracteres')
    .max(20, 'El username no puede exceder 20 caracteres')
    .required('Username es requerido'),
  password: Yup.string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .required('Contraseña es requerida')
});

export const loginValidationSchema = Yup.object({
  email: Yup.string()
    .email('Email inválido')
    .required('Email es requerido'),
  password: Yup.string()
    .min(6, 'La contraseña debe tener al menos 6 caracteres')
    .required('Contraseña es requerida')
});

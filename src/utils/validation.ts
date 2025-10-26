import * as yup from 'yup';
import { ALLOWED_DOMAINS } from './constants';

export const validateEmail = (email: string): boolean => {
  return ALLOWED_DOMAINS.some(domain => email.endsWith(domain));
};

export const validateRUT = (rut: string): boolean => {
  const rutRegex = /^[0-9]+-[0-9kK]{1}$/;
  return rutRegex.test(rut);
};

export const validatePassword = (password: string): boolean => {
  return password.length >= 8;
};

export const loginSchema = yup.object({
  email: yup
    .string()
    .required('Email es requerido')
    .email('Email inválido')
    .test('domain', 'Email debe ser de dominio UNAB', validateEmail),
  password: yup
    .string()
    .required('Contraseña es requerida')
    .min(8, 'Contraseña debe tener al menos 8 caracteres'),
});

export const signupSchema = yup.object({
  email: yup
    .string()
    .required('Email es requerido')
    .email('Email inválido')
    .test('domain', 'Email debe ser de dominio UNAB', validateEmail),
  password: yup
    .string()
    .required('Contraseña es requerida')
    .min(8, 'Contraseña debe tener al menos 8 caracteres'),
  fullName: yup
    .string()
    .required('Nombre completo es requerido')
    .min(2, 'Nombre debe tener al menos 2 caracteres'),
  studentId: yup
    .string()
    .optional()
    .matches(/^[0-9]{8,10}$/, 'ID de estudiante debe tener 8-10 dígitos'),
});

export const electionSchema = yup.object({
  title: yup
    .string()
    .required('Título es requerido')
    .min(3, 'Título debe tener al menos 3 caracteres'),
  description: yup
    .string()
    .required('Descripción es requerida')
    .min(10, 'Descripción debe tener al menos 10 caracteres'),
  startDate: yup
    .string()
    .required('Fecha de inicio es requerida')
    .test('future-date', 'La fecha de inicio debe ser futura', function(value) {
      if (!value) return false;
      return new Date(value) > new Date();
    }),
  endDate: yup
    .string()
    .required('Fecha de fin es requerida')
    .test('after-start', 'La fecha de fin debe ser posterior a la de inicio', function(value) {
      const { startDate } = this.parent;
      if (!value || !startDate) return false;
      return new Date(value) > new Date(startDate);
    }),
  eligibleVoters: yup
    .number()
    .required('Número de votantes elegibles es requerido')
    .min(1, 'Debe haber al menos 1 votante elegible'),
  candidateLists: yup
    .array()
    .of(
      yup.object({
        name: yup.string().required('Nombre de la lista es requerido'),
        description: yup.string().required('Descripción de la lista es requerida'),
        color: yup.string().required('Color es requerido'),
        candidates: yup
          .array()
          .of(
            yup.object({
              name: yup.string().required('Nombre del candidato es requerido'),
              email: yup
                .string()
                .required('Email es requerido')
                .email('Email inválido')
                .test('domain', 'Email debe ser de dominio UNAB', validateEmail),
              studentId: yup
                .string()
                .required('ID de estudiante es requerido')
                .matches(/^[0-9]{8,10}$/, 'ID de estudiante debe tener 8-10 dígitos'),
              position: yup.string().required('Cargo es requerido'),
              bio: yup.string(),
              proposals: yup.string(),
            })
          )
          .min(1, 'Debe haber al menos un candidato por lista'),
      })
    )
    .min(1, 'Debe haber al menos una lista de candidatos')
    .required('Listas de candidatos son requeridas'),
});
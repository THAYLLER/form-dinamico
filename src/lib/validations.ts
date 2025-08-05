import * as yup from 'yup';

// Esquema para opções de perguntas
export const optionSchema = yup.object({
  id: yup.string().required('ID da opção é obrigatório'),
  label: yup.string().required('Label da opção é obrigatório').min(1, 'Label não pode estar vazio')
});

// Esquema para condições
export const conditionSchema = yup.object({
  questionId: yup.string().required('ID da pergunta é obrigatório'),
  expectedValue: yup.string().required('Valor esperado é obrigatório')
});

// Esquema para perguntas
export const questionSchema = yup.object({
  id: yup.string().required('ID da pergunta é obrigatório'),
  label: yup.string().required('Label da pergunta é obrigatório').min(1, 'Label não pode estar vazio'),
  type: yup.string().oneOf(['text', 'radio', 'select', 'checkbox'], 'Tipo de pergunta inválido').required('Tipo é obrigatório'),
  options: yup.array().of(optionSchema).when('type', {
    is: (type: string) => ['radio', 'select', 'checkbox'].includes(type),
    then: (schema) => schema.min(1, 'Pelo menos uma opção é obrigatória').required('Opções são obrigatórias'),
    otherwise: (schema) => schema.optional()
  }),
  condition: conditionSchema.optional()
});

// Esquema para formulários
export const formSchema = yup.object({
  id: yup.string().required('ID do formulário é obrigatório'),
  title: yup.string().required('Título é obrigatório').min(3, 'Título deve ter pelo menos 3 caracteres').max(100, 'Título deve ter no máximo 100 caracteres'),
  questions: yup.array().of(questionSchema).min(1, 'Pelo menos uma pergunta é obrigatória').required('Perguntas são obrigatórias')
});

// Esquema para respostas de formulário
export const formResponseSchema = yup.object({
  id: yup.string().required('ID da resposta é obrigatório'),
  formId: yup.string().required('ID do formulário é obrigatório'),
  responses: yup.object().required('Respostas são obrigatórias'),
  submittedAt: yup.string().required('Data de submissão é obrigatória')
});

// Esquema para validação de respostas específicas
export const createResponseSchema = (form: any) => {
  const responseValidation: Record<string, any> = {};
  
  form.questions.forEach((question: any) => {
    switch (question.type) {
      case 'text':
        responseValidation[question.id] = yup.string()
          .required(`${question.label} é obrigatório`)
          .min(1, `${question.label} não pode estar vazio`)
          .max(1000, `${question.label} deve ter no máximo 1000 caracteres`);
        break;
        
      case 'radio':
      case 'select':
        responseValidation[question.id] = yup.string()
          .required(`${question.label} é obrigatório`)
          .oneOf(
            question.options?.map((opt: any) => opt.id) || [],
            'Opção inválida selecionada'
          );
        break;
        
      case 'checkbox':
        responseValidation[question.id] = yup.array()
          .of(yup.string().oneOf(question.options?.map((opt: any) => opt.id) || []))
          .min(1, `Selecione pelo menos uma opção para ${question.label}`)
          .required(`${question.label} é obrigatório`);
        break;
    }
  });
  
  return yup.object(responseValidation);
};

// Esquema para validação de criação de formulário
export const createFormSchema = yup.object({
  title: yup.string()
    .required('Título é obrigatório')
    .min(3, 'Título deve ter pelo menos 3 caracteres')
    .max(100, 'Título deve ter no máximo 100 caracteres'),
  questions: yup.array()
    .of(questionSchema)
    .min(1, 'Pelo menos uma pergunta é obrigatória')
    .required('Perguntas são obrigatórias')
});

// Esquema para validação de edição de pergunta
export const editQuestionSchema = yup.object({
  label: yup.string()
    .required('Label da pergunta é obrigatório')
    .min(1, 'Label não pode estar vazio')
    .max(200, 'Label deve ter no máximo 200 caracteres'),
  type: yup.string()
    .oneOf(['text', 'radio', 'select', 'checkbox'], 'Tipo de pergunta inválido')
    .required('Tipo é obrigatório'),
  options: yup.array().of(optionSchema).when('type', {
    is: (type: string) => ['radio', 'select', 'checkbox'].includes(type),
    then: (schema) => schema.min(1, 'Pelo menos uma opção é obrigatória').required('Opções são obrigatórias'),
    otherwise: (schema) => schema.optional()
  }),
  condition: conditionSchema.optional()
});

// Função utilitária para validar formulário completo
export const validateForm = async (formData: any) => {
  try {
    await formSchema.validate(formData, { abortEarly: false });
    return { isValid: true, errors: null };
  } catch (error: any) {
    if (error instanceof yup.ValidationError) {
      const errors: Record<string, string> = {};
      error.inner.forEach((err) => {
        if (err.path) {
          errors[err.path] = err.message;
        }
      });
      return { isValid: false, errors };
    }
    return { isValid: false, errors: { general: 'Erro de validação desconhecido' } };
  }
};

// Função utilitária para validar resposta de formulário
export const validateFormResponse = async (form: any, responses: any) => {
  try {
    const responseSchema = createResponseSchema(form);
    await responseSchema.validate(responses, { abortEarly: false });
    return { isValid: true, errors: null };
  } catch (error: any) {
    if (error instanceof yup.ValidationError) {
      const errors: Record<string, string> = {};
      error.inner.forEach((err) => {
        if (err.path) {
          errors[err.path] = err.message;
        }
      });
      return { isValid: false, errors };
    }
    return { isValid: false, errors: { general: 'Erro de validação desconhecido' } };
  }
}; 
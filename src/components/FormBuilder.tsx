import React, { useState } from 'react';
import { Form, Question, QuestionType } from '@/types/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ErrorMessage } from '@/components/ui/error-message';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { QuestionEditor } from './QuestionEditor';
import { Plus, Save, AlertTriangle } from 'lucide-react';
import { validateForm } from '@/lib/validations';
import { cn } from '@/lib/utils';

interface FormBuilderProps {
  form?: Form;
  onSave: (form: Form) => void;
}

export function FormBuilder({ form, onSave }: FormBuilderProps) {
  const [title, setTitle] = useState(form?.title || '');
  const [questions, setQuestions] = useState<Question[]>(form?.questions || []);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isValidating, setIsValidating] = useState(false);

  const addQuestion = () => {
    const newQuestion: Question = {
      id: crypto.randomUUID(),
      label: '',
      type: 'text',
      options: []
    };
    setQuestions([...questions, newQuestion]);
    // Limpa erros ao adicionar nova pergunta
    setErrors({});
  };

  const updateQuestion = (index: number, updatedQuestion: Question) => {
    const newQuestions = [...questions];
    newQuestions[index] = updatedQuestion;
    setQuestions(newQuestions);
    // Limpa erros ao atualizar pergunta
    setErrors({});
  };

  const deleteQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
    // Limpa erros ao deletar pergunta
    setErrors({});
  };

  const validateFormData = async () => {
    setIsValidating(true);
    setErrors({});

    const formData: Form = {
      id: form?.id || crypto.randomUUID(),
      title: title.trim(),
      questions: questions.filter(q => q.label.trim() !== '')
    };

    const validation = await validateForm(formData);
    
    if (!validation.isValid && validation.errors) {
      setErrors(validation.errors);
      setIsValidating(false);
      return false;
    }

    setIsValidating(false);
    return true;
  };

  const handleSave = async () => {
    if (!title.trim()) {
      setErrors({ title: 'Por favor, insira um título para o formulário' });
      return;
    }

    if (questions.length === 0) {
      setErrors({ questions: 'Por favor, adicione pelo menos uma pergunta' });
      return;
    }

    const isValid = await validateFormData();
    if (!isValid) {
      return;
    }

    const formData: Form = {
      id: form?.id || crypto.randomUUID(),
      title: title.trim(),
      questions: questions.filter(q => q.label.trim() !== '')
    };

    onSave(formData);
  };

  const questionTypes: Record<QuestionType, string> = {
    text: 'Texto',
    radio: 'Opção única',
    select: 'Dropdown',
    checkbox: 'Múltipla escolha'
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="space-y-2">
        <Label htmlFor="form-title">Título do Formulário</Label>
        <Input
          id="form-title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) {
              setErrors(prev => ({ ...prev, title: undefined }));
            }
          }}
          placeholder="Digite o título do formulário..."
          className={cn("text-lg", errors.title && "border-red-500 focus:border-red-500")}
        />
        <ErrorMessage message={errors.title} />
      </div>

      {hasErrors && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h3 className="font-medium text-red-800">Erros de Validação</h3>
          </div>
          <ul className="text-sm text-red-700 space-y-1">
            {Object.entries(errors).map(([field, message]) => (
              <li key={field}>• {message}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Perguntas</h2>
          <Button onClick={addQuestion}>
            <Plus className="h-4 w-4 mr-2" />
            Adicionar Pergunta
          </Button>
        </div>

        {questions.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            Nenhuma pergunta adicionada. Clique em "Adicionar Pergunta" para começar.
          </div>
        ) : (
          <Accordion type="single" collapsible className="space-y-2">
            {questions.map((question, index) => (
              <AccordionItem key={question.id} value={question.id}>
                <AccordionTrigger className="px-4">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">
                      {question.label || `Pergunta ${index + 1}`}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      ({questionTypes[question.type]})
                    </span>
                    {!question.label && (
                      <span className="text-xs text-red-500">* Título obrigatório</span>
                    )}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <QuestionEditor
                    question={question}
                    onUpdate={(updatedQuestion) => updateQuestion(index, updatedQuestion)}
                    onDelete={() => deleteQuestion(index)}
                    availableQuestions={questions}
                  />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </div>

      <div className="flex justify-end">
        <Button 
          onClick={handleSave} 
          disabled={!title.trim() || questions.length === 0 || isValidating}
        >
          <Save className="h-4 w-4 mr-2" />
          {isValidating ? 'Validando...' : 'Salvar Formulário'}
        </Button>
      </div>
    </div>
  );
} 
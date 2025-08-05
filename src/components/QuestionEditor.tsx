import React, { useState } from 'react';
import { Question, QuestionType, Option, Condition } from '@/types/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ErrorMessage } from '@/components/ui/error-message';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Trash2, Plus, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuestionEditorProps {
  question: Question;
  onUpdate: (question: Question) => void;
  onDelete: () => void;
  availableQuestions: Question[];
}

export function QuestionEditor({ question, onUpdate, onDelete, availableQuestions }: QuestionEditorProps) {
  const [newOption, setNewOption] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateQuestion = (updates: Partial<Question>) => {
    const updatedQuestion = { ...question, ...updates };
    onUpdate(updatedQuestion);
    
    // Limpa erros ao atualizar
    if (errors[Object.keys(updates)[0]]) {
      setErrors(prev => ({ ...prev, [Object.keys(updates)[0]]: undefined }));
    }
  };

  const validateQuestion = () => {
    const newErrors: Record<string, string> = {};

    if (!question.label.trim()) {
      newErrors.label = 'Label da pergunta é obrigatório';
    }

    if (question.label.length > 200) {
      newErrors.label = 'Label deve ter no máximo 200 caracteres';
    }

    const needsOptions = question.type === 'radio' || question.type === 'select' || question.type === 'checkbox';
    if (needsOptions && (!question.options || question.options.length === 0)) {
      newErrors.options = 'Pelo menos uma opção é obrigatória';
    }

    if (needsOptions && question.options) {
      question.options.forEach((option, index) => {
        if (!option.label.trim()) {
          newErrors[`option-${index}`] = 'Label da opção é obrigatório';
        }
      });
    }

    if (question.condition) {
      if (!question.condition.questionId) {
        newErrors.conditionQuestion = 'Selecione uma pergunta para a condição';
      }
      if (!question.condition.expectedValue) {
        newErrors.conditionValue = 'Selecione um valor esperado';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const addOption = () => {
    if (!newOption.trim()) {
      setErrors(prev => ({ ...prev, newOption: 'Label da opção é obrigatório' }));
      return;
    }

    if (question.options) {
      const option: Option = {
        id: crypto.randomUUID(),
        label: newOption.trim()
      };
      updateQuestion({
        options: [...question.options, option]
      });
      setNewOption('');
      setErrors(prev => ({ ...prev, newOption: undefined }));
    }
  };

  const removeOption = (optionId: string) => {
    if (question.options) {
      updateQuestion({
        options: question.options.filter(opt => opt.id !== optionId)
      });
    }
  };

  const updateOption = (optionId: string, label: string) => {
    if (question.options) {
      updateQuestion({
        options: question.options.map(opt => 
          opt.id === optionId ? { ...opt, label } : opt
        )
      });
    }
  };

  const setCondition = (condition: Condition | undefined) => {
    updateQuestion({ condition });
  };

  const questionTypes: { value: QuestionType; label: string }[] = [
    { value: 'text', label: 'Texto' },
    { value: 'radio', label: 'Opção única' },
    { value: 'select', label: 'Dropdown' },
    { value: 'checkbox', label: 'Múltipla escolha' }
  ];

  const needsOptions = question.type === 'radio' || question.type === 'select' || question.type === 'checkbox';

  return (
    <div className="space-y-4 p-4 border rounded-lg bg-background">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Editar Pergunta</h3>
        <Button variant="destructive" size="sm" onClick={onDelete}>
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-2">
        <Label htmlFor="question-label">Pergunta *</Label>
        <Input
          id="question-label"
          value={question.label}
          onChange={(e) => updateQuestion({ label: e.target.value })}
          placeholder="Digite a pergunta..."
          className={cn(errors.label && "border-red-500 focus:border-red-500")}
        />
        <ErrorMessage message={errors.label} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="question-type">Tipo *</Label>
        <Select 
          value={question.type} 
          onValueChange={(value: QuestionType) => updateQuestion({ type: value })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {questionTypes.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {needsOptions && (
        <div className="space-y-2">
          <Label>Opções *</Label>
          <div className="space-y-2">
            {question.options?.map((option, index) => (
              <div key={option.id} className="flex items-center gap-2">
                <Input
                  value={option.label}
                  onChange={(e) => updateOption(option.id, e.target.value)}
                  placeholder="Digite a opção..."
                  className={cn(errors[`option-${index}`] && "border-red-500 focus:border-red-500")}
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => removeOption(option.id)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
            <div className="flex items-center gap-2">
              <Input
                value={newOption}
                onChange={(e) => {
                  setNewOption(e.target.value);
                  if (errors.newOption) {
                    setErrors(prev => ({ ...prev, newOption: undefined }));
                  }
                }}
                placeholder="Nova opção..."
                onKeyPress={(e) => e.key === 'Enter' && addOption()}
                className={cn(errors.newOption && "border-red-500 focus:border-red-500")}
              />
              <Button variant="outline" size="sm" onClick={addOption}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <ErrorMessage message={errors.newOption} />
            <ErrorMessage message={errors.options} />
          </div>
        </div>
      )}

      <div className="space-y-2">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="has-condition"
            checked={!!question.condition}
            onCheckedChange={(checked) => {
              if (checked) {
                setCondition({ questionId: '', expectedValue: '' });
              } else {
                setCondition(undefined);
              }
            }}
          />
          <Label htmlFor="has-condition">Mostrar apenas se</Label>
        </div>

        {question.condition && (
          <div className="space-y-2 pl-6">
            <div className="space-y-2">
              <Label>Pergunta anterior *</Label>
              <Select
                value={question.condition.questionId}
                onValueChange={(questionId) => 
                  setCondition({ ...question.condition!, questionId })
                }
              >
                <SelectTrigger className={cn(errors.conditionQuestion && "border-red-500 focus:border-red-500")}>
                  <SelectValue placeholder="Selecione uma pergunta" />
                </SelectTrigger>
                <SelectContent>
                  {availableQuestions
                    .filter(q => q.id !== question.id && (q.type === 'radio' || q.type === 'select' || q.type === 'checkbox'))
                    .map((q) => (
                      <SelectItem key={q.id} value={q.id}>
                        {q.label}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
              <ErrorMessage message={errors.conditionQuestion} />
            </div>

            {question.condition.questionId && (
              <div className="space-y-2">
                <Label>Resposta esperada *</Label>
                <Select
                  value={question.condition.expectedValue}
                  onValueChange={(expectedValue) => 
                    setCondition({ ...question.condition!, expectedValue })
                  }
                >
                  <SelectTrigger className={cn(errors.conditionValue && "border-red-500 focus:border-red-500")}>
                    <SelectValue placeholder="Selecione a resposta" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableQuestions
                      .find(q => q.id === question.condition?.questionId)
                      ?.options?.map((option) => (
                        <SelectItem key={option.id} value={option.id}>
                          {option.label}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
                <ErrorMessage message={errors.conditionValue} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
} 
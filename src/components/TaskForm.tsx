// TaskForm component with proper validation and state management
// Requirements:
// - Form fields: title (required), description (optional), priority dropdown, due date
// - Form validation with error messages
// - Handle form submission
// - Clear form after successful submission
// - Use controlled components

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { TaskFormValidation, TaskFormData } from "@/lib/TaskFormValidation";
import ReusableFormField from "./ReusableFormField";
import { Form } from "./ui/form";
import { PriorityListItems } from "@/constants";
import { SelectItem } from "./ui/select";

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'High' | 'Medium' | 'Low';
  dueDate?: string;
  completed: boolean;
  createdAt: Date;
}

interface TaskFormProps {
  onSubmit?: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  editingTask?: Task | null;
  onCancel?: () => void;
}

const priorityOptions = [
  { value: "High", label: "High Priority" },
  { value: "Medium", label: "Medium Priority" },
  { value: "Low", label: "Low Priority" }
];

export const TaskForm = ({ onSubmit, editingTask, onCancel }: TaskFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<TaskFormData>({
    mode: "onChange",
    resolver: zodResolver(TaskFormValidation),
    defaultValues: {
      title: editingTask?.title || "",
      description: editingTask?.description || "",
      priority: editingTask?.priority || "Medium",
      dueDate: editingTask?.dueDate || "",
    },
  });

  const handleSubmit = async (data: TaskFormData) => {
   console.log("Form Data Submitted:", data);
    setIsSubmitting(true);
  };

  const handleCancel = () => {
    form.reset();
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>
          {editingTask ? 'Edit Task' : 'Add New Task'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ReusableFormField 
                control={form.control} 
                fieldType="input" 
                name="title" 
                label="Task Title" 
                placeholder="Enter task title..." 
                type="text" 
                InputclassName="h-12 w-full text-base border-gray-300 focus:border-blue-500" 
              />
              
              <ReusableFormField control={form.control} fieldType='select' name='priority' placeholder='Select priority' type="text" selectlabel='Priority Level' FormControlClassName="h-14 text-sm font-medium text-gray-700 mb-1" SelectContentClassName="">
                    {PriorityListItems.types.map((priorityType, index) => (
                      <SelectItem key={`priorityType-${priorityType}-${index}`} className="" value={priorityType}>
                        {priorityType}
                      </SelectItem>
                    ))}
                  </ReusableFormField>
              
              <ReusableFormField 
                control={form.control} 
                fieldType="input" 
                name="dueDate" 
                label="Due Date" 
                type="date" 
                InputclassName="h-12 w-full text-base border-gray-300 focus:border-blue-500" 
              />
            </div>

            <ReusableFormField 
              control={form.control} 
              fieldType="textarea" 
              name="description" 
              label="Task Description (Optional)" 
              placeholder="Describe your task in detail..."
              TextareaClassName="border-gray-300 resize-none text-base p-4 h-32 focus:border-blue-500" 
            />

            <div className="flex gap-4 justify-end pt-4">
              <Button 
                type="button" 
                variant="outline" 
                onClick={handleCancel}
                disabled={isSubmitting}
                className="px-6"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="px-6"
              >
                {isSubmitting 
                  ? 'Saving...' 
                  : editingTask 
                    ? 'Update Task' 
                    : 'Add Task'
                }
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
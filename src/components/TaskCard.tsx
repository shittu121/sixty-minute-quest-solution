// TaskCard component with proper display and interactions
// Requirements:
// - Display task title, description, priority, due date
// - Show completion status
// - Include edit and delete buttons
// - Use proper TypeScript types
// - Apply priority color coding
// - Make it responsive

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { CalendarIcon, EditIcon, Trash2Icon, CheckCircleIcon, CircleIcon } from "lucide-react";
import { Task } from "./TaskForm";

interface TaskCardProps {
  task: Task;
  onEdit?: (task: Task) => void;
  onDelete?: (taskId: string) => void;
  onToggleComplete?: (taskId: string) => void;
}

// Helper function to get priority color and variant
const getPriorityStyles = (priority: 'High' | 'Medium' | 'Low') => {
  switch (priority) {
    case 'High':
      return {
        variant: 'destructive' as const,
        bgColor: 'bg-red-50',
        borderColor: 'border-red-200',
        textColor: 'text-red-700'
      };
    case 'Medium':
      return {
        variant: 'secondary' as const,
        bgColor: 'bg-yellow-50',
        borderColor: 'border-yellow-200',
        textColor: 'text-yellow-700'
      };
    case 'Low':
      return {
        variant: 'outline' as const,
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200',
        textColor: 'text-green-700'
      };
    default:
      return {
        variant: 'outline' as const,
        bgColor: 'bg-gray-50',
        borderColor: 'border-gray-200',
        textColor: 'text-gray-700'
      };
  }
};

// Helper function to check if task is overdue
const isOverdue = (dueDate?: string, completed?: boolean): boolean => {
  if (!dueDate || completed) return false;
  const today = new Date();
  const due = new Date(dueDate);
  today.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);
  return due < today;
};

// Helper function to format date
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export const TaskCard = ({ 
  task, 
  onEdit, 
  onDelete, 
  onToggleComplete 
}: TaskCardProps) => {
  const priorityStyles = getPriorityStyles(task.priority);
  const taskOverdue = isOverdue(task.dueDate, task.completed);
  
  const handleToggleComplete = () => {
    if (onToggleComplete) {
      onToggleComplete(task.id);
    }
  };

  const handleEdit = () => {
    if (onEdit && !task.completed) {
      onEdit(task);
    }
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete(task.id);
    }
  };

  return (
    <Card 
      className={`
        w-full transition-all duration-200 hover:shadow-md
        ${task.completed ? 'opacity-70 bg-gray-50' : 'bg-white'}
        ${taskOverdue ? 'border-red-300 shadow-red-100' : 'border-gray-200'}
        ${priorityStyles.borderColor}
      `}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            {/* Completion Checkbox */}
            <div className="flex items-center pt-1">
              <Button
                variant="ghost"
                size="sm"
                className="p-0 h-auto hover:bg-transparent"
                onClick={handleToggleComplete}
              >
                {task.completed ? (
                  <CheckCircleIcon className="w-5 h-5 text-green-600" />
                ) : (
                  <CircleIcon className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                )}
              </Button>
            </div>

            {/* Task Title and Priority */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <h3 
                  className={`
                    font-semibold text-lg leading-tight truncate
                    ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}
                  `}
                  title={task.title}
                >
                  {task.title}
                </h3>
                <Badge 
                  variant={priorityStyles.variant}
                  className={`
                    flex-shrink-0 text-xs font-medium
                    ${priorityStyles.textColor}
                  `}
                >
                  {task.priority}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>

      {/* Task Description */}
      {task.description && (
        <CardContent className="pt-0 pb-3">
          <p 
            className={`
              text-sm leading-relaxed
              ${task.completed ? 'line-through text-gray-400' : 'text-gray-600'}
            `}
          >
            {task.description}
          </p>
        </CardContent>
      )}

      <CardFooter className="pt-0 pb-4">
        <div className="flex items-center justify-between w-full gap-3 flex-wrap">
          {/* Due Date and Created Date */}
          <div className="flex flex-col gap-1 text-xs text-gray-500 min-w-0">
            {task.dueDate && (
              <div 
                className={`
                  flex items-center gap-1
                  ${taskOverdue ? 'text-red-600 font-medium' : 'text-gray-500'}
                  ${task.completed ? 'line-through text-gray-400' : ''}
                `}
              >
                <CalendarIcon className="w-3 h-3" />
                <span className="truncate">
                  Due: {formatDate(task.dueDate)}
                  {taskOverdue && !task.completed && (
                    <span className="ml-1 font-semibold">(Overdue)</span>
                  )}
                </span>
              </div>
            )}
            <div className="flex items-center gap-1 text-gray-400">
              <span className="truncate">
                Created: {formatDate(task.createdAt.toISOString())}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleEdit}
              disabled={task.completed}
              className={`
                h-8 px-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50
                ${task.completed ? 'opacity-50 cursor-not-allowed' : ''}
              `}
              title={task.completed ? 'Cannot edit completed tasks' : 'Edit task'}
            >
              <EditIcon className="w-4 h-4" />
              <span className="sr-only">Edit</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDelete}
              className="h-8 px-2 text-red-600 hover:text-red-800 hover:bg-red-50"
              title="Delete task"
            >
              <Trash2Icon className="w-4 h-4" />
              <span className="sr-only">Delete</span>
            </Button>
          </div>
        </div>
      </CardFooter>

      {/* Priority Color Accent */}
      <div 
        className={`
          absolute top-0 left-0 w-1 h-full rounded-l-lg
          ${task.priority === 'High' ? 'bg-red-500' : ''}
          ${task.priority === 'Medium' ? 'bg-yellow-500' : ''}
          ${task.priority === 'Low' ? 'bg-green-500' : ''}
        `}
      />
    </Card>
  );
};
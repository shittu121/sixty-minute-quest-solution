/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Control } from 'react-hook-form';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from './ui/input';
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup } from '@/components/ui/radio-group';
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";

enum FieldTypes {
  INPUT = 'input',
  SELECT = 'select',
  CHECKBOX = 'checkbox',
  TEXTAREA = 'textarea',
  RADIOGROUP = 'radio-group',
}

type ReusableFormFieldProps = {
  control: Control<any>;
  fieldType: string;
  name: string;
  label?: string;
  selectlabel?: string;
  placeholder?: string;
  type?: string;
  className?: string;
  FormControlClassName?: string;
  InputclassName?: string;
  TextareaClassName?: string;
  SelectContentClassName?: string;
  children?: React.ReactNode;
  disabled?: boolean;
  options?: string[];
};

const RenderField = ({
  field,
  props,
}: {
  field: any;
  props: ReusableFormFieldProps;
}) => {
  switch (props.fieldType) {
    case FieldTypes.INPUT:
      return (
        <div className="group relative min-w-[300px]">
          <label
            htmlFor={field.name}
            className="origin-start absolute top-1/2 block -translate-y-1/2 cursor-text px-1 text-sm text-muted-foreground/70 transition-all 
              group-focus-within:pointer-events-none group-focus-within:top-0 group-focus-within:cursor-default group-focus-within:text-xs 
              group-focus-within:font-medium group-focus-within:text-foreground has-[+input:not(:placeholder-shown)]:pointer-events-none 
              has-[+input:not(:placeholder-shown)]:top-0 has-[+input:not(:placeholder-shown)]:cursor-default has-[+input:not(:placeholder-shown)]:text-xs 
              has-[+input:not(:placeholder-shown)]:font-medium has-[+input:not(:placeholder-shown)]:text-foreground"
          >
            <span className="inline-flex bg-background px-2 text-sm font-medium text-gray-700 mb-1">{props.label}</span>
          </label>
          <Input id={field.name} className={props.InputclassName} placeholder=" " {...field} disabled={props.disabled} type={props.type} />
        </div>
      );

    case FieldTypes.SELECT:
      return (
        <div className="">
          <label className='bg-background px-2 w-full text-sm font-medium text-gray-700 mb-2'>{props.selectlabel}</label>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
          <FormControl className={props.FormControlClassName}>
            <SelectTrigger disabled={props.disabled}>
              <SelectValue placeholder={props.placeholder ?? ''} />
            </SelectTrigger>
          </FormControl>
          <SelectContent className={props.SelectContentClassName}>{props.children}</SelectContent>
        </Select>
        </div>
      );

    case FieldTypes.RADIOGROUP:
      return (
        <FormControl>
          <RadioGroup
            onValueChange={field.onChange}
            defaultValue={field.value}
            className={`flex flex-col space-y-1 cursor-pointer ${props.className}`}>
            {props.children}
          </RadioGroup>
        </FormControl>
      );
    

      case FieldTypes.CHECKBOX:
        return (
          <FormControl>
            <div className="grid grid-cols-2 gap-4">
              {props.options?.map((option: string, index: number) => {
                const id = `${field.name}-${option}-${index}`;
                const isChecked = field.value?.includes(option);
                const toggleValue = (checked: boolean) => {
                  const newValue = checked
                    ? [...(field.value || []), option]
                    : (field.value || []).filter((val: string) => val !== option);
                  field.onChange(newValue);
                };
      
                return (
                  <FormItem key={id} className="border p-3 border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                    <Checkbox
                      id={id}
                      checked={isChecked}
                      onCheckedChange={toggleValue}
                      disabled={props.disabled}
                      className="w-5 h-5 text-blue-600 border-2 rounded-none  border-gray-500 focus:ring-blue-500"
                    />
                    <Label
                      htmlFor={id}
                      className=""
                    >
                      {option}
                    </Label>
                    </div>
                  </FormItem>
                );
              })}
            </div>
          </FormControl>
        );
      


    
    case FieldTypes.TEXTAREA:
      return (
        <FormControl>
          <Textarea
            {...field}
            placeholder={props.placeholder}
            className={props.TextareaClassName}>
          </Textarea>
        </FormControl>
      );
  }
};

const ReusableFormField = (props: ReusableFormFieldProps) => {
  const { control, label, name } = props;
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && props.fieldType !== FieldTypes.CHECKBOX && props.fieldType !== FieldTypes.INPUT && (
              <FormLabel className='text-[1.4rem]'>{label}</FormLabel>
          )}
          <RenderField field={field} props={props} />
          <FormMessage className='text-[1rem]' />
        </FormItem>
      )}
    />
  );
};

export default ReusableFormField;

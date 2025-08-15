"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { ListChecks } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

type Task = {
  id: number;
  text: string;
  completed: boolean;
};

type Category = {
  title: string;
  tasks: Task[];
};

const initialChecklist: Category[] = [
  {
    title: "12+ Months Out",
    tasks: [
      { id: 1, text: 'Set a budget', completed: true },
      { id: 2, text: 'Create a guest list draft', completed: true },
      { id: 3, text: 'Book venue', completed: false },
      { id: 4, text: 'Hire a wedding planner', completed: false },
    ]
  },
  {
    title: "8-10 Months Out",
    tasks: [
      { id: 5, text: 'Hire photographer and videographer', completed: true },
      { id: 6, text: 'Book caterer and entertainment', completed: false },
      { id: 7, text: 'Shop for wedding dress', completed: false },
      { id: 8, text: 'Launch wedding website', completed: false },
    ]
  },
  {
    title: "4-6 Months Out",
    tasks: [
      { id: 9, text: 'Order wedding invitations', completed: false },
      { id: 10, text: 'Select wedding rings', completed: false },
      { id: 11, text: 'Book honeymoon', completed: false },
    ]
  },
   {
    title: "1-2 Months Out",
    tasks: [
      { id: 12, text: 'Mail invitations', completed: false },
      { id: 13, text: 'Get marriage license', completed: false },
      { id: 14, text: 'Final dress fitting', completed: false },
    ]
  }
];

const Checklist = () => {
  const [checklist, setChecklist] = useState<Category[]>(initialChecklist);

  const handleToggle = (categoryId: number, taskId: number) => {
    const newChecklist = [...checklist];
    const category = newChecklist[categoryId];
    const task = category.tasks.find(t => t.id === taskId);
    if (task) {
      task.completed = !task.completed;
      setChecklist(newChecklist);
    }
  };
  
  const totalTasks = useMemo(() => checklist.reduce((sum, cat) => sum + cat.tasks.length, 0), [checklist]);
  const completedTasks = useMemo(() => checklist.reduce((sum, cat) => sum + cat.tasks.filter(t => t.completed).length, 0), [checklist]);
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-lg">
      <CardHeader className="flex flex-row items-center gap-4 bg-card-foreground/5 p-4">
        <ListChecks className="h-6 w-6 text-primary" />
        <CardTitle className="font-headline text-2xl">Wedding Checklist</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="mb-6 space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
                <p>Overall Progress</p>
                <p>{completedTasks} of {totalTasks} tasks completed</p>
            </div>
          <Progress value={progress} className="h-2" />
        </div>
        <Accordion type="multiple" defaultValue={['12+ Months Out']} className="w-full">
            {checklist.map((category, catIndex) => (
                <AccordionItem value={category.title} key={category.title}>
                    <AccordionTrigger className="font-headline text-lg">{category.title}</AccordionTrigger>
                    <AccordionContent>
                        <div className="space-y-4 pt-2">
                        {category.tasks.map((task) => (
                            <div key={task.id} className="flex items-center space-x-3 rounded-md p-3 transition-colors hover:bg-accent/50">
                                <Checkbox
                                    id={`task-${task.id}`}
                                    checked={task.completed}
                                    onCheckedChange={() => handleToggle(catIndex, task.id)}
                                />
                                <Label htmlFor={`task-${task.id}`} className={`flex-grow text-base ${task.completed ? 'text-muted-foreground line-through' : ''}`}>
                                    {task.text}
                                </Label>
                            </div>
                        ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
      </CardContent>
    </Card>
  );
};

export default Checklist;


'use client';
import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Header } from '@/components/Header';
import { ListChecks, PlusCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';

const initialChecklistData = [
  {
    title: '12+ Months Before',
    tasks: [
      { id: 't1', label: 'Set a wedding budget' },
      { id: 't2', label: 'Create a guest list' },
      { id: 't3', label: 'Book a venue' },
      { id: 't4', label: 'Hire a wedding planner' },
      { id: 't5', label: 'Choose your wedding party' },
    ],
  },
  {
    title: '9-12 Months Before',
    tasks: [
      { id: 't6', label: 'Shop for a wedding dress' },
      { id: 't7', label: 'Book photographer and videographer' },
      { id: 't8', label: 'Book entertainment (band/DJ)' },
      { id: 't9', label: 'Book caterer' },
      { id: 't10', label: 'Start looking at invitations' },
    ],
  },
  {
    title: '6-9 Months Before',
    tasks: [
      { id: 't11', label: 'Send save-the-dates' },
      { id: 't12', label: 'Shop for bridesmaid dresses' },
      { id: 't13', label: 'Book a florist' },
      { id: 't14', label: 'Arrange transportation' },
      { id: 't15', label: 'Book honeymoon' },
    ],
  },
  {
    title: '4-6 Months Before',
    tasks: [
      { id: 't16', label: 'Purchase wedding rings' },
      { id: 't17', label: 'Finalize guest list' },
      { id: 't18', label: 'Book rehearsal dinner venue' },
      { id: 't19', label: 'Order a wedding cake' },
      { id: 't20', label: 'Get groom\'s attire' },
    ],
  },
  {
    title: '2-3 Months Before',
    tasks: [
      { id: 't21', label: 'Mail wedding invitations' },
      { id: 't22', label: 'Obtain a marriage license' },
      { id: 't23', label: 'Finalize menu with caterer' },
      { id: 't24', label: 'Write your vows' },
      { id: 't25', label: 'First wedding dress fitting' },
    ],
  },
  {
    title: '1 Month Before',
    tasks: [
      { id: 't26', label: 'Confirm all vendors' },
      { id: 't27', label: 'Create a seating chart' },
      { id: 't28', label: 'Final dress fitting' },
      { id: 't29', label: 'Pack for your honeymoon' },
      { id: 't30', label: 'Give song list to DJ/band' },
    ],
  },
];


export default function ChecklistPage() {
  const [checklistData, setChecklistData] = useState(initialChecklistData);
  const [newTaskInputs, setNewTaskInputs] = useState<Record<string, string>>({});

  const allTasks = useMemo(() => checklistData.flatMap(group => group.tasks), [checklistData]);
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({});

  const handleCheckedChange = (taskId: string, checked: boolean) => {
    setCheckedTasks(prev => ({
      ...prev,
      [taskId]: checked,
    }));
  };
  
  const handleNewTaskInputChange = (title: string, value: string) => {
    setNewTaskInputs(prev => ({
        ...prev,
        [title]: value,
    }));
  };

  const handleAddTask = (title: string) => {
    const taskLabel = newTaskInputs[title];
    if (!taskLabel || taskLabel.trim() === '') return;

    setChecklistData(prevData => {
        return prevData.map(group => {
            if (group.title === title) {
                const newTask = {
                    id: `task-${Date.now()}`,
                    label: taskLabel,
                };
                return {
                    ...group,
                    tasks: [...group.tasks, newTask]
                };
            }
            return group;
        });
    });

    setNewTaskInputs(prev => ({ ...prev, [title]: '' }));
  };

  const totalTasks = allTasks.length;
  const completedTasks = Object.values(checkedTasks).filter(Boolean).length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="md:container md:mx-auto md:py-8">
        <Card className="shadow-lg md:rounded-lg">
          <CardHeader className="p-4">
            <CardTitle className="flex items-center text-2xl font-bold">
              <ListChecks className="mr-3 h-8 w-8 text-primary" />
              Wedding Checklist
            </CardTitle>
            <CardDescription className="pt-2">
              Your personalized guide to planning the perfect day. Track your progress, and add your own tasks.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4">
            <div className="pt-4">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-muted-foreground">{completedTasks} of {totalTasks} tasks completed</span>
                <span className="text-sm font-bold text-primary">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
            <Accordion type="multiple" defaultValue={['item-0']} className="w-full mt-4">
              {checklistData.map((group, index) => (
                <AccordionItem value={`item-${index}`} key={group.title}>
                  <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                    {group.title}
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4">
                      {group.tasks.map(task => (
                        <div key={task.id} className="flex items-center space-x-3">
                          <Checkbox 
                            id={task.id} 
                            checked={!!checkedTasks[task.id]}
                            onCheckedChange={(checked) => handleCheckedChange(task.id, !!checked)}
                          />
                          <Label 
                            htmlFor={task.id}
                            className={`text-base font-normal ${checkedTasks[task.id] ? 'text-muted-foreground line-through' : ''}`}
                          >
                            {task.label}
                          </Label>
                        </div>
                      ))}
                      <div className="flex flex-col sm:flex-row items-center gap-2 pt-4">
                        <Input 
                          placeholder="Add a new task..."
                          value={newTaskInputs[group.title] || ''}
                          onChange={(e) => handleNewTaskInputChange(group.title, e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleAddTask(group.title)}
                          className="w-full"
                        />
                        <Button onClick={() => handleAddTask(group.title)} size="sm" className="w-full sm:w-auto">
                          <PlusCircle className="h-4 w-4 mr-2" />
                          Add Task
                        </Button>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

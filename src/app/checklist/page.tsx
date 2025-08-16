
'use client';
import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Header } from '@/components/Header';
import Link from 'next/link';
import { Home as HomeIcon, Users, Store, Heart, User, ListChecks, PlusCircle, DollarSign } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';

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

const initialBudgetData = [
  { category: 'Venue', estimated: 50000000, actual: 55000000 },
  { category: 'Catering (100 pax)', estimated: 30000000, actual: 28000000 },
  { category: 'Photography & Videography', estimated: 15000000, actual: 15000000 },
  { category: 'Wedding Attire', estimated: 20000000, actual: 25000000 },
  { category: 'Decorations & Flowers', estimated: 10000000, actual: 12000000 },
  { category: 'Entertainment (DJ/Band)', estimated: 8000000, actual: 7500000 },
  { category: 'Invitations & Stationery', estimated: 3000000, actual: 3000000 },
  { category: 'Wedding Rings', estimated: 10000000, actual: 10000000 },
  { category: 'Miscellaneous', estimated: 5000000, actual: 0 },
];

export default function ChecklistPage() {
  const [checklistData, setChecklistData] = useState(initialChecklistData);
  const [newTaskInputs, setNewTaskInputs] = useState<Record<string, string>>({});

  const allTasks = useMemo(() => checklistData.flatMap(group => group.tasks), [checklistData]);
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({});

  const [budgetData, setBudgetData] = useState(initialBudgetData);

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

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);
  }

  const budgetTotals = useMemo(() => {
    const totalEstimated = budgetData.reduce((sum, item) => sum + item.estimated, 0);
    const totalActual = budgetData.reduce((sum, item) => sum + item.actual, 0);
    const remaining = totalEstimated - totalActual;
    return { totalEstimated, totalActual, remaining };
  }, [budgetData]);

  const totalTasks = allTasks.length;
  const completedTasks = Object.values(checkedTasks).filter(Boolean).length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="p-4 md:p-8 container mx-auto">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center text-3xl font-bold">
              <ListChecks className="mr-3 h-8 w-8 text-primary" />
              Wedding Planner
            </CardTitle>
            <CardDescription className="pt-2">
              Your personalized guide to planning the perfect day. Track your progress, manage your budget, and add your own tasks.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="checklist" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="checklist">Checklist</TabsTrigger>
                <TabsTrigger value="budgeting">Budgeting</TabsTrigger>
              </TabsList>
              <TabsContent value="checklist" className="mt-4">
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
                          <div className="flex items-center gap-2 pt-4">
                            <Input 
                              placeholder="Add a new task..."
                              value={newTaskInputs[group.title] || ''}
                              onChange={(e) => handleNewTaskInputChange(group.title, e.target.value)}
                              onKeyPress={(e) => e.key === 'Enter' && handleAddTask(group.title)}
                            />
                            <Button onClick={() => handleAddTask(group.title)} size="sm">
                              <PlusCircle className="h-4 w-4 mr-2" />
                              Add Task
                            </Button>
                          </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabsContent>
              <TabsContent value="budgeting" className="mt-4">
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <DollarSign className="mr-2 h-6 w-6" />
                            Wedding Budget
                        </CardTitle>
                         <CardDescription>
                            Keep track of your wedding expenses.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center mb-6">
                            <div>
                                <p className="text-sm text-muted-foreground">Total Budget</p>
                                <p className="text-xl font-bold">{formatCurrency(budgetTotals.totalEstimated)}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Total Spent</p>
                                <p className="text-xl font-bold text-primary">{formatCurrency(budgetTotals.totalActual)}</p>
                            </div>
                             <div>
                                <p className="text-sm text-muted-foreground">Remaining</p>
                                <p className={`text-xl font-bold ${budgetTotals.remaining < 0 ? 'text-destructive' : ''}`}>{formatCurrency(budgetTotals.remaining)}</p>
                            </div>
                       </div>
                        <div className="hidden md:block">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Category</TableHead>
                                        <TableHead className="text-right">Estimated</TableHead>
                                        <TableHead className="text-right">Actual</TableHead>
                                        <TableHead className="text-right">Difference</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {budgetData.map(item => {
                                        const difference = item.estimated - item.actual;
                                        return (
                                        <TableRow key={item.category}>
                                            <TableCell className="font-medium">{item.category}</TableCell>
                                            <TableCell className="text-right">{formatCurrency(item.estimated)}</TableCell>
                                            <TableCell className="text-right">{formatCurrency(item.actual)}</TableCell>
                                            <TableCell className={`text-right ${difference < 0 ? 'text-destructive' : 'text-green-600'}`}>
                                                {formatCurrency(difference)}
                                            </TableCell>
                                        </TableRow>
                                        )
                                    })}
                                </TableBody>
                            </Table>
                        </div>
                        <div className="md:hidden space-y-4">
                           {budgetData.map(item => {
                                const difference = item.estimated - item.actual;
                                return (
                                <Card key={item.category} className="bg-muted/50">
                                    <CardContent className="p-4">
                                        <p className="font-bold mb-2">{item.category}</p>
                                        <div className="space-y-2 text-sm">
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Estimated:</span>
                                                <span>{formatCurrency(item.estimated)}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-muted-foreground">Actual:</span>
                                                <span>{formatCurrency(item.actual)}</span>
                                            </div>
                                            <Separator />
                                             <div className="flex justify-between font-medium">
                                                <span className="text-muted-foreground">Difference:</span>
                                                <span className={`${difference < 0 ? 'text-destructive' : 'text-green-600'}`}>{formatCurrency(difference)}</span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                                )
                           })}
                        </div>
                    </CardContent>
                     <CardFooter className="flex justify-end pt-6">
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Item
                        </Button>
                    </CardFooter>
                </Card>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>
      <div className="pb-20 md:pb-0">
        <nav className="fixed bottom-0 left-0 right-0 bg-background border-t md:hidden">
          <div className="flex justify-around py-2">
            <Link href="/" className="flex flex-col items-center text-muted-foreground">
              <HomeIcon size={24} />
              <span className="text-xs mt-1">Home</span>
            </Link>
            <Link href="/vendors" className="flex flex-col items-center text-muted-foreground">
              <Users size={24} />
              <span className="text-xs mt-1">Vendors</span>
            </Link>
            <Link href="/store" className="flex flex-col items-center text-muted-foreground">
              <Store size={24} />
              <span className="text-xs mt-1">Store</span>
            </Link>
            <Link href="/inspirations" className="flex flex-col items-center text-muted-foreground">
              <Heart size={24} />
              <span className="text-xs mt-1">Inspirations</span>
            </Link>
            <Link href="/profile" className="flex flex-col items-center text-muted-foreground">
              <User size={24} />
              <span className="text-xs mt-1">Profile</span>
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}

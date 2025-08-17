
'use client';
import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Header } from '@/components/Header';
import { Home as HomeIcon, Users, Store, Heart, User, ListChecks, PlusCircle, DollarSign, Trash2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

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

const initialBudgetItems = [
    { id: 'b1', category: 'Venue', estimated: 75000000, actual: 80000000 },
    { id: 'b2', category: 'Catering (100 guests)', estimated: 50000000, actual: 55000000 },
    { id: 'b3', category: 'Photography & Videography', estimated: 25000000, actual: 25000000 },
    { id: 'b4', category: 'Wedding Attire', estimated: 20000000, actual: 22000000 },
    { id: 'b5', category: 'Decorations & Flowers', estimated: 15000000, actual: 18000000 },
    { id: 'b6', category: 'Entertainment', estimated: 10000000, actual: 10000000 },
];

const COLORS = ['#FFC107', '#FF5722', '#8BC34A', '#2196F3', '#9C27B0', '#009688', '#E91E63'];

export default function ChecklistPage() {
  const [checklistData, setChecklistData] = useState(initialChecklistData);
  const [newTaskInputs, setNewTaskInputs] = useState<Record<string, string>>({});

  const allTasks = useMemo(() => checklistData.flatMap(group => group.tasks), [checklistData]);
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({});

  const [budgetItems, setBudgetItems] = useState(initialBudgetItems);
  const [newBudgetItem, setNewBudgetItem] = useState({ category: '', estimated: '' });
  const [isBudgetDialogOpen, setIsBudgetDialogOpen] = useState(false);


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

  const handleBudgetChange = (id: string, field: 'estimated' | 'actual', value: string) => {
    const numericValue = value === '' ? 0 : parseInt(value.replace(/[^0-9]/g, ''), 10);
    setBudgetItems(items => items.map(item => item.id === id ? { ...item, [field]: numericValue } : item));
  };
  
  const handleNewBudgetItemChange = (field: 'category' | 'estimated', value: string) => {
      setNewBudgetItem(prev => ({ ...prev, [field]: value }));
  };

  const handleAddBudgetItem = () => {
    if (!newBudgetItem.category || !newBudgetItem.estimated) return;
    const newItem = {
        id: `b${Date.now()}`,
        category: newBudgetItem.category,
        estimated: parseInt(newBudgetItem.estimated.replace(/[^0-9]/g, ''), 10),
        actual: 0
    };
    setBudgetItems(prev => [...prev, newItem]);
    setNewBudgetItem({ category: '', estimated: '' });
    setIsBudgetDialogOpen(false);
  };

  const handleDeleteBudgetItem = (id: string) => {
      setBudgetItems(items => items.filter(item => item.id !== id));
  };

  const { totalEstimated, totalActual } = useMemo(() => {
    return budgetItems.reduce((acc, item) => {
        acc.totalEstimated += item.estimated;
        acc.totalActual += item.actual;
        return acc;
    }, { totalEstimated: 0, totalActual: 0 });
  }, [budgetItems]);

  const formatCurrency = (value: number) => {
      return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);
  };
  
  const pieData = budgetItems.map(item => ({ name: item.category, value: item.estimated }));

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="p-4 md:p-8 container mx-auto">
        <Tabs defaultValue="checklist" className="w-full">
            <div className="flex justify-center">
                <TabsList>
                    <TabsTrigger value="checklist">Checklist</TabsTrigger>
                    <TabsTrigger value="budgeting">Budgeting</TabsTrigger>
                </TabsList>
            </div>
            <TabsContent value="checklist">
                <Card className="shadow-lg mt-4">
                  <CardHeader>
                    <CardTitle className="flex items-center text-3xl font-bold">
                      <ListChecks className="mr-3 h-8 w-8 text-primary" />
                      Wedding Checklist
                    </CardTitle>
                    <CardDescription className="pt-2">
                      Your personalized guide to planning the perfect day. Track your progress, and add your own tasks.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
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
            </TabsContent>
            <TabsContent value="budgeting">
                <Card className="shadow-lg mt-4">
                    <CardHeader>
                        <CardTitle className="flex items-center text-3xl font-bold">
                            <DollarSign className="mr-3 h-8 w-8 text-primary" />
                            Wedding Budget
                        </CardTitle>
                        <CardDescription>
                            Manage your wedding expenses and stay on track.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 text-center">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Estimated</CardTitle>
                                    <p className="text-2xl font-bold">{formatCurrency(totalEstimated)}</p>
                                </CardHeader>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Spent</CardTitle>
                                    <p className="text-2xl font-bold">{formatCurrency(totalActual)}</p>
                                </CardHeader>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm font-medium text-muted-foreground">Remaining</CardTitle>
                                    <p className={`text-2xl font-bold ${totalEstimated - totalActual < 0 ? 'text-destructive' : 'text-green-600'}`}>{formatCurrency(totalEstimated - totalActual)}</p>
                                </CardHeader>
                            </Card>
                        </div>

                         <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                            <div className="lg:col-span-3">
                                 <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[30%]">Category</TableHead>
                                            <TableHead>Estimated</TableHead>
                                            <TableHead>Actual</TableHead>
                                            <TableHead className="hidden sm:table-cell">Difference</TableHead>
                                            <TableHead><span className="sr-only">Actions</span></TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {budgetItems.map(item => {
                                            const difference = item.actual - item.estimated;
                                            return (
                                                <TableRow key={item.id}>
                                                    <TableCell className="font-medium break-words">{item.category}</TableCell>
                                                    <TableCell>
                                                        <Input value={new Intl.NumberFormat('id-ID').format(item.estimated)} onChange={(e) => handleBudgetChange(item.id, 'estimated', e.target.value)} className="h-8 min-w-[80px]" />
                                                    </TableCell>
                                                    <TableCell>
                                                        <Input value={new Intl.NumberFormat('id-ID').format(item.actual)} onChange={(e) => handleBudgetChange(item.id, 'actual', e.target.value)} className="h-8 min-w-[80px]" />
                                                    </TableCell>
                                                    <TableCell className={`hidden sm:table-cell ${difference > 0 ? 'text-destructive' : 'text-green-600'}`}>
                                                        {formatCurrency(difference)}
                                                    </TableCell>
                                                    <TableCell>
                                                        <Button variant="ghost" size="icon" onClick={() => handleDeleteBudgetItem(item.id)}>
                                                            <Trash2 className="h-4 w-4 text-muted-foreground"/>
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            )
                                        })}
                                    </TableBody>
                                </Table>
                                <div className="flex justify-end mt-4">
                                  <Dialog open={isBudgetDialogOpen} onOpenChange={setIsBudgetDialogOpen}>
                                    <DialogTrigger asChild>
                                      <Button>
                                        <PlusCircle className="mr-2 h-4 w-4" />
                                        Add Budget Item
                                      </Button>
                                    </DialogTrigger>
                                    <DialogContent className="sm:max-w-[425px]">
                                      <DialogHeader>
                                        <DialogTitle>Add New Budget Item</DialogTitle>
                                        <DialogDescription>
                                          Enter the details for your new budget category. Click save when you're done.
                                        </DialogDescription>
                                      </DialogHeader>
                                      <div className="grid gap-4 py-4">
                                        <div className="grid grid-cols-4 items-center gap-4">
                                          <Label htmlFor="category" className="text-right">
                                            Category
                                          </Label>
                                          <Input id="category" value={newBudgetItem.category} onChange={(e) => handleNewBudgetItemChange('category', e.target.value)} className="col-span-3" />
                                        </div>
                                        <div className="grid grid-cols-4 items-center gap-4">
                                          <Label htmlFor="estimated" className="text-right">
                                            Estimated Cost
                                          </Label>
                                          <Input id="estimated" value={newBudgetItem.estimated} onChange={(e) => handleNewBudgetItemChange('estimated', e.target.value)} className="col-span-3" />
                                        </div>
                                      </div>
                                      <DialogFooter>
                                        <Button onClick={handleAddBudgetItem} type="submit">Save changes</Button>
                                      </DialogFooter>
                                    </DialogContent>
                                  </Dialog>
                                </div>
                            </div>
                            <div className="lg:col-span-2">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Budget Allocation</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                         <ResponsiveContainer width="100%" height={300}>
                                            <PieChart>
                                                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                                    {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                                                </Pie>
                                                <Tooltip formatter={(value: number) => formatCurrency(value)} />
                                                <Legend />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>

                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

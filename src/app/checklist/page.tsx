
'use client';
import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Header } from '@/components/Header';
import { ListChecks, PlusCircle, ArrowLeft } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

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

interface Budget {
  id: string;
  category: string;
  estimated: number;
}

interface ChartData {
  name: string;
  value: number;
}

const initialBudgetData: Budget[] = [
  { id: 'b1', category: 'Venue', estimated: 50000000 },
  { id: 'b2', category: 'Catering (100 guests)', estimated: 25000000 },
  { id: 'b3', category: 'Photography', estimated: 15000000 },
  { id: 'b4', category: 'Wedding Rings', estimated: 10000000 },
];

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088fe', '#00c49f', '#ffbb28'];

const currencyFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export default function ChecklistPage() {
  const router = useRouter();
  const [checklistData, setChecklistData] = useState(initialChecklistData);
  const [newTaskInputs, setNewTaskInputs] = useState<Record<string, string>>({});
  const allTasks = useMemo(() => checklistData.flatMap(group => group.tasks), [checklistData]);
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({});

  const [budgetData, setBudgetData] = useState<Budget[]>(initialBudgetData);
  const [newBudgetItem, setNewBudgetItem] = useState({ category: '', estimated: '' });
  const [activeTab, setActiveTab] = useState('checklist');


  const handleCheckedChange = (taskId: string, checked: boolean) => {
    setCheckedTasks(prev => ({ ...prev, [taskId]: checked }));
  };

  const handleNewTaskInputChange = (title: string, value: string) => {
    setNewTaskInputs(prev => ({ ...prev, [title]: value }));
  };

  const handleAddTask = (title: string) => {
    const taskLabel = newTaskInputs[title];
    if (!taskLabel || taskLabel.trim() === '') return;
    setChecklistData(prevData => {
      return prevData.map(group => {
        if (group.title === title) {
          const newTask = { id: `task-${Date.now()}`, label: taskLabel };
          return { ...group, tasks: [...group.tasks, newTask] };
        }
        return group;
      });
    });
    setNewTaskInputs(prev => ({ ...prev, [title]: '' }));
  };

  const totalTasks = allTasks.length;
  const completedTasks = Object.values(checkedTasks).filter(Boolean).length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  
  const handleAddBudgetItem = () => {
    if (!newBudgetItem.category || !newBudgetItem.estimated) return;
    const newItem: Budget = {
      id: `b${Date.now()}`,
      category: newBudgetItem.category,
      estimated: parseFloat(newBudgetItem.estimated),
    };
    setBudgetData([...budgetData, newItem]);
    setNewBudgetItem({ category: '', estimated: '' });
  };

  const totalEstimated = useMemo(() => budgetData.reduce((sum, item) => sum + item.estimated, 0), [budgetData]);

  const chartData: ChartData[] = useMemo(() => {
    return budgetData.map(item => ({
      name: item.category,
      value: item.estimated
    }));
  }, [budgetData]);
  
  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    if (percent * 100 < 5) return null;
    return (
      <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };


  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main className="px-0 md:px-4">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="sticky top-0 z-10 bg-background md:static">
             <header className="flex items-center p-4 border-b md:hidden">
                <Button variant="ghost" size="icon" onClick={() => router.back()} className="shrink-0">
                    <ArrowLeft className="h-6 w-6" />
                </Button>
                <h1 className="text-lg font-semibold mx-auto">Wedding Checklist</h1>
                 <div className="w-6"/>
            </header>
            <TabsList className="grid w-full grid-cols-2 rounded-md bg-muted p-1">
              <TabsTrigger value="checklist" className="rounded-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Checklist</TabsTrigger>
              <TabsTrigger value="budgeting" className="rounded-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Budgeting</TabsTrigger>
            </TabsList>
          </div>
          <div className="pt-4 md:p-0">
          <TabsContent value="checklist">
            <Card className="shadow-lg rounded-none border-x-0 md:rounded-lg md:border-x">
               <CardHeader className="p-4">
                <div className="flex items-center">
                     <ListChecks className="mr-3 h-8 w-8 text-primary" />
                     <div>
                        <CardTitle className="text-2xl font-bold">
                            Wedding Checklist
                        </CardTitle>
                        <CardDescription className="pt-1">
                            Your personalized guide to planning the perfect day.
                        </CardDescription>
                     </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0 md:pt-4">
                <div>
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
            <Card className="shadow-lg rounded-none border-x-0 md:rounded-lg md:border-x">
               <CardHeader className="p-4">
                <div className="flex items-center">
                     <ListChecks className="mr-3 h-8 w-8 text-primary" />
                     <div>
                        <CardTitle className="text-2xl font-bold">
                            Wedding Budgeting
                        </CardTitle>
                        <CardDescription className="pt-1">
                            Manage your wedding expenses.
                        </CardDescription>
                     </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0 md:pt-4">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                  <div className="lg:col-span-3 space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle>Budget Items</CardTitle>
                      </CardHeader>
                      <CardContent>
                          <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                <tr className="border-b">
                                    <th className="text-left p-2 font-semibold">Category</th>
                                    <th className="text-right p-2 font-semibold">Estimated</th>
                                </tr>
                                </thead>
                                <tbody>
                                {budgetData.map((item) => (
                                    <tr key={item.id} className="border-b">
                                    <td className="p-2 break-words min-w-[120px]">{item.category}</td>
                                    <td className="p-2 text-right whitespace-nowrap min-w-[120px]">
                                        {currencyFormatter.format(item.estimated)}
                                    </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                          </div>
                      </CardContent>
                    </Card>
                     <Dialog>
                      <DialogTrigger asChild>
                         <Button className="w-full">
                            <PlusCircle className="mr-2" />
                             Add Budget Item
                         </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Add New Budget Item</DialogTitle>
                          <DialogDescription>
                            Enter the category and the estimated cost for the new budget item.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="category" className="text-right">
                              Category
                            </Label>
                            <Input
                              id="category"
                              value={newBudgetItem.category}
                              onChange={(e) => setNewBudgetItem({ ...newBudgetItem, category: e.target.value })}
                              className="col-span-3"
                              placeholder="e.g. Wedding Dress"
                            />
                          </div>
                          <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="estimated" className="text-right">
                              Estimated
                            </Label>
                             <Input
                              id="estimated"
                              type="number"
                              value={newBudgetItem.estimated}
                              onChange={(e) => setNewBudgetItem({ ...newBudgetItem, estimated: e.target.value })}
                              className="col-span-3"
                              placeholder="e.g. 20000000"
                            />
                          </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                               <Button type="button" onClick={handleAddBudgetItem}>
                                Save changes
                               </Button>
                            </DialogClose>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                  <div className="lg:col-span-2 space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle>Summary</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Total Estimated</span>
                          <span className="font-bold">{currencyFormatter.format(totalEstimated)}</span>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle>Budget Allocation</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                          <PieChart>
                            <Pie 
                                data={chartData} 
                                dataKey="value" 
                                nameKey="name" 
                                cx="50%" 
                                cy="50%" 
                                outerRadius={80} 
                                fill="#8884d8"
                                labelLine={false}
                                label={renderCustomizedLabel}
                            >
                              {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                            <Tooltip formatter={(value: number) => currencyFormatter.format(value)} />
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
          </div>
        </Tabs>
      </main>
    </div>
  );
}

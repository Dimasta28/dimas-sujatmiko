import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Heart, ListChecks, Mail, Users } from "lucide-react";
import Countdown from "./countdown";
import GuestList from "./guest-list";
import Invitation from "./invitation";
import Checklist from "./checklist";
import VowAssistant from "./vow-assistant";
import { WeddingRingsIcon } from "@/components/icons";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-background font-body text-foreground">
      <main className="container mx-auto p-4 md:p-8 lg:p-12">
        <header className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center gap-4">
            <WeddingRingsIcon className="h-10 w-10 text-primary" />
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-gray-800">
              Forever Starts Here
            </h1>
          </div>
          <p className="text-muted-foreground mt-2 text-lg">
            Your personal companion for the perfect wedding journey.
          </p>
        </header>

        <Tabs defaultValue="countdown" className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 h-auto">
            <TabsTrigger value="countdown" className="py-2.5">
              <Calendar className="mr-2 h-4 w-4" /> Countdown
            </TabsTrigger>
            <TabsTrigger value="guest-list" className="py-2.5">
              <Users className="mr-2 h-4 w-4" /> Guest List
            </TabsTrigger>
            <TabsTrigger value="invitation" className="py-2.5">
              <Mail className="mr-2 h-4 w-4" /> Invitation
            </TabsTrigger>
            <TabsTrigger value="checklist" className="py-2.5">
              <ListChecks className="mr-2 h-4 w-4" /> Checklist
            </TabsTrigger>
            <TabsTrigger value="vow-assistant" className="py-2.5">
              <Heart className="mr-2 h-4 w-4" /> Vow Assistant
            </TabsTrigger>
          </TabsList>
          
          <div className="mt-8">
            <TabsContent value="countdown">
              <Countdown />
            </TabsContent>
            <TabsContent value="guest-list">
              <GuestList />
            </TabsContent>
            <TabsContent value="invitation">
              <Invitation />
            </TabsContent>
            <TabsContent value="checklist">
              <Checklist />
            </TabsContent>
            <TabsContent value="vow-assistant">
              <VowAssistant />
            </TabsContent>
          </div>
        </Tabs>
      </main>
    </div>
  );
}

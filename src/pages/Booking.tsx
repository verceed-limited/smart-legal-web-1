import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon, CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { practiceAreas } from "@/data/site";

const slots = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  service: z.string().min(1),
  slot: z.string().min(1),
});

const Booking = () => {
  const [date, setDate] = useState<Date | undefined>();
  const [service, setService] = useState<string>("");
  const [slot, setSlot] = useState<string>("");
  const [confirmed, setConfirmed] = useState<{ name: string; date: string; slot: string; service: string } | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse({ ...data, service, slot });
    if (!parsed.success || !date) {
      toast.error("Please complete all fields, including date and time.");
      return;
    }
    setConfirmed({
      name: parsed.data.name,
      date: format(date, "PPPP"),
      slot,
      service: practiceAreas.find((p) => p.slug === service)?.title ?? service,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Layout>
      <PageHeader
        eyebrow="Consultation"
        title="Book a confidential consultation."
        subtitle="Select a time that works for you. A partner will confirm by email within one business day."
      />

      <section className="py-20 lg:py-28">
        <div className="container-narrow max-w-3xl">
          {confirmed ? (
            <Card className="p-10 text-center animate-scale-in">
              <div className="h-16 w-16 mx-auto rounded-full gradient-gold text-gold-foreground flex items-center justify-center">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="mt-6 font-serif text-3xl font-semibold text-navy">
                Thank you, {confirmed.name}.
              </h2>
              <p className="mt-3 text-muted-foreground">
                Your consultation request has been received. We'll confirm shortly.
              </p>
              <div className="mt-8 inline-block text-left bg-muted/50 rounded-sm p-6">
                <p className="text-sm"><span className="text-muted-foreground">Service:</span> <span className="font-medium text-navy">{confirmed.service}</span></p>
                <p className="text-sm mt-2"><span className="text-muted-foreground">Date:</span> <span className="font-medium text-navy">{confirmed.date}</span></p>
                <p className="text-sm mt-2"><span className="text-muted-foreground">Time:</span> <span className="font-medium text-navy">{confirmed.slot}</span></p>
              </div>
              <div className="mt-8">
                <Button variant="navy" onClick={() => setConfirmed(null)}>Book another</Button>
              </div>
            </Card>
          ) : (
            <Card className="p-8 md:p-10">
              <form onSubmit={onSubmit} className="grid gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <Label htmlFor="name">Full name</Label>
                    <Input id="name" name="name" required maxLength={100} className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" required maxLength={255} className="mt-2" />
                  </div>
                </div>

                <div>
                  <Label>Type of legal service</Label>
                  <Select value={service} onValueChange={setService}>
                    <SelectTrigger className="mt-2"><SelectValue placeholder="Select a practice area" /></SelectTrigger>
                    <SelectContent>
                      {practiceAreas.map((p) => (
                        <SelectItem key={p.slug} value={p.slug}>{p.title}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <Label>Preferred date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          type="button"
                          variant="outline"
                          className={cn("mt-2 w-full justify-start text-left font-normal", !date && "text-muted-foreground")}
                        >
                          <CalendarIcon className="h-4 w-4" />
                          {date ? format(date, "PPP") : <span>Pick a date</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          disabled={(d) => d < new Date(new Date().setHours(0,0,0,0)) || d.getDay() === 0}
                          initialFocus
                          className={cn("p-3 pointer-events-auto")}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div>
                    <Label>Time slot</Label>
                    <Select value={slot} onValueChange={setSlot}>
                      <SelectTrigger className="mt-2"><SelectValue placeholder="Select a time" /></SelectTrigger>
                      <SelectContent>
                        {slots.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="pt-2">
                  <Button type="submit" variant="gold" size="lg" className="w-full sm:w-auto">
                    Confirm Booking
                  </Button>
                </div>
              </form>
            </Card>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Booking;
import { useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";

const schema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Valid email required").max(255),
  phone: z.string().trim().min(7, "Phone is required").max(30),
  message: z.string().trim().min(10, "Please add a brief message").max(2000),
});

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Message received", {
        description: "A member of our intake team will respond within one business day.",
      });
      (e.target as HTMLFormElement).reset();
    }, 900);
  };

  return (
    <Layout>
      <PageHeader
        eyebrow="Contact"
        title="Speak with our team."
        subtitle="All communications are strictly confidential. We respond to every inquiry within one business day."
      />

      <section className="py-20 lg:py-28">
        <div className="container-narrow grid lg:grid-cols-5 gap-10">
          <Card className="lg:col-span-3 p-8 md:p-10">
            <h2 className="font-serif text-2xl font-semibold text-navy">Send us a message</h2>
            <form onSubmit={onSubmit} className="mt-6 grid gap-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" required maxLength={100} className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" required maxLength={255} className="mt-2" />
                </div>
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" name="phone" required maxLength={30} className="mt-2" />
              </div>
              <div>
                <Label htmlFor="message">How can we help?</Label>
                <Textarea id="message" name="message" rows={6} required maxLength={2000} className="mt-2" />
              </div>
              <div>
                <Button type="submit" variant="gold" size="lg" disabled={submitting}>
                  {submitting ? "Sending…" : "Send Message"}
                </Button>
              </div>
            </form>
          </Card>

          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <h3 className="font-serif text-lg font-semibold text-navy">Office</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-3"><MapPin className="h-4 w-4 text-gold mt-0.5" />120 Marble Avenue, Suite 1400<br/>New York, NY 10005</li>
                <li className="flex gap-3"><Phone className="h-4 w-4 text-gold mt-0.5" />+1 (212) 555-0182</li>
                <li className="flex gap-3"><Mail className="h-4 w-4 text-gold mt-0.5" />contact@summitco.law</li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="font-serif text-lg font-semibold text-navy flex items-center gap-2">
                <Clock className="h-5 w-5 text-gold" /> Business Hours
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li className="flex justify-between"><span>Monday – Friday</span><span>8:30 – 18:30</span></li>
                <li className="flex justify-between"><span>Saturday</span><span>By appointment</span></li>
                <li className="flex justify-between"><span>Sunday</span><span>Closed</span></li>
              </ul>
            </Card>
          </div>
        </div>

        <div className="container-narrow mt-12">
          <Card className="overflow-hidden">
            <iframe
              title="Office location"
              src="https://www.google.com/maps?q=Wall+Street+New+York&output=embed"
              className="w-full h-[420px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
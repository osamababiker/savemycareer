import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { type Locale } from "@/lib/i18n";
import { type Messages } from "@/lib/messages";
import { Loader2, CheckCircle } from "lucide-react";

interface WaitlistFormProps {
  messages: Messages;
  locale: Locale;
  onSubmit?: (data: FormData) => void;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  currentJob: string;
}

export default function WaitlistForm({ messages, locale, onSubmit }: WaitlistFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    currentJob: ''
  });

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Include honeypot field for bot protection
      const submissionData = { ...formData, website: '' };
      console.log('Waitlist form submitted:', submissionData);
      
      if (onSubmit) {
        await onSubmit(submissionData);
      }

      toast({
        title: messages.waitlist.form.success,
        description: locale === 'ar' ? 'شكراً لانضمامك' : 'Thank you for joining us',
      });
      
      setIsSubmitted(true);
    } catch (error: any) {
      console.error('Form submission error:', error);
      toast({
        title: messages.waitlist.form.error,
        description: error.message || (locale === 'ar' ? 'يرجى المحاولة مرة أخرى' : 'Please try again later'),
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = formData.name.trim() && formData.email.trim() && formData.phone.trim() && formData.currentJob.trim();

  if (isSubmitted) {
    return (
      <Card className="mx-auto max-w-md">
        <CardContent className="pt-6">
          <div className="text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">
              {locale === 'ar' ? 'تم التسجيل بنجاح!' : 'Successfully Registered!'}
            </h3>
            <p className="text-muted-foreground">
              {messages.waitlist.form.success}
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <section className={`py-20 lg:py-32 bg-muted/30 ${locale === 'ar' ? 'font-arabic' : ''}`} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {messages.waitlist.title}
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            {messages.waitlist.subtitle}
          </p>
        </div>

        <Card className="mx-auto max-w-md">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-2xl">
              {locale === 'ar' ? 'ابدأ رحلتك اليوم' : 'Start Your Journey Today'}
            </CardTitle>
            <CardDescription>
              {locale === 'ar' 
                ? 'املأ النموذج أدناه للحصول على الوصول المبكر'
                : 'Fill out the form below to get early access'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot field for bot protection */}
              <input 
                type="text" 
                name="website" 
                autoComplete="off" 
                tabIndex={-1}
                style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
                aria-hidden="true"
              />
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium">
                  {messages.waitlist.form.name}
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder={messages.waitlist.form.name}
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  required
                  data-testid="input-name"
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  {messages.waitlist.form.email}
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={messages.waitlist.form.email}
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  required
                  data-testid="input-email"
                  className="w-full"
                  pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-medium">
                  {messages.waitlist.form.phone}
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder={messages.waitlist.form.phone}
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  required
                  data-testid="input-phone"
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="currentJob" className="text-sm font-medium">
                  {messages.waitlist.form.currentJob}
                </Label>
                <Input
                  id="currentJob"
                  type="text"
                  placeholder={messages.waitlist.form.currentJob}
                  value={formData.currentJob}
                  onChange={(e) => handleInputChange('currentJob', e.target.value)}
                  required
                  data-testid="input-current-job"
                  className="w-full"
                />
              </div>

              <Button
                type="submit"
                className="w-full gap-2 font-semibold py-3"
                disabled={!isFormValid || isSubmitting}
                data-testid="button-submit-waitlist"
              >
                {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {isSubmitting ? messages.waitlist.form.submitting : messages.waitlist.form.submit}
              </Button>
            </form>

            <p className="mt-4 text-xs text-muted-foreground text-center">
              {locale === 'ar' 
                ? 'بالتسجيل، فإنك توافق على سياسة الخصوصية وشروط الخدمة الخاصة بنا.'
                : 'By signing up, you agree to our privacy policy and terms of service.'
              }
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
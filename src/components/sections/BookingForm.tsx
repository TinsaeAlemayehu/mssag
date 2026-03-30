import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'motion/react';
import { toast, Toaster } from 'react-hot-toast';
import { SectionLabel } from '../ui/SectionLabel';
import { Button } from '../ui/Button';

const bookingSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  phone: z.string().min(8, 'Valid phone number is required'),
  email: z.string().email('Valid email is required'),
  date: z.string().min(1, 'Preferred date is required'),
  treatment: z.string().min(1, 'Please select a treatment'),
  message: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

export const BookingForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingFormData) => {
    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.success('Booking request sent! We will contact you shortly.', {
          style: {
            background: '#2C4A1E',
            color: '#FBF8F2',
            borderRadius: '0px',
          },
        });
        reset();
      } else {
        throw new Error('Failed to submit');
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    }
  };

  return (
    <section id="booking" className="py-24 bg-warm-white">
      <Toaster position="bottom-center" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionLabel>Plan Your Visit</SectionLabel>
          <h2 className="text-4xl md:text-5xl">Book an Appointment</h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-[750px] mx-auto bg-cream p-8 md:p-12 relative"
        >
          {/* Decorative Corners */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-gold" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-gold" />

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-semibold text-ink/70">Full Name</label>
                <input
                  {...register('fullName')}
                  className="w-full bg-warm-white border-none px-4 py-3 focus:ring-1 focus:ring-gold outline-none transition-all"
                  placeholder="John Doe"
                />
                {errors.fullName && <p className="text-red-500 text-[10px] uppercase tracking-tighter">{errors.fullName.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-semibold text-ink/70">Phone Number</label>
                <input
                  {...register('phone')}
                  className="w-full bg-warm-white border-none px-4 py-3 focus:ring-1 focus:ring-gold outline-none transition-all"
                  placeholder="+971 50 000 0000"
                />
                {errors.phone && <p className="text-red-500 text-[10px] uppercase tracking-tighter">{errors.phone.message}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-semibold text-ink/70">Email Address</label>
                <input
                  {...register('email')}
                  className="w-full bg-warm-white border-none px-4 py-3 focus:ring-1 focus:ring-gold outline-none transition-all"
                  placeholder="mail@example.com"
                />
                {errors.email && <p className="text-red-500 text-[10px] uppercase tracking-tighter">{errors.email.message}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-semibold text-ink/70">Preferred Date</label>
                <input
                  type="date"
                  {...register('date')}
                  className="w-full bg-warm-white border-none px-4 py-3 focus:ring-1 focus:ring-gold outline-none transition-all"
                />
                {errors.date && <p className="text-red-500 text-[10px] uppercase tracking-tighter">{errors.date.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-semibold text-ink/70">Select Treatment</label>
              <select
                {...register('treatment')}
                className="w-full bg-warm-white border-none px-4 py-3 focus:ring-1 focus:ring-gold outline-none transition-all appearance-none"
              >
                <option value="">Choose a treatment or package</option>
                <optgroup label="Packages">
                  <option value="Weight Loss">Weight Loss / Slimming</option>
                  <option value="Stress Management">Stress Management</option>
                  <option value="Rejuvenation">Rejuvenation Package</option>
                  <option value="Pain Relief">Pain Relief Package</option>
                </optgroup>
                <optgroup label="Treatments">
                  <option value="Sirodhara">Sirodhara</option>
                  <option value="Pizhichil">Pizhichil</option>
                  <option value="Elakizhi">Elakizhi</option>
                  <option value="Njavara Kizhi">Njavara Kizhi</option>
                  <option value="Abhyanga">Abhyanga</option>
                  <option value="Kativasthi">Kativasthi</option>
                  <option value="Nasya">Nasya</option>
                  <option value="Netra Tarpanam">Netra Tarpanam</option>
                  <option value="Bashpa Swedana">Bashpa Swedana</option>
                </optgroup>
              </select>
              {errors.treatment && <p className="text-red-500 text-[10px] uppercase tracking-tighter">{errors.treatment.message}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-semibold text-ink/70">Message (Optional)</label>
              <textarea
                {...register('message')}
                rows={4}
                className="w-full bg-warm-white border-none px-4 py-3 focus:ring-1 focus:ring-gold outline-none transition-all resize-none"
                placeholder="Tell us about your health concerns..."
              />
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full py-4">
              {isSubmitting ? 'Sending...' : 'Request Appointment'}
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

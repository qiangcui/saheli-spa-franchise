import React from 'react';
import { useForm } from 'react-hook-form';
import { Section, Heading, Button, FadeIn } from '../components/UI';

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  capital: string;
  experience: string;
  hearAbout: string;
};

const Apply: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert("Application submitted! (This is a demo)");
  };

  const inputClasses = "w-full bg-luxury-black border border-white/10 p-4 outline-none focus:border-gold-500 transition-colors text-white placeholder-gray-500";
  const labelClasses = "block text-base font-bold uppercase tracking-widest text-white mb-2";

  return (
    <div className="pt-20">
      <Section gray>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Heading center title="Franchise Application" subtitle="Begin Your Journey" />
            <p className="text-white text-lg">
              Please complete the form below to request more information and begin the qualification process. All information is kept strictly confidential.
            </p>
          </div>

          <FadeIn>
            <form onSubmit={handleSubmit(onSubmit)} className="bg-luxury-gray shadow-2xl p-8 md:p-12 rounded-sm border-t-4 border-gold-500 border border-white/5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <label className={labelClasses}>First Name</label>
                  <input 
                    {...register("firstName", { required: true })} 
                    className={inputClasses} 
                    placeholder="Jane"
                  />
                  {errors.firstName && <span className="text-red-500 text-xs">Required</span>}
                </div>
                <div>
                  <label className={labelClasses}>Last Name</label>
                  <input 
                    {...register("lastName", { required: true })} 
                    className={inputClasses} 
                    placeholder="Doe"
                  />
                  {errors.lastName && <span className="text-red-500 text-xs">Required</span>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <label className={labelClasses}>Email Address</label>
                  <input 
                    type="email"
                    {...register("email", { required: true })} 
                    className={inputClasses} 
                    placeholder="jane@example.com"
                  />
                  {errors.email && <span className="text-red-500 text-xs">Required</span>}
                </div>
                <div>
                  <label className={labelClasses}>Phone Number</label>
                  <input 
                    type="tel"
                    {...register("phone", { required: true })} 
                    className={inputClasses} 
                    placeholder="(555) 123-4567"
                  />
                  {errors.phone && <span className="text-red-500 text-xs">Required</span>}
                </div>
              </div>

              <div className="mb-8">
                <label className={labelClasses}>Desired Territory (City, State)</label>
                <input 
                  {...register("location", { required: true })} 
                  className={inputClasses} 
                  placeholder="e.g. Austin, TX"
                />
              </div>

              <div className="mb-8">
                <label className={labelClasses}>Liquid Capital Available</label>
                <select {...register("capital", { required: true })} className={inputClasses}>
                  <option value="">Select Range</option>
                  <option value="<50k">Less than $50,000</option>
                  <option value="50k-100k">$50,000 - $100,000</option>
                  <option value="100k-200k">$100,000 - $200,000</option>
                  <option value="200k+">$200,000+</option>
                </select>
                {errors.capital && <span className="text-red-500 text-xs">Required</span>}
              </div>

              <div className="mb-8">
                <label className={labelClasses}>Business/Management Experience</label>
                <textarea 
                  {...register("experience")} 
                  className={`${inputClasses} h-32`}
                  placeholder="Briefly describe your background..."
                ></textarea>
              </div>

              <Button type="submit" fullWidth variant="primary">Submit Application</Button>
              
              <p className="text-sm text-white mt-6 text-center">
                By submitting this form, you agree to receive communications from Saheli Spa Franchise.
              </p>
            </form>
          </FadeIn>
        </div>
      </Section>
    </div>
  );
};

export default Apply;
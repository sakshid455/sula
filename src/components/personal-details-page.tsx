'use client';

import { useContext, useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { useAuth } from '@/hooks/use-auth';
import { LanguageContext } from '@/context/language-context';
import { translations } from '@/lib/translations';
import { getUserProfileForPageAction, updateUserProfileAction } from '@/lib/actions';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Upload, User, Save, Loader2 } from "lucide-react";
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { DatePicker } from '@/components/ui/date-picker';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';


const profileFormSchema = z.object({
  personalInfo: z.object({
    firstName: z.string().min(1, "First name is required."),
    middleName: z.string().optional(),
    lastName: z.string().min(1, "Last name is required."),
    dateOfBirth: z.date().optional(),
    gender: z.string().optional(),
    maritalStatus: z.string().optional(),
    email: z.string().email(),
    phone: z.string().min(1, "Mobile number is required."),
    alternatePhone: z.string().optional(),
    occupation: z.string().min(1, "Occupation is required."),
    monthlyIncome: z.coerce.number().optional(),
    panNumber: z.string().min(1, "PAN Number is required.").length(10, "PAN must be 10 characters."),
    aadharNumber: z.string().min(1, "Aadhar Number is required.").length(12, "Aadhar must be 12 digits."),
    nationality: z.string().min(1, "Nationality is required."),
    address: z.object({
        street: z.string().min(1, "Address is required."),
        city: z.string().min(1, "City is required."),
        state: z.string().min(1, "State is required."),
        pincode: z.string().min(1, "PIN Code is required.").length(6, "PIN Code must be 6 digits."),
        yearsAtCurrentAddress: z.string().min(1, "This field is required."),
    }).optional(),
    company: z.string().optional(),
    workExperience: z.string().optional(),
    referenceContact: z.string().optional(),
  }),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;


export function PersonalDetailsPage() {
  const { user } = useAuth();
  const { language } = useContext(LanguageContext);
  const t = translations[language];
  const { toast } = useToast();

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      personalInfo: { firstName: '', lastName: '', email: '' },
    },
    mode: 'onChange',
  });

  useEffect(() => {
    async function loadUserProfile() {
      if (user) {
        setIsLoading(true);
        const result = await getUserProfileForPageAction({ userId: user.uid });
        if (result.success && result.data?.personalInfo) {
          const profileData = result.data.personalInfo;
          form.reset({
            personalInfo: {
                ...profileData,
                firstName: profileData.firstName || user.displayName?.split(' ')[0] || '',
                lastName: profileData.lastName || user.displayName?.split(' ').slice(1).join(' ') || '',
                email: profileData.email || user.email || '',
                dateOfBirth: profileData.dateOfBirth ? new Date(profileData.dateOfBirth) : undefined,
            },
          });
          setAvatarUrl(user.photoURL);
        } else {
             form.reset({
                personalInfo: {
                    firstName: user.displayName?.split(' ')[0] || '',
                    lastName: user.displayName?.split(' ').slice(1).join(' ') || '',
                    email: user.email || '',
                },
            });
            setAvatarUrl(user.photoURL);
        }
        setIsLoading(false);
      }
    }
    loadUserProfile();
  }, [user, form]);
  
  const onSubmit = async (data: ProfileFormValues) => {
      if(!user) return;
      setIsSaving(true);
      const result = await updateUserProfileAction({ userId: user.uid, personalInfo: data.personalInfo });

      if (result.success) {
          toast({ title: "Profile Updated", description: "Your information has been successfully saved." });
      } else {
           toast({ variant: "destructive", title: "Update Failed", description: result.error || "Could not save your profile. Please try again." });
      }
      setIsSaving(false);
  };
  
  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
      if (!isJpgOrPng) {
        toast({ variant: "destructive", title: "Invalid File Type", description: "You can only upload JPG/PNG files." });
        return;
      }
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isLt2M) {
        toast({ variant: "destructive", title: "Image Too Large", description: "Image must be smaller than 2MB." });
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarUrl(reader.result as string);
        // Here you would typically upload the file to Firebase Storage
        toast({ title: "Avatar Updated", description: "Avatar preview has been updated. Save changes to make it permanent." });
      };
      reader.readAsDataURL(file);
    }
  };


  if (isLoading) {
    return (
        <div className="space-y-6">
             <div className="bg-card rounded-lg shadow-sm p-6 mb-6 border"><Skeleton className="h-24 w-full" /></div>
             <Card><CardContent className="p-6"><Skeleton className="h-96 w-full" /></CardContent></Card>
        </div>
    )
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <User className="h-6 w-6 text-primary" />
                    <CardTitle className="text-xl font-bold">Personal Details - SULA</CardTitle>
                </div>
                 <CardDescription>Smart Unified Loan Assistant</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col items-center gap-4 mb-8">
                     <Avatar className="h-32 w-32">
                        <AvatarImage src={avatarUrl || ''} />
                        <AvatarFallback className="text-4xl bg-muted"><User /></AvatarFallback>
                    </Avatar>
                     <Button asChild variant="outline">
                        <label htmlFor="avatar-upload">
                            <Upload className="mr-2 h-4 w-4" /> Upload Photo
                            <input id="avatar-upload" type="file" className="sr-only" accept="image/*" onChange={handleAvatarChange} />
                        </label>
                    </Button>
                </div>
                
                <Separator className="my-6" />
                <h3 className="text-lg font-medium mb-4">Basic Information</h3>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormField control={form.control} name="personalInfo.firstName" render={({ field }) => ( <FormItem> <FormLabel>First Name *</FormLabel> <FormControl> <Input {...field} placeholder="Enter first name" /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="personalInfo.middleName" render={({ field }) => ( <FormItem> <FormLabel>Middle Name</FormLabel> <FormControl> <Input {...field} placeholder="Enter middle name" /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="personalInfo.lastName" render={({ field }) => ( <FormItem> <FormLabel>Last Name *</FormLabel> <FormControl> <Input {...field} placeholder="Enter last name" /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="personalInfo.dateOfBirth" render={({ field }) => ( <FormItem> <FormLabel>Date of Birth *</FormLabel> <FormControl> <DatePicker date={field.value} setDate={field.onChange} /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="personalInfo.gender" render={({ field }) => ( <FormItem> <FormLabel>Gender *</FormLabel> <FormControl>
                        <RadioGroup onValueChange={field.onChange} value={field.value} className="flex items-center gap-4 pt-2">
                           <FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="male" /></FormControl><FormLabel className="font-normal">Male</FormLabel></FormItem>
                           <FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="female" /></FormControl><FormLabel className="font-normal">Female</FormLabel></FormItem>
                           <FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="other" /></FormControl><FormLabel className="font-normal">Other</FormLabel></FormItem>
                        </RadioGroup>
                    </FormControl> <FormMessage /> </FormItem> )} />
                </div>
                
                <Separator className="my-6" />
                <h3 className="text-lg font-medium mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="personalInfo.email" render={({ field }) => ( <FormItem> <FormLabel>Email Address *</FormLabel> <FormControl> <Input {...field} type="email" placeholder="Enter email address" /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="personalInfo.phone" render={({ field }) => ( <FormItem> <FormLabel>Mobile Number *</FormLabel> <FormControl> <Input {...field} placeholder="Enter mobile number" /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="personalInfo.alternatePhone" render={({ field }) => ( <FormItem> <FormLabel>Alternate Phone (Optional)</FormLabel> <FormControl> <Input {...field} placeholder="Enter alternate phone" /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="personalInfo.maritalStatus" render={({ field }) => ( <FormItem> <FormLabel>Marital Status *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select marital status" /></SelectTrigger></FormControl><SelectContent><SelectItem value="Single">Single</SelectItem><SelectItem value="Married">Married</SelectItem><SelectItem value="Divorced">Divorced</SelectItem><SelectItem value="Widowed">Widowed</SelectItem></SelectContent></Select><FormMessage /></FormItem> )} />
                </div>
                
                <Separator className="my-6" />
                <h3 className="text-lg font-medium mb-4">Identity & Professional Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="personalInfo.aadharNumber" render={({ field }) => ( <FormItem> <FormLabel>Aadhar Number *</FormLabel> <FormControl> <Input {...field} placeholder="Enter 12-digit Aadhar" maxLength={12} /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="personalInfo.panNumber" render={({ field }) => ( <FormItem> <FormLabel>PAN Number *</FormLabel> <FormControl> <Input {...field} placeholder="Enter PAN number" maxLength={10} className="uppercase" /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="personalInfo.nationality" render={({ field }) => ( <FormItem> <FormLabel>Nationality *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select nationality" /></SelectTrigger></FormControl><SelectContent><SelectItem value="Indian">Indian</SelectItem><SelectItem value="NRI">NRI</SelectItem><SelectItem value="Other">Other</SelectItem></SelectContent></Select><FormMessage /></FormItem> )} />
                    <FormField control={form.control} name="personalInfo.occupation" render={({ field }) => ( <FormItem> <FormLabel>Occupation *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select occupation" /></SelectTrigger></FormControl><SelectContent><SelectItem value="salaried">Salaried</SelectItem><SelectItem value="self-employed">Self Employed</SelectItem><SelectItem value="business">Business</SelectItem><SelectItem value="retired">Retired</SelectItem><SelectItem value="student">Student</SelectItem><SelectItem value="other">Other</SelectItem></SelectContent></Select><FormMessage /></FormItem> )} />
                </div>

                <Separator className="my-6" />
                <h3 className="text-lg font-medium mb-4">Address Information</h3>
                <div className="space-y-4">
                    <FormField control={form.control} name="personalInfo.address.street" render={({ field }) => ( <FormItem> <FormLabel>Current Address *</FormLabel> <FormControl> <Textarea rows={3} {...field} placeholder="Enter complete current address" /> </FormControl> <FormMessage /> </FormItem> )} />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <FormField control={form.control} name="personalInfo.address.city" render={({ field }) => ( <FormItem> <FormLabel>City *</FormLabel> <FormControl> <Input {...field} placeholder="Enter city" /> </FormControl> <FormMessage /> </FormItem> )} />
                        <FormField control={form.control} name="personalInfo.address.state" render={({ field }) => ( <FormItem> <FormLabel>State *</FormLabel> <FormControl> <Input {...field} placeholder="Enter state" /> </FormControl> <FormMessage /> </FormItem> )} />
                        <FormField control={form.control} name="personalInfo.address.pincode" render={({ field }) => ( <FormItem> <FormLabel>PIN Code *</FormLabel> <FormControl> <Input {...field} placeholder="Enter 6-digit PIN" maxLength={6}/> </FormControl> <FormMessage /> </FormItem> )} />
                    </div>
                     <FormField control={form.control} name="personalInfo.address.yearsAtCurrentAddress" render={({ field }) => ( <FormItem> <FormLabel>Years at Current Address *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select years" /></SelectTrigger></FormControl><SelectContent>
                        <SelectItem value="less-than-1">Less than 1 year</SelectItem>
                        <SelectItem value="1-2">1-2 years</SelectItem>
                        <SelectItem value="2-5">2-5 years</SelectItem>
                        <SelectItem value="5-10">5-10 years</SelectItem>
                        <SelectItem value="more-than-10">More than 10 years</SelectItem>
                    </SelectContent></Select><FormMessage /></FormItem> )} />
                </div>
                
                 <Separator className="my-6" />
                <h3 className="text-lg font-medium mb-4">Additional Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="personalInfo.monthlyIncome" render={({ field }) => ( <FormItem> <FormLabel>Monthly Income (₹)</FormLabel> <FormControl> <Input type="number" {...field} placeholder="Enter monthly income" /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="personalInfo.company" render={({ field }) => ( <FormItem> <FormLabel>Company/Organization</FormLabel> <FormControl> <Input {...field} placeholder="Enter company name" /> </FormControl> <FormMessage /> </FormItem> )} />
                    <FormField control={form.control} name="personalInfo.workExperience" render={({ field }) => ( <FormItem> <FormLabel>Work Experience (Years)</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select work experience" /></SelectTrigger></FormControl><SelectContent>
                        <SelectItem value="less-than-1">Less than 1 year</SelectItem>
                        <SelectItem value="1-3">1-3 years</SelectItem>
                        <SelectItem value="3-5">3-5 years</SelectItem>
                        <SelectItem value="5-10">5-10 years</SelectItem>
                        <SelectItem value="more-than-10">More than 10 years</SelectItem>
                    </SelectContent></Select><FormMessage /></FormItem> )} />
                    <FormField control={form.control} name="personalInfo.referenceContact" render={({ field }) => ( <FormItem> <FormLabel>Reference Contact</FormLabel> <FormControl> <Input {...field} placeholder="Enter reference phone number" /> </FormControl> <FormMessage /> </FormItem> )} />
                </div>

            </CardContent>
        </Card>
        <div className="flex justify-center items-center gap-4 pt-4 border-t">
             <Button type="button" variant="outline" size="lg" onClick={() => { form.reset(); toast({ title: "Form Cleared", description: "All fields have been reset." }); }}>Clear Form</Button>
             <Button type="submit" size="lg" disabled={isSaving}>
                {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                Save Personal Details
            </Button>
        </div>
      </form>
    </FormProvider>
  );
}

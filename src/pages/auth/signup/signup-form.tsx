import { useForm } from "react-hook-form";
import { any, z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useSignup } from "@/hooks/useAuth";
import { LoaderPinwheel } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";

// ✅ Zod validation schema
const formSchema = z
  .object({
    name: z.string().min(3, { message: "Name must be at least 3 characters." }),
    email: z.string().email({ message: "Please enter a valid email address." }),
    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters." }),
    confirmPassword: z.string(),
    terms: z.boolean().refine((val) => val === true, {
      message: "You must agree to the terms and conditions.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

type SignupFormValues = z.infer<typeof formSchema>;

export default function SignupForm() {
  const form = useForm<SignupFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const navigate = useNavigate();
  const [signupError, setSignupError] = useState<string | null>(null);
  const { mutateAsync: signup, isPending } = useSignup();

  const onSubmit = async (values: SignupFormValues) => {
    console.log("✅ Form Submitted:", values);
    try {
      await signup(values);
      navigate("/personal-tasks");
    } catch (error: any) {
      console.log(error);
      const serverError = error.response.data;
      if (serverError?.errors) {
        Object.entries(serverError.errors).forEach(([field, message]) => {
          form.setError(field as keyof SignupFormValues, {
            message: String(message),
          });
        });
      } else if (serverError?.statusCode === 401) {
        setSignupError(
          serverError.message ||
            "The email or password you entered is incorrect."
        );
      } else {
        toast.error("Something went wrong, please try again.");
      }
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
        {/* Name */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter your name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Email */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="Enter your email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Password */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Enter your password"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Confirm Password */}
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirm Password</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Re-enter your password"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Terms & Conditions */}
        <FormField
          control={form.control}
          name="terms"
          render={({ field }) => (
            <FormItem>
              <div className="flex flex-row items-start space-x-3">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel>
                    I agree to the{" "}
                    <a href="#" className="underline">
                      Terms and Conditions
                    </a>
                  </FormLabel>
                </div>
              </div>

              <FormMessage />
            </FormItem>
          )}
        />

        {/* Submit Button */}
        <Button type="submit" disabled={isPending} size="lg" className="w-full">
          {isPending ? (
            <LoaderPinwheel className="animate-spin h-4 w-4 mr-2" />
          ) : null}
          {isPending ? "Signing up..." : "Signup"}
        </Button>

        <div className="flex items-center justify-center">
          <p>or</p>
        </div>
        <div className="flex flex-row gap-2">
          <Button size="lg" className="w-full" variant="dark">
            <img
              className="h-7 w-7"
              src="https://www.gstatic.com/marketing-cms/assets/images/d5/dc/cfe9ce8b4425b410b49b7f2dd3f3/g.webp=s48-fcrop64=1,00000000ffffffff-rw"
            />
          </Button>

          <Button size="lg" className="w-full" variant="dark">
            <img className="h-7 w-7" src="/logo/Facebook_Logo_Primary.png" />
          </Button>
        </div>
        <div className="flex justify-center ">
          <p className="mt-5 text-sm">
            Already have an account?{" "}
            <a href="/" className="text-primary cursor-pointer hover:underline">
              Login here
            </a>
          </p>
        </div>
      </form>
    </Form>
  );
}

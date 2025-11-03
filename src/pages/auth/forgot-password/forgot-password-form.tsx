import { useForm } from "react-hook-form";
import { z } from "zod";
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
import { LoaderPinwheel } from "lucide-react";
import { useForgotPassword } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const forgotSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
});

type ForgotFormValues = z.infer<typeof forgotSchema>;

export default function ForgotPasswordForm() {
  const form = useForm<ForgotFormValues>({
    resolver: zodResolver(forgotSchema),
    defaultValues: {
      email: "",
    },
  });
  const { mutateAsync: forgotPassword, isPending } = useForgotPassword();
  const navigate = useNavigate();

  const onSubmit = async (values: ForgotFormValues) => {
    console.log("✅ Form Submitted:", values);
    try {
      await forgotPassword(values);
      navigate("/");
    } catch (error: any) {
      console.log(error);
      const serverError = error.response.data;
      if (serverError?.errors) {
        Object.entries(serverError.errors).forEach(([field, message]) => {
          form.setError(field as keyof ForgotFormValues, {
            message: String(message),
          });
        });
      } else {
        toast.error("Something went wrong, please try again.");
      }
    }
  };
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full max-w-md mx-auto space-y-6"
      >
        <div className="text-center">
          <h2 className="text-2xl font-semibold">Forgot your password?</h2>
          <p className="text-sm text-muted-foreground">
            Enter your email and we'll send you instructions to reset your
            password.
          </p>
        </div>

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="you@example.com" type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={isPending} size="lg" className="w-full">
          {isPending ? (
            <LoaderPinwheel className="animate-spin h-4 w-4 mr-2" />
          ) : null}
          {isPending ? "Sending..." : " Send reset link"}
        </Button>
      </form>
    </Form>
  );
}

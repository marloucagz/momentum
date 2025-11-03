import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { Info, LoaderPinwheelIcon } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { useLogin } from "@/hooks/useAuth";
import { toast } from "sonner";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useEffect, useState } from "react";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "marlou@vasavah.com",
      password: "Google123!",
    },
  });
  const [loginError, setLoginError] = useState<string | null>(null);

  const navigate = useNavigate();

  const { mutateAsync: login, isPending } = useLogin();

  useEffect(() => {
    const subscription = watch(() => {
      if (loginError) setLoginError(null);
    });
    return () => subscription.unsubscribe();
  }, [watch, loginError]);

  const onSubmit = async (data: LoginForm) => {
    try {
      await login(data);
      toast.success("Logged in!");
      navigate("/personal-tasks");
    } catch (error: any) {
      console.log(error);
      const serverError = error.response.data;
      if (serverError?.errors) {
        Object.entries(serverError.errors).forEach(([field, message]) => {
          setError(field as keyof LoginForm, { message: String(message) });
        });
      }

      // 2️⃣ Invalid credentials (general login error)
      else if (serverError?.statusCode === 401) {
        setLoginError(
          serverError.message ||
            "The email or password you entered is incorrect."
        );
      }

      // 3️⃣ Fallback
      else {
        toast.error("Something went wrong, please try again.");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {loginError ? (
        <div className="flex flex-col items-center justify-center">
          <Alert variant="destructive">
            <Info />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              The email or password you entered is incorrect.
            </AlertDescription>
          </Alert>
        </div>
      ) : null}
      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          {...register("email")}
          color={errors.email?.message && "destructive"}
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
      </div>

      {/* Password */}
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" {...register("password")} />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <Button type="submit" disabled={isPending} size="lg" className="w-full">
        {isPending ? (
          <LoaderPinwheelIcon className="animate-spin h-4 w-4 mr-2" />
        ) : null}
        {isPending ? "Logging in..." : "Login"}
      </Button>
      <div className="flex flex-row justify-between">
        <div className="flex flex-row items-center gap-2">
          <Checkbox name="rememberMe" />
          <label htmlFor="rememberMe">Remember me</label>
        </div>
        <Button
          type="button"
          onClick={() => navigate("/forgot-password")}
          variant="link"
        >
          Forgot Password?
        </Button>
      </div>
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
          Dont have an account yet?{" "}
          <a
            href="/signup"
            className="text-primary cursor-pointer hover:underline"
          >
            Sign up here
          </a>
        </p>
      </div>
    </form>
  );
}

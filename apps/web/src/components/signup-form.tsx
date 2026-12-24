import { authClient } from "@/lib/auth";
import { useForm } from "@tanstack/react-form";
import { Link, useNavigate } from "@tanstack/react-router";
import { signupSchema } from "@tasked/schema/auth/emailSchema";
import { Button } from "@tasked/ui/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@tasked/ui/components/ui/card";
import { Field, FieldDescription, FieldError, FieldLabel, FieldSeparator } from "@tasked/ui/components/ui/field";
import { Input } from "@tasked/ui/components/ui/input";
import { Spinner } from "@tasked/ui/components/ui/spinner";
import { Tooltip, TooltipContent, TooltipTrigger } from "@tasked/ui/components/ui/tooltip";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

function SignupForm() {

  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm({
    defaultValues: { email: "", password: "" },
    canSubmitWhenInvalid: true,
    validators: {
      onSubmit: signupSchema,
      onSubmitAsync: async ({ value }) => {
        try {
          const { email, password } = signupSchema.parse(value);
          const { error } = await authClient.signUp.email({
            email,
            password,
            name: email.split("@")[0], // Better Auth requires a name
          });
          if (error) {
            return { form: error.message ?? "Sign up failed", fields: {} };
          }
        } catch {
          return { form: "Couldn't reach the server. Try again.", fields: {} };
        }
      },
    },
    onSubmit: async () => {
      await navigate({ to: "/" }); // your post-signup route
    },
  });

  return <Card>
    <CardHeader className="flex flex-col items-center">
      <CardTitle className="font-bold text-xl">Create an account</CardTitle>
      <CardDescription>Sign up with a Google or Apple account.</CardDescription>
    </CardHeader>
    <CardContent className="flex flex-col gap-6">
      <Field>
        <Button variant="outline">Login with Google</Button>
        <Button variant="outline">Login with Apple</Button>
      </Field>

      <FieldSeparator>Or continue with</FieldSeparator>

      <form noValidate onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
        className="flex flex-col gap-6"
      >
        <form.Field
          name="email"
          children={(field) => {
            const isInvalid = !field.state.meta.isValid;

            return (<Field data-invalid={isInvalid}>
              <FieldLabel htmlFor={field.name}>Email</FieldLabel>
              <Input
                id={field.name} name={field.name}
                type="email" autoComplete="email"
                aria-invalid={isInvalid}
                onBlur={field.handleBlur}
                onChange={e => field.handleChange(e.target.value)}
                value={field.state.value}
              />
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>)
          }}
        />
        <form.Field
          name="password"
          children={(field) => {
            const isInvalid = !field.state.meta.isValid;

            return (<Field data-invalid={isInvalid}>
              <FieldLabel htmlFor={field.name}>Password</FieldLabel>
              <div className="relative">
                <Input
                  id={field.name} name={field.name}
                  type={showPassword ? "text" : "password"} autoComplete="new-password"
                  className="pr-10"
                  aria-invalid={isInvalid}
                  onBlur={field.handleBlur}
                  onChange={e => field.handleChange(e.target.value)}
                  value={field.state.value}
                />
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        type="button" variant="ghost" size="icon"
                        className="absolute inset-y-0 right-0 my-auto"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        onClick={() => setShowPassword(shown => !shown)}
                      />
                    }
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </TooltipTrigger>
                  <TooltipContent>
                    {showPassword ? "Hide password" : "Show password"}
                  </TooltipContent>
                </Tooltip>
              </div>
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>)
          }}
        />
        <Field>
          <form.Subscribe
            selector={(state) => state.errorMap.onSubmit}
            children={(error) =>
              typeof error === "string" && <FieldError>{error}</FieldError>
            }
          />
          <form.Subscribe
            selector={(state) => state.isSubmitting}
            children={(isSubmitting) => (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? <><Spinner /> Signing up...</> : "Sign up"}
              </Button>
            )}
          />
          <FieldDescription className="text-center">
            Already have an account? <Link to="/auth/login">Login</Link>
          </FieldDescription>
        </Field>
      </form>
    </CardContent>
  </Card>
}

export { SignupForm };
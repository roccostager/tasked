import { authClient } from "@/lib/auth";
import { useForm } from "@tanstack/react-form";
import { Link } from "@tanstack/react-router";
import { loginSchema } from "@tasked/schema/auth/emailSchema";
import { Button } from "@tasked/ui/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@tasked/ui/components/ui/card";
import { Field, FieldDescription, FieldError, FieldLabel, FieldSeparator } from "@tasked/ui/components/ui/field";
import { Input } from "@tasked/ui/components/ui/input";

function LoginForm() {

  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    validators: {
      onSubmit: loginSchema,
    },
    onSubmit: async ({ value }) => {
      const credentials = loginSchema.parse(value);
      const { data, error } = await authClient.signIn.email({ ...credentials });
    },
  })

  return <Card>
    <CardHeader className="flex flex-col items-center">
      <CardTitle className="font-bold text-xl">Welcome back</CardTitle>
      <CardDescription>Login with your a Google or Apple account.</CardDescription>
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

            return (<Field>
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

            return (<Field>
              <FieldLabel>Password</FieldLabel>
              <Input
                id={field.name} name={field.name}
                type="password" autoComplete="current-password"
                aria-invalid={isInvalid}
                onBlur={field.handleBlur}
                onChange={e => field.handleChange(e.target.value)}
                value={field.state.value}
              />
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>)
          }}
        />

        <Field>
          <Button type="submit">Login</Button>
          <FieldDescription className="text-center">
            Don&apos;t have an account? <Link to="/auth/signup">Sign Up</Link>
          </FieldDescription>
        </Field>
      </form>
    </CardContent>
  </Card>
}

export { LoginForm };
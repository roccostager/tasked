import { useForm } from "@tanstack/react-form";
import { Link } from "@tanstack/react-router";
import { Button } from "@tasked/ui/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@tasked/ui/components/ui/card";
import { Field, FieldDescription, FieldLabel, FieldSeparator } from "@tasked/ui/components/ui/field";
import { Input } from "@tasked/ui/components/ui/input";

function LoginForm() {

  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
    }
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

      <form onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
        className="flex flex-col gap-6"
      >
        <Field>
          <FieldLabel>Email</FieldLabel>
          <form.Field
            name="email"
            children={(field) => (<>
              <Input
                type="email"
                onChange={e => field.handleChange(e.target.value)}
                value={field.state.value}
              />
            </>)}
          />
        </Field>
        <Field>
          <FieldLabel>Password</FieldLabel>
          <form.Field
            name="password"
            children={(field) => (<>
              <Input
                type="password" autoComplete="off"
                onChange={e => field.handleChange(e.target.value)}
                value={field.state.value}
              />
            </>)}
          />
        </Field>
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
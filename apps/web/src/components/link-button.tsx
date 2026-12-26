import { type LinkComponent, createLink } from "@tanstack/react-router";
import { cn } from "@tasked/ui/lib/utils";
import { buttonVariants, Button } from "@tasked/ui/components/ui/button";
import React from "react";

type ButtonVariant = React.ComponentProps<typeof Button>["variant"];
interface Props extends React.ComponentProps<"a"> { variant?: ButtonVariant };
function BasicLinkButton({ variant = "default", className, ...props }: Props) {
    return <a
        className={cn(buttonVariants({ variant }), className)}
        {...props}
    />
}

const CreatedLinkComponent = createLink(BasicLinkButton);
export const LinkButton: LinkComponent<typeof BasicLinkButton> = (props) => {
    return <CreatedLinkComponent preload="intent" {...props} />;
}
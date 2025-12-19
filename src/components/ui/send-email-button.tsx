import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { cn } from "@/lib/utils";

interface SendEmailButtonProps extends React.ComponentProps<typeof Button> {
    href: string;
    target?: string;
    rel?: string;
}

export function SendEmailButton({ href, target, rel, className, ...props }: SendEmailButtonProps) {
    return (
        <Button asChild className={cn("group relative overflow-hidden", className)} size="lg" {...props}>
            <a href={href} target={target} rel={rel}>
                <span className="mr-8 transition-opacity duration-500 group-hover:opacity-0">
                    Send Email
                </span>
                <i className="absolute right-1 top-1 bottom-1 rounded-sm z-10 grid w-1/4 place-items-center transition-all duration-500 bg-primary-foreground/15 group-hover:w-[calc(100%-0.5rem)] group-active:scale-95">
                    <Send size={16} strokeWidth={2} aria-hidden="true" />
                </i>
            </a>
        </Button>
    );
}

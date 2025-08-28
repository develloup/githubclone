import { CopyIcon } from "./Icons";
import { Button } from "./ui/button";

type CopyPathButtonProps = {
    variant?: "ghost" | "outline" | "default";
    size?: "default" | "sm" | "lg" | "icon";
    className?: string;
};

export function CopyPathButton({
    variant = "ghost",
    size = "sm",
    className = "",
}: CopyPathButtonProps) {
    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(window.location.pathname);
        } catch (error) {
            console.error("Error during copying the path: ", error);
        }
    };

    return (
        <Button variant={variant} size={size} onClick={handleCopy} className={className}>
            <CopyIcon className="mr-2" width={16} height={16} />
        </Button>
    );
}
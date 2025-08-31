import { Button } from '../ui/button';
import { Menu, X } from 'lucide-react';

interface MobileMenuButtonProps {
    isOpen: boolean;
    onToggle: () => void;
}

export const MobileMenuButton = ({
    isOpen,
    onToggle,
}: MobileMenuButtonProps) => {
    return (
        <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className="p-2"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
        </Button>
    );
};

import { Button, type ButtonProps } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/shared/icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type Props = Omit<ButtonProps, "asChild"> & { message?: string; label?: string; withIcon?: boolean };

/** Link-botão que abre uma conversa no WhatsApp com mensagem pré-preenchida. */
export function WhatsAppLink({ message, label = "Converse pelo WhatsApp", withIcon = true, variant = "wa", ...props }: Props) {
  return (
    <Button asChild variant={variant} {...props}>
      <a href={buildWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer">
        {withIcon && <WhatsAppIcon />}
        {label}
      </a>
    </Button>
  );
}

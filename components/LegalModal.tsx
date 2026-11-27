"use client";

import { useEffect, useRef } from "react";
import {
  X,
  ShieldCheck,
  FileText,
  RefreshCw,
  Lock,
  CircleDollarSign,
} from "lucide-react";
import { SITE_CONFIG, WHATSAPP_LEGAL_URL } from "@/lib/data";

export type LegalTab = "termos" | "privacidade" | "garantia" | "reembolso";

const LEGAL_TABS = [
  { id: "termos", label: "Termos de Uso", Icon: FileText },
  { id: "privacidade", label: "Privacidade", Icon: Lock },
  { id: "garantia", label: "Cancelamento", Icon: RefreshCw },
  { id: "reembolso", label: "Reembolso", Icon: CircleDollarSign },
] as const;

interface LegalModalProps {
  isOpen: boolean;
  activeTab: LegalTab;
  onClose: () => void;
  onSelectTab: (tab: LegalTab) => void;
}

export default function LegalModal({
  isOpen,
  activeTab,
  onClose,
  onSelectTab,
}: LegalModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocusedRef.current?.focus();
    };
  }, [isOpen, onClose]);

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const nextIdx =
      e.key === "ArrowRight"
        ? (idx + 1) % LEGAL_TABS.length
        : (idx - 1 + LEGAL_TABS.length) % LEGAL_TABS.length;
    onSelectTab(LEGAL_TABS[nextIdx].id);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0D1914]/82 backdrop-blur-md p-3 sm:p-6 flex items-center justify-center cursor-pointer"
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90dvh] rounded-3xl bg-[#F7F4EE] text-[#16231C] border border-[#16231C]/15 shadow-2xl flex flex-col overflow-hidden cursor-default"
      >
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 sm:py-5 border-b border-[#16231C]/10 bg-white/75">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#0F6B74]/12 text-[#0F6B74] flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="legal-modal-title"
                className="text-sm sm:text-base font-semibold tracking-[-0.01em] text-[#16231C]"
              >
                Políticas &amp; Informações Legais
              </h2>
              <span className="text-[11px] text-[#4E5D53]">
                {SITE_CONFIG.brandName} · Transparência e Segurança
              </span>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="w-10 h-10 rounded-full bg-[#EFE9DC] hover:bg-[#E4DDD0] text-[#16231C] flex items-center justify-center transition-[transform,background-color] duration-150 ease-out active:scale-[0.95] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Seções legais"
          className="flex items-center gap-2 px-5 sm:px-7 py-3 border-b border-[#16231C]/10 bg-[#EFE9DC]/65 overflow-x-auto no-scrollbar"
        >
          {LEGAL_TABS.map(({ id, label, Icon }, idx) => (
            <button
              key={id}
              id={`legal-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              aria-controls={`legal-panel-${id}`}
              onClick={() => onSelectTab(id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.97] whitespace-nowrap cursor-pointer ${
                activeTab === id
                  ? "bg-[#11221B] text-[#D7E2A5] shadow-sm"
                  : "text-[#4E5D53] hover:text-[#16231C] hover:bg-white/75"
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div
          id={`legal-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`legal-tab-${activeTab}`}
          className="flex-1 overflow-y-auto p-5 sm:p-7 text-sm text-[#4E5D53] space-y-5 leading-relaxed"
        >
          {activeTab === "termos" && (
            <div className="space-y-4">
              <div>
                <h3 className="text-[#16231C] font-semibold text-base mb-1">
                  1. Finalidade do Site
                </h3>
                <p>
                  Este site pertence à <strong>{SITE_CONFIG.brandName}</strong> e atua como canal oficial de apresentação, fotos e contato direto. Todas as consultas de disponibilidade, tarifas e reservas são conduzidas diretamente pelo nosso WhatsApp oficial ({SITE_CONFIG.phoneDisplay}).
                </p>
              </div>
              <div>
                <h3 className="text-[#16231C] font-semibold text-base mb-1">
                  2. Propriedade Intelectual e Imagens
                </h3>
                <p>
                  Textos, fotografias, vídeos e identidade visual publicados neste domínio são de uso exclusivo da <strong>{SITE_CONFIG.companyName}</strong>. A reprodução sem autorização prévia não é permitida.
                </p>
              </div>
              <div>
                <h3 className="text-[#16231C] font-semibold text-base mb-1">
                  3. Regras da Casa, Horários e Pagamentos
                </h3>
                <p>
                  Check-in das <strong>14h00 às 22h00</strong> (informe seu horário de chegada) e check-out das <strong>07h00 às 12h00</strong>. Acomodações 100% para não fumantes e ambiente pet-friendly (custos adicionais podem ser aplicados). Aceitamos <strong>Visa, Mastercard, American Express</strong> e PIX/transferência na reserva direta — dinheiro em espécie não é aceito na propriedade.
                </p>
              </div>
            </div>
          )}

          {activeTab === "privacidade" && (
            <div className="space-y-4">
              <div>
                <h3 className="text-[#16231C] font-semibold text-base mb-1">
                  1. Conformidade com a LGPD (Lei Nº 13.709/2018)
                </h3>
                <p>
                  A <strong>{SITE_CONFIG.brandName}</strong> trata os dados pessoais de visitantes e hóspedes em conformidade com a Lei Geral de Proteção de Dados Pessoais (LGPD).
                </p>
              </div>
              <div>
                <h3 className="text-[#16231C] font-semibold text-base mb-1">
                  2. Navegação sem Cadastro Obrigatório
                </h3>
                <p>
                  Este site não solicita senhas nem dados de cartão no navegador. Utilizamos apenas cookies técnicos essenciais para segurança e registro da sua preferência de privacidade.
                </p>
              </div>
              <div>
                <h3 className="text-[#16231C] font-semibold text-base mb-1">
                  3. Direitos do Titular e DPO
                </h3>
                <p>
                  Solicitações de acesso, correção ou exclusão de dados podem ser enviadas a qualquer momento para <strong>{SITE_CONFIG.dpoEmail}</strong> ou WhatsApp ({SITE_CONFIG.phoneDisplay}).
                </p>
              </div>
            </div>
          )}

          {activeTab === "garantia" && (
            <div className="space-y-4">
              <div>
                <h3 className="text-[#16231C] font-semibold text-base mb-1">
                  1. Transparência e Código de Defesa do Consumidor
                </h3>
                <p>
                  Todas as reservas realizadas à distância observam o Código de Defesa do Consumidor (Lei Nº 8.078/1990), com envio prévio por escrito de todas as condições de check-in, check-out, valores e cancelamento.
                </p>
              </div>
              <div>
                <h3 className="text-[#16231C] font-semibold text-base mb-1">
                  2. Alteração de Datas e Cancelamento
                </h3>
                <p>
                  Prazos de reagendamento ou cancelamento para alta temporada, pacotes e feriados são informados claramente antes da confirmação da reserva.
                </p>
              </div>
            </div>
          )}

          {activeTab === "reembolso" && (
            <div className="space-y-4">
              <div>
                <h3 className="text-[#16231C] font-semibold text-base mb-1">
                  1. Diretrizes e Prazos de Estorno
                </h3>
                <p>
                  A <strong>{SITE_CONFIG.companyName}</strong> assegura a restituição de valores nas hipóteses previstas em lei e nas condições da reserva:
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>
                    <strong>PIX ou Transferência:</strong> estorno na mesma titularidade em até <strong>48 horas úteis</strong> após aprovação.
                  </li>
                  <li>
                    <strong>Cartão de Crédito:</strong> solicitação encaminhada à operadora em até <strong>3 dias úteis</strong>.
                  </li>
                </ul>
              </div>
              <p className="text-[#16231C] font-medium">
                Contato oficial: {SITE_CONFIG.phoneDisplay} · {SITE_CONFIG.companyEmail}
              </p>
            </div>
          )}
        </div>

        <div className="px-5 sm:px-7 py-4 border-t border-[#16231C]/10 bg-white/75 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span className="text-[#4E5D53] text-center sm:text-left">
            Precisa esclarecer alguma condição da estadia?
          </span>
          <a
            href={WHATSAPP_LEGAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-5 h-10 rounded-full bg-[#11221B] hover:bg-[#0F6B74] text-[#F7F4EE] font-medium text-xs transition-[transform,background-color] duration-150 ease-out active:scale-[0.97]"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import EnquiryForm from "./EnquiryForm";

type OpenEnquiry = (trigger: HTMLButtonElement) => void;

const EnquiryContext = createContext<OpenEnquiry>(() => {});

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const openEnquiry = useCallback<OpenEnquiry>((trigger) => {
    triggerRef.current = trigger;
    setOpen(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) {
      triggerRef.current?.focus();
      triggerRef.current = null;
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  return (
    <EnquiryContext.Provider value={openEnquiry}>
      <div className="contents" inert={open}>
        {children}
      </div>

      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[10000] bg-black transition-opacity duration-150 ease-linear ${
          open ? "opacity-50" : "pointer-events-none opacity-0"
        }`}
      />
      <div
        ref={dialogRef}
        id="enquiry-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquire-modal-title"
        tabIndex={-1}
        inert={!open}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className={`fixed inset-0 z-[10001] overflow-y-auto overflow-x-hidden outline-none transition-opacity duration-150 ease-linear ${
          open ? "opacity-100" : "pointer-events-none invisible opacity-0"
        }`}
      >
        <div
          className={`pointer-events-none relative m-2 flex min-h-[calc(100%-1rem)] items-center transition-transform duration-300 ease-out min-[576px]:mx-auto min-[576px]:my-7 min-[576px]:min-h-[calc(100%-3.5rem)] min-[576px]:max-w-[500px] ${
            open ? "translate-y-0" : "-translate-y-[50px]"
          }`}
        >
          <div className="pointer-events-auto relative flex w-full flex-col overflow-hidden rounded-[24px] bg-white px-[18px] pb-2.5 pt-[22px]">
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="absolute right-3.5 top-2.5 z-[2] size-[34px] rounded-full bg-mint-100 text-[24px] leading-none text-navy"
            >
              ×
            </button>
            <EnquiryForm variant="popup" titleId="enquire-modal-title" />
          </div>
        </div>
      </div>
    </EnquiryContext.Provider>
  );
}

/** Any element that opens the enquiry modal. */
export function EnquiryTrigger({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const openEnquiry = useContext(EnquiryContext);

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-controls="enquiry-dialog"
      className={className}
      onClick={(event) => openEnquiry(event.currentTarget)}
    >
      {children}
    </button>
  );
}

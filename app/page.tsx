"use client";
import { UIProvider } from "@/components/os/UI";
import { BookingProvider } from "@/components/os/Booking";
import Backdrop from "@/components/os/Backdrop";
import Controls from "@/components/os/Controls";
import Desktop from "@/components/os/Desktop";
import Chrome from "@/components/os/Chrome";
import Content from "@/components/os/Content";
export default function Page() {
  return (
    <UIProvider>
      <BookingProvider>
        <main className="pb-14">
          <Chrome />
          <Controls />
          <Backdrop />
          <Desktop />
          <Content />
        </main>
      </BookingProvider>
    </UIProvider>
  );
}

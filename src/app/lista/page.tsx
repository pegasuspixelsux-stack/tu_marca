import { Suspense } from "react";
import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { MyList } from "@/components/MyList";

export const metadata: Metadata = { title: "Mi lista diaria", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <>
      <MyList />
      <Suspense>
        <div className="mt-16 md:mt-24">
          <Footer />
        </div>
      </Suspense>
    </>
  );
}

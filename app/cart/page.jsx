"use client";

import React from "react";
import { useRouter } from "next/navigation";
import CartDrawer from "./components/CartDrawer";

const Page = () => {
  const router = useRouter();

  return <CartDrawer isOpen={true} onClose={() => router.push("/collection")} />;
};

export default Page;
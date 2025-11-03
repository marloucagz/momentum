import { Card, CardContent } from "@/components/ui/card";
import type React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen w-screen flex items-center justify-center">
      <Card className="w-full p-6 max-w-lg shadow-lg ">
        <CardContent>
          <div className="flex flex-col items-center justify-center mb-2">
            <img src="/logo/momentum.svg" className="h-48 w-48" />
          </div>
          {children}
        </CardContent>
      </Card>
    </div>
  );
}

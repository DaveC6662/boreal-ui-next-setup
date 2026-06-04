"use client";

import React from "react";
import { ThemeProvider, setBorealStyleConfig } from "@boreal-ui/next";

setBorealStyleConfig({
  defaultTheme: "primary",
  defaultSize: "medium",
  defaultRounding: "medium",
  defaultShadow: "light",
  defaultBorderWidth: "none",
  defaultColorSchemeName: "Forest Dusk",
});

{
  /* 
      ThemeProvider makes Boreal UI theming available throughout the app.

      - initialSchemeName sets the default active theme
      - customSchemes allows you to define your own color palette(s)

      This is useful when you want your project to start with a custom
      branded look right away.
    */
}

export default function BorealProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider initialSchemeName="Forest Dusk">{children}</ThemeProvider>
  );
}

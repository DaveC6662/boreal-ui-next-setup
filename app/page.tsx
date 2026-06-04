import styles from "./page.module.css";
import Typography from "@boreal-ui/next/Typography";
import Button from "@boreal-ui/next/Button";
import ThemeSelect from "@boreal-ui/next/ThemeSelect";
import { Stack } from "@boreal-ui/next/Layout";

export default function Home() {
  return (
    <div className={styles["app-shell"]}>
      {/* 
        Starter page wrapper content.
        This gives you a basic example of how Boreal UI components can be used
        inside your own layout and custom CSS.
      */}
      <main className={styles["hero"]}>
        <section>
          {/* Starter logo */}
          <div
            className={styles["hero-logo"]}
            role="img"
            aria-label="Boreal UI logo"
          />

          {/* Intro text */}
          <Typography as="p" variant="body">
            React Core Setup
          </Typography>

          {/* Page title */}
          <Typography as="h1" variant="h1">
            Boreal UI is ready to go
          </Typography>

          {/* Description text */}
          <Typography as="p" variant="body">
            Your project is now connected and styled. This starter screen gives
            you a clean place to begin building with Boreal UI components.
          </Typography>
        </section>
      </main>

      {/* 
        Example action area.
        You can replace these with your own buttons, cards, forms, or layouts
        as you begin building your app.
      */}
      <Stack className={styles["component-section"]} gap="md">
        <Button>Primary!</Button>
        <Button theme="secondary">Secondary!</Button>
        <Button theme="tertiary">Tertiary!</Button>
        <Button theme="quaternary">Quaternary!</Button>
      </Stack>

      {/* Built-in scheme selector for quick theme switching */}
      <div className={styles["theme-select-section"]}>
        <Typography as="p" variant="body">
          Try switching themes
        </Typography>
        <ThemeSelect />
      </div>
    </div>
  );
}

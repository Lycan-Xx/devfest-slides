import "@fontsource-variable/google-sans-flex";
import "@fontsource-variable/jetbrains-mono";
import "./styles.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Deck } from "./deck/Deck";
import { Presenter } from "./deck/Presenter";
import { slides } from "./slides";

const presenter = new URLSearchParams(location.search).has("presenter");
if (presenter) document.title = "Presenter · " + document.title;

createRoot(document.getElementById("root")!).render(
  <StrictMode>{presenter ? <Presenter slides={slides} /> : <Deck slides={slides} />}</StrictMode>,
);

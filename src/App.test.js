import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

const renderApp = (initialEntries = ["/"]) =>
  render(
    <MemoryRouter
      initialEntries={initialEntries}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </MemoryRouter>,
  );

test("renders the home route", async () => {
  renderApp();

  expect(await screen.findByText(/Hello, I'm/i)).toBeInTheDocument();
  expect(
    screen.getByRole("heading", {
      name: /Clean frontend interfaces that ship fast/i,
    }),
  ).toBeInTheDocument();
});

test("renders the contact route with the form", async () => {
  renderApp(["/contact"]);

  expect(
    await screen.findByRole("heading", { name: /Contact Me/i }),
  ).toBeInTheDocument();
  expect(screen.getByLabelText(/Name/i)).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /Send Message/i }),
  ).toBeInTheDocument();
});

test("renders project details from route params", async () => {
  renderApp(["/project/1"]);

  expect(
    await screen.findByRole("heading", { name: /JustMalikBeats/i }),
  ).toBeInTheDocument();
  expect(
    screen
      .getAllByRole("link", { name: /Source Code/i })
      .some((link) => link.href.includes("JustMalikBeats")),
  ).toBe(true);
});

test("labels MHKTraining's public case study separately from its live site", async () => {
  renderApp(["/project/2"]);

  const caseStudyLinks = await screen.findAllByRole("link", {
    name: /Public case study/i,
  });

  expect(
    caseStudyLinks.some(
      (link) =>
        link.getAttribute("href") ===
        "https://zbweb.solutions/work/mhk-training",
    ),
  ).toBe(true);
  expect(
    screen.getAllByRole("link", { name: /Visit MHKTraining/i })[0],
  ).toHaveAttribute("href", "https://mhktraining.com/");
  expect(
    screen.queryByRole("link", { name: /View source code for MHKTraining/i }),
  ).not.toBeInTheDocument();
});

test("redirects unknown routes to the not found page", async () => {
  renderApp(["/does-not-exist"]);

  expect(
    await screen.findByText(/Sorry, This page isn't available/i),
  ).toBeInTheDocument();
});

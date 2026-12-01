import { screen, within, fireEvent } from "@testing-library/react";
import App from './pages/App/App';
import { renderWithRouter } from "./test-utils";
import { CASE_STUDIES } from "./data/work";
import { CASE_STUDY_DETAILS } from "./data/caseStudies";

describe("App routing", () => {
  test("renders nav without crashing", () => {
    renderWithRouter(<App />, { route: "/" });

    const nav = screen.getByRole("navigation", { name: /primary/i });
    expect(within(nav).getByText("Case Studies")).toBeInTheDocument();
    expect(within(nav).getByText("Builds")).toBeInTheDocument();
  });

  test("renders builds page at /builds", () => {
    renderWithRouter(<App />, { route: "/builds" });
    expect(
      screen.getByRole("heading", { level: 1, name: /builds/i })
    ).toBeInTheDocument();
  });

  // JS7-104: every case-study card href must resolve to its detail page, not a 404.
  test.each(CASE_STUDIES.map((cs) => [cs.href, cs.title]))(
    "case-study href %s renders its detail page (no 404)",
    (href, title) => {
      renderWithRouter(<App />, { route: href });
      expect(
        screen.getByRole("heading", { level: 1, name: title })
      ).toBeInTheDocument();
      expect(screen.queryByText(/this page doesn't exist/i)).not.toBeInTheDocument();
    }
  );

  // JS7-501: the changelog renders real entries from data, not the placeholder.
  test("changelog page renders entries from data", () => {
    renderWithRouter(<App />, { route: "/changelog" });
    expect(
      screen.getByRole("heading", { name: "The Workspace Design System" })
    ).toBeInTheDocument();
    expect(screen.queryByText(/coming soon/i)).not.toBeInTheDocument();
  });

  // JS7-502: the type filter narrows the rendered entries.
  test("changelog type filter narrows entries", async () => {
    renderWithRouter(<App />, { route: "/changelog" });
    expect(
      screen.getByRole("heading", { name: "The Workspace Design System" })
    ).toBeInTheDocument();

    // Filtering to Fixes shows only fix-type entries.
    fireEvent.click(screen.getByRole("button", { name: /fixes/i }));
    expect(
      await screen.findByRole("heading", { name: "Security & reliability patch" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "The Workspace Design System" })
    ).not.toBeInTheDocument();
  });

  // Guard against drift between the card data and the detail content.
  test("every case-study href maps to defined detail content", () => {
    for (const cs of CASE_STUDIES) {
      const slug = cs.href.replace("/case-studies/", "");
      expect(CASE_STUDY_DETAILS[slug]).toBeDefined();
    }
  });
});

// import { render, screen, fireEvent } from '@testing-library/react';
// import { MemoryRouter } from "react-router-dom";
// import App from './pages/App/App';

// const renderWithRouter = (ui, { route = "/" } = {}) => {
//   return render(<MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>);
// };

// test("renders counter button", () => {
//   renderWithRouter(<App />);
//   // your existing assertions...
// });

// test('renders counter button', () => {
//   render(<App />);
//   const buttonElement = screen.getByText(/count is 0/i);
//   expect(buttonElement).toBeInTheDocument();
// });

// test('count increases on button click', () => {
//   render(<App />);
//   const buttonElement = screen.getByText(/count is 0/i);
//   fireEvent.click(buttonElement);
//   expect(buttonElement).toHaveTextContent(/count is 1/i);
// });

// test('renders learn react link', () => {
//   render(<App />);
//   const linkElement = screen.getByText(/learn react/i);
//   expect(linkElement).toBeInTheDocument();
// });

// test('renders vite docs link', () => {
//   render(<App />);
//   const linkElement = screen.getByText(/vite docs/i);
//   expect(linkElement).toBeInTheDocument();
// });

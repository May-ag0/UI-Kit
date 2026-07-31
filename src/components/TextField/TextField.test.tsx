import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TextField } from "./TextField";

describe("TextField", () => {
  it("kobler label til input, slik at klikk på label fokuserer feltet", async () => {
    const user = userEvent.setup();
    render(<TextField label="E-post" />);

    const input = screen.getByLabelText("E-post");

    // Klikker på labelen for å kontrollere at den er koblet til inputfeltet.
    await user.click(screen.getByText("E-post"));

    expect(input).toHaveFocus();
  });

  it("lar brukeren skrive inn tekst", async () => {
    const user = userEvent.setup();
    render(<TextField label="Navn" />);

    const input = screen.getByLabelText("Navn");
    await user.type(input, "May");

    expect(input).toHaveValue("May");
  });

  it("viser feilmelding og markerer feltet som ugyldig", () => {
    render(<TextField label="E-post" errorMessage="Ugyldig e-postadresse" />);

    const input = screen.getByLabelText("E-post");

    // aria-invalid informerer skjermlesere om at verdien i feltet er ugyldig.
    expect(input).toHaveAttribute("aria-invalid", "true");

    const error = screen.getByRole("alert");
    expect(error).toHaveTextContent("Ugyldig e-postadresse");

    // Koblingen gjør at skjermlesere kan lese feilmeldingen sammen med feltet.
    expect(input).toHaveAttribute("aria-describedby", error.id);
  });

  it("viser hjelpetekst når det ikke er noen feil", () => {
    render(<TextField label="Passord" helpText="Minst 8 tegn" />);

    expect(screen.getByText("Minst 8 tegn")).toBeInTheDocument();

    // Det skal ikke vises en feilmelding når feltet bare har hjelpetekst.
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});

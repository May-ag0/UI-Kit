import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

describe("Button", () => {
  it("viser innholdet som sendes inn som children", () => {
    render(<Button>Lagre</Button>);

    expect(screen.getByRole("button", { name: "Lagre" })).toBeInTheDocument();
  });

  it("kaller onClick når knappen klikkes", async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();

    render(<Button onClick={handleClick}>Send</Button>);

    await user.click(screen.getByRole("button", { name: "Send" }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("kan aktiveres med Enter-tasten", async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();

    render(<Button onClick={handleClick}>Bekreft</Button>);

    // Flytter tastaturfokuset til knappen.
    await user.tab();
    await user.keyboard("{Enter}");

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("kan ikke klikkes når den er deaktivert", async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();

    render(
      <Button disabled onClick={handleClick}>
        Send
      </Button>,
    );

    const button = screen.getByRole("button", {
      name: "Send",
    });

    expect(button).toBeDisabled();

    await user.click(button);

    expect(handleClick).not.toHaveBeenCalled();
  });

  it("viser lastetilstand og deaktiverer knappen", () => {
    render(<Button isLoading>Send</Button>);

    const button = screen.getByRole("button", {
      name: "Laster …",
    });

    expect(button).toHaveAttribute("aria-busy", "true");
    expect(button).toBeDisabled();
    expect(screen.getByText("Laster …")).toBeInTheDocument();
  });

  it("legger til CSS-klassen for valgt variant", () => {
    render(<Button variant="secondary">Avbryt</Button>);

    expect(screen.getByRole("button", { name: "Avbryt" })).toHaveClass(
      "btn--secondary",
    );
  });
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Modal } from "./Modal";

function setup(isOpen = true) {
  const onClose = jest.fn();
  render(
    <Modal isOpen={isOpen} onClose={onClose} title="Bekreft handling">
      <button type="button">Første knapp</button>
      <button type="button">Siste knapp</button>
    </Modal>,
  );
  return { onClose };
}

describe("Modal", () => {
  it("rendrer ingenting når isOpen er false", () => {
    setup(false);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("rendrer dialogen med riktig tittel koblet via aria-labelledby", () => {
    setup();
    const dialog = screen.getByRole("dialog", { name: "Bekreft handling" });
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute("aria-modal", "true");
  });

  it("kaller onClose når Escape trykkes", async () => {
    const user = userEvent.setup();
    const { onClose } = setup();

    await user.keyboard("{Escape}");

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("kaller onClose når lukkeknappen klikkes", async () => {
    const user = userEvent.setup();
    const { onClose } = setup();

    await user.click(screen.getByRole("button", { name: "Lukk dialog" }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("kaller onClose når man klikker på bakgrunnen, men ikke når man klikker inni dialogen", async () => {
    const user = userEvent.setup();
    const { onClose } = setup();

    // Klikk inne i dialogen skal ikke lukke den.
    await user.click(screen.getByRole("button", { name: "Første knapp" }));
    expect(onClose).not.toHaveBeenCalled();

    // Overlayet hentes direkte fordi det ikke har en tilgjengelig rolle eller tekst.
    // eslint-disable-next-line testing-library/no-node-access
    const overlay = document.querySelector(".modal-overlay") as HTMLElement;
    await user.click(overlay);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("flytter fokus inn i dialogen når den åpnes", () => {
    setup();
    // Lukkeknappen er det første fokuserbare elementet i dialogen.
    expect(screen.getByRole("button", { name: "Lukk dialog" })).toHaveFocus();
  });

  it("fanger Tab inne i dialogen (fokusfelle)", async () => {
    const user = userEvent.setup();
    setup();

    const closeButton = screen.getByRole("button", { name: "Lukk dialog" });
    const lastButton = screen.getByRole("button", { name: "Siste knapp" });

    // Flytt fokus til siste fokuserbare element, og trykk Tab en gang til
    lastButton.focus();
    await user.tab();

    // Skal ha hoppet tilbake til første fokuserbare element, ikke ut av dialogen
    expect(closeButton).toHaveFocus();
  });

  it("returnerer fokus til elementet som åpnet modalen, når den lukkes", () => {
    const trigger = document.createElement("button");
    trigger.textContent = "Åpne modal";
    document.body.appendChild(trigger);
    trigger.focus();

    const { unmount } = render(
      <Modal isOpen={true} onClose={() => {}} title="Test">
        <button type="button">Innhold</button>
      </Modal>,
    );

    unmount();

    expect(trigger).toHaveFocus();
    document.body.removeChild(trigger);
  });
});

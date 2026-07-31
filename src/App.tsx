import React, { useState } from "react";
import { Button } from "./components/Button/Button";
import { TextField } from "./components/TextField/TextField";
import { Modal } from "./components/Modal/Modal";
import "./global.css";

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  confirmEmail?: string;
  description?: string;
}

export function App() {
  const [isModalOpen, setModalOpen] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [confirmEmail, setConfirmEmail] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const newErrors: FormErrors = {};
    if (!firstName.trim()) {
      newErrors.firstName = "Fyll inn fornavn";
    }
    if (!lastName.trim()) {
      newErrors.lastName = "Fyll inn etternavn";
    }
    if (!email.includes("@")) {
      newErrors.email = "Skriv inn en gyldig e-postadresse";
    }
    if (confirmEmail !== email) {
      newErrors.confirmEmail = "E-postadressene stemmer ikke overens";
    }
    if (!description.trim()) {
      newErrors.description = "Beskriv saken din";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setModalOpen(true);
    }
  }

  return (
    <main className="page">
      <div className="card">
        <p className="card__eyebrow">ui-kit demo</p>
        <h1 className="card__title">Kontakt oss</h1>
       
        <form onSubmit={handleSubmit} className="form-stack">
          <div className="form-row">
            <TextField
              label="Fornavn"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              errorMessage={errors.firstName}
            />
            <TextField
              label="Etternavn"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              errorMessage={errors.lastName}
            />
          </div>

          <TextField
            label="E-post"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            errorMessage={errors.email}
          />

          <TextField
            label="Bekreft e-post"
            type="email"
            value={confirmEmail}
            onChange={(e) => setConfirmEmail(e.target.value)}
            errorMessage={errors.confirmEmail}
          />

          <TextField
            label="Beskrivelse av saken"
            as="textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            errorMessage={errors.description}
          />

          <div className="form-actions--right">
            <Button type="submit">Send inn</Button>
          </div>
        </form>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        title="Takk for din henvendelse"
      >
        <p>Vi har mottatt meldingen din og svarer så snart vi kan.</p>
        <Button variant="secondary" onClick={() => setModalOpen(false)}>
          Lukk
        </Button>
      </Modal>
    </main>
  );
}

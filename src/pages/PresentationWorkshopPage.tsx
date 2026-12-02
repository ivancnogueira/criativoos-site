import React, { useEffect } from "react";
import { OmegaKeynoteDeck } from "../components/keynote/OmegaKeynoteDeck";

export const PresentationWorkshopPage: React.FC = () => {
  useEffect(() => {
    document.title = "CriativoOS | Apresentacao Oficial Workshop Ao Vivo";
  }, []);

  return <OmegaKeynoteDeck edition="workshop" />;
};

export default PresentationWorkshopPage;

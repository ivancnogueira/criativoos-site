import React, { useEffect } from "react";
import { WorkshopKeynoteDeck } from "../components/workshop-keynote/WorkshopKeynoteDeck";

export const PresentationWorkshopPage: React.FC = () => {
  useEffect(() => {
    document.title = "CriativoOS | Apresentacao Oficial Workshop Ao Vivo (05/12)";
  }, []);

  return <WorkshopKeynoteDeck />;
};

export default PresentationWorkshopPage;

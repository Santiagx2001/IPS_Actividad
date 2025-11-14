import { processSymptomQuestionnaire } from "../controllers/DiagnosticoPrevio/symptomQuestionnaire.Controller";
import {validateToken  } from "../middleware/validateToken";
import Express from "express";

const QuestionnaireRoutes = Express.Router();

QuestionnaireRoutes.post("/symptom-questionnaire", validateToken, processSymptomQuestionnaire);

export default QuestionnaireRoutes;
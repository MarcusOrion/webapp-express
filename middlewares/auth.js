import { claimEquals } from "express-oauth2-jwt-bearer";
import { auth } from "express-oauth2-jwt-bearer";

// Middleware 1 - Questo primo middleware va a controllare il token se è valido e non scaduto
export const checkJwt = auth({
  issuerBaseURL: `https://${process.env.AUTH0_DOMAIN}`,
  audience: process.env.AUTH0_AUDIENCE,
});
// Middleware 2 - Questo secondo middleware entra in azione dopo che il primo è andato in porto, andando a controllare se l'utente che ha richiesto l'accesso coincide con il token di cui sopra
export const isOwner = claimEquals("sub", process.env.OWNER_ID);
// Middleware opzionale (per INDEX e SHOW)
export const optionalJwt = auth({
  issuerBaseURL: `https://${process.env.AUTH0_DOMAIN}`,
  audience: process.env.AUTH0_AUDIENCE,
  authRequired: false,
});

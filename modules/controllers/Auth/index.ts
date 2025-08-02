import express from "express";
import { accessControl } from "@divorcex/xacml";
import auth from "./auth";
import validations from "./validations";
import controls from "./accessControls";
import { validateToken } from "@divorcex/middlewares";
const router = express.Router();

router.post('/signup',
	accessControl({
		validation: validations.signupSchema,
		pre: controls.pre.signup,
		secondaryValidations: controls.secondaryValidation.signup
	}),
	auth.signup
);

router.get('/email-verify/:code',
	accessControl({
		validation: validations.verifyEmailSchema,
		pre: controls.pre.verifyEmail,
		secondaryValidations: controls.secondaryValidation.verifyEmail
	}),
	auth.emailVerification);

router.post('/resend-mail-verification',
	// validateToken,
	auth.resendEmailVerification);

router.post('/login',
	accessControl({
		validation: validations.loginSchema,
		pre: controls.pre.login,
		secondaryValidations: controls.secondaryValidation.login
	}),
	auth.login
);

export default router;
import express from "express";
import { accessControl } from "@divorcex/xacml";
import profile from "./profile";
import validations from "./validations";
import controls from "./accessControls";
import multer from "multer";
const router = express.Router();

router.post('/',
    multer().single('avatar'),
    accessControl({
        validation: validations.updateProfileSchema,
        pre: controls.pre.updateProfile,
        secondaryValidations: controls.secondaryValidation.updateProfile
    }),
    profile.updateProfile
);

router.post('/pass',
    accessControl({
        validation: validations.updatePasswordSchema,
        pre: controls.pre.updatePassword,
        secondaryValidations: controls.secondaryValidation.updatePassword
    }),
    profile.updatePassword
);

export default router;